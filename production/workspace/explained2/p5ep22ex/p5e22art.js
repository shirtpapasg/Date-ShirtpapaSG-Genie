// p5e22art.js: P5 EP22 Explained "Closed Circuits: Battery, Bulb, Switch, Electric Current | Why Won't the Torch Light? | P5 EP22"
// (10 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e21art.js.
// Every top-level name ends in 522 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   BG.flat522        an HDB living room in the evening (world -192..2112 x -108..1188): a warm wall, a window at the left with HDB blocks
//                     at dusk (lit windows), a low coffee table (KIT522.table) with the EMERGENCY KIT box on it (an orange box, a white label,
//                     no emblem) and two spare torch bulbs beside it, a wooden floor, a floor lamp at the right (lit). No wall socket is drawn.
//   torch522          a battery torch (side view, origin its middle, 300 long, the head to +x): o.gap 0..1 the tail cap loose (a dark gap and
//                     the metal thread showing between the cap and the body), o.on 0..1 the lens lit and a soft beam, o.twist (motion lines)
//   heldTorch522      Momo's torch: in the pixels of her SITTING (talking) painting the torch lies across her crossed arms, her top paw over
//                     it; drawn only on momo_sit_* (her talking painting), so her mouth moves (o.gap, o.on, o.twist as torch522; functions of t)
//   spareBulb522      a small torch bulb, upright (origin the metal tip's bottom): glass, a tiny filament, the metal casing, the tip
//   bulbCut522        the big cut-away bulb for the ZOOM IN! (origin the metal tip's bottom, about 760 tall): the glass, the thin metal
//                     filament (a coil) on two support wires, the metal casing (screw threads), a dark band, the metal tip; o.lit glows the
//                     filament; o.wires 0..1 a red wire to the casing and a black wire to the tip; BULBP522 holds the trace outlines
//   battery522        a D-size battery in a black holder (origin its middle, 410 x 160): + at the bump end (right), - at the flat end (left),
//                     marked on the battery; BATT522 the terminal points
//   croc522           a crocodile clip (origin its jaws' tip, pointing -x before rotation)
//   switch522         a lever switch on a base (origin the base's middle): o.open 0..1 raises the lever off its contact (a visible gap)
//   benchCircuit522   real parts on a wooden board (origin the board's middle, 1120 x 660): the battery, a bulb in its holder, a lever switch,
//                     crocodile-clip wires in one loop. o.closed (default 1), o.sw 0..1 opens the switch, o.lift 0..1 lifts the clip at the
//                     bulb holder (a gap), o.flow 0..1 the flow dashes (moving yellow dashes round the loop from + to -; they show ONLY when
//                     the circuit is closed and stop everywhere at once), o.lit the bulb's glow (follows the closed state by default),
//                     o.lt (which parts to light: battery, wire, bulb, switch). CIRC522 the board's key points (for labels and traces)
//   deskLamp522       a battery desk lamp on a study table (origin the base's bottom middle): the base (a battery door, the switch at ON),
//                     the arm, the shade and the bulb; o.lit; o.loose (a tiny wire end hanging at the bulb holder)
//   lampHolder522     the lamp's bulb holder close (origin the holder's middle): two wires in, the red one's end loose beside its screw
//                     (o.push 0..1 pushes it home); o.lit; o.flow (dashes in the wires only when pushed home); HOLDER522.gap the gap point
//   dash522           a glowing flow dash (the riders' raft; origin its middle)
//   rideWire522       the ride inside the copper of a wire (full frame): warm copper banks rushing past, glowing dashes streaming along
//   rideFil522        the ride through the filament (full frame): the glass dark round it, the coil glowing as the dashes pour through
//   cardPic522        the card pictures: 1 THE BULB USED UP THE ELECTRICITY (a dark bulb sipping through a straw), 2 THE WIRES ARE TOO LONG
//                     (a long looping wire), 3 A GAP SOMEWHERE (a loop with a gap, circled); 0 the ring's (a dark bulb and a "?")
//   easelP522         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 1: "In an open circuit, electricity
//                     flows up to the gap and turns back." (o.strike: red through "flows up to the gap and turns back."; o.fix: the green
//                     rewrite "In an open circuit, no electricity flows at all."; the doodle's turning-back arrows wiped away)
//   safeBadge522      the yellow SAFE HANDS badge: a warning triangle, SAFE HANDS; a battery circuit with a tick (BATTERIES ONLY); a wall
//                     socket drawn plainly with a cross (NEVER TOUCH). No hand near the socket.
//   glass522          a glass of water (origin its foot)
// THE SCIENCE IN THE PICTURES (P5): the battery is the energy source, + (the bump) and - (the flat end) marked; wires join the parts; the bulb
// has two metal contacts (the metal tip, the metal casing) joined inside by a thin metal filament; the flow dashes run ONLY in a closed
// circuit (from + round to -; the direction is never said) and stop everywhere at once when a gap opens (never dashes up to a gap); a switch
// opens and closes a gap. No electrons, voltage, resistance; no sparks, flames or injury; nobody touches a socket.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e522Wall", [[0, "#F4DDBE"], [1, "#E2BE92"]]) + lg("e522Dusk", [[0, "#3B3A78"], [.55, "#B5639A"], [1, "#F6A766"]])
  + lg("e522Floor", [[0, "#C08A55"], [1, "#9A6A3C"]]) + lg("e522Copper", [[0, "#7A3A12"], [.35, "#D98A4A"], [.5, "#F3B27A"], [.65, "#D98A4A"], [1, "#6A3010"]])
  + lg("e522Steel", [[0, "#EEF2F6"], [.5, "#B9C2CC"], [1, "#8A949E"]], 1, 0) + lg("e522Board", [[0, "#E7C28E"], [1, "#CFA46C"]])
  + lg("e522Cell", [[0, "#3A6FD0"], [.5, "#1E4CA8"], [1, "#163A84"]]) + rg("e522Glow", [[0, "#FFF6B0", .95], [.45, "#FFE14A", .55], [1, "#FFB13B", 0]])
  + rg("e522Lamp", [[0, "#FFF2C2", .8], [1, "#FFD27A", 0]]) + lg("e522Beam", [[0, "#FFF6B0", .75], [1, "#FFF6B0", 0]], 1, 0))(window.XDEFSE4C);
const INK522 = INK519, FAM522 = "Atkinson Hyperlegible";
let _i522 = 0; const id522 = (p) => p + "522_" + (++_i522);
const pl522 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
const R522 = Math.PI / 180;
const glowAt522 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e522Glow)" opacity="${n2(Math.min(1, a))}"/>` : "";
// a point at arc length s along a polyline (and the polyline's length)
const plLen522 = (P) => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; };
const plAt522 = (P, s) => { for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= d || i === P.length - 1) { const u = d ? clamp(s / d) : 0; return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u), Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0])]; } s -= d; } return [P[0][0], P[0][1], 0]; };
// moving flow dashes along a polyline: spacing sp, speed v (px/s), all at one opacity a (so they stop everywhere at once)
function dashes522(t, P, o = {}) { const a = o.a === undefined ? 1 : o.a; if (a <= .02) return ""; const L = plLen522(P), sp = o.sp || 70, v = o.v || 150, w = o.w || 9, len = o.len || 26; let s = "";
  for (let d = ((t * v) % sp + sp) % sp; d < L - 4; d += sp) { const [x, y, an] = plAt522(P, d); s += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(an / R522)})"><rect x="${-len / 2}" y="${-w / 2}" width="${len}" height="${w}" rx="${w / 2}" fill="#FFE14A" stroke="#B8860B" stroke-width="2"/></g>`; }
  return OP(a, s); }

/* ================================================================ the living room ================================================================ */
const KIT522 = { table: [1010, 800], box: [1150, 800], bulbs: [860, 800], momo: [560, 1010], floor: 860 };
const emergencyKit522 = (k = 1) => `<g transform="scale(${k})"><ellipse cx="0" cy="4" rx="150" ry="14" fill="${INK522}" opacity=".2"/><rect x="-130" y="-170" width="260" height="170" rx="16" fill="#F2782E" stroke="${INK522}" stroke-width="6"/>`
  + `<rect x="-130" y="-170" width="260" height="40" rx="14" fill="#D9601C" stroke="${INK522}" stroke-width="6"/><path d="M-40 -170 V-196 H40 V-170" stroke="${INK522}" stroke-width="10" fill="none" stroke-linejoin="round"/>`
  + `<rect x="-104" y="-112" width="208" height="76" rx="10" fill="#FFFDF6" stroke="${INK522}" stroke-width="4"/>` + T(0, -82, "EMERGENCY", 28, INK522, { ls: 1 }) + T(0, -48, "KIT", 30, INK522, { ls: 3 }) + `</g>`;
BG.flat522 = () => { const t = window._T || 0; let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e522Wall)"/>`;
  // the window: dusk outside, HDB blocks with lit windows
  s += `<rect x="40" y="110" width="640" height="520" rx="10" fill="#FFFDF6" stroke="#B89A72" stroke-width="6"/><rect x="66" y="136" width="588" height="468" fill="url(#e522Dusk)"/>`;
  for (const [x, w, h, c] of [[70, 150, 300, "#5A4E7A"], [240, 170, 380, "#4A4270"], [430, 140, 260, "#5E5482"], [590, 70, 330, "#4E4676"]]) { const y0 = 604 - h;
    s += `<rect x="${x}" y="${y0}" width="${w}" height="${h}" fill="${c}"/>`; for (let r = 0; r < Math.floor(h / 40); r++) for (let j = 0; j < Math.floor((w - 16) / 30); j++) if (hash(x + r * 7, j) > .45) s += `<rect x="${x + 10 + j * 30}" y="${y0 + 16 + r * 40}" width="16" height="14" fill="#FFD77A" opacity="${n2(.7 + .3 * hash(r, j + x))}"/>`; }
  s += `<path d="M360 136 V604 M66 370 H654" stroke="#FFFDF6" stroke-width="14"/><rect x="30" y="626" width="660" height="22" rx="6" fill="#FFFDF6" stroke="#B89A72" stroke-width="4"/>`;
  // a picture on the wall, a wall clock
  s += `<rect x="820" y="200" width="300" height="210" rx="8" fill="#FFFDF6" stroke="#8A6A44" stroke-width="10"/><rect x="842" y="222" width="256" height="166" fill="#BFE3F2"/><path d="M842 388 L920 300 L980 350 L1040 280 L1098 388Z" fill="#6FB866"/><circle cx="1050" cy="255" r="18" fill="#FFD34D"/>`;
  s += `<circle cx="1420" cy="250" r="70" fill="#FFFDF6" stroke="#8A6A44" stroke-width="8"/><path d="M1420 250 V200 M1420 250 L1456 268" stroke="${INK522}" stroke-width="7" stroke-linecap="round"/>`;
  // the floor and the skirting
  s += `<rect x="-200" y="${KIT522.floor}" width="2330" height="340" fill="url(#e522Floor)"/><rect x="-200" y="${KIT522.floor - 18}" width="2330" height="22" fill="#FFF4E4" stroke="#C8A57E" stroke-width="3"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M-200 ${KIT522.floor + 30 + i * 30} H2130" stroke="#8A5A30" stroke-width="2" opacity=".35"/>`;
  // the floor lamp at the right (on): a warm pool of light on the wall
  s += `<circle cx="1880" cy="360" r="300" fill="url(#e522Lamp)"/><path d="M1880 ${KIT522.floor + 10} V420" stroke="#5A4A3A" stroke-width="12"/><ellipse cx="1880" cy="${KIT522.floor + 14}" rx="70" ry="14" fill="#5A4A3A"/>`
    + `<path d="M1800 420 L1830 300 H1930 L1960 420Z" fill="#FFF0C8" stroke="#B89A72" stroke-width="5" stroke-linejoin="round"/>`;
  // a low cabinet at the right
  s += `<rect x="1400" y="620" width="380" height="${KIT522.floor - 620}" rx="10" fill="#B07A48" stroke="#7E5230" stroke-width="6"/><path d="M1590 640 V${KIT522.floor - 20}" stroke="#7E5230" stroke-width="5"/><circle cx="1570" cy="740" r="8" fill="#E8D2A8"/><circle cx="1610" cy="740" r="8" fill="#E8D2A8"/>`
    + `<path d="M1470 620 q-10 -70 30 -120 M1500 620 q0 -90 40 -110 M1520 620 q20 -60 60 -80" stroke="#3E8A34" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="1460" y="580" width="90" height="44" rx="10" fill="#E07A5A"/>`;
  // the low coffee table: the emergency kit box on it, two spare bulbs beside it
  const [tx, ty] = KIT522.table;
  s += `<ellipse cx="${tx}" cy="${KIT522.floor + 36}" rx="340" ry="22" fill="${INK522}" opacity=".18"/><path d="M${tx - 280} ${ty + 20} V${KIT522.floor + 30} M${tx + 280} ${ty + 20} V${KIT522.floor + 30}" stroke="#7E5230" stroke-width="22" stroke-linecap="round"/>`
    + `<rect x="${tx - 330}" y="${ty - 4}" width="660" height="34" rx="12" fill="#C58E54" stroke="#7E5230" stroke-width="6"/>`;
  s += TF(KIT522.box[0], ty, 1, emergencyKit522(.9)) + TF(KIT522.bulbs[0], ty, 1.25, spareBulb522(1)) + TF(KIT522.bulbs[0] + 70, ty, 1.25, spareBulb522(1));
  return s; };

/* ================================================================ the torch ================================================================ */
function torch522(t, o = {}) { const gp = clamp(o.gap || 0), on = clamp(o.on || 0), g = 18 * gp, cid = id522("tc");
  let s = `<ellipse cx="0" cy="44" rx="150" ry="10" fill="${INK522}" opacity="${o.shadow === false ? 0 : .18}"/>`;
  if (on > .02) s += OP(on * (.88 + .12 * Math.sin(t * 5.3)), `<path d="M150 -50 L620 -230 L620 230 L150 50Z" fill="url(#e522Beam)"/>`);   /* fix 12 Dec: the beam shimmers */
  // the metal thread showing in the gap (a loose cap)
  if (gp > .02) s += `<rect x="${n2(-124 - g)}" y="-24" width="${n2(g + 8)}" height="48" fill="#3A3A44"/>` + [0, 1, 2].map((i) => `<path d="M${n2(-122 - g * (i + .5) / 3)} -24 l-4 48" stroke="#C9D2DC" stroke-width="3"/>`).join("");
  // the body (blue plastic, grip ridges), the switch button
  s += `<rect x="-120" y="-34" width="214" height="68" rx="12" fill="#2F6FD6" stroke="${INK522}" stroke-width="6"/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M${-96 + i * 18} -26 V26" stroke="#1E4CA8" stroke-width="5" stroke-linecap="round"/>`).join("")
    + `<rect x="10" y="-48" width="40" height="18" rx="6" fill="#E8304A" stroke="${INK522}" stroke-width="5"/>`;
  // the head (silver), the lens
  s += `<path d="M90 -36 L150 -58 V58 L90 36Z" fill="url(#e522Steel)" stroke="${INK522}" stroke-width="6" stroke-linejoin="round"/>`
    + `<ellipse cx="152" cy="0" rx="12" ry="56" fill="${on > .02 ? "#FFF6B0" : "#CFE0EE"}" stroke="${INK522}" stroke-width="5"/>` + (on > .02 ? glowAt522(156, 0, 110, on) : "");
  // the tail cap (dark blue), loose: moved out by the gap and tipped a little
  s += `<g transform="translate(${n2(-g)} 0) rotate(${n2(-5 * gp)} -136 0)"><rect x="-156" y="-36" width="40" height="72" rx="10" fill="#1E3E86" stroke="${INK522}" stroke-width="6"/><path d="M-146 -22 V22 M-134 -22 V22" stroke="#3A62B8" stroke-width="4"/></g>`;
  if (o.twist) { const u = o.twist; s += OP(Math.sin(Math.PI * clamp(u)), `<path d="M-170 -60 a40 40 0 0 1 40 -16 M-178 64 a40 40 0 0 0 40 16" stroke="${INK522}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-130 -76 l-4 14 l14 -4 M-138 80 l-4 -14 l14 4" stroke="${INK522}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); }
  return s; }
// in Momo's sitting painting: across her crossed arms (the painting's pixels), her top paw over the body. o.gap/o.on/o.twist are functions of t
const TORCHAT522 = [618, 372];
function heldTorch522(o = {}) { const f = (v, t) => typeof v === "function" ? v(t) : (v || 0);
  return (name, t) => { if (!/^momo_sit_/.test(name)) return ""; const [x, y] = TORCHAT522;
    return TF(x, y, .9, torch522(t, { gap: f(o.gap, t), on: f(o.on, t), twist: f(o.twist, t), shadow: false }), -8)
      + `<ellipse cx="522" cy="372" rx="32" ry="24" fill="#FBEAD3" stroke="#3A2A2A" stroke-width="4"/><path d="M506 362 v16 M520 360 v18 M534 362 v16" stroke="#C9A98A" stroke-width="3" stroke-linecap="round"/>`; }; }

/* ================================================================ bulbs ================================================================ */
function spareBulb522(k = 1, o = {}) { const lit = o.lit || 0;
  return `<g transform="scale(${k})"><path d="M-14 -28 Q-30 -40 -30 -58 A30 30 0 1 1 30 -58 Q30 -40 14 -28Z" fill="${lit ? "#FFF6B0" : "#EAF4FB"}" stroke="${INK522}" stroke-width="4" opacity=".95"/>`
    + `<path d="M-6 -30 V-56 M6 -30 V-56" stroke="#8A949E" stroke-width="2.5"/><path d="M-6 -56 q3 -6 6 0 q3 6 6 0" stroke="${lit ? "#FFB13B" : "#5A6470"}" stroke-width="3" fill="none"/><path d="M-18 -66 q-4 -12 6 -18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`
    + `<rect x="-15" y="-30" width="30" height="22" rx="3" fill="url(#e522Steel)" stroke="${INK522}" stroke-width="3.5"/><path d="M-15 -23 H15 M-15 -16 H15" stroke="#7A848E" stroke-width="2"/>`
    + `<path d="M-9 -8 H9 L5 0 H-5Z" fill="#D9A441" stroke="${INK522}" stroke-width="3"/>${lit ? glowAt522(0, -58, 70, lit) : ""}</g>`; }
// the cut-away bulb: glass centre (0,-500) r 250; the neck to the casing; casing y -260..-80; a dark band -80..-48; the metal tip -48..0
const BULBP522 = {
  tip: "M-60 -52 H60 V-14 Q60 6 40 6 H-40 Q-60 6 -60 -14Z",
  casing: "M-140 -270 H140 V-84 H-140Z",
  // fix 12 Dec: the trace follows the real path: up the tip's support wire, along the coil (its centre line), down the casing's support
  fil: "M0 -40 V-300 Q0 -340 40 -380 L96 -530 " + [...Array(21)].map((_, i) => { const u = 1 - i / 20; return "L" + n2(lerp(-96, 96, u)) + " " + n2(-470 - 60 * u - 30 * Math.sin(u * Math.PI)); }).join(" ") + " L-70 -270",
  glass: "M-120 -270 Q-130 -330 -200 -400 A250 250 0 1 1 200 -400 Q130 -330 120 -270Z" };
function bulbCut522(t, o = {}) { const lit = clamp(o.lit || 0), w = clamp(o.wires || 0); let s = "";
  if (lit > .02) s += glowAt522(0, -500, 420, lit * (.86 + .14 * Math.sin(t * 6.2)));   /* fix 12 Dec: a soft glow pulse */
  s += `<path d="${BULBP522.glass}" fill="${lit > .3 ? "#FFF8D0" : "#EAF4FB"}" fill-opacity=".85" stroke="${INK522}" stroke-width="9"/><path d="M-170 -560 q-20 -80 50 -140" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".8"/>`;
  // the two support wires: one from the casing, one up from the tip through the middle; the filament (a fine coil) between their tops
  s += `<path d="M-70 -270 L-96 -470" stroke="#8A949E" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M0 -40 V-300 Q0 -340 40 -380 L96 -530" stroke="#8A949E" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  let coil = ""; for (let i = 0; i <= 40; i++) { const u = i / 40, x = lerp(-96, 96, u), yb = -470 - 60 * u + 30 * Math.sin(u * Math.PI) * -1, y = yb + 14 * Math.sin(u * Math.PI * 16); coil += (i ? "L" : "M") + n2(x) + " " + n2(y); }
  s += `<path d="${coil}" stroke="${lit > .2 ? "#FFB13B" : "#5A6470"}" stroke-width="6" fill="none" stroke-linejoin="round"/>` + (lit > .2 ? `<path d="${coil}" stroke="#FFF6B0" stroke-width="2.5" fill="none" opacity="${n2(lit * (.7 + .3 * Math.sin(t * 11)))}"/>` : "");
  // the metal casing with its screw threads, the dark band, the metal tip
  s += `<path d="${BULBP522.casing}" fill="url(#e522Steel)" stroke="${INK522}" stroke-width="8"/>` + [0, 1, 2, 3].map((i) => `<path d="M-140 ${-246 + i * 44} Q0 ${-226 + i * 44} 140 ${-252 + i * 44}" stroke="#6A747E" stroke-width="6" fill="none"/>`).join("")
    + `<path d="M-110 -84 H110 L80 -50 H-80Z" fill="#2E2E36" stroke="${INK522}" stroke-width="7" stroke-linejoin="round"/><path d="${BULBP522.tip}" fill="#D9A441" stroke="${INK522}" stroke-width="7"/>`;
  // fix 12 Dec: the tip's support wire drawn in front of the (cut-away) casing, so it visibly runs down to the metal tip
  s += `<path d="M0 -34 V-272" stroke="${INK522}" stroke-width="14" stroke-linecap="round"/><path d="M0 -34 V-272" stroke="#8A949E" stroke-width="8" stroke-linecap="round"/>`;
  // wires to the two contacts: red to the casing (from the left), black to the tip (from below)
  if (w > .02) { const ex = lerp(-620, -140, eo(w)), ey = lerp(260, 6, eo(w));
    s += `<path d="M-700 -170 H${n2(ex - 40)}" stroke="${INK522}" stroke-width="30" stroke-linecap="round"/><path d="M-700 -170 H${n2(ex - 40)}" stroke="#E8304A" stroke-width="20" stroke-linecap="round"/>` + TF(ex - 30, -170, 1.4, croc522("#E8304A"), 180)
      + `<path d="M0 360 V${n2(ey + 40)}" stroke="${INK522}" stroke-width="30" stroke-linecap="round"/><path d="M0 360 V${n2(ey + 40)}" stroke="#2E2E36" stroke-width="20" stroke-linecap="round"/>` + TF(0, ey + 30, 1.4, croc522("#2E2E36"), 90); }
  return s; }

/* ================================================================ the battery, the clips, the switch ================================================================ */
const BATT522 = { plus: [206, 0], minus: [-206, 0] };
function battery522(o = {}) { const lt = o.lt || 0;
  return (lt > .02 ? `<rect x="-232" y="-104" width="464" height="208" rx="40" fill="${P.sun}" opacity="${n2(.5 * lt)}"/>` : "")
    + `<rect x="-206" y="-80" width="412" height="160" rx="18" fill="#2E2E36" stroke="${INK522}" stroke-width="6"/><rect x="-200" y="-30" width="14" height="60" fill="#C9D2DC" stroke="${INK522}" stroke-width="3"/><rect x="186" y="-30" width="14" height="60" fill="#C9D2DC" stroke="${INK522}" stroke-width="3"/>`
    + `<rect x="-176" y="-66" width="322" height="132" rx="16" fill="url(#e522Cell)" stroke="${INK522}" stroke-width="6"/><rect x="96" y="-66" width="50" height="132" fill="#C9D2DC" stroke="${INK522}" stroke-width="6"/><rect x="146" y="-24" width="30" height="48" rx="7" fill="#DDE3EA" stroke="${INK522}" stroke-width="5"/>`
    + `<rect x="-182" y="-66" width="10" height="132" fill="#C9D2DC" stroke="${INK522}" stroke-width="4"/>`
    + T(60, 26, "+", 76, "#fff", { x: `stroke="${INK522}" stroke-width="6" paint-order="stroke"` }) + T(-130, 22, "−", 76, "#fff", { x: `stroke="${INK522}" stroke-width="6" paint-order="stroke"` }); }
const croc522 = (col = "#E8304A") => `<path d="M0 -6 L46 -16 L86 -16 Q96 -16 96 -4 V4 Q96 16 86 16 L46 16 L0 6Z" fill="${col}" stroke="${INK522}" stroke-width="5" stroke-linejoin="round"/><path d="M4 -4 l6 4 l6 -4 l6 4 l6 -4 l6 4" stroke="#C9D2DC" stroke-width="3" fill="none"/><path d="M56 -16 V16" stroke="${INK522}" stroke-width="4" opacity=".5"/>`;
// the lever switch: the pivot post at (-96, -26), the contact clip at (96, -26); the lever 200 long; open lifts it by 38 degrees
const SW522 = { a: [-96, -26], b: [96, -26] };
function switch522(t, o = {}) { const op = clamp(o.open || 0), an = -38 * op, lt = o.lt || 0, [px, py] = SW522.a, ex = px + 200 * Math.cos(an * R522), ey = py + 200 * Math.sin(an * R522);
  return (lt > .02 ? `<rect x="-170" y="-150" width="340" height="190" rx="30" fill="${P.sun}" opacity="${n2(.5 * lt)}"/>` : "")
    + `<rect x="-150" y="-14" width="300" height="40" rx="10" fill="#E8E2D2" stroke="${INK522}" stroke-width="6"/>`
    + `<path d="M84 -14 V-46 M108 -14 V-46" stroke="#9AA6B0" stroke-width="10" stroke-linecap="round"/><rect x="${px - 14}" y="-46" width="28" height="34" rx="6" fill="#9AA6B0" stroke="${INK522}" stroke-width="5"/>`
    + `<path d="M${px} ${py} L${n2(ex)} ${n2(ey)}" stroke="${INK522}" stroke-width="22" stroke-linecap="round"/><path d="M${px} ${py} L${n2(ex)} ${n2(ey)}" stroke="#C9D2DC" stroke-width="13" stroke-linecap="round"/>`
    + `<g transform="translate(${n2(lerp(px, ex, .86))} ${n2(lerp(py, ey, .86))}) rotate(${n2(an)})"><rect x="-6" y="-46" width="30" height="46" rx="10" fill="#E8304A" stroke="${INK522}" stroke-width="5"/></g>`
    + `<circle cx="${px}" cy="${py}" r="12" fill="#5A6470" stroke="${INK522}" stroke-width="4"/>`; }

/* ================================================================ the circuit on a board ================================================================ */
// the board 1120 x 660; the battery at (0, 210); the bulb in its holder at (-300, -150); the lever switch at (300, -150); one loop of wire
const CIRC522 = { bat: [0, 210], bulb: [-300, -150], sw: [300, -150] };
const holder522 = (k = 1) => `<g transform="scale(${k})"><rect x="-80" y="-10" width="160" height="40" rx="10" fill="#E8E2D2" stroke="${INK522}" stroke-width="5"/><rect x="-34" y="-40" width="68" height="34" rx="6" fill="#5A6470" stroke="${INK522}" stroke-width="5"/>`
  + `<circle cx="-60" cy="10" r="9" fill="#C9D2DC" stroke="${INK522}" stroke-width="3"/><circle cx="60" cy="10" r="9" fill="#C9D2DC" stroke="${INK522}" stroke-width="3"/></g>`;
// the loop as polylines, from + round to -: + -> right side -> the switch's contact (b) -> through the lever -> its pivot (a) -> the bulb
// holder's right screw -> through the bulb -> its left screw -> left side -> -
function circPath522(o = {}) { const [bx, by] = CIRC522.bat, [sx, sy] = CIRC522.sw, [hx, hy] = CIRC522.bulb, lift = clamp(o.lift || 0);
  const P = [bx + 206, by], S_b = [sx + 96, sy - 26], S_a = [sx - 96, sy - 26], H_r = [hx + 60, hy + 10], H_l = [hx - 60, hy + 10], M = [bx - 206, by];
  return { w1: [P, [470, by], [470, sy - 26], [S_b[0] + 60, sy - 26], S_b], w2: [S_a, [S_a[0] - 60, sy - 26], [S_a[0] - 60, hy + 70], [H_r[0] + 40, hy + 70], [H_r[0], hy + 10 + 40 * 0]], w3: [H_l, [H_l[0] - 40, hy + 70], [-470, hy + 70], [-470, by], M],
    loop: [P, [470, by], [470, sy - 26], S_b, S_a, [S_a[0] - 60, sy - 26], [S_a[0] - 60, hy + 70], [H_r[0] + 40, hy + 70], H_r, ...bulbRoute522(hx, hy - 38, 2), H_l, [H_l[0] - 40, hy + 70], [-470, hy + 70], [-470, by], M], lift }; }
// fix 12 Dec: the way through a spareBulb522 drawn at (cx, cy) scale k: in at the casing's side, up one support wire, along the filament,
// down the other support, out at the metal tip (never straight across the holder)
const bulbRoute522 = (cx, cy, k) => [[15, -19], [6, -30], [6, -56], [-6, -56], [-6, -30], [0, -10], [0, 0]].map(([x, y]) => [cx + x * k, cy + y * k]);
const wire522 = (P, col, dy = 0) => `<path d="${pl522(P.map(([x, y], i) => [x, y + (i === P.length - 1 ? dy : 0)]))}" stroke="${INK522}" stroke-width="22" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${pl522(P.map(([x, y], i) => [x, y + (i === P.length - 1 ? dy : 0)]))}" stroke="${col}" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
function benchCircuit522(t, o = {}) { const C = circPath522(o), sw = clamp(o.sw || 0), lift = C.lift, closed = sw < .02 && lift < .02, flow = o.flow === undefined ? (closed ? 1 : 0) : o.flow, lit = o.lit === undefined ? (closed ? 1 : 0) : o.lit, lt = o.lt || {};
  let s = o.board === false ? "" : `<g filter="url(#drop)"><rect x="-560" y="-330" width="1120" height="660" rx="30" fill="url(#e522Board)"/></g><rect x="-560" y="-330" width="1120" height="660" rx="30" fill="none" stroke="#A8783E" stroke-width="6"/>`
    + [0, 1, 2, 3].map((i) => `<path d="M-540 ${-250 + i * 160} H540" stroke="#B88A50" stroke-width="3" opacity=".4"/>`).join("");
  const [hx, hy] = CIRC522.bulb, [sx, sy] = CIRC522.sw, [bx, by] = CIRC522.bat;
  if ((lt.wire || 0) > .02) s += `<path d="${pl522(C.loop)}" stroke="${P.sun}" stroke-width="46" fill="none" stroke-linejoin="round" opacity="${n2(.55 * lt.wire)}"/>`;
  if ((lt.bulb || 0) > .02) s += `<circle cx="${hx}" cy="${hy - 60}" r="120" fill="${P.sun}" opacity="${n2(.45 * lt.bulb)}"/>`;
  s += TF(hx, hy, 1, holder522(1));   /* fix 12 Dec: the holder under the leads, so each lead visibly ends at its screw */
  s += wire522(C.w1, "#E8304A") + wire522(C.w3, "#2E2E36");
  // the wire to the bulb holder's right screw: its clip lifted off (a gap) by o.lift
  const H_r = C.w2[C.w2.length - 1], liftY = -80 * eo(lift), liftX = 34 * eo(lift), an = lerp(56, 30, eo(lift)), jx = H_r[0] + liftX, jy = H_r[1] + liftY;
  s += wire522(C.w2.slice(0, -1).concat([[jx + 77 * Math.cos(an * R522), jy + 77 * Math.sin(an * R522)]]), "#F2A23A");
  s += TF(jx, jy, .8, croc522("#F2A23A"), an);
  // clips at the battery, the holder's left screw and the switch
  s += TF(C.w1[0][0] + 6, by, .8, croc522("#E8304A"), 0) + TF(C.w3[4][0] - 6, by, .8, croc522("#2E2E36"), 180) + TF(C.w3[0][0], hy + 10, .8, croc522("#2E2E36"), 124)
    + TF(sx + 96 + 8, sy - 26, .8, croc522("#E8304A"), 0) + TF(sx - 96 - 8, sy - 26, .8, croc522("#F2A23A"), 180);
  s += TF(bx, by, .98, battery522({ lt: lt.battery || 0 })) + TF(sx, sy, 1, switch522(t, { open: sw, lt: lt.switch || 0 }));
  s += TF(hx, hy - 38, 2.0, spareBulb522(1, { lit }));
  if (lit > .02) s += glowAt522(hx, hy - 154, 220, lit * (.85 + .1 * Math.sin(t * 9)));
  s += dashes522(t, C.loop, { a: flow * (closed ? 1 : 0), v: o.v || 150 });
  return s; }

/* ================================================================ the desk lamp ================================================================ */
function deskLamp522(t, o = {}) { const lit = clamp(o.lit || 0); let s = "";
  if (lit > .02) s += OP(lit, `<path d="M150 -420 L-60 0 H420Z" fill="url(#e522Lamp)" opacity=".8"/>`);
  s += `<ellipse cx="0" cy="4" rx="200" ry="14" fill="${INK522}" opacity=".2"/><rect x="-180" y="-70" width="360" height="70" rx="22" fill="#F4F1E8" stroke="${INK522}" stroke-width="7"/>`
    + `<rect x="-140" y="-56" width="150" height="40" rx="8" fill="none" stroke="#B8B0A0" stroke-width="4"/><path d="M-130 -36 H0" stroke="#B8B0A0" stroke-width="3" stroke-dasharray="8 8"/>`
    + `<rect x="50" y="-54" width="90" height="34" rx="17" fill="#2E2E36" stroke="${INK522}" stroke-width="4"/><circle cx="118" cy="-37" r="13" fill="#3FBF5A" stroke="${INK522}" stroke-width="3"/>` + T(95, -78, "ON", 26, "#2E7A28")
    + `<path d="M-40 -70 L-20 -400 Q-10 -470 80 -470 L150 -460" stroke="${INK522}" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-40 -70 L-20 -400 Q-10 -470 80 -470 L150 -460" stroke="#F4F1E8" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<circle cx="-20" cy="-400" r="16" fill="#C9D2DC" stroke="${INK522}" stroke-width="5"/>`;
  s += `<path d="M70 -470 L230 -470 L280 -370 H20Z" fill="#2FA88C" stroke="${INK522}" stroke-width="7" stroke-linejoin="round"/>` + TF(150, -362, 1.1, `<g transform="rotate(180)">${spareBulb522(1, { lit })}</g>`)
    + (lit > .02 ? glowAt522(150, -300, 170, lit) : "");
  if (o.loose) s += `<path d="M196 -380 q20 18 6 40" stroke="${INK522}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M196 -380 q20 18 6 40" stroke="#E8304A" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  return s; }
// the bulb holder close: the shade's rim above, the holder (a grey cylinder) with two screws; the black wire fixed at the left screw; the red
// wire's bare copper end loose, hanging beside the right screw (a gap) until o.push brings it home; the bulb below lit when it is home
const HOLDER522 = { gap: [150, -70], screwR: [118, -96], screwL: [-118, -96] };
function lampHolder522(t, o = {}) { const p = eio(clamp(o.push || 0)), lit = clamp(o.lit || 0); let s = "";
  s += `<path d="M-520 -420 L520 -420 L620 -260 H-620Z" fill="#2FA88C" stroke="${INK522}" stroke-width="10" stroke-linejoin="round"/>`;
  if (lit > .02) s += glowAt522(0, 110, 520, lit * (.88 + .12 * Math.sin(t * 6.2)));
  // fix 12 Dec: the bulb SEATED in the holder (its cap inside, the glass just below the rim); it used to hang 50 px below it
  const BY = -136; s += TF(0, BY, 4.2, `<g transform="rotate(180)">${spareBulb522(1, { lit })}</g>`);
  if (o.flow) s += dashes522(t, [[118, -96], ...bulbRoute522(0, BY, -4.2), [-118, -96]], { a: o.flow, v: 120 });
  s += `<rect x="-150" y="-260" width="300" height="250" rx="24" fill="#8A949E" stroke="${INK522}" stroke-width="9"/><path d="M-150 -200 H150 M-150 -140 H150" stroke="#6A747E" stroke-width="6"/>`
    + `<circle cx="${HOLDER522.screwL[0]}" cy="${HOLDER522.screwL[1]}" r="20" fill="#D9A441" stroke="${INK522}" stroke-width="5"/><circle cx="${HOLDER522.screwR[0]}" cy="${HOLDER522.screwR[1]}" r="20" fill="#D9A441" stroke="${INK522}" stroke-width="5"/>`;
  const wb = [[-118, -96], [-230, -96], [-300, -340], [-300, -520]];
  s += wire522(wb, "#2E2E36");
  const end = [lerp(232, 118, p), lerp(30, -96, p)], wr = [[340, -520], [340, -300], [lerp(300, 200, p), lerp(-60, -96, p)], end];
  s += `<path d="${pl522(wr)}" stroke="${INK522}" stroke-width="24" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${pl522(wr)}" stroke="#E8304A" stroke-width="15" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
    + `<path d="M${n2(wr[2][0])} ${n2(wr[2][1])} L${n2(end[0])} ${n2(end[1])}" stroke="#D98A4A" stroke-width="10" stroke-linecap="round"/>`;
  if (o.flow) s += dashes522(t, [[340, -520], [340, -300], [200, -96], [118, -96]], { a: o.flow, v: 120 }) + dashes522(t, [[-118, -96], [-230, -96], [-300, -340], [-300, -520]], { a: o.flow, v: 120 });   /* from + (red) round to - (black) */
  return s; }

/* ================================================================ the ride ================================================================ */
const dash522 = (r) => `<ellipse cx="0" cy="0" rx="${n2(r * 1.25)}" ry="${n2(r * .45)}" fill="url(#e522Glow)"/><rect x="${n2(-r)}" y="${n2(-r * .22)}" width="${n2(2 * r)}" height="${n2(r * .44)}" rx="${n2(r * .22)}" fill="#FFE14A" stroke="#B8860B" stroke-width="${n2(Math.max(3, r * .04))}"/><path d="M${n2(-r * .8)} ${n2(-r * .08)} H${n2(r * .5)}" stroke="#FFF8D6" stroke-width="${n2(r * .08)}" stroke-linecap="round"/>`;
// inside the copper of a wire: the copper banks above and below, glowing dashes streaming to the right (speeds by depth)
function rideWire522(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e522Copper)"/>`;
  for (let i = 0; i < 26; i++) { const y = lerp(60, 1020, hash(i, 221)), L = 160 + 260 * hash(i, 222), x = ((hash(i, 223) * 2600 + t * (500 + 500 * hash(i, 224))) % 2600) - 340;
    s += `<path d="M${n2(x)} ${n2(y)} h${n2(L)}" stroke="${hash(i, 225) > .5 ? "#FFD2A8" : "#8A4416"}" stroke-width="${n2(4 + 8 * hash(i, 226))}" stroke-linecap="round" opacity=".45"/>`; }
  for (let i = 0; i < 9; i++) { const k = .4 + .6 * hash(i, 231), y = lerp(140, 980, hash(i, 232)), x = ((hash(i, 233) * 2400 + t * 420 * k) % 2400) - 240; if (o.clear && Math.abs(y - o.clear[1]) < 240 && Math.abs(x - o.clear[0]) < 420) continue; s += TF(x, y, 1, dash522(70 * k)); }
  return s; }
// through the filament: dark glass all round, the coil across the frame glowing; dashes pour along it
function rideFil522(t, o = {}) { const g = o.glow === undefined ? 1 : o.glow; let s = `<rect width="1920" height="1080" fill="#3A2A1E"/><circle cx="960" cy="540" r="900" fill="url(#e522Glow)" opacity="${n2(.35 * g)}"/>`;
  const P = []; for (let i = 0; i <= 120; i++) { const u = i / 120, x = lerp(-100, 2020, u), y = 560 + 120 * Math.sin(u * Math.PI * 9) - 60 * Math.sin(u * Math.PI); P.push([x, y]); }
  s += `<path d="M120 1100 V700 M1800 1100 V600" stroke="#8A949E" stroke-width="26" stroke-linecap="round"/>`;
  s += `<path d="${pl522(P)}" stroke="#7A3A12" stroke-width="64" fill="none" stroke-linejoin="round"/><path d="${pl522(P)}" stroke="${g > .3 ? "#FFB13B" : "#8A949E"}" stroke-width="44" fill="none" stroke-linejoin="round"/>`
    + (g > .3 ? `<path d="${pl522(P)}" stroke="#FFF6B0" stroke-width="16" fill="none" stroke-linejoin="round" opacity="${n2(g)}"/>` : "");
  s += dashes522(t, P, { a: o.flow === undefined ? 1 : o.flow, sp: 150, v: 330, w: 20, len: 54 });
  return s; }

/* ================================================================ the card pictures ================================================================ */
// a small loop circuit (battery at the bottom, a bulb at the top) used by cards 2 and 3 and the badge; o.gap leaves a gap (top right)
// fix 12 Dec: the red wire ends at the side of the metal casing, the black wire comes up into the metal tip (they used to meet at the
// casing/tip seam, which read as a short); the flow goes in at the casing, through the filament and out at the tip
function miniLoop522(t, o = {}) { const lit = o.lit || 0, gp = o.gap ? 1 : 0, P1 = [[90, 150], [200, 150], [200, -142], gp ? [110, -142] : [32, -142]], P2 = [[0, -106], [0, -40], [-200, -40], [-200, 150], [-90, 150]];
  return wire522(P1, "#E8304A") + wire522(P2, "#2E2E36") + TF(0, 150, .45, battery522({})) + TF(0, -104, 2, spareBulb522(1, { lit })) + (lit ? glowAt522(0, -220, 140, lit * (.85 + .15 * Math.sin(t * 6.2))) : "")
    + (o.flow && !gp ? dashes522(t, [[90, 150], [200, 150], [200, -142], ...bulbRoute522(0, -104, 2), [0, -40], [-200, -40], [-200, 150], [-90, 150]], { a: 1, v: 90, sp: 60 }) : ""); }
function cardPic522(t, n) { const bgc = ["#E6F2FF", "#FFF4E6", "#F0F4E8", "#FDEDEF"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  if (n === 0) s += TF(-100, 150, 3.4, spareBulb522(1)) + TF(130, 20, 1, `<circle r="80" fill="${P.sun}" stroke="${INK522}" stroke-width="8"/>` + T(0, 34, "?", 104, INK522));
  if (n === 1) s += TF(-90, 170, 3.4, spareBulb522(1)) + `<path d="M-60 -50 Q20 -150 110 -40 V110" stroke="#E8304A" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M60 60 H180 L166 220 H74Z" fill="#CFE8FF" stroke="${INK522}" stroke-width="7" stroke-linejoin="round"/><path d="M68 120 H172" stroke="#7FB0E0" stroke-width="5"/>`
    + T(150, -150, "GLUG!", 46, INK522, { x: `stroke="#fff" stroke-width="8" paint-order="stroke"` });
  if (n === 2) { let d = "M-170 190"; for (let i = 0; i < 9; i++) d += ` q${i % 2 ? -60 : 60} -18 ${i % 2 ? -10 : 10} -38`; s += `<path d="M-170 190 C-300 120 -300 -200 -60 -200 C200 -200 280 -40 240 80 C200 200 60 220 40 150" stroke="${INK522}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-170 190 C-300 120 -300 -200 -60 -200 C200 -200 280 -40 240 80 C200 200 60 220 40 150" stroke="#E8304A" stroke-width="13" fill="none" stroke-linecap="round"/>`
    + [[-240, 0], [-110, -200], [120, -170], [250, 20]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34" fill="none" stroke="${INK522}" stroke-width="8"/><circle cx="${x}" cy="${y}" r="34" fill="none" stroke="#E8304A" stroke-width="4"/>`).join("")
    + TF(-50, 200, .4, battery522({})) + TF(-40, 40, 2.4, spareBulb522(1)); }
  if (n === 3) s += TF(0, 10, 1, miniLoop522(t, { gap: 1 })) + `<circle cx="70" cy="-142" r="66" fill="none" stroke="${TRACE_RED}" stroke-width="10"/>`;
  return s; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 1: "In an open circuit, electricity / flows up to the gap and turns back." The second row struck through
// in red; the green rewrite under it ("In an open circuit, no electricity / flows at all."); lines 2 and 3 slide down to make room
const NTS522 = 46, NX522 = -650;
function easelP522(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK522, z = NTS522) => `<text x="${n2(x)}" y="${y}" font-family="${FAM522}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = 130 * eo(clamp(fx * 4));
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${n2(y)}" width="1230" height="${n2(h)}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826, r2 = "flows up to the gap and turns back.", w2 = tw(r2, NTS522, 700, FAM522);
  s += band(0, y1, 150 + g) + num(1, y1 + 46) + row(NX522, y1 + 62, "In an open circuit, electricity") + row(NX522, y1 + 120, r2, st > .5 ? "#8E86A8" : INK522);
  if (st > .02) s += `<path d="M${NX522 - 8} ${y1 + 104} H${n2(NX522 - 8 + (w2 + 16) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "In an open circuit, no electricity", f2 = "flows at all.", fz = 42, w = tw(f1, fz, 700, FAM522), cid = id522("pfx"), u1 = clamp((fx - .2) * 1.8), u2 = clamp((fx - .75) / .25);
    s += `<clipPath id="${cid}a"><rect x="${NX522 - 40}" y="${y1 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX522 - 40}" y="${y1 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX522 + 4} ${y1 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX522 + 40}" y="${y1 + 184}" font-family="${FAM522}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX522 + 40}" y="${y1 + 242}" font-family="${FAM522}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  const y2 = y1 + 164 + g;
  s += `<path d="M-720 ${n2(y2 - 14)} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150) + num(2, y2 + 44) + row(NX522, y2 + 60, "A closed circuit has no gaps,") + row(NX522, y2 + 118, "so the bulb lights up.");
  const y3 = y2 + 164;
  s += `<path d="M-720 ${n2(y3 - 14)} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX522, y3 + 60, "A switch opens and closes") + row(NX522, y3 + 118, "a gap in a circuit.");
  // the doodles (right column): 1 a loop with a gap, two small arrows turning back at the gap (wiped away by the fix); 2 a lit loop; 3 a lever switch
  const bx = 560, wipe = clamp((fx - .1) / .4);
  s += `<g transform="translate(${bx} ${y1 + 76}) scale(.36)">${miniLoop522(t, { gap: 1 })}</g>`
    + OP(1 - wipe, `<g transform="translate(${bx + 50} ${y1 + 26})"><path d="M-60 -6 H-14 M-14 -6 l-12 -10 M-60 18 H-14 M-14 18 l-12 10" stroke="#C2410C" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-6 -16 q30 18 0 40" stroke="#C2410C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`);
  s += `<g transform="translate(${bx} ${n2(y2 + 74)}) scale(.36)">${miniLoop522(t, { lit: 1 })}</g>` + `<g transform="translate(${bx} ${n2(y3 + 96)}) scale(.5)">${switch522(t, { open: .8 })}</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK522}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${n2(-930 + Hh + 30)}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${n2(Hh)}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#E3EEFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ SAFE HANDS ================================================================ */
// a wall socket drawn plainly (a white plate, three holes, a rocker switch): never touched, never with a plug or a hand
const socket522 = () => `<rect x="-120" y="-120" width="240" height="240" rx="26" fill="#FBFBF8" stroke="${INK522}" stroke-width="8"/><rect x="-80" y="-60" width="22" height="50" rx="4" fill="${INK522}"/><rect x="58" y="-60" width="22" height="50" rx="4" fill="${INK522}"/><rect x="-14" y="20" width="28" height="56" rx="4" fill="${INK522}"/>`
  + `<rect x="56" y="-104" width="44" height="30" rx="6" fill="#E8E2D2" stroke="${INK522}" stroke-width="4"/>`;
const tick522 = (k = 1) => `<g transform="scale(${k})"><circle r="56" fill="#2E9A4E" stroke="${INK522}" stroke-width="7"/><path d="M-26 2 L-6 22 L28 -18" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const cross522 = (k = 1) => `<g transform="scale(${k})"><circle r="56" fill="#E1251B" stroke="${INK522}" stroke-width="7"/><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="#fff" stroke-width="14" stroke-linecap="round"/></g>`;
function safeBadge522(t, o = {}) { const a = o.a === undefined ? 1 : o.a, b = o.b === undefined ? 1 : o.b;
  let s = `<g filter="url(#drop)"><rect x="-700" y="-380" width="1400" height="760" rx="60" fill="#FFD60A"/></g><rect x="-700" y="-380" width="1400" height="760" rx="60" fill="none" stroke="${INK522}" stroke-width="12"/>`
    + `<g transform="translate(-470 -272)"><path d="M0 -64 L72 62 H-72Z" fill="#FFD60A" stroke="${INK522}" stroke-width="12" stroke-linejoin="round"/><path d="M0 -24 V22" stroke="${INK522}" stroke-width="14" stroke-linecap="round"/><circle cx="0" cy="44" r="8" fill="${INK522}"/></g>`
    + T(60, -236, "SAFE HANDS", 104, INK522, { ls: 6 });
  s += OP(a, `<rect x="-640" y="-150" width="600" height="480" rx="36" fill="#FFFDF6" stroke="${INK522}" stroke-width="6"/>` + TF(-340, 70, .78, miniLoop522(t, { lit: 1, flow: 1 })) + TF(-120, -70, .9, tick522(1)) + T(-340, 290, "BATTERIES ONLY", 46, "#1F6A36", { ls: 2 }));
  s += OP(b, `<rect x="40" y="-150" width="600" height="480" rx="36" fill="#FFFDF6" stroke="${INK522}" stroke-width="6"/>` + TF(340, 60, 1, socket522()) + TF(560, -70, .9, cross522(1)) + T(340, 290, "NEVER TOUCH", 50, "#B5161B", { ls: 2 }));
  return s; }
const glass522 = (k = 1, t = 0) => { const w = 5 * Math.sin(t * 2.6), v = 4 * Math.sin(t * 3.4 + 1);   /* fix 12 Dec: the water ripples */
  return `<g transform="scale(${k})"><ellipse cx="0" cy="4" rx="80" ry="12" fill="${INK522}" opacity=".2"/><path d="M-70 -230 L-56 0 H56 L70 -230Z" fill="#E8F4FF" fill-opacity=".7" stroke="${INK522}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M-64 -150 Q-32 ${n2(-150 + w)} 0 -150 Q32 ${n2(-150 - v)} 64 -150 L56 0 H-56Z" fill="#7FC2F0" opacity=".8"/><path d="M-64 -150 Q-32 ${n2(-150 + w)} 0 -150 Q32 ${n2(-150 - v)} 64 -150" stroke="#4A9AD8" stroke-width="5" fill="none"/><path d="M-44 -210 L-36 -40" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".7"/></g>`; };
