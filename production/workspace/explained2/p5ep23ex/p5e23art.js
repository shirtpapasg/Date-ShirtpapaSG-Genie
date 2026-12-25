// p5e23art.js: P5 EP23 Explained "Electrical Conductors and Insulators: Metal, Rubber | Which Spoon Lights the Bulb? | P5 EP23"
// (10 Dec 2026): the code art of the episode (no new paintings). Loaded where p5e21art.js was (after p5e20art.js); reuses EP22 (P4)'s AA
// battery in its holder (battery22d, ep22dare.js), P5 EP14's Help Desk (desk514: deskV3 with a plain SCIENCE HELP DESK sign) and EP19's ink.
// Every top-level name ends in 523 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   tester523      THE CIRCUIT TESTER (origin its middle, about 1060 x 760 at k 1): an AA battery in its holder (+ and - marked), a bulb in
//                  a holder, red and black insulated wires, and two crocodile clips facing each other across a TEST GAP (GAP523). o.obj puts a
//                  test object in the gap (the clips move in to grip its two ends); o.lit lights the bulb; o.flow > 0 runs gold flow dashes
//                  round the loop (ONLY when the object is a metal: the circuit is closed); o.still freezes the dashes where they are and
//                  greys them (the plastic spoon swapped in: the flow stops everywhere at once, never dashes bouncing back from the gap);
//                  o.hi = { batt, bulb, wires, gap } lights a part (the ZOOM IN!'s one part at a time)
//   OBJ523         the test objects, each true to its material (origin its middle, lying flat, L = its length between the clips):
//                  steel spoon (silver), plastic spoon (orange), aluminium foil (crinkled), rubber eraser, wooden ice-cream stick (plain
//                  wood: no pencil, no pencil lead anywhere), copper wire, iron nail, steel paper clip, rubber band, cloth strip, glass
//                  marble (shiny, an electrical insulator). metal: 1 for the metals (they light the bulb)
//   tray523        a sorting tray with objects lying in it
//   spoonTray523   the school canteen tray with a steel spoon and a plastic spoon
//   wireEnd523     a real wire, cut: copper strands inside, a blue plastic coating outside (unplugged, on a table); WIRE523 the trace paths
//   charger523     an unplugged phone charger: a white plastic plug (three pins) and its black rubber-coated cable, lying on a table
//   socket523      a wall socket (a switch, three holes), drawn calmly; nobody touches it
//   safeBadge523   the yellow ⚠ SAFE HANDS badge
//   cup523         a clear cup of water
//   cardPic523     the card pictures: 1 ALUMINIUM FOIL, 2 RUBBER ERASER, 3 WOODEN ICE-CREAM STICK; 0 the ring's (the dark bulb and a "?")
//   easelM523      Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "A shiny object is always an electrical
//                  conductor." (o.strike: red through "A shiny object is always"; o.fix: the green rewrite "A metal object is an electrical
//                  conductor." under it; the doodle's bulb goes dark)
//   micro523       the ride's micro world inside the wire (a deep blue glow, copper walls far off, specks drifting)
//   spoonBridge523 the steel spoon seen from inside the ride: a long silver bridge between two giant clip jaws, flow dashes along it
//   dash523        one glowing gold flow dash (the riders' raft)
// THE SCIENCE IN THE PICTURES (P5 vocabulary, README EP22-EP28): a circuit tester is a battery, a bulb and wires with a gap between two clips;
// an object in the gap that lets electricity flow through it closes the circuit and the bulb lights. Metals (steel, copper, iron, aluminium)
// light it: electrical conductors. Plastic, rubber, wood, cloth (fabric) and glass leave it dark: electrical insulators. Shine is no test
// (the glass marble is shiny and stays dark). A wire: copper inside (an electrical conductor), a plastic coating outside (an electrical
// insulator). The flow dashes run only in a closed circuit and stop everywhere at once when the gap holds an insulator. Batteries + and -
// marked. No electrons, no voltage, no "energy"; no sparks or flames; the socket is drawn calmly and never touched.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e523Steel", [[0, "#FFFFFF"], [.35, "#D6DDE6"], [.7, "#9AA6B4"], [1, "#6E7A88"]]) + lg("e523Foil", [[0, "#F4F7FA"], [.5, "#C3CBD4"], [1, "#8D98A6"]])
  + lg("e523Wood", [[0, "#F2D7A6"], [1, "#D9B27A"]]) + lg("e523Cu", [[0, "#F7B27A"], [.5, "#D9783A"], [1, "#9A4A1E"]])
  + lg("e523Coat", [[0, "#5AA8F0"], [.5, "#2F72C8"], [1, "#1E4E94"]]) + lg("e523Micro", [[0, "#0B1440"], [.5, "#14205A"], [1, "#0A0F2E"]])
  + rg("e523Glow", [[0, "#FFF6B8", 1], [.35, "#FFE066", .8], [1, "#FFB020", 0]]) + rg("e523Glass", [[0, "#FFFFFF", .9], [.6, "#DFF0FF", .55], [1, "#B8D8F2", .6]])
  + rg("e523Marble", [[0, "#E8F6FF"], [.55, "#6EC2F0"], [1, "#1E6AA8"]]))(window.XDEFSE4C);
const INK523 = INK519, FAM523 = "Atkinson Hyperlegible";
let _i523 = 0; const id523 = (p) => p + "523_" + (++_i523);
const pl523 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");

/* ================================================================ the test objects ================================================================ */
// each lies flat, origin its middle, length L between the clips' bites (the jaws grip about 26 px of each end)
const spoon523 = (fill, hi, edge) => `<path d="M-172 -9 Q-176 0 -172 9 L20 14 Q40 16 58 30 Q110 58 160 34 Q192 16 188 -6 Q182 -34 150 -44 Q100 -60 58 -30 Q40 -16 20 -14Z" fill="${fill}" stroke="${edge}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M-160 -3 L10 -6" stroke="${hi}" stroke-width="5" stroke-linecap="round" opacity=".8"/><ellipse cx="122" cy="-8" rx="46" ry="26" fill="${hi}" opacity=".35"/><path d="M84 -26 Q118 -42 156 -26" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`;
const OBJ523 = {
  steel: { L: 330, metal: 1, name: "STEEL SPOON", draw: () => spoon523("url(#e523Steel)", "#FFFFFF", "#5E6A78") },
  plastic: { L: 330, metal: 0, name: "PLASTIC SPOON", draw: () => spoon523("#FF8A2A", "#FFD1A0", "#B5520E") },
  foil: { L: 300, metal: 1, name: "ALUMINIUM FOIL", draw: () => { let s = `<path d="M-160 -34 L-120 -40 L-80 -30 L-40 -42 L0 -32 L40 -44 L80 -30 L120 -40 L160 -32 L158 34 L120 40 L80 30 L40 42 L0 32 L-40 44 L-80 30 L-120 40 L-160 34Z" fill="url(#e523Foil)" stroke="#6E7A88" stroke-width="5" stroke-linejoin="round"/>`;
    for (let i = 0; i < 8; i++) s += `<path d="M${-150 + i * 40} ${-30 + 6 * (i % 2)} L${-130 + i * 40} ${28 - 8 * (i % 2)}" stroke="${i % 2 ? "#FFFFFF" : "#9AA6B4"}" stroke-width="4" opacity=".8"/>`;
    return s + `<path d="M-140 -14 L-60 -22 L20 -10 L100 -20" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".9"/>`; } },
  eraser: { L: 230, metal: 0, name: "RUBBER ERASER", draw: () => `<rect x="-118" y="-46" width="236" height="92" rx="18" fill="#F7A6B8" stroke="#B5536A" stroke-width="6"/><rect x="-118" y="-46" width="236" height="30" rx="14" fill="#FFD1DC" opacity=".8"/><path d="M-100 30 H100" stroke="#D97A90" stroke-width="5" opacity=".7"/>` },
  stick: { L: 320, metal: 0, name: "WOODEN ICE-CREAM STICK", draw: () => `<rect x="-166" y="-26" width="332" height="52" rx="26" fill="url(#e523Wood)" stroke="#9A6A34" stroke-width="5"/>`
    + `<path d="M-130 -6 Q-40 -12 40 -4 T140 -8 M-120 10 Q-20 4 60 12 T150 8" stroke="#C28C4E" stroke-width="3" fill="none" opacity=".8"/>` },
  copper: { L: 300, metal: 1, name: "COPPER WIRE", draw: () => `<path d="M-160 6 Q-80 -22 0 0 T160 -6" stroke="#7A3A14" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-160 6 Q-80 -22 0 0 T160 -6" stroke="url(#e523Cu)" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M-150 0 Q-80 -24 0 -5" stroke="#FFD0A8" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>` },
  nail: { L: 290, metal: 1, name: "IRON NAIL", draw: () => `<rect x="-152" y="-30" width="18" height="60" rx="5" fill="#8A94A0" stroke="#4A525C" stroke-width="5"/><path d="M-136 -11 H120 L160 0 L120 11 H-136Z" fill="#9AA4B0" stroke="#4A525C" stroke-width="5" stroke-linejoin="round"/><path d="M-130 -4 H118" stroke="#D6DDE6" stroke-width="4"/>` },
  clip: { L: 220, metal: 1, name: "PAPER CLIP", draw: () => `<path d="M-60 22 H96 A22 22 0 0 0 96 -22 H-100 A26 26 0 0 0 -100 30 H70 A14 14 0 0 0 70 2 H-50" stroke="#4A525C" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-60 22 H96 A22 22 0 0 0 96 -22 H-100 A26 26 0 0 0 -100 30 H70 A14 14 0 0 0 70 2 H-50" stroke="#C9D2DC" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` },
  band: { L: 260, metal: 0, name: "RUBBER BAND", draw: () => `<path d="M-128 -12 Q0 -26 128 -12 Q140 0 128 12 Q0 26 -128 12 Q-140 0 -128 -12Z" fill="none" stroke="#7A2A1E" stroke-width="16"/><path d="M-128 -12 Q0 -26 128 -12 Q140 0 128 12 Q0 26 -128 12 Q-140 0 -128 -12Z" fill="none" stroke="#D9573A" stroke-width="9"/>` },
  cloth: { L: 300, metal: 0, name: "CLOTH STRIP", draw: () => { let s = `<path d="M-154 -36 H154 L160 -24 L152 -12 L160 0 L152 12 L160 24 L154 36 H-154 L-160 24 L-152 12 L-160 0 L-152 -12 L-160 -24Z" fill="#5A8ED6" stroke="#2E5490" stroke-width="5" stroke-linejoin="round"/>`;
    for (let i = 0; i < 7; i++) s += `<path d="M${-130 + i * 44} -34 V34" stroke="#FFFFFF" stroke-width="7" opacity=".45"/>`;
    return s + `<path d="M-154 -12 H154 M-154 12 H154" stroke="#FFFFFF" stroke-width="7" opacity=".45"/>`; } },
  marble: { L: 110, metal: 0, name: "GLASS MARBLE", draw: () => `<circle r="52" fill="url(#e523Marble)" stroke="#1E4E7A" stroke-width="5"/><path d="M-40 -6 C-20 26 20 -30 44 8" stroke="#FFD34D" stroke-width="9" fill="none" opacity=".75"/><ellipse cx="-20" cy="-26" rx="18" ry="11" fill="#FFFFFF" opacity=".95" transform="rotate(-30 -20 -26)"/><circle cx="24" cy="-32" r="6" fill="#FFFFFF"/>` },
};
const objPic523 = (key, k = 1, rot = 0) => TF(0, 0, k, OBJ523[key].draw(), rot);

/* ================================================================ the circuit tester ================================================================ */
const GAP523 = [200, 240];                           // the middle of the test gap (local)
const BATT523 = [-290, 252], BULB523 = [0, -228];      // the battery holder's bottom middle (k 1.2), the bulb holder's top middle
const TERM523 = { minus: [-426, 206], plus: [-154, 206], bl: [-62, -214], br: [62, -214] };
const tips523 = (key) => { const L = key ? OBJ523[key].L : 230, a = GAP523[0] - L / 2 + 26, b = GAP523[0] + L / 2 - 26; return [Math.max(-20, a), Math.min(340, b)]; };
// the loop from + round the circuit to - (fix 12 Dec: up the holder's right terminal, through the bulb (a support wire, the filament, the other
// support) and down to the left terminal, never straight across the holder base; and it ends at - instead of closing through the battery)
const BULBWAY523 = [[62, -214], [34, -240], [14, -268], [22, -346], [-22, -346], [-14, -268], [-34, -240], [-62, -214]];
const loopPts523 = (key) => { const [a, b] = tips523(key), y = GAP523[1]; return [TERM523.plus, [-80, 206], [-80, y], [a, y], [b, y], [470, y], [470, -214], ...BULBWAY523, [-500, -214], [-500, 206], TERM523.minus]; };
const loop523 = (key) => pl523(loopPts523(key));
// one crocodile clip, pointing right (origin = the jaws' tip): a rubber boot (red or black), steel jaws with teeth, slightly open
function croc523(col, open = .25) { const a = 8 + 22 * open;
  return `<path d="M-128 -20 Q-140 0 -128 20 L-56 22 Q-48 0 -56 -22Z" fill="${col}" stroke="${INK523}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M-58 -16 L0 ${-a * .35} L-4 ${-a * .35 - 10} L-60 -26Z" fill="#B8C2CE" stroke="#4A525C" stroke-width="4" stroke-linejoin="round"/>`
    + `<path d="M-58 16 L0 ${a * .35} L-4 ${a * .35 + 10} L-60 26Z" fill="#B8C2CE" stroke="#4A525C" stroke-width="4" stroke-linejoin="round"/>`
    + `<path d="M-50 ${-12} l8 6 l8 -6 l8 6 l8 -6 l8 6 M-50 12 l8 -6 l8 6 l8 -6 l8 6 l8 -6" stroke="#4A525C" stroke-width="3" fill="none"/>`; }
// the bulb in its holder (origin = the holder's top middle): lit 0..1
function bulb523(lit = 0) { const L = clamp(lit);
  let s = `<rect x="-86" y="0" width="172" height="40" rx="10" fill="#3A3A44" stroke="${INK523}" stroke-width="5"/><circle cx="-60" cy="14" r="9" fill="#C9CED4" stroke="#4A525C" stroke-width="3"/><circle cx="60" cy="14" r="9" fill="#C9CED4" stroke="#4A525C" stroke-width="3"/>`
    + `<rect x="-36" y="-40" width="72" height="42" rx="6" fill="#B8C2CE" stroke="#4A525C" stroke-width="4"/><path d="M-36 -30 H36 M-36 -19 H36 M-36 -8 H36" stroke="#7D8896" stroke-width="3"/>`;
  const tt = window._T || 0;   /* fix 12 Dec: a lit bulb glows with a soft pulse and its filament shimmers */
  if (L > .02) s = `<circle cx="0" cy="-124" r="${n2(150 + 40 * L + 10 * Math.sin(tt * 6.2))}" fill="url(#e523Glow)" opacity="${n2(L * (.88 + .12 * Math.sin(tt * 6.2)))}"/>` + s;
  s += `<path d="M-34 -40 Q-80 -80 -78 -128 Q-74 -196 0 -200 Q74 -196 78 -128 Q80 -80 34 -40Z" fill="${L > .02 ? `rgb(${n2(232 + 23 * L)},${n2(244 + 6 * L)},${n2(255 - 105 * L)})` : "url(#e523Glass)"}" stroke="#7FA8CC" stroke-width="5" opacity=".95"/>`
    + `<path d="M-14 -40 L-22 -118 M14 -40 L22 -118" stroke="#6E7A88" stroke-width="4"/>`
    + `<path d="M-22 -118 q5 -12 9 0 q5 -12 9 0 q5 -12 9 0 q5 -12 9 0 q5 -12 8 0" stroke="${L > .02 ? "#FFF6B8" : "#6E7A88"}" stroke-width="${L > .02 ? n2(5.5 + .8 * Math.sin(tt * 11)) : 4}" fill="none"/>`
    + `<path d="M-52 -150 Q-50 -182 -20 -186" stroke="#FFFFFF" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  return s; }
// a gentle highlight round a part (the ZOOM IN!'s lit part)
const hiBox523 = (x, y, w, h, a) => a > .02 ? `<rect x="${n2(x - w / 2)}" y="${n2(y - h / 2)}" width="${w}" height="${h}" rx="30" fill="${P.sun}" opacity="${n2(.35 * a)}"/>` : "";
function tester523(t, o = {}) { const lo = clamp(o.loose || 0), key = o.obj || null, [a, b] = tips523(key), y = GAP523[1], hi = o.hi || {}, lit = o.lit === undefined ? (key && OBJ523[key].metal ? 1 : 0) : o.lit;
  const wire = (pts, col) => (o.halo ? `<path d="${pl523(pts)}" stroke="#C9D3E6" stroke-width="32" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>` : "") + `<path d="${pl523(pts)}" stroke="${INK523}" stroke-width="20" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${pl523(pts)}" stroke="${col}" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  let s = `<ellipse cx="0" cy="300" rx="600" ry="26" fill="${INK523}" opacity=".16"/>`
    + hiBox523(BATT523[0], BATT523[1] - 50, 330, 160, hi.batt || 0) + hiBox523(0, -330, 260, 300, hi.bulb || 0)
    + (hi.wires > .02 ? `<path d="${loop523(key)}" stroke="${P.sun}" stroke-width="44" fill="none" stroke-linejoin="round" opacity="${n2(.4 * hi.wires)}"/>` : "")
    + hiBox523(GAP523[0], y, Math.max(240, b - a + 120), 170, hi.gap || 0);
  s += wire([TERM523.minus, [-500, 206], [-500, -214], TERM523.bl], "#2B2B33") + wire([TERM523.br, [470, -214], [470, y], [b + 128, y]], "#2B2B33") + wire([TERM523.plus, [-80, 206], [-80, y], [a - 128, y]], "#D8333A");
  // the flow dashes: ONLY in a closed circuit (a metal in the gap); o.still: frozen where they are and greyed, all at once (o.dashA fades them).
  // fix 12 Dec: small bright beads ON the solid wires (the wire stays visible between them, so it never reads as a broken wire), drawn under the
  // battery and the bulb so they never cover them; the stretch through the bulb (its supports and filament) drawn over the glass
  const fl = o.flow === undefined ? (key && OBJ523[key].metal ? 1 : 0) : o.flow, dA = o.dashA === undefined ? 1 : o.dashA;
  const flowOn = ((fl > 0 && key && OBJ523[key].metal && lo < .5) || o.still) && dA > .02, ph = o.still ? o.still : t * 140 * (o.speed || 1), dcol = o.still ? "#B9B2A5" : "#FFE066";
  const beads = (d) => `<path d="${d}" stroke="${dcol}" stroke-width="7" fill="none" stroke-dasharray="18 42" stroke-dashoffset="${n2(-ph)}" stroke-linecap="round" opacity="${n2((o.still ? .8 : 1) * dA)}"${o.still ? "" : ' filter="url(#glowS)"'}/>`;
  if (flowOn) s += beads(loop523(key));
  s += battery22d(BATT523[0], BATT523[1], 1.2) + TF(BULB523[0], BULB523[1], 1, bulb523(lit));
  // the leads drawn over the holder plate, each ending at its screw
  s += wire([[-112, -214], TERM523.bl], "#2B2B33") + wire([[112, -214], TERM523.br], "#2B2B33") + `<circle cx="${TERM523.bl[0]}" cy="-214" r="9" fill="#C9CED4" stroke="#4A525C" stroke-width="3"/><circle cx="${TERM523.br[0]}" cy="-214" r="9" fill="#C9CED4" stroke="#4A525C" stroke-width="3"/>`;
  if (flowOn) { const cid = id523("bw"); s += `<clipPath id="${cid}"><rect x="-120" y="-440" width="240" height="240"/></clipPath><g clip-path="url(#${cid})">${beads(loop523(key))}</g>`; }   /* the same beads again, only round the bulb (on its leads, through its filament) */
  if (key) s += TF((a + b) / 2, y + (key === "marble" ? -4 : 0), 1, OBJ523[key].draw());
  // o.loose (0..1): the black clip pulled back off the object's end and open (the gap still open: the cold open's half-clipped stick)
  s += TF(a, y, 1, croc523("#D8333A", key ? .1 : .35)) + TF(b + 90 * lo, y - 34 * lo, 1, croc523("#2B2B33", key ? .1 + .6 * lo : .35), 180 - 14 * lo);
  return s; }
// the screen point of a local tester point, for a tester drawn at (x, y) scale k
const tAt523 = (x, y, k, lx, ly) => [x + lx * k, y + ly * k];
// trace paths (local): round the bulb, round the battery, round the gap's object
const trBulb523 = () => `M0 -440 A110 130 0 1 1 -0.1 -440`;
const trObj523 = (key) => { const [a, b] = tips523(key), R = (b - a + 80) / 2, cx = (a + b) / 2, y = GAP523[1]; return `M${n2(cx - R)} ${y} A${n2(R)} 78 0 1 0 ${n2(cx + R)} ${y} A${n2(R)} 78 0 1 0 ${n2(cx - R)} ${y}`; };

/* ================================================================ trays ================================================================ */
// a shallow sorting tray (origin its bottom middle, 640 x 130 at k 1) with objects lying in it (up to five)
function tray523(keys, o = {}) { const n = keys.length, w = 640; let s = `<path d="M-320 -110 H320 L296 0 H-296Z" fill="${o.col || "#E9E2D3"}" stroke="${INK523}" stroke-width="7" stroke-linejoin="round"/><path d="M-300 -92 H300" stroke="#FFFFFF" stroke-width="6" opacity=".6"/>`;
  keys.forEach((k, i) => { const x = n === 1 ? 0 : -230 + i * (460 / Math.max(1, n - 1)), sc = k === "marble" ? .6 : .42; s += TF(x, -58, sc, OBJ523[k].draw(), k === "marble" ? 0 : -60); });
  return s; }
// the school canteen tray (origin its middle): a pale blue tray, the steel spoon and the plastic spoon side by side
const spoonTray523 = (o = {}) => `<g filter="url(#dropS)"><rect x="-260" y="-130" width="520" height="260" rx="34" fill="#BFE3F2" stroke="#5A8AA6" stroke-width="7"/></g><rect x="-230" y="-100" width="460" height="200" rx="22" fill="#D9F0FA"/>`
  + (o.steel === 0 ? "" : TF(0, -44, .62, OBJ523.steel.draw(), -8)) + (o.plastic === 0 ? "" : TF(0, 48, .62, OBJ523.plastic.draw(), 6));

/* ================================================================ a real wire, cut; a charger; a socket; the badge; a cup ================================================================ */
// the cut wire end (origin the end of the coating), lying on a table: the coating from the left to x 0, the copper strands sticking out to
// x 300, a little fanned. o.cu / o.coat light a part
function wireEnd523(t, o = {}) { const cu = o.cu || 0, coat = o.coat || 0;
  let s = `<ellipse cx="-260" cy="96" rx="700" ry="22" fill="${INK523}" opacity=".14"/>`;
  if (coat > .02) s += `<rect x="-920" y="-96" width="940" height="192" rx="40" fill="${P.sun}" opacity="${n2(.4 * coat)}"/>`;
  if (cu > .02) s += `<rect x="-10" y="-90" width="340" height="180" rx="40" fill="${P.sun}" opacity="${n2(.4 * cu)}"/>`;
  for (let i = 0; i < 9; i++) { const y0 = -44 + i * 11, y1 = y0 * 1.5 + 6 * Math.sin(i * 1.7), x1 = 270 + 26 * Math.sin(i * 2.3);
    s += `<path d="M-30 ${y0} L60 ${n2(y0 * 1.05)} Q180 ${n2(y0 * 1.2)} ${n2(x1)} ${n2(y1)}" stroke="#7A3A14" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-30 ${y0} L60 ${n2(y0 * 1.05)} Q180 ${n2(y0 * 1.2)} ${n2(x1)} ${n2(y1)}" stroke="url(#e523Cu)" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
  s += `<path d="M-900 -62 H-8 Q14 -62 14 0 Q14 62 -8 62 H-900Z" fill="url(#e523Coat)" stroke="${INK523}" stroke-width="8"/><path d="M-880 -40 H-30" stroke="#BFE0FF" stroke-width="10" stroke-linecap="round" opacity=".7"/>`
    + `<ellipse cx="2" cy="0" rx="16" ry="58" fill="#1E4E94" stroke="${INK523}" stroke-width="5"/>`;
  return s; }
const WIRE523 = { cu: `M-10 -70 L300 -90 L320 0 L300 90 L-10 70Z`, coat: `M-900 -78 H10 Q34 -78 34 0 Q34 78 10 78 H-900` };
// the unplugged charger (origin the plug's middle): a white plastic plug with three flat pins (pins up), its black rubber-coated cable looping
// along the table to the right and ending in a small phone connector
function charger523(t, o = {}) { let s = `<ellipse cx="300" cy="190" rx="620" ry="24" fill="${INK523}" opacity=".14"/>`;
  const cable = `M120 60 C260 180 420 -40 560 100 S760 200 860 120`;
  s += `<path d="${cable}" stroke="${INK523}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="${cable}" stroke="#2B2B33" stroke-width="24" fill="none" stroke-linecap="round"/><path d="${cable}" stroke="#5A5A66" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7" transform="translate(-3 -6)"/>`
    + `<rect x="840" y="96" width="90" height="48" rx="12" fill="#2B2B33" stroke="${INK523}" stroke-width="5"/><rect x="926" y="108" width="34" height="24" rx="4" fill="#B8C2CE" stroke="#4A525C" stroke-width="3"/>`;
  // fix 12 Dec: the plug seen face on, its three rectangular pins in the Singapore layout (it read as one pin)
  s += `<g filter="url(#dropS)"><rect x="-170" y="-130" width="300" height="230" rx="34" fill="#F7F7FA" stroke="${INK523}" stroke-width="7"/></g><path d="M-150 -100 H110" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`
    + `<rect x="-36" y="-104" width="30" height="76" rx="4" fill="#C9CED4" stroke="#4A525C" stroke-width="4"/><rect x="-128" y="10" width="72" height="30" rx="4" fill="#C9CED4" stroke="#4A525C" stroke-width="4"/><rect x="14" y="10" width="72" height="30" rx="4" fill="#C9CED4" stroke="#4A525C" stroke-width="4"/>`
    + `<rect x="80" y="54" width="70" height="40" rx="14" fill="#2B2B33" stroke="${INK523}" stroke-width="6"/>`;
  return s; }
const CHG523 = { plug: `M-186 -146 H146 V116 H-186Z`, cable: `M120 60 C260 180 420 -40 560 100 S760 200 860 120` };
// a wall socket (origin its middle), white, a small switch, three rectangular holes
const socket523 = () => `<g filter="url(#dropS)"><rect x="-150" y="-150" width="300" height="300" rx="26" fill="#F7F7FA" stroke="${INK523}" stroke-width="7"/></g>`
  + `<rect x="-26" y="-92" width="52" height="30" rx="5" fill="#2B2B33"/><rect x="-92" y="10" width="30" height="52" rx="5" fill="#2B2B33"/><rect x="62" y="10" width="30" height="52" rx="5" fill="#2B2B33"/>`
  + `<rect x="94" y="-128" width="38" height="58" rx="8" fill="#E6E9EE" stroke="#8E9AA8" stroke-width="4"/>`;
const bigCross523 = (r = 150) => `<path d="M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}" stroke="${INK523}" stroke-width="44" stroke-linecap="round"/><path d="M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}" stroke="#E1251B" stroke-width="30" stroke-linecap="round"/>`;
const bigTick523 = (r = 100) => `<path d="M${-r} 0 L${-r * .3} ${r * .7} L${r} ${-r * .8}" stroke="${INK523}" stroke-width="42" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${-r} 0 L${-r * .3} ${r * .7} L${r} ${-r * .8}" stroke="#2FA65A" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// the yellow SAFE HANDS badge (origin its middle, 760 x 150)
const safeBadge523 = () => `<g filter="url(#drop)"><rect x="-380" y="-75" width="760" height="150" rx="75" fill="#FFD60A" stroke="${INK523}" stroke-width="9"/></g>`
  + `<path d="M-310 46 L-250 -56 L-190 46Z" fill="#FFFFFF" stroke="${INK523}" stroke-width="10" stroke-linejoin="round"/>`
  + T(-250, 36, "!", 70, INK523) + T(70, 28, "SAFE HANDS", 74, INK523, { ls: 4 });
// a clear cup of water (origin its bottom middle)
const cup523 = () => `<path d="M-70 -190 L-56 0 H56 L70 -190Z" fill="#E8F4FF" stroke="#7FA8CC" stroke-width="6" opacity=".95"/><path d="M-64 -120 L-56 0 H56 L64 -120Z" fill="#6EB8F0" opacity=".85"/><path d="M-64 -120 Q0 -110 64 -120" stroke="#2F72C8" stroke-width="5" fill="none"/><path d="M-50 -170 L-42 -20" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity=".8"/>`;

/* ================================================================ the card pictures ================================================================ */
// 1 ALUMINIUM FOIL, 2 RUBBER ERASER, 3 WOODEN ICE-CREAM STICK (each big on its own ground, a small dark bulb with a "?" behind); 0 the ring's:
// the dark bulb and a "?"
function cardPic523(t, n) { const bgc = ["#FFF4D6", "#EEF2F7", "#E2F0FF", "#F6EBDB"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  if (n === 0) return s + TF(-70, 150, 1.15, bulb523(0)) + TF(150, -20, 1, `<circle r="80" fill="${P.sun}" stroke="${INK523}" stroke-width="8"/>` + T(0, 34, "?", 104, INK523));
  const key = ["", "foil", "eraser", "stick"][n];
  return s + TF(0, 30, n === 2 ? 1.5 : 1.3, OBJ523[key].draw(), -12); }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("A shiny object is always an electrical conductor."): "A shiny object is always" struck through
// in red, the green rewrite "A metal object is an electrical conductor." under it; lines 1 and 3 correct. The doodles (right column): 1 a
// steel spoon and a lit bulb; 2 a shiny marble and a lit bulb (the bulb goes dark with the fix); 3 a cut wire end
const NTS523 = 46, NX523 = -650;
function easelM523(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK523, z = NTS523) => `<text x="${n2(x)}" y="${y}" font-family="${FAM523}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 74 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX523, y1 + 62, "Materials such as metal are") + row(NX523, y1 + 120, "electrical conductors.");
  const y2 = y1 + 164, p0 = "A shiny object is always", xb = NX523 + tw(p0, NTS523, 700, FAM523);
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX523, y2 + 60, p0, st > .5 ? "#8E86A8" : INK523) + row(NX523, y2 + 118, "an electrical conductor.");
  if (st > .02) s += `<path d="M${n2(NX523 - 8)} ${y2 + 44} H${n2(NX523 - 8 + (xb - NX523 + 16) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "A metal object is an electrical conductor.", fz = 42, w = tw(f1, fz, 700, FAM523), cid = id523("mfx"), u1 = clamp(fx * 1.2);
    s += `<clipPath id="${cid}"><rect x="${NX523 - 40}" y="${y2 + 134}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX523 + 4} ${y2 + 152} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX523 + 40}" y="${y2 + 182}" font-family="${FAM523}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  const y3 = y2 + 164 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX523, y3 + 60, "The plastic coating of a wire") + row(NX523, y3 + 118, "is an electrical insulator.");
  const bx = 560, dk = clamp((fx - .3) / .5);
  // fix 12 Dec: each doodle is a small tester (a lit bulb is always drawn in a circuit)
  s += TF(bx + 10, y1 + 92, .17, tester523(t, { obj: "steel", flow: 0 }));
  s += TF(bx + 10, y2 + 88, .17, tester523(t, { obj: "marble", lit: 1 - dk, flow: 0 }));
  s += TF(bx + 20, y3 + 74, .2, wireEnd523(t, {}));
  const Hh = 640 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK523}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FDE3EC"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ the ride: inside the circuit ================================================================ */
// the micro world: a deep blue glow, two copper walls far off (the wire's inside), specks drifting with the flow (o.still: the specks stop)
function micro523(t, o = {}) { const ph = o.still !== undefined ? o.still : t; let s = `<rect width="1920" height="1080" fill="url(#e523Micro)"/>`
    + `<path d="M0 120 Q960 60 1920 120 V0 H0Z" fill="#7A3A14" opacity=".55"/><path d="M0 1000 Q960 1060 1920 1000 V1080 H0Z" fill="#7A3A14" opacity=".55"/>`
    + `<path d="M0 132 Q960 72 1920 132" stroke="#F7B27A" stroke-width="6" fill="none" opacity=".5"/><path d="M0 990 Q960 1050 1920 990" stroke="#F7B27A" stroke-width="6" fill="none" opacity=".5"/>`;
  for (let i = 0; i < 40; i++) { const x = ((hash(i, 3) * 2200 + ph * (o.still !== undefined ? 0 : 320 + 200 * hash(i, 4))) % 2200) - 140, y = 160 + hash(i, 5) * 800, r = 2 + 4 * hash(i, 6);
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${o.still !== undefined ? "#8E9AB8" : "#FFE9A0"}" opacity="${n2(.35 + .4 * hash(i, 7))}"/>`; }
  return s; }
// one glowing gold flow dash (origin its middle, w x 60): the riders' raft; o.still greys it
const dash523 = (w = 420, o = {}) => `<rect x="${-w / 2 - 10}" y="-40" width="${w + 20}" height="80" rx="40" fill="${o.still ? "#8E86A8" : "#FFB020"}" opacity="${o.still ? .25 : .45}"/>`
  + `<rect x="${-w / 2}" y="-30" width="${w}" height="60" rx="30" fill="${o.still ? "#B9B2A5" : "#FFE066"}" stroke="${INK523}" stroke-width="6"/><rect x="${-w / 2 + 20}" y="-22" width="${w - 40}" height="14" rx="7" fill="#FFFFFF" opacity=".6"/>`;
// the steel spoon from inside: a long silver bridge across the frame (its top at y 0), the giant clip jaws at both ends, gold flow dashes
// running along it (o.still: frozen and grey); o.mat = "plastic" draws the plastic spoon's orange instead
function spoonBridge523(t, o = {}) { const pl = o.mat === "plastic", ph = o.still !== undefined ? o.still : t * 520;
  let s = `<path d="M-60 0 Q960 -70 1980 0 V190 Q960 120 -60 190Z" fill="${pl ? "#FF8A2A" : "url(#e523Steel)"}" stroke="${pl ? "#B5520E" : "#5E6A78"}" stroke-width="10"/>`
    + `<path d="M-40 30 Q960 -40 1960 30" stroke="#FFFFFF" stroke-width="12" fill="none" opacity=".7"/><path d="M-40 150 Q960 80 1960 150" stroke="${pl ? "#B5520E" : "#7D8896"}" stroke-width="8" fill="none" opacity=".6"/>`;
  if (!pl && o.flow !== 0) s += `<path d="M-60 80 Q960 10 1980 80" stroke="${o.still !== undefined ? "#B9B2A5" : "#FFE066"}" stroke-width="22" fill="none" stroke-dasharray="70 90" stroke-dashoffset="${n2(-ph)}" stroke-linecap="round"${o.still !== undefined ? "" : ' filter="url(#glowS)"'}/>`;
  return s; }
