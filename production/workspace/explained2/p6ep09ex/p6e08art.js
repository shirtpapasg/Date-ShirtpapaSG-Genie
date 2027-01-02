// p6e08art.js: P6 EP8 Explained "Forms of Energy: Light, Sound, Heat, Electrical | Where Is the Electrical Energy? | P6 EP8"
// (23 Dec 2026): the code art of the episode (no new paintings). Loaded AFTER p6e06art.js and p6e07art.js (it reuses P6 EP6's void deck
// BG.deck606 and P6 EP7's battery707, lamp707, switch707). Every top-level name ends in 808 (EP5 and EP19's lesson: a new name can clash
// with an older art file).
//   robot808        a battery toy robot (origin its feet's middle, about 430 tall): a battery holder in its chest (o.batt: the battery in it),
//                   a slide switch (o.sw 0 OFF .. 1 ON); its eyes light (o.eyes) and its right arm waves (o.wave) only when both are on
//   torch808        a battery torch seen side on (origin its middle, about 560 long, facing +x): o.on 0..1 the beam
//   chip808         a GREEN chemical chip (the energy view's key: GREEN CHIPS = CHEMICALS)
//   key808          the energy view's key: YELLOW GLOW = ELECTRICAL ENERGY, GREEN CHIPS = CHEMICALS
//   loop808         the torch's circuit cut away (screen): the battery (its green chips showing), the switch, the bulb, the copper loop;
//                   o.closed 0..1; o.view 0..1 the energy view (the yellow glow round the WHOLE loop, only when the switch is closed);
//                   o.trace 0..1 the red trace of the loop; o.gap 0..1 a red ring round the open switch; o.flow the chips turning into yellow at
//                   the + end; o.heat 0..1 wiggly heat arrows from the bulb; o.paw a paw NEAR the bulb (never touching)
//   inBatt808       inside the battery (screen): green chips everywhere, NO yellow anywhere, the dark wire running out
//   devices808      four battery devices (torch, hand-held fan, robot, phone), each with its small battery and switch: o.on 0..1 all closed
//   room808         the table in a room: o.lit 0 dark (BEFORE) .. 1 lit by the torch (AFTER)
//   table808        the pick's table: 1 a torch switched off, 2 a torch switched on, 3 a battery on its own (o.hi: the lit item)
//   bay808          Singapore's National Day fireworks over Marina Bay at night, seen from FAR across the water, a small crowd on the near shore
//                   (o.mode 1 light, 2 sound rings, 3 the heat panel; o.dim the picture dimmed; o.burst a burst's size 0..1 for mode 3)
//   therm808        a thermometer picture (o.v 0..1 the red line)
//   easelB808       Basil's MY NOTES easel, THREE statements, the mistake on LINE 2 ("We see a lamp because light energy comes out of our
//                   eyes."); o.strike a red strike through it, o.fix the green rewrite under it
//   eyeRoom808      a dark room, a lamp and an eye: o.on 0..1 the lamp lit, o.arrows 0..1 arrows from the lamp INTO the eye
//   cardPic808      the pick's card pictures: 1 the torch switched off, 2 the torch switched on, 3 the battery on its own; 0 the lock-in ring's
// THE SCIENCE IN THE PICTURES: yellow (electrical energy) is drawn only in a CLOSED circuit, never in a battery on its own and never in an open
// circuit; a battery stores chemical potential energy (green chips); in a closed circuit it is converted to electrical energy; the bulb gives
// out light energy and heat energy. SAFETY: battery torches and toys only, no mains socket anywhere; Pip's paw is near the bulb, never touching;
// the fireworks are far off over the bay, the crowd watches from the far shore.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e808Night", [[0, "#0B1030"], [.6, "#1A2350"], [1, "#2E2A5A"]]) + lg("e808Water", [[0, "#1A2A55"], [1, "#0A1230"]]) + lg("e808Table", [[0, "#C98A50"], [1, "#9A6232"]])
  + lg("e808Torch", [[0, "#5AA0E8"], [1, "#2A5AA8"]]) + lg("e808Robot", [[0, "#E8EEF4"], [1, "#B8C4D0"]]) + lg("e808Chem", [[0, "#10301E"], [1, "#0A2216"]])
  + `<linearGradient id="e808Beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF6B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFF6B0" stop-opacity="0"/></linearGradient>`)(window.XDEFSE4C);
const INK808 = INK606, FAM808 = FAM606, YEL808 = "#FFD21F", CU808 = "#D9822B";
let _i808 = 0; const id808 = (p) => p + "808_" + (++_i808);
const h808 = (i, s = 1) => hash(i, s + 808);

/* ================================================================ the robot ================================================================ */
function robot808(t, o = {}) { const on = clamp(o.batt ? 1 : 0) * clamp(o.sw || 0) >= .99 ? 1 : 0, eyes = on * (o.eyes === undefined ? 1 : clamp(o.eyes)), wv = on ? (o.wave || 0) : 0;
  const eye = (x) => (eyes > .02 ? `<circle cx="${x}" cy="-350" r="34" fill="${YEL808}" opacity="${n2(.5 * eyes)}" filter="url(#b4)"/>` : "") + `<circle cx="${x}" cy="-350" r="22" fill="${eyes > .5 ? "#FFF6B0" : "#4A4A5E"}" stroke="${INK808}" stroke-width="5"/>`;
  const sx = lerp(-26, 26, clamp(o.sw || 0));
  return `<ellipse cx="0" cy="4" rx="140" ry="14" fill="${INK808}" opacity=".18"/>`
    + `<rect x="-78" y="-90" width="56" height="90" rx="12" fill="#8E9AA8" stroke="${INK808}" stroke-width="6"/><rect x="22" y="-90" width="56" height="90" rx="12" fill="#8E9AA8" stroke="${INK808}" stroke-width="6"/>`
    + `<rect x="-120" y="-270" width="44" height="130" rx="20" fill="#8E9AA8" stroke="${INK808}" stroke-width="6"/>`
    + `<g transform="translate(98 -250) rotate(${n2(-wv)})"><rect x="-22" y="-10" width="44" height="130" rx="20" fill="#8E9AA8" stroke="${INK808}" stroke-width="6"/><circle cx="0" cy="124" r="20" fill="#C9D2DC" stroke="${INK808}" stroke-width="5"/></g>`
    + `<rect x="-96" y="-290" width="192" height="210" rx="26" fill="url(#e808Robot)" stroke="${INK808}" stroke-width="7"/>`
    /* the battery holder: an open hatch in the chest */
    + `<rect x="-62" y="-262" width="124" height="74" rx="10" fill="#3A3A4E" stroke="${INK808}" stroke-width="5"/>`
    + (o.batt ? TF(0, -225, .26, battery707({ L: 420, H: 170 })) : `<path d="M-50 -225 H50" stroke="#6A6A80" stroke-width="4" stroke-dasharray="8 8"/>`)
    /* the slide switch, OFF at the left, ON at the right */
    + `<rect x="-50" y="-168" width="100" height="34" rx="17" fill="#2B2147" stroke="${INK808}" stroke-width="4"/><rect x="${n2(sx - 18)}" y="-164" width="36" height="26" rx="12" fill="${on ? "#4FD08A" : "#C9D2DC"}" stroke="${INK808}" stroke-width="3"/>`
    + T(-74, -142, "OFF", 18, INK808) + T(76, -142, "ON", 18, INK808)
    + `<rect x="-18" y="-310" width="36" height="24" fill="#8E9AA8" stroke="${INK808}" stroke-width="5"/>`
    + `<rect x="-90" y="-430" width="180" height="130" rx="30" fill="url(#e808Robot)" stroke="${INK808}" stroke-width="7"/>` + eye(-42) + eye(42)
    + `<path d="M-30 -322 Q0 ${on ? -306 : -316} 30 -322" stroke="${INK808}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + `<path d="M0 -430 V-470" stroke="${INK808}" stroke-width="6"/><circle cx="0" cy="-478" r="12" fill="${on ? "#FF6A3D" : "#8E86A8"}" stroke="${INK808}" stroke-width="4"/>`; }

/* ================================================================ the torch ================================================================ */
// origin its middle; the lens at x 280; the beam runs to +x (o.beam its length); o.on 0..1; o.btn the switch button pressed
function torch808(t, o = {}) { const on = clamp(o.on || 0), L = o.beam || 620;
  return (on > .02 ? `<path d="M270 -88 L${270 + L} ${-88 - L * .32} L${270 + L} ${88 + L * .32} L270 88Z" fill="url(#e808Beam)" opacity="${n2(on)}"/><circle cx="290" cy="0" r="120" fill="${YEL808}" opacity="${n2(.35 * on)}" filter="url(#b4)"/>` : "")
    + `<ellipse cx="0" cy="112" rx="270" ry="14" fill="${INK808}" opacity=".16"/>`
    + `<rect x="-270" y="-58" width="430" height="116" rx="40" fill="url(#e808Torch)" stroke="${INK808}" stroke-width="7"/>`
    + [-200, -150, -100].map((x) => `<path d="M${x} -50 V50" stroke="#1E4A8A" stroke-width="6" opacity=".6"/>`).join("")
    + `<path d="M150 -58 L250 -96 L280 -96 L280 96 L250 96 L150 58Z" fill="url(#e808Torch)" stroke="${INK808}" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="272" y="-90" width="22" height="180" rx="8" fill="${on > .5 ? "#FFF6B0" : "#C9D2DC"}" stroke="${INK808}" stroke-width="5"/>`
    + `<rect x="-20" y="${o.btn || on > .5 ? -70 : -78}" width="70" height="${o.btn || on > .5 ? 14 : 22}" rx="7" fill="${on > .5 ? "#4FD08A" : "#E8473B"}" stroke="${INK808}" stroke-width="5"/>`
    + `<path d="M-240 -34 H120" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".45"/>`; }

/* ================================================================ the energy view: chips, the key ================================================================ */
const CHEMG808 = ["#4FD08A", "#2FA35A", "#7CE0A0", "#3CBF6E"];
function chip808(t, i, k = 1) { const c = CHEMG808[i % 4], sh = i % 3, g = .55 + .45 * Math.sin(t * 2.2 + i * 1.3);
  const core = sh === 0 ? `<path d="M0 -40 L35 -20 L35 20 L0 40 L-35 20 L-35 -20Z" fill="${c}" stroke="${INK808}" stroke-width="5"/>` : sh === 1 ? `<circle r="32" fill="${c}" stroke="${INK808}" stroke-width="5"/><circle cx="38" cy="-24" r="17" fill="${c}" stroke="${INK808}" stroke-width="5"/>` : `<rect x="-30" y="-30" width="60" height="60" rx="16" fill="${c}" stroke="${INK808}" stroke-width="5"/><circle cx="-36" cy="30" r="15" fill="${c}" stroke="${INK808}" stroke-width="5"/>`;
  return TF(0, 0, k, `<circle r="58" fill="${c}" opacity="${n2(.25 * g)}" filter="url(#b4)"/>` + core + `<circle cx="-10" cy="-12" r="8" fill="#fff" opacity=".6"/>`); }
// the key, origin its top left (about 560 x 150)
const key808 = (o = {}) => `<g filter="url(#dropS)"><rect x="0" y="0" width="${o.w || 600}" height="150" rx="24" fill="#FFFDF6" opacity=".96"/></g>`
  + `<rect x="26" y="28" width="70" height="36" rx="18" fill="${YEL808}"/><rect x="18" y="22" width="86" height="48" rx="24" fill="${YEL808}" opacity=".35"/>` + T(124, 58, "YELLOW GLOW = ELECTRICAL ENERGY", 28, INK808, { a: "start" })
  + TF(60, 112, .42, chip808(0, 0)) + T(124, 124, "GREEN CHIPS = CHEMICALS", 28, INK808, { a: "start" });

/* ================================================================ the torch circuit cut away ================================================================ */
// screen-space: the loop runs round the rectangle x 420..1500, y 420..860: the switch on the top wire (x 820), the bulb on the top wire (x 1240),
// the battery on the bottom wire (x 870, its + end at the right). A faint torch outline behind says "inside the torch".
const LP808 = { x0: 420, x1: 1500, y0: 420, y1: 860, sw: 820, bulb: 1240, bat: 870 };
const loopPath808 = () => `M${LP808.x0} ${LP808.y0} H${LP808.x1} V${LP808.y1} H${LP808.x0} Z`;
// a point on the loop at u 0..1 (clockwise from the top left corner)
function loopPt808(u) { const W = LP808.x1 - LP808.x0, H = LP808.y1 - LP808.y0, P2 = 2 * (W + H); let d = ((u % 1) + 1) % 1 * P2;
  if (d < W) return [LP808.x0 + d, LP808.y0]; d -= W; if (d < H) return [LP808.x1, LP808.y0 + d]; d -= H; if (d < W) return [LP808.x1 - d, LP808.y1]; d -= W; return [LP808.x0, LP808.y1 - d]; }
// the battery with a window of green chips (origin its middle; L 420)
function chemBatt808(t, o = {}) { const cid = id808("cb");
  let s = battery707({ L: 420, H: 170, glow: o.glow }) + `<clipPath id="${cid}"><rect x="-176" y="-58" width="250" height="116" rx="30"/></clipPath><rect x="-176" y="-58" width="250" height="116" rx="30" fill="url(#e808Chem)" stroke="${INK808}" stroke-width="4"/><g clip-path="url(#${cid})">`;
  for (let i = 0; i < 7; i++) { const x = -150 + i * 36 + 6 * Math.sin(t * 1.3 + i), y = (i % 2 ? 16 : -14) + 6 * Math.sin(t * 1.7 + i * 2); s += TF(n2(x), n2(y), .34, chip808(t, i)); }
  return s + `</g>`; }
function loop808(t, o = {}) { const cl = clamp(o.closed || 0), lit = cl >= .99 ? 1 : 0, ee = lit * clamp(o.view || 0), bl = lit * (o.bulb === undefined ? 1 : clamp(o.bulb));
  let s = "";
  if (o.shell !== false) s += `<path d="M260 330 H1560 Q1600 330 1620 300 L1700 230 Q1720 214 1740 214 V1066 Q1720 1066 1700 1050 L1620 980 Q1600 950 1560 950 H260 Q200 950 200 890 V390 Q200 330 260 330Z" fill="#E8F2FF" opacity=".55" stroke="#9AB4D8" stroke-width="6" stroke-dasharray="20 14"/>`;
  const WP = `M${LP808.sw + 57} ${LP808.y0} H${LP808.x1} V${LP808.y1} H${LP808.x0} V${LP808.y0} H${LP808.sw - 57}`;
  s += `<path d="${WP}" fill="none" stroke="${INK808}" stroke-width="22" stroke-linejoin="round"/><path d="${WP}" fill="none" stroke="${CU808}" stroke-width="12" stroke-linejoin="round"/>`;
  if (ee > .02) { s += `<path d="${loopPath808()}" fill="none" stroke="${YEL808}" stroke-width="44" stroke-linejoin="round" opacity="${n2(.45 * ee)}" filter="url(#b4)"/><path d="${loopPath808()}" fill="none" stroke="${YEL808}" stroke-width="12" stroke-linejoin="round" opacity="${n2(.9 * ee)}"/>`;
    for (let i = 0; i < 18; i++) { const [x, y] = loopPt808(t * .12 + i / 18); s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="10" fill="#FFF6B0" opacity="${n2(ee)}"/>`; } }
  if (o.flow && lit) { const f = clamp(o.flow); for (let i = 0; i < 6; i++) { const u = ((t * .5 + i / 6) % 1), x = LP808.bat + 120 + u * 300; s += OP(f * (1 - u * .3), `<circle cx="${n2(x)}" cy="${LP808.y1}" r="${n2(lerp(9, 12, u))}" fill="${u < .25 ? CHEMG808[0] : YEL808}"/>`); } }
  // the switch on the top wire (closed: its arm down on both contacts; open: lifted, a gap)
  s += TF(LP808.sw, LP808.y0 + 6, 1.25, switch707(cl));
  if (o.gap) s += redTrace(ringTrace(LP808.sw + 30, LP808.y0 - 30, 110), clamp(o.gap), 10);
  // the bulb on the top wire
  s += TF(LP808.bulb, LP808.y0 + 4, 1.35, lamp707(bl));
  if (o.heat && bl) s += heatArrows808(t, LP808.bulb, LP808.y0 - 130, clamp(o.heat));
  if (o.paw) s += paw808(LP808.bulb + 250, LP808.y0 - 120, 1.1, -90);
  // the battery on the bottom wire, its chips showing
  s += TF(LP808.bat, LP808.y1, 1, chemBatt808(t, {}));
  if (o.trace) s += redTrace(`M${LP808.x0 - 40} ${LP808.y0 - 40} H${LP808.x1 + 40} V${LP808.y1 + 40} H${LP808.x0 - 40} Z`, clamp(o.trace), 10);
  return s; }
// wiggly heat arrows spreading out from a point (origin a bulb's middle)
function heatArrows808(t, x, y, u = 1, R = 170) { let s = "";
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * .5, r0 = R * .7, r1 = R * (1.1 + .25 * ((t * .8 + i * .17) % 1)); let d = "";
    for (let k = 0; k <= 12; k++) { const r = lerp(r0, r1, k / 12), w = 10 * Math.sin(k * 1.6 + t * 6); d += (k ? "L" : "M") + n2(x + Math.cos(a) * r - Math.sin(a) * w) + " " + n2(y + Math.sin(a) * r + Math.cos(a) * w); }
    const ex = x + Math.cos(a) * r1, ey = y + Math.sin(a) * r1;
    s += `<path d="${d}" stroke="#FF6A3D" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${n2(ex + Math.cos(a + 2.5) * 22)} ${n2(ey + Math.sin(a + 2.5) * 22)} L${n2(ex)} ${n2(ey)} L${n2(ex + Math.cos(a - 2.5) * 22)} ${n2(ey + Math.sin(a - 2.5) * 22)}" stroke="#FF6A3D" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; }
  return OP(u, s); }
const paw808 = (x, y, k = 1, rot = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${rot}) scale(${k})"><ellipse cx="0" cy="0" rx="80" ry="34" fill="#F7C9A8" stroke="${INK808}" stroke-width="6"/>${[-44, -16, 14, 42].map((dx) => `<ellipse cx="${dx}" cy="26" rx="15" ry="20" fill="#F7C9A8" stroke="${INK808}" stroke-width="5"/>`).join("")}</g>`;
// inside the battery: green chips everywhere, no yellow; the + end opens at the right onto the DARK wire (the torch is off)
function inBatt808(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e808Chem)"/>`;
  for (let i = 0; i < 24; i++) { const x = 80 + h808(i, 3) * 1300, y = 140 + h808(i, 5) * 760 + 18 * Math.sin(t * .8 + i), k = .6 + .7 * h808(i, 7);
    s += TF(n2(x + 14 * Math.sin(t * .5 + i * 2)), n2(y), k, chip808(t, i)); }
  s += `<path d="M1460 0 H1920 V1080 H1460 Q1400 540 1460 0Z" fill="#141028"/><path d="M1430 600 H1920" stroke="${INK808}" stroke-width="26"/><path d="M1430 600 H1920" stroke="${CU808}" stroke-width="15"/>`;
  return s; }

/* ================================================================ four battery devices ================================================================ */
// screen: four cards in a row (x 300, 740, 1180, 1620), y 560; each device with its battery and a switch; o.on 0..1 (all closed when 1)
const DEVX808 = [270, 723, 1176, 1629];
function devices808(t, o = {}) { const on = clamp(o.on || 0) >= .99 ? 1 : 0, labs = ["TORCH", "FAN", "ROBOT", "PHONE"]; let s = "";
  DEVX808.forEach((x, i) => { const y = 560;
    s += `<g filter="url(#drop)"><rect x="${x - 205}" y="${y - 270}" width="410" height="520" rx="30" fill="${on ? "#FFFBEA" : "#E6E4EE"}"/></g>`;
    let d = "";
    if (i === 0) d = TF(-30, -40, .55, torch808(t, { on, beam: 300 }));
    if (i === 1) { const a = on ? t * 900 : 20; d = `<rect x="-20" y="10" width="40" height="150" rx="16" fill="#E8473B" stroke="${INK808}" stroke-width="6"/><circle cx="0" cy="-80" r="100" fill="#F4F8FF" stroke="${INK808}" stroke-width="7"/>`
      + `<g transform="translate(0 -80) rotate(${n2(a)})">${[0, 120, 240].map((r) => `<path d="M0 0 Q30 -40 0 -86 Q-30 -40 0 0Z" fill="${on ? "#3A8DFF" : "#8E97A4"}" stroke="${INK808}" stroke-width="4" transform="rotate(${r})"/>`).join("")}</g><circle cx="0" cy="-80" r="14" fill="${INK808}"/>`
      + (on ? [0, 1, 2].map((k) => `<path d="M${120 + k * 6} ${-120 + k * 40} q20 10 40 0" stroke="#9AA6B4" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("") : "") + `<rect x="-14" y="60" width="28" height="18" rx="6" fill="${on ? "#4FD08A" : "#C9D2DC"}" stroke="${INK808}" stroke-width="3"/>`; }
    if (i === 2) d = TF(0, 150, .5, robot808(t, { batt: 1, sw: on, wave: on ? 40 + 30 * Math.sin(t * 6) : 0 }));
    if (i === 3) d = `<rect x="-80" y="-170" width="160" height="300" rx="24" fill="#2B2147" stroke="${INK808}" stroke-width="7"/><rect x="-66" y="-148" width="132" height="246" rx="10" fill="${on ? "#7AC8FF" : "#141028"}"/>`
      + (on ? [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${-50 + (k % 3) * 38}" y="${-128 + Math.floor(k / 3) * 46}" width="26" height="26" rx="7" fill="${["#FFD34D", "#FF6A3D", "#4FD08A", "#E08BFF", "#fff", "#3A8DFF"][k]}"/>`).join("") + T(0, 60, "12:00", 28, "#fff") : "") + `<circle cx="0" cy="114" r="9" fill="#8E86A8"/>`;
    s += TF(x, y - 30, 1, d);
    // the small battery and the switch under the device (the circuit closed or open)
    s += TF(x - 80, y + 160, .2, battery707({ L: 420, H: 170 })) + TF(x + 90, y + 166, .55, switch707(on)) + `<path d="M${x - 36} ${y + 160} H${x + 40}" stroke="${CU808}" stroke-width="5"/>`
      + T(x, y + 230, labs[i], 34, on ? "#1F8A4C" : "#6A6480", { ls: 2 });
    if (on && o.view) s += `<path d="M${x - 36} ${y + 160} H${x + 40}" stroke="${YEL808}" stroke-width="8" opacity=".9"/>`; });
  return s; }

/* ================================================================ the table, the room ================================================================ */
// the room with the table (a picture, origin its middle, about 800 x 560): o.lit 0 (BEFORE: all dark) .. 1 (AFTER: the torch on, the table seen)
function room808(t, o = {}) { const L = clamp(o.lit || 0);
  let s = `<rect x="-420" y="-300" width="840" height="600" fill="#E9DFC8"/><rect x="-420" y="120" width="840" height="180" fill="#C9B48E"/>`
    + `<rect x="-300" y="40" width="600" height="34" rx="8" fill="url(#e808Table)" stroke="${INK808}" stroke-width="5"/><rect x="-270" y="74" width="26" height="150" fill="#9A6232"/><rect x="244" y="74" width="26" height="150" fill="#9A6232"/>`
    + `<rect x="-220" y="-10" width="150" height="50" rx="6" fill="#3A8DFF" stroke="${INK808}" stroke-width="4"/><rect x="-200" y="-40" width="110" height="30" rx="5" fill="#E8473B" stroke="${INK808}" stroke-width="4"/>`
    + `<path d="M40 40 L50 -50 L110 -50 L120 40Z" fill="#fff" stroke="${INK808}" stroke-width="5"/><path d="M120 -30 q30 0 30 25 q0 25 -30 25" fill="none" stroke="${INK808}" stroke-width="5"/>`
    + `<rect x="-380" y="-260" width="220" height="160" rx="8" fill="#AFC8E0" stroke="${INK808}" stroke-width="5"/><path d="M-270 -260 V-100 M-380 -180 H-160" stroke="${INK808}" stroke-width="4"/>`
    + TF(260, -150, .32, `<g transform="rotate(150)">${torch808(t, { on: L, beam: 700 })}</g>`);
  s += `<rect x="-420" y="-300" width="840" height="600" fill="#05030E" opacity="${n2(.93 * (1 - L))}"/>`;
  return s; }
// the pick's table (screen): the wooden table across the bottom; 1 the torch off (x 500), 2 the torch on, tilted up (x 960), 3 the battery (x 1440)
function table808(t, o = {}) { const hi = o.hi || 0;
  let s = `<rect x="80" y="760" width="1760" height="60" rx="14" fill="url(#e808Table)" stroke="${INK808}" stroke-width="7"/><rect x="160" y="820" width="44" height="260" fill="#9A6232" stroke="${INK808}" stroke-width="5"/><rect x="1716" y="820" width="44" height="260" fill="#9A6232" stroke="${INK808}" stroke-width="5"/>`;
  const glow = (i, x) => hi === i ? `<ellipse cx="${x}" cy="700" rx="230" ry="120" fill="${P.sun}" opacity=".45" filter="url(#b4)"/>` : "";
  s += glow(1, 500) + glow(2, 960) + glow(3, 1440);
  s += TF(500, 690, .62, torch808(t, { on: 0 })) + TF(940, 700, .62, `<g transform="rotate(-28)">${torch808(t, { on: 1, beam: 520 })}</g>`) + TF(1440, 716, .5, battery707({ L: 420, H: 170 }));
  if (o.labels !== false) [[500, "TORCH (FLASHLIGHT)", "SWITCHED OFF"], [960, "TORCH", "SWITCHED ON"], [1440, "BATTERY", "ON ITS OWN"]].forEach(([x, a, b], i) => {
    const op = o.labels === undefined || o.labels === 1 ? 1 : clamp(o.labels[i]);
    s += OP(op, TF(x, 900, 1, `<g filter="url(#dropS)"><rect x="-200" y="-46" width="400" height="104" rx="20" fill="#FFFDF6"/></g>` + T(0, -6, a, Math.min(34, 34 * 360 / tw(a, 34, 700)), INK808) + T(0, 40, b, 30, ["#8E86A8", "#1F8A4C", "#2F6FD6"][i]))); });
  return s; }

/* ================================================================ the fireworks over the bay ================================================================ */
// a burst (origin its centre; r its size; u 0..1 its life; col)
function burst808(x, y, r, u, col, seed = 1) { if (u <= 0 || u >= 1) return ""; const e = eo(clamp(u / .55)), f = 1 - clamp((u - .45) / .55), n = 18; let s = "";
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + seed, r1 = r * e, r0 = r1 * .55, dr = r * .18 * u;
    s += `<path d="M${n2(x + Math.cos(a) * r0)} ${n2(y + Math.sin(a) * r0 + dr)} L${n2(x + Math.cos(a) * r1)} ${n2(y + Math.sin(a) * r1 + dr * 1.6)}" stroke="${col}" stroke-width="${n2(6 * f + 2)}" stroke-linecap="round" opacity="${n2(f)}"/><circle cx="${n2(x + Math.cos(a) * r1)}" cy="${n2(y + Math.sin(a) * r1 + dr * 1.6)}" r="${n2(5 * f + 2)}" fill="#fff" opacity="${n2(f)}"/>`; }
  return `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * e * .8)}" fill="${col}" opacity="${n2(.18 * f)}" filter="url(#b4)"/>` + s; }
// the far skyline over the water (screen, its base at y 610): towers, three tall towers with a long deck on top, two spiky domes
const SKY808 = (() => { let s = ""; const T6 = [[150, 120, 70], [240, 170, 60], [320, 140, 80], [430, 210, 54], [500, 160, 70], [1500, 190, 60], [1580, 150, 80], [1680, 230, 56], [1760, 170, 70], [1850, 130, 80]];
  T6.forEach(([x, h, w]) => { s += `<rect x="${x}" y="${610 - h}" width="${w}" height="${h}" fill="#141A3A"/>`; for (let k = 0; k < 6; k++) s += `<rect x="${x + 10 + (k % 2) * (w / 2 - 6)}" y="${610 - h + 16 + Math.floor(k / 2) * 34}" width="10" height="12" fill="#FFE9A0" opacity=".5"/>`; });
  [880, 980, 1080].forEach((x) => { s += `<path d="M${x - 30} 610 L${x - 22} 380 L${x + 22} 380 L${x + 30} 610Z" fill="#141A3A"/>`; });
  s += `<path d="M820 372 H1150 Q1170 372 1170 384 H820Z" fill="#141A3A"/>`;
  [[650, 70], [760, 54]].forEach(([x, r]) => { s += `<path d="M${x - r} 610 A${r} ${r * .8} 0 0 1 ${x + r} 610Z" fill="#1E2448"/>`; for (let k = 0; k < 9; k++) { const a = Math.PI + k / 8 * Math.PI; s += `<path d="M${n2(x + Math.cos(a) * r * .9)} ${n2(610 + Math.sin(a) * r * .72)} l${n2(Math.cos(a) * 12)} ${n2(Math.sin(a) * 12)}" stroke="#2E3666" stroke-width="5"/>`; } });
  return s; })();
// the bursts on a loop (each [x, y, r, colour, period, phase])
const BURSTS808 = [[620, 220, 150, "#FF6A3D", 3.1, 0], [960, 160, 190, "#FFD34D", 3.7, .9], [1300, 240, 160, "#7AC8FF", 2.9, 1.7], [790, 300, 110, "#E08BFF", 3.3, 2.3], [1150, 300, 120, "#4FD08A", 2.7, .4]];
function bay808(t, o = {}) { const mode = o.mode || 1, dim = clamp(o.dim || 0);
  let s = `<rect width="1920" height="1080" fill="url(#e808Night)"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${n2(h808(i, 41) * 1920)}" cy="${n2(h808(i, 43) * 380)}" r="${n2(1.5 + 2 * h808(i, 47))}" fill="#fff" opacity=".5"/>`;
  let bursts = "";
  if (mode === 3) { const u = o.burst === undefined ? ((t * .35) % 1) : clamp(o.burst); bursts += burst808(960, 260, 230, Math.min(.99, Math.max(.01, u)), "#FF6A3D", 1.3); }
  else BURSTS808.forEach(([x, y, r, c, p, ph], i) => { const u = ((t + ph) % p) / 1.8; bursts += burst808(x, y, r, u, c, i * 1.1); });
  s += bursts + SKY808 + `<rect x="0" y="610" width="1920" height="300" fill="url(#e808Water)"/>`;
  // the reflections in the bay
  s += `<g opacity=".35" transform="translate(0 1220) scale(1 -1)"><g transform="translate(0 0)">${bursts}</g></g>`.replace(/filter="url\(#b4\)"/g, "")
    + [...Array(14)].map((_, i) => `<path d="M${n2(80 + i * 135 + 20 * Math.sin(t + i))} ${n2(660 + (i % 5) * 46)} h${n2(60 + 30 * h808(i, 51))}" stroke="#5A6AA8" stroke-width="4" opacity=".5"/>`).join("");
  // the near shore: a promenade rail and a small crowd, seen from behind (far from the bursts, across the water)
  s += `<rect x="0" y="900" width="1920" height="180" fill="#0E0A22"/><path d="M0 912 H1920" stroke="#4A4A70" stroke-width="6"/>` + [...Array(25)].map((_, i) => `<path d="M${i * 80 + 10} 912 V880" stroke="#4A4A70" stroke-width="5"/>`).join("") + `<path d="M0 880 H1920" stroke="#4A4A70" stroke-width="5"/>`;
  for (let i = 0; i < 26; i++) { const x = 40 + i * 72 + 18 * h808(i, 61), h = 70 + 30 * h808(i, 63), b = 2 * Math.sin(t * 2 + i);
    s += `<path d="M${n2(x - 30)} 1080 L${n2(x - 26)} ${n2(1000 - h * .2 + b)} Q${n2(x)} ${n2(984 - h * .3 + b)} ${n2(x + 26)} ${n2(1000 - h * .2 + b)} L${n2(x + 30)} 1080Z" fill="#1E1838"/><circle cx="${n2(x)}" cy="${n2(966 - h * .3 + b)}" r="22" fill="#1E1838"/>`; }
  // sound rings travelling from the bursts across the water to the crowd
  if (mode === 2) for (let i = 0; i < 5; i++) { const u = ((t * .5 + i / 5) % 1), r = 120 + u * 760; s += `<path d="M${n2(960 - r)} ${n2(260 + r * .55)} A${n2(r)} ${n2(r * .65)} 0 0 0 ${n2(960 + r)} ${n2(260 + r * .55)}" stroke="#FFF6DE" stroke-width="${n2(10 * (1 - u) + 2)}" fill="none" opacity="${n2(.7 * (1 - u))}"/>`; }
  if (mode === 3 && o.heat) s += heatArrows808(t, 960, 260, clamp(o.heat), 300);
  if (dim > .01) s += `<rect width="1920" height="1080" fill="#000" opacity="${n2(.88 * dim)}"/>`;
  if (mode === 2 && dim > .01) for (let i = 0; i < 5; i++) { const u = ((t * .5 + i / 5) % 1), r = 120 + u * 760; s += `<path d="M${n2(960 - r)} ${n2(260 + r * .55)} A${n2(r)} ${n2(r * .65)} 0 0 0 ${n2(960 + r)} ${n2(260 + r * .55)}" stroke="#FFF6DE" stroke-width="${n2(10 * (1 - u) + 2)}" fill="none" opacity="${n2(.6 * dim * (1 - u))}"/>`; }
  return s; }
// a thermometer (origin its bulb's middle; about 520 tall); o.v 0..1 the red line
function therm808(o = {}) { const v = clamp(o.v === undefined ? .3 : o.v), H = 440, top = -60 - H;
  let s = `<rect x="-34" y="${top}" width="68" height="${H + 40}" rx="34" fill="#fff" stroke="${INK808}" stroke-width="7"/><circle cx="0" cy="0" r="58" fill="#E8473B" stroke="${INK808}" stroke-width="7"/>`
    + `<rect x="-14" y="${n2(-40 - (H - 30) * v)}" width="28" height="${n2(40 + (H - 30) * v)}" fill="#E8473B"/><circle cx="0" cy="0" r="44" fill="#E8473B"/>`;
  for (let k = 0; k <= 8; k++) { const y = -60 - k * (H - 40) / 8; s += `<path d="M34 ${n2(y)} H${k % 2 ? 54 : 70}" stroke="${INK808}" stroke-width="5"/>`; }
  return s + T(100, top + 40, "°C", 44, INK808, { a: "start" }); }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("We see a lamp because light energy comes out of our eyes."); o.strike a red strike through both of
// its rows; o.fix the green rewrite written in under it ("We see a lamp because its light energy enters our eyes.")
const NTS808 = 46, NX808 = -650;
function easelB808(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK808, z = NTS808) => `<text x="${n2(x)}" y="${y}" font-family="${FAM808}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#2F6FD6"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -800;
  s += band(0, y1 + 10, 130) + num(1, y1 + 56) + row(NX808, y1 + 72, "Sound energy allows us") + row(NX808, y1 + 128, "to hear.");
  const y2 = y1 + 170, a = "We see a lamp because light", b = "energy comes out of our eyes.";
  s += `<path d="M-720 ${y2} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 + 10, 130) + num(2, y2 + 56) + row(NX808, y2 + 72, a) + row(NX808, y2 + 128, b);
  if (st > .02) { const wa = tw(a, NTS808, 700, FAM808), wb = tw(b, NTS808, 700, FAM808); s += redTrace(`M${NX808 - 10} ${y2 + 58} H${n2(NX808 + wa + 10)} M${NX808 - 10} ${y2 + 114} H${n2(NX808 + wb + 10)}`, st, 7); }
  if (fx > .02) { const cid = id808("bfx"), f1 = "We see a lamp because its light", f2 = "energy enters our eyes.";
    s += `<clipPath id="${cid}"><rect x="${NX808 - 10}" y="${y2 + 140}" width="${n2(fx * 1180)}" height="120"/></clipPath><g clip-path="url(#${cid})">${row(NX808, y2 + 186, f1, "#1F8A4C", 42)}${row(NX808, y2 + 238, f2, "#1F8A4C", 42)}</g>`
      + (fx > .9 ? T(n2(NX808 + tw(f2, 42, 700, FAM808) + 50), y2 + 238, "✔", 52, "#1F8A4C") : ""); }
  const y3 = y2 + 270;
  s += `<path d="M-720 ${y3} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 + 10, 130) + num(3, y3 + 56) + row(NX808, y3 + 72, "Heat energy is related to") + row(NX808, y3 + 128, "changes in temperature.");
  // the doodles (right column): 1 an ear by a ringing bell; 2 an eye with rays shooting OUT (the wrong idea); 3 a thermometer
  const bx = 560;
  s += `<g transform="translate(${bx} ${y1 + 90})"><path d="M-70 -30 Q-70 -70 -40 -70 Q-10 -70 -10 -36 Q-10 -14 -30 0 Q-40 10 -40 30" stroke="${INK808}" stroke-width="7" fill="#F7C9A8"/>`
    + `<g transform="translate(60 -10) rotate(${n2(12 * Math.sin(t * 8))})"><path d="M-30 20 Q-30 -40 0 -40 Q30 -40 30 20 Z" fill="${P.sun}" stroke="${INK808}" stroke-width="5"/><circle cx="0" cy="26" r="8" fill="${INK808}"/></g>`
    + `<path d="M110 -40 q14 10 0 24 M128 -52 q22 22 0 46" stroke="${INK808}" stroke-width="4" fill="none"/></g>`
    + `<g transform="translate(${bx} ${y2 + 80})"><path d="M-60 0 Q0 -40 60 0 Q0 40 -60 0Z" fill="#fff" stroke="${INK808}" stroke-width="6"/><circle cx="0" cy="0" r="18" fill="#3A8DFF" stroke="${INK808}" stroke-width="4"/><circle cx="0" cy="0" r="7" fill="${INK808}"/>`
    + [-30, 0, 30].map((a) => `<path d="M70 0 l70 0" transform="rotate(${a})" stroke="${P.sun}" stroke-width="7" stroke-linecap="round"/><path d="M128 -12 L144 0 L128 12" transform="rotate(${a})" stroke="${P.sun}" stroke-width="6" fill="none"/>`).join("") + `</g>`
    + `<g transform="translate(${bx} ${y3 + 120}) scale(.22)">${therm808({ v: .6 })}</g>`;
  const Hh = 860;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK808}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#D8E8FF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#2F6FD6", { a: "start", ls: 5 }) + s; }
// a dark room, a lamp at the left, an eye at the right (screen); o.on 0..1 the lamp lit; o.arrows 0..1 the arrows from the lamp into the eye
function eyeRoom808(t, o = {}) { const on = clamp(o.on || 0), ar = clamp(o.arrows || 0);
  let s = `<rect width="1920" height="1080" fill="${on > .5 ? "#F2E6C8" : "#0A0818"}"/>` + `<rect x="0" y="860" width="1920" height="220" fill="${on > .5 ? "#C9B48E" : "#100C22"}"/>`
    + `<rect x="300" y="800" width="360" height="40" rx="10" fill="${on > .5 ? "#A9703C" : "#1A1430"}"/><rect x="330" y="840" width="26" height="220" fill="${on > .5 ? "#9A6232" : "#1A1430"}"/><rect x="604" y="840" width="26" height="220" fill="${on > .5 ? "#9A6232" : "#1A1430"}"/>`
    + (on > .5 ? TF(480, 790, 1.6, lamp707(on)) : OP(.18, TF(480, 790, 1.6, lamp707(0))))
    + TF(1460, 520, 2.2, `<path d="M-90 0 Q0 -70 90 0 Q0 70 -90 0Z" fill="${on > .5 ? "#fff" : "#2A2440"}" stroke="${on > .5 ? INK808 : "#3E3666"}" stroke-width="7"/><circle cx="-14" cy="0" r="30" fill="${on > .5 ? "#3A8DFF" : "#2E2A50"}"/><circle cx="-14" cy="0" r="13" fill="${on > .5 ? INK808 : "#1A1430"}"/>`);
  if (ar > .02) for (let i = 0; i < 3; i++) { const y0 = 620 + (i - 1) * 60, x0 = 640, x1 = lerp(x0, 1230, ar), y1 = lerp(y0, 520 + (i - 1) * 24, ar);
    s += `<path d="M${x0} ${y0} L${n2(x1)} ${n2(y1)}" stroke="#E0A800" stroke-width="12" stroke-dasharray="30 18" stroke-linecap="round"/>` + (ar > .9 ? `<path d="M${n2(x1 - 34)} ${n2(y1 - 22)} L${n2(x1)} ${n2(y1)} L${n2(x1 - 34)} ${n2(y1 + 22)}" stroke="#E0A800" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : ""); }
  return s; }

/* ================================================================ the pick's cards and the lock-in ring ================================================================ */
function cardPic808(t, n) { const sky = `<rect x="-300" y="-300" width="600" height="600" fill="${["#E6F2FF", "#E4E2EC", "#FFF6D8", "#EAF6DC"][n]}"/><rect x="-300" y="150" width="600" height="170" fill="#C98A50"/>`;
  if (n === 1) return sky + TF(-40, 80, .82, torch808(t, { on: 0 })) + TF(170, -150, 1, `<circle r="58" fill="#fff" stroke="${INK808}" stroke-width="7"/>` + T(0, 16, "OFF", 40, "#8E86A8"));
  if (n === 2) return sky + TF(-120, 110, .72, `<g transform="rotate(-24)">${torch808(t, { on: 1, beam: 420 })}</g>`) + TF(-160, -170, 1, `<circle r="58" fill="${P.sun}" stroke="${INK808}" stroke-width="7"/>` + T(0, 16, "ON", 44, INK808));
  if (n === 3) return sky + TF(0, 90, .8, battery707({ L: 420, H: 170 }));
  return sky + TF(-110, 150, .55, robot808(t, {})) + TF(130, 120, .38, battery707({ L: 420, H: 170 })) + TF(150, -160, 1, `<circle r="66" fill="${P.sun}" stroke="${INK808}" stroke-width="8"/>` + T(0, 30, "?", 90, INK808)); }
