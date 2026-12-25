// p6e09art.js: P6 EP9 Explained "Energy Conversion: Chains, Chemical, Electrical | What Happens to the Energy in a Torch? | P6 EP9"
// (23 Dec 2026): the code art of the episode (no new paintings). Loaded AFTER p6e06art.js, p6e07art.js and p6e08art.js (it reuses P6 EP7's
// battery707, lamp707, switch707 and P6 EP8's torch808, therm808). Every top-level name ends in 909 (a new name can clash with an older art file).
//   chain909        an energy conversion chain: columns of chips with an arrow between each column (o.show / o.arr reveal them one by one,
//                   o.trace red-traces an arrow, o.hi lights one chip); a column may stack two chips (LIGHT over HEAT)
//   board909        the class whiteboard (screen): Basil's one-step chain BATTERY -> LIGHT (o.w the writing, o.arrow the arrow), o.rub rubs it
//                   out, o.full the full chain written chip by chip; the battery torch lies on the ledge
//   torch909        the switched-on battery torch cut away (screen): battery, switch, wires, bulb; o.closed the switch, o.gap a gap in the
//                   right-hand wire, o.out the battery slid out; the wires never glow ("Are they glowing? No."); the ELECTRICAL ENERGY bar sits ON the bottom wire
//                   (o.bar), yellow only when the circuit is closed; o.spread the light spreading from the bulb; o.temp the thermometer
//                   BESIDE the bulb (never touching it); o.heat heat arrows in every direction
//   battDark909     the battery on its own in the dark: no glow at all
//   battInside909   a DRAWING of the inside of a battery, the chemicals labelled; "Drawing only. Never open a real battery."
//   crank909        a hand-crank torch from a home emergency kit, side on (origin its middle): o.ang the handle's angle, o.light the bulb
//   crankIn909      inside the hand-crank torch (screen): the handle's big gear, a small gear, the generator, the wires (still) and the bulb;
//                   o.rot the gears' turn, o.spark sparks running along the wires, o.bar the ELECTRICAL ENERGY bar, o.light, o.temp
//   radio909        a radio (origin its base's middle): o.sound rings; its cable runs to a plug already in a wall socket (drawn by the caller)
//   fan909          a desk fan with its cover ON (origin its base's middle): o.spin the blades' angle
//   socket909       a wall socket with the radio's plug already in it
//   tableTop909     the tabletop (screen): the battery torch, the hand-crank torch, the radio plugged in at the wall, o.fan the desk fan; each
//                   joined by a plain line to its label
//   sling909        a slingshot clamped to a stand, its band pulled back by a release catch (no hand anywhere); o.fly the soft pom-pom flying
//                   to a paper target; nobody in the way
//   easelP909       Pip's MY NOTES easel, THREE statements with small drawings (a radio, a stretched slingshot, a hand-crank torch); the
//                   mistake on LINE 2; o.strike, o.fix
//   strip909        the pick's three chain cards (wide strips, origin the middle): 1 CHEMICAL POTENTIAL -> LIGHT, 2 ELECTRICAL -> CHEMICAL
//                   POTENTIAL -> LIGHT, 3 CHEMICAL POTENTIAL -> ELECTRICAL -> LIGHT and HEAT
// THE SCIENCE IN THE PICTURES: a battery on its own stores CHEMICAL POTENTIAL energy and never glows; yellow (electrical energy) is drawn only on
// the wires of a closed circuit; every chain names every form in order with an arrow between each. SAFETY: the battery cut-away is a drawing with a
// note never to open a real battery; the thermometer stands beside the bulb, nobody touches it; the radio's plug is already in and no hand is
// near the socket; the fan has its cover on; the slingshot fires a soft pom-pom at a paper target with nobody in the way.
const INK909 = INK808, YEL909 = YEL808, CU909 = CU808, FAM909 = FAM808;
let _i909 = 0; const id909 = (p) => p + "909_" + (++_i909);
// the forms' colours (one per form, the same everywhere in the episode)
const FORM909 = {
  "CHEMICAL POTENTIAL": ["#1F8A4C", "#fff"], "ELECTRICAL": [P.sun, P.ink], "LIGHT": ["#FFF1A6", P.ink], "HEAT": ["#E8473B", "#fff"],
  "KINETIC": ["#2F6FD6", "#fff"], "SOUND": ["#8B5CF6", "#fff"], "ELASTIC POTENTIAL": ["#0F8C8C", "#fff"], "BATTERY": ["#fff", P.ink], "LIGHT AND HEAT": ["#FFB45A", P.ink] };
const fc909 = (txt) => FORM909[txt] || ["#fff", P.ink];
const pillW909 = (txt, z) => tw(txt, z, 700) + z * 1.5;
const arrow909 = (x0, x1, y, col = P.ink, w = 10) => `<path d="M${n2(x0)} ${n2(y)} H${n2(x1 - 6)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${n2(x1 - 26)} ${n2(y - 20)} L${n2(x1)} ${n2(y)} L${n2(x1 - 26)} ${n2(y + 20)}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// cols: [["CHEMICAL POTENTIAL"], ["ELECTRICAL"], ["LIGHT", "HEAT"]]; origin the chain's middle. o.z chip size, o.aw arrow length;
// o.show(i) 0..1 for column i, o.arr(i) 0..1 for the arrow after column i, o.trace(i) a red trace on that arrow, o.hi(i, j) a glow on a chip
function chainW909(cols, z = 40, aw = 110) { const cw = cols.map((c) => Math.max(...c.map((x) => pillW909(x, c.length > 1 ? z * .8 : z)))); return { cw, W: cw.reduce((a, b) => a + b, 0) + aw * (cols.length - 1) }; }
function chain909(t, cols, o = {}) { const z = o.z || 40, aw = o.aw || 110, { cw, W } = chainW909(cols, z, aw), sh = o.show || (() => 1), ar = o.arr || (() => 1);
  let x = -W / 2, s = "";
  cols.forEach((c, i) => { const cx = x + cw[i] / 2, k = clamp(sh(i)), zz = c.length > 1 ? z * .8 : z, dy = zz * 1.75 + 10;
    if (k > .01) c.forEach((txt, j) => { const y = (j - (c.length - 1) / 2) * dy, [f, ink] = fc909(txt), hi = o.hi ? clamp(o.hi(i, j)) : 0;
      s += TF(cx, y, lerp(.6, 1, eo(k)) * (1 + .1 * hi), (hi > .02 ? `<rect x="${n2(-pillW909(txt, zz) / 2 - 14)}" y="${n2(-zz * .875 - 14)}" width="${n2(pillW909(txt, zz) + 28)}" height="${n2(zz * 1.75 + 28)}" rx="${n2(zz)}" fill="none" stroke="#fff" stroke-width="10" opacity="${n2(hi)}"/>` : "")
        + OP(clamp(k * 2), tpill(0, 0, txt, zz, f, ink, { w: 700 }))); });
    x += cw[i];
    if (i < cols.length - 1) { const a = clamp(ar(i)); if (a > .01) s += OP(a, arrow909(x + 14, x + 14 + (aw - 28) * eo(a), 0, o.acol || P.ink));
      if (o.trace && clamp(o.trace(i)) > .01) s += redTrace(`M${n2(x + 4)} 0 H${n2(x + aw - 4)}`, clamp(o.trace(i)), 9) + redTrace(`M${n2(x + aw - 30)} -24 L${n2(x + aw - 4)} 0 L${n2(x + aw - 30)} 24`, clamp(o.trace(i)), 9);
      x += aw; } });
  return s; }
const CH_BT909 = [["CHEMICAL POTENTIAL"], ["ELECTRICAL"], ["LIGHT", "HEAT"]];
const CH_CT909 = [["KINETIC"], ["ELECTRICAL"], ["LIGHT", "HEAT"]];
const CH_RD909 = [["ELECTRICAL"], ["SOUND", "HEAT"]];
const CH_FN909 = [["ELECTRICAL"], ["KINETIC"], ["SOUND", "HEAT"]];

/* ================================================================ the class whiteboard ================================================================ */
const BRD909 = { x0: 230, x1: 1690, y0: 110, y1: 730 };
const marker909 = (x, y, txt, z, col, u, id) => { const w = tw(txt, z, 700) + 20; return `<clipPath id="${id}"><rect x="${n2(x - w / 2)}" y="${n2(y - z)}" width="${n2(w * clamp(u))}" height="${n2(z * 1.4)}"/></clipPath><g clip-path="url(#${id})">${T(n2(x), n2(y), esc(txt), z, col, { ls: 3 })}</g>`; };
function board909(t, o = {}) { const B = BRD909;
  let s = `<rect width="1920" height="1080" fill="#F4E9D6"/><rect y="0" width="1920" height="1080" fill="url(#e909Wall)"/>`
    + `<rect x="0" y="860" width="1920" height="220" fill="#C9A77A"/><path d="M0 860 H1920" stroke="#A8865A" stroke-width="8"/>`
    + `<g filter="url(#drop)"><rect x="${B.x0 - 26}" y="${B.y0 - 26}" width="${B.x1 - B.x0 + 52}" height="${B.y1 - B.y0 + 52}" rx="18" fill="#B8C2CE"/></g>`
    + `<rect x="${B.x0}" y="${B.y0}" width="${B.x1 - B.x0}" height="${B.y1 - B.y0}" rx="8" fill="#FBFDFF"/><path d="M${B.x0 + 40} ${B.y0 + 30} L${B.x0 + 320} ${B.y0 + 30}" stroke="#E3ECF6" stroke-width="18" stroke-linecap="round"/>`
    + `<rect x="${B.x0 - 10}" y="${B.y1 + 22}" width="${B.x1 - B.x0 + 20}" height="34" rx="8" fill="#9AA6B4" stroke="${INK909}" stroke-width="5"/>`
    + TF(1420, B.y1 + 4, .34, torch808(t, { on: o.torchOn || 0 }))   // the battery torch lying on the ledge
    + `<rect x="${B.x0 + 60}" y="${B.y1 + 14}" width="120" height="22" rx="8" fill="#2F6FD6" stroke="${INK909}" stroke-width="4"/><rect x="${B.x0 + 200}" y="${B.y1 + 14}" width="120" height="22" rx="8" fill="#E8473B" stroke="${INK909}" stroke-width="4"/>`;
  const rub = clamp(o.rub || 0), one = OP(1 - rub, marker909(520, 460, "BATTERY", 104, "#2F6FD6", clamp(o.w === undefined ? 1 : o.w * 2), id909("bw1"))
    + (clamp(o.arrow === undefined ? 1 : o.arrow) > .01 ? (() => { const a = clamp(o.arrow === undefined ? 1 : o.arrow); return `<path d="M790 425 H${n2(790 + 360 * eo(a))}" stroke="#E8473B" stroke-width="18" stroke-linecap="round"/>` + (a > .9 ? `<path d="M1120 385 L1170 425 L1120 465" stroke="#E8473B" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""); })() : "")
    + marker909(1390, 460, "LIGHT", 104, "#2F6FD6", clamp(o.w === undefined ? 1 : o.w * 2 - 1), id909("bw2")));
  if (rub < 1) s += one;
  if (rub > .02 && rub < 1) s += OP(1 - Math.abs(rub - .5) * 2, [...Array(9)].map((_, i) => `<path d="M${n2(380 + i * 130)} ${n2(380 + 40 * Math.sin(i * 1.7))} q60 -30 120 0 q60 30 120 0" stroke="#C8D2DE" stroke-width="30" fill="none" stroke-linecap="round" opacity=".7"/>`).join(""));
  if (o.full) { const f = o.full; s += TF(960, 430, 1, chain909(t, [["CHEMICAL POTENTIAL"], ["ELECTRICAL"], ["LIGHT AND HEAT"]], { z: 46, aw: 120, show: (i) => f[i] || 0, arr: (i) => f[3 + i] || 0, acol: "#E8473B" })); }
  if (o.title) s += T(960, 620, "THE TORCH'S CHAIN", 44, "#8E97A4", { ls: 4 });
  return s; }

/* ================================================================ the battery torch cut away ================================================================ */
// the loop: x 420..1500, y 420..860; the switch on the top wire (x 760), the bulb on the top wire (x 1240), the battery on the bottom wire
// (x 870), the gap on the right-hand wire (y 640), the ELECTRICAL ENERGY bar under the bottom wire at the right (x 1300)
const TC909 = { x0: 420, x1: 1500, y0: 420, y1: 860, sw: 760, bulb: 1240, bat: 870, gy: 640, bx: 1320, by: 860 };
const torchLit909 = (o) => clamp(o.closed === undefined ? 1 : o.closed) >= .99 && clamp(o.gap || 0) < .01 && clamp(o.out || 0) < .01 ? 1 : 0;
function bar909(x, y, v, o = {}) { const W = o.W || 340, H = o.H || 46;
  return `<g filter="url(#dropS)"><rect x="${x - W / 2 - 16}" y="${y - H / 2 - 52}" width="${W + 32}" height="${H + 68}" rx="18" fill="#FFFDF6"/></g>` + T(x, y - H / 2 - 14, "ELECTRICAL ENERGY", 28, INK909, { ls: 2 })
    + `<rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="#3A3450" stroke="${INK909}" stroke-width="5"/>`
    + (v > .01 ? `<rect x="${x - W / 2 + 5}" y="${y - H / 2 + 5}" width="${n2((W - 10) * clamp(v))}" height="${H - 10}" rx="${(H - 10) / 2}" fill="${YEL909}"/>` : "")
    + T(x + W / 2 - 34, y + 10, v > .9 ? "FULL" : v < .05 ? "EMPTY" : "", 24, v > .9 ? INK909 : "#fff"); }
// wiggly heat arrows spreading out in EVERY direction from a point
function heatAll909(t, x, y, u = 1, R = 150, n = 8) { let s = "";
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .2, r0 = R * .75, r1 = R * (1.15 + .3 * ((t * .7 + i * .13) % 1)); let d = "";
    for (let k = 0; k <= 12; k++) { const r = lerp(r0, r1, k / 12), w = 9 * Math.sin(k * 1.6 + t * 6); d += (k ? "L" : "M") + n2(x + Math.cos(a) * r - Math.sin(a) * w) + " " + n2(y + Math.sin(a) * r + Math.cos(a) * w); }
    const ex = x + Math.cos(a) * r1, ey = y + Math.sin(a) * r1;
    s += `<path d="${d}" stroke="#FF6A3D" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${n2(ex + Math.cos(a + 2.5) * 20)} ${n2(ey + Math.sin(a + 2.5) * 20)} L${n2(ex)} ${n2(ey)} L${n2(ex + Math.cos(a - 2.5) * 20)} ${n2(ey + Math.sin(a - 2.5) * 20)}" stroke="#FF6A3D" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }
  return OP(u, s); }
// light spreading from a point: soft rings moving outwards
const lightSpread909 = (t, x, y, u = 1, R = 520) => OP(u, [0, 1, 2, 3].map((i) => { const k = ((t * .45 + i / 4) % 1); return `<circle cx="${x}" cy="${y}" r="${n2(80 + R * k)}" fill="none" stroke="#FFE27A" stroke-width="${n2(16 * (1 - k) + 2)}" opacity="${n2(.75 * (1 - k))}"/>`; }).join(""));
// a thermometer with its reading (temp in degrees Celsius; the scale runs 20 to 40)
const thermT909 = (x, y, k, temp) => TF(x, y, k, therm808({ v: clamp((temp - 20) / 20) })) + `<g filter="url(#dropS)"><rect x="${n2(x - 78)}" y="${n2(y + 70 * k)}" width="156" height="58" rx="29" fill="#fff" stroke="${INK909}" stroke-width="4"/></g>` + T(x, n2(y + 70 * k + 42), `${Math.round(temp)} °C`, 38, "#E8473B");
function torch909(t, o = {}) { const C = TC909, cl = clamp(o.closed === undefined ? 1 : o.closed), gap = clamp(o.gap || 0), out = clamp(o.out || 0), lit = torchLit909(o), bl = lit * (o.bulb === undefined ? 1 : clamp(o.bulb));
  const bar = o.bar === undefined ? lit : clamp(o.bar), gh = 70 * gap;
  let s = (o.shell !== false ? `<path d="M260 330 H1560 Q1600 330 1620 300 L1700 230 Q1720 214 1740 214 V1066 Q1720 1066 1700 1050 L1620 980 Q1600 950 1560 950 H260 Q200 950 200 890 V390 Q200 330 260 330Z" fill="#E8F2FF" opacity=".45" stroke="#9AB4D8" stroke-width="6" stroke-dasharray="20 14"/>` + T(330, 395, "INSIDE THE TORCH", 30, "#6A8AB8", { a: "start", ls: 3 }) : "");
  // the wires as segments that never run through the battery or the switch (so the yellow is only ever ON A WIRE)
  const bL = C.bat - 220, bR = C.bat + 236;
  const segs = [`M${C.sw + 57} ${C.y0} H${C.x1} V${n2(C.gy - gh)}`, `M${C.x1} ${n2(C.gy + gh)} V${C.y1} H${bR}`, `M${bL} ${C.y1} H${C.x0} V${C.y0} H${C.sw - 57}`];
  segs.forEach((d) => { s += `<path d="${d}" fill="none" stroke="${INK909}" stroke-width="22" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${CU909}" stroke-width="12" stroke-linejoin="round" stroke-linecap="round"/>`; });
  if (gap > .02) s += `<circle cx="${C.x1}" cy="${n2(C.gy - gh)}" r="9" fill="${CU909}" stroke="${INK909}" stroke-width="4"/><circle cx="${C.x1}" cy="${n2(C.gy + gh)}" r="9" fill="${CU909}" stroke="${INK909}" stroke-width="4"/>`;
  const ee = lit * (o.glow === undefined ? 0 : clamp(o.glow));   // the wires never glow (z104c-d): the bar on the wire shows the electrical energy
  if (ee > .02) { segs.forEach((d) => { s += `<path d="${d}" fill="none" stroke="${YEL909}" stroke-width="40" stroke-linejoin="round" stroke-linecap="round" opacity="${n2(.35 * ee)}" filter="url(#b4)"/><path d="${d}" fill="none" stroke="${YEL909}" stroke-width="10" stroke-linejoin="round" stroke-linecap="round" opacity="${n2(.95 * ee)}"/>`; });
    for (let i = 0; i < 20; i++) { const [x, y] = loopPt808b909(t * .1 + i / 20); if (x > bL - 10 && x < bR + 10 && y > C.y1 - 5) continue; if (Math.abs(x - C.sw) < 60 && y < C.y0 + 5) continue; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="9" fill="#FFF6B0" opacity="${n2(ee)}"/>`; } }
  s += TF(C.sw, C.y0 + 6, 1.25, switch707(cl));
  if (o.spread && bl) s += lightSpread909(t, C.bulb, C.y0 - 90, clamp(o.spread));
  s += TF(C.bulb, C.y0 + 4, 1.35, lamp707(bl));
  if (o.heat && bl) s += heatAll909(t, C.bulb, C.y0 - 90, clamp(o.heat), 170);
  if (o.temp !== undefined) s += thermT909(1450, 290, .42, o.temp);
  // the battery on the bottom wire: plain outside (no glow, ever); o.out slides it down and out of the torch
  s += TF(C.bat, C.y1 + 330 * eio(out), 1, battery707({ L: 420, H: 170 }));
  if (o.barShow !== false) s += bar909(C.bx, C.by, bar);
  return s; }
// a point on the cut-away loop at u 0..1 (clockwise from the top left corner)
function loopPt808b909(u) { const C = TC909, W = C.x1 - C.x0, H = C.y1 - C.y0, P2 = 2 * (W + H); let d = ((u % 1) + 1) % 1 * P2;
  if (d < W) return [C.x0 + d, C.y0]; d -= W; if (d < H) return [C.x1, C.y0 + d]; d -= H; if (d < W) return [C.x1 - d, C.y1]; d -= W; return [C.x0, C.y1 - d]; }
// the battery on its own in the dark: plain, no glow
function battDark909(t, o = {}) { return `<rect width="1920" height="1080" fill="#0B0A1C"/><g opacity=".25">${TF(960, 560, 1, `<path d="M-700 -300 H600 Q640 -300 660 -330 L740 -400 V420 L660 350 Q640 320 600 320 H-700Z" fill="none" stroke="#5A6A8A" stroke-width="6" stroke-dasharray="20 14"/>`)}</g>`
  + TF(960, 640 + 6 * Math.sin(t * 1.2), 1.5, battery707({ L: 420, H: 170 })) + `<ellipse cx="960" cy="800" rx="300" ry="20" fill="#000" opacity=".5"/>`; }
// a DRAWING of the inside of a battery (screen): a paper sheet, the battery drawn cut open, the chemicals labelled; the safety note
function battInside909(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#2A3A5A"/><g filter="url(#drop)"><rect x="210" y="170" width="1500" height="800" rx="20" fill="#FFFDF6"/></g>`
    + `<path d="M210 250 H1710" stroke="#D8E8FF" stroke-width="3"/>` + T(960, 236, "A DRAWING OF THE INSIDE OF A BATTERY", 40, "#6A7A9A", { ls: 3 });
  const cx = 900, cy = 590, L = 900, H = 340;
  s += `<rect x="${cx - L / 2}" y="${cy - H / 2}" width="${L}" height="${H}" rx="120" fill="#fff" stroke="${INK909}" stroke-width="9" stroke-dasharray="1 0"/>`
    + `<rect x="${cx + L / 2 - 6}" y="${cy - 50}" width="60" height="100" rx="14" fill="#E6E0D4" stroke="${INK909}" stroke-width="7"/>` + T(cx + L / 2 - 90, cy + 24, "+", 80, INK909) + T(cx - L / 2 + 80, cy + 24, "−", 80, INK909);
  const cid = id909("bi");
  s += `<clipPath id="${cid}"><rect x="${cx - L / 2 + 150}" y="${cy - H / 2 + 30}" width="${L - 320}" height="${H - 60}" rx="60"/></clipPath><rect x="${cx - L / 2 + 150}" y="${cy - H / 2 + 30}" width="${L - 320}" height="${H - 60}" rx="60" fill="#DFF3E4" stroke="${INK909}" stroke-width="5"/><g clip-path="url(#${cid})">`;
  for (let i = 0; i < 22; i++) { const x = cx - L / 2 + 190 + (i % 11) * 52 + 4 * Math.sin(t * 1.1 + i), y = cy - 60 + Math.floor(i / 11) * 110 + 5 * Math.sin(t * 1.4 + i * 2); const c = ["#4FD08A", "#2FA35A", "#7CE0A0", "#3CBF6E"][i % 4];
    s += i % 3 === 0 ? `<path d="M${n2(x)} ${n2(y - 26)} l22 13 v26 l-22 13 l-22 -13 v-26z" fill="${c}" stroke="${INK909}" stroke-width="4"/>` : i % 3 === 1 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="22" fill="${c}" stroke="${INK909}" stroke-width="4"/>` : `<rect x="${n2(x - 20)}" y="${n2(y - 20)}" width="40" height="40" rx="10" fill="${c}" stroke="${INK909}" stroke-width="4"/>`; }
  s += `</g>` + `<path d="M1150 520 L1420 400" stroke="${INK909}" stroke-width="6"/><circle cx="1150" cy="520" r="10" fill="${INK909}"/>` + tpill(1510, 380, "CHEMICALS", 46, "#1F8A4C", "#fff", { w: 700 })
    + `<g filter="url(#dropS)"><rect x="470" y="850" width="980" height="80" rx="40" fill="#FFE9E4" stroke="#E1251B" stroke-width="5"/></g>` + T(960, 902, "Drawing only. Never open a real battery.", 40, "#B5140E");
  return s; }

/* ================================================================ the hand-crank torch ================================================================ */
// side on, origin its middle (about 640 long, the lens at x 300 facing +x); the handle folds out of the side at (-120, 0): o.ang its angle
function crank909(t, o = {}) { const on = clamp(o.light || 0), L = o.beam || 520, a = (o.ang || 0) * Math.PI / 180, hx = -120, hy = 10, r = 120;
  const kx = hx + Math.cos(a) * r, ky = hy + Math.sin(a) * r;
  return (on > .02 ? `<path d="M290 -80 L${290 + L} ${-80 - L * .3} L${290 + L} ${80 + L * .3} L290 80Z" fill="url(#e808Beam)" opacity="${n2(on)}"/>` : "")
    + `<ellipse cx="0" cy="130" rx="300" ry="14" fill="${INK909}" opacity=".16"/>`
    + `<rect x="-320" y="-92" width="500" height="190" rx="60" fill="url(#e909Crank)" stroke="${INK909}" stroke-width="7"/>`
    + `<rect x="-300" y="-70" width="70" height="146" rx="20" fill="#2B2147" opacity=".25"/>` + [...Array(5)].map((_, i) => `<path d="M${-290 + i * 14} -60 V64" stroke="#2B2147" stroke-width="4" opacity=".35"/>`).join("")
    + `<path d="M180 -80 L270 -104 L300 -104 L300 112 L270 112 L180 88Z" fill="url(#e909Crank)" stroke="${INK909}" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="292" y="-98" width="22" height="204" rx="8" fill="${on > .5 ? "#FFF6B0" : "#C9D2DC"}" stroke="${INK909}" stroke-width="5"/>`
    + (on > .02 ? `<circle cx="310" cy="4" r="110" fill="${YEL909}" opacity="${n2(.3 * on)}" filter="url(#b4)"/>` : "")
    + `<path d="M-240 -60 H150" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".4"/>`
    + `<circle cx="${hx}" cy="${hy}" r="44" fill="#3A3450" stroke="${INK909}" stroke-width="7"/>`
    + `<path d="M${hx} ${hy} L${n2(kx)} ${n2(ky)}" stroke="${INK909}" stroke-width="30" stroke-linecap="round"/><path d="M${hx} ${hy} L${n2(kx)} ${n2(ky)}" stroke="#5E6A7A" stroke-width="18" stroke-linecap="round"/>`
    + `<circle cx="${n2(kx)}" cy="${n2(ky)}" r="26" fill="#E8473B" stroke="${INK909}" stroke-width="6"/><circle cx="${hx}" cy="${hy}" r="16" fill="#C9D2DC" stroke="${INK909}" stroke-width="5"/>`
    + T(30, 60, "EMERGENCY", 30, "#fff", { ls: 3 }); }
const gear909 = (x, y, R, n, rot, col, o = {}) => { let d = ""; for (let i = 0; i < n; i++) { const a0 = (i / n) * Math.PI * 2, a1 = a0 + Math.PI / n * .55, a2 = a0 + Math.PI / n, a3 = a2 + Math.PI / n * .45;
    const p = (a, r) => `${n2(Math.cos(a) * r)} ${n2(Math.sin(a) * r)}`; d += (i ? "L" : "M") + p(a0, R - 22) + " L" + p(a0 + .05, R) + " L" + p(a1, R) + " L" + p(a1 + .05, R - 22) + " L" + p(a3, R - 22); }
  return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)})"><path d="${d}Z" fill="${col}" stroke="${INK909}" stroke-width="7" stroke-linejoin="round"/><circle r="${n2(R * .62)}" fill="none" stroke="${INK909}" stroke-width="5" opacity=".35"/>`
    + (o.spokes ? [0, 1, 2, 3, 4, 5].map((k) => `<path d="M0 0 L${n2(Math.cos(k * Math.PI / 3) * R * .6)} ${n2(Math.sin(k * Math.PI / 3) * R * .6)}" stroke="${INK909}" stroke-width="10" opacity=".3"/>`).join("") : "") + `<circle r="${n2(Math.min(40, R * .22))}" fill="#C9D2DC" stroke="${INK909}" stroke-width="6"/></g>`; };
// inside the hand-crank torch (screen): the big gear (turned by the handle) at (470, 600), the small gear at (840, 430), the generator at
// (1130, 430), the wires (still) to the bulb at (1600, 360) and back; the ELECTRICAL ENERGY bar; the trio ride on the platform in the big
// gear's middle (drawn by the shot)
const CI909 = { gx: 470, gy: 600, gR: 300, sx: 832, sy: 410, sR: 110, genx: 1130, geny: 410, bulb: 1600, by: 380, barx: 1330, bary: 930, px: 470, py: 640 };
function crankIn909(t, o = {}) { const C = CI909, rot = o.rot || 0, sp = clamp(o.spark || 0), bar = clamp(o.bar || 0), li = clamp(o.light === undefined ? bar : o.light);
  let s = `<rect width="1920" height="1080" fill="#20193E"/><rect width="1920" height="1080" fill="url(#e909In)"/>`
    + `<path d="M80 120 H1840 V1000 H80Z" fill="none" stroke="#4A4076" stroke-width="8" stroke-dasharray="26 16" rx="60"/>` + (o.noHead ? "" : T(130, 175, "INSIDE THE HAND-CRANK TORCH", 30, "#8A80C0", { a: "start", ls: 3 }));
  // the wires: generator -> bulb (top) and back (bottom); they never move
  const w1 = `M${C.genx + 150} ${C.geny - 40} H${C.bulb - 40} V${C.by + 20}`, w2 = `M${C.genx + 150} ${C.geny + 40} H${C.genx + 230} V${C.geny + 300} H${C.bulb + 40} V${C.by + 20}`;
  [w1, w2].forEach((d) => { s += `<path d="${d}" fill="none" stroke="${INK909}" stroke-width="22" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${CU909}" stroke-width="12" stroke-linejoin="round"/>`; });
  if (sp > .02) { const pts = (u) => { const L1 = (C.bulb - 40) - (C.genx + 150), L2 = (C.geny - 40) - C.by - 20 + 60; const d = u * (L1 + Math.abs(L2)); return d < L1 ? [C.genx + 150 + d, C.geny - 40] : [C.bulb - 40, C.geny - 40 - (d - L1)]; };
    for (let i = 0; i < 9; i++) { const [x, y] = pts(((t * .9 + i / 9) % 1)); s += OP(sp, `<path d="M${n2(x - 16)} ${n2(y)} l10 -14 l6 14 l10 -14" stroke="#FFF6B0" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${n2(x)}" cy="${n2(y)}" r="12" fill="${YEL909}" opacity=".6" filter="url(#b4)"/>`); } }
  // the generator: a drum with a coil and a magnet inside
  s += `<g filter="url(#dropS)"><rect x="${C.genx - 150}" y="${C.geny - 110}" width="300" height="220" rx="40" fill="#5E6A7A" stroke="${INK909}" stroke-width="7"/></g>`
    + [...Array(8)].map((_, i) => `<path d="M${C.genx - 110 + i * 28} ${C.geny - 80} V${C.geny + 80}" stroke="#D9822B" stroke-width="12"/>`).join("")
    + `<g transform="translate(${C.genx} ${C.geny}) rotate(${n2(-rot * 3)})"><rect x="-60" y="-24" width="60" height="48" fill="#E8473B" stroke="${INK909}" stroke-width="5"/><rect x="0" y="-24" width="60" height="48" fill="#2F6FD6" stroke="${INK909}" stroke-width="5"/></g>`
    + T(C.genx, C.geny + 160, "GENERATOR", 30, "#C9C2F0", { ls: 3 });
  // the shaft from the small gear into the generator, then the gears
  s += `<path d="M${C.sx} ${C.sy} H${C.genx - 150}" stroke="${INK909}" stroke-width="30"/><path d="M${C.sx} ${C.sy} H${C.genx - 150}" stroke="#9AA6B4" stroke-width="18"/>`
    + gear909(C.sx, C.sy, C.sR, 12, -rot * 2.73 + 8, "#C9A23A") + gear909(C.gx, C.gy, C.gR, 32, rot, "#E0B84A", { spokes: 1 });
  // the platform in the big gear's middle (still: it sits on the axle's bearing) where the trio ride
  if (o.platform !== false) s += `<rect x="${C.px - 190}" y="${C.py - 14}" width="380" height="34" rx="12" fill="#8A6A48" stroke="${INK909}" stroke-width="6"/><path d="M${C.px} ${C.py + 20} V${C.gy + 40}" stroke="${INK909}" stroke-width="14"/>`;
  // the bulb, the thermometer beside it (never touching), the bar
  s += TF(C.bulb, C.by + 30, 1.5, lamp707(li)) + (o.heat && li > .3 ? heatAll909(t, C.bulb, C.by - 70, clamp(o.heat), 150) : "");
  if (o.temp !== undefined) s += thermT909(1800, 300, .38, o.temp);
  s += bar909(C.barx, C.bary, bar);
  return s; }

/* ================================================================ the radio, the socket, the fan ================================================================ */
function radio909(t, o = {}) { const sd = clamp(o.sound || 0);
  let s = `<ellipse cx="0" cy="6" rx="230" ry="16" fill="${INK909}" opacity=".18"/><path d="M120 -250 L210 -420" stroke="${INK909}" stroke-width="10" stroke-linecap="round"/><circle cx="210" cy="-420" r="12" fill="${INK909}"/>`
    + `<rect x="-220" y="-250" width="440" height="250" rx="36" fill="#E25A3B" stroke="${INK909}" stroke-width="8"/><rect x="-190" y="-220" width="210" height="190" rx="24" fill="#3A3450" stroke="${INK909}" stroke-width="5"/>`
    + [...Array(5)].map((_, i) => `<path d="M-170 ${-195 + i * 36} H0" stroke="#6A6290" stroke-width="10" stroke-linecap="round"/>`).join("")
    + `<rect x="50" y="-215" width="140" height="56" rx="12" fill="#FFF1C8" stroke="${INK909}" stroke-width="5"/><path d="M${n2(80 + 20 * Math.sin(t * .3))} -210 V-165" stroke="#E8473B" stroke-width="5"/>`
    + `<circle cx="90" cy="-90" r="34" fill="#FFD166" stroke="${INK909}" stroke-width="6"/><circle cx="165" cy="-90" r="24" fill="#FFD166" stroke="${INK909}" stroke-width="6"/>`;
  if (sd > .02) for (let i = 0; i < 3; i++) { const k = ((t * .8 + i / 3) % 1); s += OP(sd * (1 - k), `<path d="M${n2(-260 - 120 * k)} ${n2(-200 - 40 * k)} Q${n2(-310 - 150 * k)} -125 ${n2(-260 - 120 * k)} ${n2(-50 + 40 * k)}" stroke="#8B5CF6" stroke-width="10" fill="none" stroke-linecap="round"/>`); }
  if (sd > .02) s += OP(sd, `<g transform="translate(-60 ${n2(-300 - 10 * Math.sin(t * 3))})"><path d="M0 0 V-60 L40 -70 V-10" stroke="${INK909}" stroke-width="7" fill="none"/><ellipse cx="-10" cy="0" rx="14" ry="10" fill="${INK909}"/><ellipse cx="30" cy="-10" rx="14" ry="10" fill="${INK909}"/></g>`);
  return s; }
const socket909 = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-80" y="-80" width="160" height="160" rx="20" fill="#FFFDF6" stroke="${INK909}" stroke-width="6"/><rect x="-46" y="-40" width="92" height="80" rx="10" fill="#E6E0D4" stroke="${INK909}" stroke-width="4"/>`
  + `<rect x="-36" y="-30" width="72" height="62" rx="10" fill="#2B2147" stroke="${INK909}" stroke-width="5"/><rect x="40" y="-62" width="24" height="16" rx="4" fill="#8E97A4"/></g>`;   // the plug already pushed in (its back face shows)
function fan909(t, o = {}) { const sp = o.spin || 0; let bl = "";
  for (let i = 0; i < 3; i++) bl += `<path d="M0 0 Q${n2(60)} -40 ${n2(130)} -20 Q${n2(140)} 30 ${n2(40)} 30Z" fill="#7CC4F0" stroke="${INK909}" stroke-width="5" transform="rotate(${n2(sp + i * 120)})"/>`;
  return `<ellipse cx="0" cy="6" rx="200" ry="16" fill="${INK909}" opacity=".18"/><rect x="-170" y="-50" width="340" height="56" rx="24" fill="#E8EEF4" stroke="${INK909}" stroke-width="7"/><rect x="-24" y="-260" width="48" height="216" rx="18" fill="#C9D2DC" stroke="${INK909}" stroke-width="6"/>`
    + `<rect x="-70" y="-330" width="140" height="90" rx="30" fill="#E8EEF4" stroke="${INK909}" stroke-width="6"/>`   // the motor housing behind the blades
    + `<g transform="translate(0 -440)">${bl}<circle r="30" fill="#E8EEF4" stroke="${INK909}" stroke-width="6"/>`
    + `<circle r="170" fill="none" stroke="${INK909}" stroke-width="9"/><circle r="170" fill="none" stroke="#C9D2DC" stroke-width="4"/>` + [...Array(12)].map((_, i) => `<path d="M${n2(Math.cos(i * Math.PI / 6) * 34)} ${n2(Math.sin(i * Math.PI / 6) * 34)} L${n2(Math.cos(i * Math.PI / 6) * 170)} ${n2(Math.sin(i * Math.PI / 6) * 170)}" stroke="${INK909}" stroke-width="4" opacity=".75"/>`).join("")
    + `<circle r="110" fill="none" stroke="${INK909}" stroke-width="4" opacity=".75"/></g>`; }

/* ================================================================ the tabletop ================================================================ */
// screen: the wall at the back with a socket, the table top; the battery torch (on), the hand-crank torch (turning), the radio plugged in at
// the wall, and (o.fan) the desk fan; each joined by a plain line to its label. TT909 the things' spots (for close pictures)
const TT909 = { bt: [330, 700], ct: [800, 700], rd: [1290, 790], sk: [1290, 360], fn: [1690, 800] };
function tableTop909(t, o = {}) { const T9 = TT909, f = o.fan;
  let s = `<rect width="1920" height="1080" fill="#EAF2F8"/><rect width="1920" height="620" fill="url(#e909Wall2)"/><rect x="0" y="600" width="1920" height="480" fill="url(#e808Table)"/><path d="M0 600 H1920" stroke="${INK909}" stroke-width="6"/>`
    + socket909(...T9.sk);
  // the radio's cable: from its back, up the wall into the plug
  s += `<path d="M${T9.rd[0] + 200} ${T9.rd[1] - 60} Q${T9.rd[0] + 280} ${T9.rd[1] - 120} ${T9.rd[0] + 250} 560 Q${T9.rd[0] + 230} 470 ${T9.sk[0] + 52} ${T9.sk[1] + 40} L${T9.sk[0] + 52} ${T9.sk[1] - 54}" fill="none" stroke="${INK909}" stroke-width="12" stroke-linecap="round"/>`;
  s += TF(T9.bt[0], T9.bt[1], .55, torch808(t, { on: o.btOn === undefined ? 1 : o.btOn, beam: 260 })) + TF(T9.ct[0], T9.ct[1], .55, crank909(t, { ang: o.ang || 0, light: o.ctOn === undefined ? 1 : o.ctOn, beam: 240 }))
    + TF(T9.rd[0], T9.rd[1], .6, radio909(t, { sound: o.sound === undefined ? 1 : o.sound }));
  if (f) s += OP(clamp(f), TF(T9.fn[0], T9.fn[1], .62, fan909(t, { spin: o.spin || 0 })));
  if (o.labels !== false) { const lab = (x, y, lx, ly, txt) => `<path d="M${x} ${y} L${lx} ${ly}" stroke="${INK909}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="9" fill="${INK909}"/>` + tpill(lx, ly + 32, txt, 32, "#fff", INK909, { w: 700 });
    s += lab(T9.bt[0], T9.bt[1] + 40, T9.bt[0], 900, "BATTERY TORCH") + lab(T9.ct[0], T9.ct[1] + 60, T9.ct[0], 900, "HAND-CRANK TORCH") + lab(T9.rd[0] - 60, T9.rd[1] + 4, T9.rd[0] - 60, 900, "RADIO, PLUGGED IN")
      + (f ? OP(clamp(f), lab(T9.fn[0], T9.fn[1] + 4, T9.fn[0], 900, "DESK FAN")) : ""); }
  return s; }

/* ================================================================ the slingshot ================================================================ */
// screen: a slingshot clamped to a stand at the left (its band pulled back and held by a release catch: no hand anywhere); a paper target on
// an easel at the right; o.fly 0..1 the soft pom-pom's flight; o.pull 0..1 the band's stretch (1 held stretched; it snaps back as it flies)
const SL909 = { fx: 560, fy: 520, tx: 1580, ty: 520 };
function sling909(t, o = {}) { const S = SL909, fly = clamp(o.fly || 0), pull = fly > 0 ? Math.max(0, 1 - fly * 6) : clamp(o.pull === undefined ? 1 : o.pull);
  const px = S.fx - 60 - 230 * pull, py = S.fy + 20;
  let s = `<rect width="1920" height="1080" fill="#E9F4EC"/><rect y="760" width="1920" height="320" fill="#C9B48E"/><path d="M0 760 H1920" stroke="${INK909}" stroke-width="6"/>`
    // the stand and its clamp
    + `<rect x="${S.fx - 380}" y="700" width="460" height="40" rx="10" fill="#8A6A48" stroke="${INK909}" stroke-width="6"/><path d="M${S.fx - 340} 740 V1000 M${S.fx + 40} 740 V1000" stroke="#7E4F27" stroke-width="22" stroke-linecap="round"/>`
    + `<rect x="${S.fx - 26}" y="${S.fy + 70}" width="52" height="140" rx="12" fill="#7E4F27" stroke="${INK909}" stroke-width="6"/><rect x="${S.fx - 50}" y="660" width="100" height="44" rx="8" fill="#9AA6B4" stroke="${INK909}" stroke-width="6"/>`
    + `<path d="M${S.fx} ${S.fy + 80} Q${S.fx} ${S.fy} ${S.fx - 20} ${S.fy - 120} M${S.fx} ${S.fy + 80} Q${S.fx} ${S.fy} ${S.fx + 20} ${S.fy - 100}" stroke="#7E4F27" stroke-width="28" fill="none" stroke-linecap="round"/>`;
  // the band (two strands to the pouch)
  s += `<path d="M${S.fx - 20} ${S.fy - 110} L${n2(px)} ${n2(py)} L${S.fx + 20} ${S.fy - 90}" stroke="#E8473B" stroke-width="12" fill="none" stroke-linejoin="round"/>`
    + `<ellipse cx="${n2(px)}" cy="${n2(py)}" rx="26" ry="34" fill="#8A5A36" stroke="${INK909}" stroke-width="5"/>`;
  // the release catch: a peg on a post that holds the pouch back (only while stretched)
  if (pull > .9 && fly === 0) s += `<path d="M${n2(px - 40)} ${n2(py)} H${S.fx - 380}" stroke="#5E6A7A" stroke-width="12"/><rect x="${S.fx - 400}" y="${S.fy - 20}" width="40" height="240" rx="10" fill="#5E6A7A" stroke="${INK909}" stroke-width="5"/>` + T(S.fx - 380, S.fy - 40, "CATCH", 26, INK909);
  else s += `<rect x="${S.fx - 400}" y="${S.fy - 20}" width="40" height="240" rx="10" fill="#5E6A7A" stroke="${INK909}" stroke-width="5"/>`;
  // the paper target on its easel
  s += `<path d="M${S.tx - 120} 1000 L${S.tx - 40} 380 M${S.tx + 120} 1000 L${S.tx + 40} 380" stroke="#8A5A36" stroke-width="16" stroke-linecap="round"/><rect x="${S.tx - 170}" y="330" width="340" height="380" rx="8" fill="#FFFDF6" stroke="${INK909}" stroke-width="5"/>`
    + [150, 110, 70, 32].map((r, i) => `<circle cx="${S.tx}" cy="${S.ty}" r="${r}" fill="${i % 2 ? "#fff" : "#E8473B"}" stroke="${INK909}" stroke-width="3"/>`).join("") + T(S.tx, 370, "PAPER TARGET", 26, INK909);
  // the soft pom-pom: in the pouch, then flying to the target (and resting on it)
  const bx = fly > 0 ? lerp(px, S.tx - 20, eio(fly)) : px, by = fly > 0 ? lerp(py, S.ty, fly) - 120 * Math.sin(Math.PI * fly) : py;
  s += `<g transform="translate(${n2(bx)} ${n2(by)}) rotate(${n2(fly * 400)})">` + [...Array(12)].map((_, i) => `<circle cx="${n2(Math.cos(i * .52) * 18)}" cy="${n2(Math.sin(i * .52) * 18)}" r="16" fill="#FF7AB8"/>`).join("") + `<circle r="22" fill="#FF9ACB"/></g>`;
  if (fly > .05 && fly < 1) s += [1, 2, 3].map((k) => `<path d="M${n2(bx - 40 - k * 40)} ${n2(by - 10 + k * 8)} h-50" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${n2(.8 - k * .2)}"/>`).join("");
  return s; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 (the slingshot chain written backwards); o.strike a red strike through its rows; o.fix the green
// rewrite under it ("Elastic potential energy is converted to kinetic energy.")
const NTS909 = 40, NX909 = -650;
const N909 = [["A radio converts electrical energy", "to sound energy."], ["When you let go of a slingshot, kinetic", "energy is converted to elastic potential", "energy."], ["A hand-crank torch converts kinetic", "energy to electrical energy."]];
function easelP909(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK909, z = NTS909) => `<text x="${n2(x)}" y="${y}" font-family="${FAM909}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#2F6FD6"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -800, y2 = y1 + 150, y3 = y2 + 300;
  s += band(0, y1 + 10, 120) + num(1, y1 + 56) + row(NX909, y1 + 66, N909[0][0]) + row(NX909, y1 + 116, N909[0][1]);
  s += `<path d="M-720 ${y2} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 + 10, 170) + num(2, y2 + 56) + N909[1].map((r, i) => row(NX909, y2 + 66 + i * 50, r)).join("");
  if (st > .02) s += redTrace(N909[1].map((r, i) => `M${NX909 - 10} ${y2 + 52 + i * 50} H${n2(NX909 + tw(r, NTS909, 700, FAM909) + 10)}`).join(" "), st, 5);
  if (fx > .02) { const cid = id909("pfx"), f1 = "Elastic potential energy is converted", f2 = "to kinetic energy.";
    s += `<clipPath id="${cid}"><rect x="${NX909 - 10}" y="${y2 + 172}" width="${n2(fx * 1180)}" height="110"/></clipPath><g clip-path="url(#${cid})">${row(NX909, y2 + 216, f1, "#1F8A4C", 38)}${row(NX909, y2 + 262, f2, "#1F8A4C", 38)}</g>`
      + (fx > .9 ? T(n2(NX909 + tw(f2, 38, 700, FAM909) + 50), y2 + 262, "✔", 50, "#1F8A4C") : ""); }
  s += `<path d="M-720 ${y3} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 + 10, 120) + num(3, y3 + 56) + row(NX909, y3 + 66, N909[2][0]) + row(NX909, y3 + 116, N909[2][1]);
  // the small drawings at the right of each line: a radio, a stretched slingshot, a hand-crank torch
  const bx = 600;
  s += TF(bx, y1 + 120, .26, radio909(t, { sound: 0 }))
    + `<g transform="translate(${bx} ${y2 + 100}) scale(.45)"><path d="M0 120 V20 M0 20 Q-10 -60 -40 -120 M0 20 Q10 -60 40 -120" stroke="#7E4F27" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-40 -110 L-170 -10 L40 -110" stroke="#E8473B" stroke-width="10" fill="none"/><circle cx="-170" cy="-10" r="24" fill="#FF7AB8"/></g>`
    + TF(bx, y3 + 80, .22, crank909(t, { ang: -60 }));
  const Hh = 930 - 80;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK909}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3EE"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#D9457A", { a: "start", ls: 5 }) + T(700, -860, "PIP", 40, "#D9457A", { a: "end", ls: 4 }) + s; }

/* ================================================================ the pick's three chain cards ================================================================ */
const STRIPC909 = ["#D9452B", "#6A4FB8", "#1F7FB0"];
const STRIPS909 = [[["CHEMICAL POTENTIAL"], ["LIGHT"]], [["ELECTRICAL"], ["CHEMICAL POTENTIAL"], ["LIGHT"]], CH_BT909];
// origin the middle, 1500 x 190; o.glow, o.stamp [text, t], o.x [text] a cross tag at the left ("SKIPS A STEP"), o.small no chain shine
function strip909(t, n, o = {}) { const col = STRIPC909[n - 1], W = 1500, H = 190;
  let s = (o.glow ? `<rect x="${-W / 2 - 22}" y="${-H / 2 - 22}" width="${W + 44}" height="${H + 44}" rx="50" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` : "")
    + `<g filter="url(#drop)"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="36" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g>`
    + `<rect x="${-W / 2}" y="${-H / 2}" width="150" height="${H}" rx="36" fill="${col}"/><rect x="${-W / 2 + 100}" y="${-H / 2}" width="50" height="${H}" fill="${col}"/>`
    + `<g transform="translate(${-W / 2 + 75} 0)" filter="url(#dropS)"><circle r="54" fill="${P.sun}" stroke="${P.ink}" stroke-width="7"/></g>` + T(-W / 2 + 75, 26, String(n), 70, P.ink);
  s += TF(75, 0, 1, chain909(t, STRIPS909[n - 1], { z: n === 3 ? 38 : 40, aw: 100, show: o.show, arr: o.arr, trace: o.trace, hi: o.hi }));
  if (o.x) s += TF(-W / 2 + 160, -H / 2 - 6, 1, `<g filter="url(#dropS)"><rect x="0" y="-36" width="${n2(tw("✗ " + o.x, 34, 700) + 50)}" height="72" rx="36" fill="${TRACE_RED}"/></g>` + T(25, 12, "✗ " + esc(o.x), 34, "#fff", { a: "start" }));
  if (o.stamp && t >= o.stamp[1]) s += TF(W / 2 - 220, -H / 2 - 78, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-8)"><rect x="-170" y="-46" width="340" height="92" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 20, o.stamp[0], 52, "#fff")}</g>`);
  return s; }

window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e909Wall", [[0, "#F8EFDF"], [1, "#EADBC2"]]) + lg("e909Wall2", [[0, "#F4F8FB"], [1, "#DDE8F0"]]) + lg("e909Crank", [[0, "#FF9A4A"], [1, "#D9562B"]])
  + `<radialGradient id="e909In" cx=".35" cy=".55" r=".8"><stop offset="0" stop-color="#3A2E6E"/><stop offset="1" stop-color="#20193E" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);
