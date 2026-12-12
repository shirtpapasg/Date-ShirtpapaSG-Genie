// p5e24art.js: P5 EP24 Explained "Circuit Diagrams: Circuit Symbols, Open Switch | Can You Build a Circuit From a Map? | P5 EP24"
// (10 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e20art.js (p5e21art.js is not on this page); reuses P5 EP14's
// Help Desk (desk514 = P4 EP2's deskV3 with the plain SCIENCE HELP DESK sign) on the baked void deck vdv2.
// Every top-level name ends in 524 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   battery524        a real battery (a cylinder, side view): + at the bump end, − at the flat end, both marked (o.dir -1: + at the left)
//   bulb524           a real bulb in a bulb holder (origin the holder's foot), o.lit 0..1 (a soft glow, never a flash)
//   switch524         a real lever switch on its base (origin the base's foot), o.open 0..1 (the lever lifted: a gap at its far post)
//   clip524           a crocodile clip at a wire's end; wire524 a clip wire along a path (plastic covered, a clip at each end)
//   realCircuit524    the bench circuit on a board: two batteries in a holder (joined + to −), a bulb in its holder, a lever switch, three
//                     clip wires (o.open: the switch; o.lit: the bulb; o.hl: one part glowing; o.noBulb: the bulb off the board)
//   symBat524 ...     the CIRCUIT SYMBOLS to the standard (Q17, the teacher, 30 Nov; the textbook's names): a battery = a long thin line
//                     (+, the positive terminal) and a short thick line (−) side by side with a small gap; two batteries = two battery symbols
//                     joined long line to short line; a bulb = a circle with a cross inside; a wire = a straight line; a switch = two small
//                     dots and a short hinged line, lifted with a visible gap (open) or lying across (closed). The word "cell" is never used.
//   diagram524        a neat circuit diagram: ruler-straight lines, square corners, two batteries on top, the bulb on the right, the switch on
//                     the bottom (o.open, o.lit, o.flow: flow dashes ONLY when the switch is closed; o.hl one symbol glowing)
//   trainMap524       a made-up train-style line map (three lines in made-up colours, station dots, no names, no logo) that morphs (o.m)
//                     into the circuit diagram: its loop line straightens into the wires, the stations fade, the symbols appear
//   screen524         the Help Desk's wall screen showing the map (o.m)
//   worksheet524      Momo's worksheet: "Build this circuit." and the diagram (the switch drawn OPEN, as she copied it)
//   shaded524         a slow, careful shaded pencil drawing of a real battery and bulb (o.u: how much is drawn)
//   tray524           a tray of real parts (a battery, a bulb in its holder, a lever switch, a coiled clip wire)
//   curlyWire524      a curly real wire that straightens (o.u) into a ruled line with square corners
//   cardPic524        the card pictures: 1 YES: THE BATTERIES ARE THERE (two batteries, a bright bulb), 2 NO: THE OPEN SWITCH (the open switch
//                     symbol, its gap ringed, a dark bulb), 3 YES, BUT ONLY DIMLY (a faintly lit bulb); 0 the ring's (a bulb and a "?")
//   easelB524         Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2 (EP21 line 3): "A circuit diagram
//                     must look like a picture of the real parts." (o.strike: red through "must look like a picture of the real parts"; o.fix:
//                     the green rewrite "A circuit diagram uses circuit symbols, not pictures."; the shaded doodle turns into neat symbols)
//   safe524           the yellow ⚠ SAFE HANDS badge: a battery circuit with a tick; a wall socket with a cross and NEVER TOUCH (drawn calmly)
//   tap524            a dripping tap (for "water and electricity don't mix")
// THE SCIENCE IN THE PICTURES (P5 vocabulary): electricity flows from the battery, round the wires and through the bulb and the closed switch
// and back (a closed circuit: the bulb lights); an open switch is a gap, so no electric current flows anywhere and the bulb stays dark (no
// flow dashes at all); batteries are joined + to − (bump to flat end); nothing is "used up"; no electrons, voltage or resistance.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e524Bat", [[0, "#FFC24A"], [.5, "#FF9838"], [1, "#D9641C"]]) + lg("e524Wood", [[0, "#F2DDB4"], [1, "#DDBF8A"]])
  + lg("e524Silver", [[0, "#F4F6FA"], [.5, "#B8C0CA"], [1, "#8E98A6"]]) + lg("e524Tray", [[0, "#DCE6F0"], [1, "#B6C4D4"]])
  + rg("e524Glow", [[0, "#FFF6B0", .95], [.45, "#FFD34D", .55], [1, "#FFB13B", 0]]) + rg("e524Soft", [[0, "#FFFFFF", .9], [1, "#FFFFFF", 0]]))(window.XDEFSE4C);
const INK524 = INK519, FAM524 = "Atkinson Hyperlegible";
let _i524 = 0; const id524 = (p) => p + "524_" + (++_i524);
const pl524 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
// a point at fraction u along a polyline (by length)
const along524 = (P, u) => { const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i] || i === L.length - 1) { const f = L[i] ? Math.min(1, r / L[i]) : 0; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)]; } r -= L[i]; } return P[P.length - 1]; };
const glow524 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e524Glow)" opacity="${n2(Math.min(1, a))}"/>` : "";

/* ================================================================ the real parts ================================================================ */
// a battery (side view), origin its middle, 230 x 84: the + bump end at the right (o.dir -1: at the left); + and − marked
function battery524(o = {}) { const d = o.dir || 1;
  return `<g transform="scale(${d} 1)"><rect x="-112" y="-42" width="210" height="84" rx="14" fill="url(#e524Bat)" stroke="${INK524}" stroke-width="6"/>`
    + `<rect x="46" y="-42" width="52" height="84" fill="#3A3550" stroke="${INK524}" stroke-width="6"/><path d="M-104 -26 H90" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>`
    + `<rect x="97" y="-17" width="17" height="34" rx="5" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="5"/><rect x="-119" y="-30" width="9" height="60" rx="3" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="3"/></g>`
    + T(d * 72, 17, "+", 50, "#fff") + T(-d * 72, 15, "−", 56, INK524); }
// a battery holder for two batteries end to end (joined + to −), origin its middle; its leads leave at x ±250
function batPair524(o = {}) { return `<rect x="-244" y="-56" width="488" height="112" rx="16" fill="#3C4A5C" stroke="${INK524}" stroke-width="6"/><rect x="-236" y="-46" width="472" height="92" rx="12" fill="#2A3442"/>`
    + `<rect x="-252" y="-22" width="16" height="44" rx="4" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="4"/><rect x="236" y="-22" width="16" height="44" rx="4" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="4"/>`
    + TF(-114, 0, 1, battery524()) + TF(116, 0, 1, battery524()); }
// a bulb in a bulb holder, origin the holder's foot; leads at (±62, -26); o.lit 0..1
function bulb524(t, o = {}) { const L = clamp(o.lit || 0), fl = L > .02 ? .9 + .1 * Math.sin(t * 11) : 0;
  let s = glow524(0, -150, 120 + 90 * L, L * .95 * (fl || 1));
  s += `<rect x="-84" y="-44" width="168" height="44" rx="10" fill="#4A5A6E" stroke="${INK524}" stroke-width="6"/>`
    + [-62, 62].map((x) => `<circle cx="${x}" cy="-24" r="11" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="4"/><path d="M${x - 6} -24 H${x + 6}" stroke="${INK524}" stroke-width="3"/>`).join("")
    + `<rect x="-34" y="-92" width="68" height="50" rx="6" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="5"/>` + [-80, -68, -56].map((y) => `<path d="M-32 ${y} H32" stroke="#7E8896" stroke-width="4"/>`).join("");
  s += `<circle cx="0" cy="-150" r="62" fill="${L > .02 ? "#FFF4B8" : "#EAF4FF"}" stroke="${INK524}" stroke-width="6" opacity=".95"/>`
    + `<path d="M-14 -94 L-16 -150 M14 -94 L16 -150" stroke="#6A6A72" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M-16 -150 l6 -10 l6 10 l6 -10 l6 10 l6 -10" stroke="${L > .02 ? "#FF8A1E" : "#7A6A5A"}" stroke-width="${L > .02 ? 6 : 4}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
    + `<path d="M-38 -176 Q-40 -196 -22 -202" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  if (L > .3) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2, r0 = 82, r1 = 82 + 34 * L; s += `<path d="M${n2(Math.cos(a) * r0)} ${n2(-150 + Math.sin(a) * r0)} L${n2(Math.cos(a) * r1)} ${n2(-150 + Math.sin(a) * r1)}" stroke="#FFC21A" stroke-width="8" stroke-linecap="round" opacity="${n2(L * .9)}"/>`; }
  return s; }
// a lever switch, origin the base's foot; leads at (±112, -18); o.open 0..1 (the lever lifted about 42 degrees: a clear gap at the far post)
function switch524(t, o = {}) { const a = -42 * clamp(o.open || 0);
  return `<rect x="-130" y="-36" width="260" height="36" rx="10" fill="#C8955E" stroke="${INK524}" stroke-width="6"/><path d="M-120 -24 H120" stroke="#E0B47E" stroke-width="5" opacity=".7"/>`
    + [-112, 112].map((x) => `<circle cx="${x}" cy="-18" r="10" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="4"/>`).join("")
    + `<rect x="-92" y="-82" width="28" height="48" rx="5" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="5"/>`                // the hinge post
    + `<path d="M66 -34 V-82 M94 -34 V-82" stroke="${INK524}" stroke-width="13" stroke-linecap="round"/><path d="M66 -34 V-82 M94 -34 V-82" stroke="#C9D2DC" stroke-width="6" stroke-linecap="round"/>`   // the clip post
    + `<g transform="rotate(${n2(a)} -78 -66)"><rect x="-84" y="-74" width="196" height="16" rx="6" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="5"/><rect x="104" y="-82" width="52" height="32" rx="12" fill="#E8304A" stroke="${INK524}" stroke-width="5"/></g>`
    + `<circle cx="-78" cy="-66" r="9" fill="${INK524}"/>`; }
// a crocodile clip (origin its jaws' tip), pointing along angle a (deg)
const clip524 = (x, y, a, col = "#C9D2DC") => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"><path d="M0 0 L-34 -11 L-52 -8 L-52 8 L-34 11Z" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="4" stroke-linejoin="round"/><path d="M-4 0 L-30 -6 M-4 0 L-30 6" stroke="${INK524}" stroke-width="2.5"/><rect x="-86" y="-10" width="36" height="20" rx="6" fill="${col}" stroke="${INK524}" stroke-width="4"/></g>`;
// a clip wire along path d (from p0 to p1), its colour col; a clip at each end facing along the wire
function wire524(d, p0, a0, p1, a1, col) { return `<path d="${d}" stroke="${INK524}" stroke-width="19" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="11" fill="none" stroke-linecap="round"/>`
    + `<path d="${d}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".35" transform="translate(-2 -3)"/>` + clip524(p0[0], p0[1], a0, col) + clip524(p1[0], p1[1], a1, col); }
// the bench circuit on its board (origin the board's middle; 1000 x 620): batteries top left, the bulb at the right, the switch at the bottom
const RC524 = { bat: [-170, -190], bulb: [330, -10], sw: [0, 250], batW: 520, bulbH: 230, swW: 300 };
function realCircuit524(t, o = {}) { const hl = o.hl || {}, open = o.open === undefined ? 0 : o.open, lit = o.lit === undefined ? (open < .05 ? 1 : 0) : o.lit;
  let s = (o.board === false ? "" : `<g filter="url(#drop)"><rect x="-500" y="-310" width="1000" height="620" rx="26" fill="url(#e524Wood)" stroke="#A9703C" stroke-width="8"/></g>`
    + [-200, -60, 90, 230].map((y, i) => `<path d="M-470 ${y} Q-200 ${y + 10 * Math.sin(i)} 0 ${y - 6} T470 ${y + 4}" stroke="#C9A46E" stroke-width="3" fill="none" opacity=".6"/>`).join(""));
  const [bx, by] = RC524.bat, [lx, ly] = RC524.bulb, [sx, sy] = RC524.sw;
  s += glow524(bx, by, 330, hl.bat || 0) + glow524(lx, ly - 120, 220, hl.bulb || 0) + glow524(sx, sy - 40, 230, hl.sw || 0);
  // the wires first (under the parts' leads): + of the batteries (right) to the bulb; the bulb to the switch; the switch back to − (left)
  // o.parts {bat, bulb, sw}: which parts are on the board yet (default all); o.wires false: no wires yet (the build-from-a-diagram shot)
  // fix 12 Dec: every clip faces along its own wire (the blue clip at the bulb's right lead pointed away from its wire, -60, and the black
  // clip at the batteries' - end pointed across its wire, 0), and the clips are drawn again OVER the parts, so each one visibly bites its screw
  const pa = o.parts || { bat: 1, bulb: 1, sw: 1 }; let clips = "";
  if (o.wires !== false) { s += wire524(`M${bx + 262} ${by} C${bx + 400} ${by - 40} ${lx - 120} ${ly - 150} ${lx - 62} ${ly - 26}`, [bx + 254, by], 180, [lx - 60, ly - 26], 60, "#E8304A");
  clips += clip524(bx + 254, by, 180, "#E8304A") + (pa.bulb && !o.noBulb ? clip524(lx - 60, ly - 26, 60, "#E8304A") : "");
  if (!o.noBulb) { s += wire524(`M${lx + 62} ${ly - 26} C${lx + 150} ${ly + 90} ${sx + 260} ${sy - 10} ${sx + 112} ${sy - 18}`, [lx + 60, ly - 26], -127, [sx + 110, sy - 18], 180, "#2F6FD6");
    clips += (pa.bulb ? clip524(lx + 60, ly - 26, -127, "#2F6FD6") : "") + clip524(sx + 110, sy - 18, 180, "#2F6FD6"); }
  else { s += wire524(`M${sx + 112} ${sy - 18} C${sx + 300} ${sy - 30} ${sx + 420} ${sy - 160} ${sx + 620} ${sy - 260}`, [sx + 110, sy - 18], 180, [sx + 620, sy - 260], -30, "#2F6FD6"); clips += clip524(sx + 110, sy - 18, 180, "#2F6FD6"); }
  s += wire524(`M${sx - 112} ${sy - 18} C${sx - 320} ${sy} ${bx - 420} ${by + 160} ${bx - 262} ${by}`, [sx - 110, sy - 18], 0, [bx - 254, by], -45, "#2B2F3A");
  clips += clip524(sx - 110, sy - 18, 0, "#2B2F3A") + clip524(bx - 254, by, -45, "#2B2F3A"); }
  s += (pa.bat ? TF(bx, by, 1, batPair524()) : "") + (o.noBulb || !pa.bulb ? "" : TF(lx, ly, 1, bulb524(t, { lit }))) + (pa.sw ? TF(sx, sy, 1, switch524(t, { open })) : "") + clips;
  return s; }

/* ================================================================ the circuit symbols (to the standard) ================================================================ */
const SW524 = 10;   // the line width of a diagram (a ruler-straight ink line)
const ln524 = (d, w = SW524, c = INK524) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="square" stroke-linejoin="miter"/>`;
// one battery on a horizontal wire at (x, y): the short thick line (−) at the left, the long thin line (+) at the right; o.pm: + and − marks
const batSym524 = (x, y, o = {}) => `<path d="M${n2(x - 18)} ${n2(y - 34)} V${n2(y + 34)}" stroke="${o.c || INK524}" stroke-width="20"/><path d="M${n2(x + 18)} ${n2(y - 68)} V${n2(y + 68)}" stroke="${o.c || INK524}" stroke-width="9"/>`
  + (o.pm ? T(x + 48, y - 74, "+", 50, "#C2183A") + T(x - 46, y - 46, "−", 56, "#2F6FD6") : "");
// the bulb on a wire at (x, y): a circle with a cross inside (the circle filled with o.fill)
const bulbSym524 = (x, y, o = {}) => { const r = 56, c = .7071 * r; return (o.lit > .02 ? glow524(x, y, 150, o.lit) : "") + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${o.lit > .02 ? "#FFF2A8" : (o.fill || "#FFFDF6")}" stroke="${o.c || INK524}" stroke-width="${SW524}"/>`
  + `<path d="M${n2(x - c)} ${n2(y - c)} L${n2(x + c)} ${n2(y + c)} M${n2(x + c)} ${n2(y - c)} L${n2(x - c)} ${n2(y + c)}" stroke="${o.c || INK524}" stroke-width="${SW524}"/>`; };
// the switch on a horizontal wire at (x, y): two small dots 120 apart, the lever hinged at the left dot; open 0..1 lifts it 32 degrees
const swSym524 = (x, y, open, o = {}) => { const a = -32 * clamp(open) * Math.PI / 180, L = 124, ex = x - 60 + L * Math.cos(a), ey = y + L * Math.sin(a);
  return `<path d="M${n2(x - 60)} ${n2(y)} L${n2(ex)} ${n2(ey)}" stroke="${o.c || INK524}" stroke-width="${SW524}" stroke-linecap="round"/>`
    + `<circle cx="${n2(x - 60)}" cy="${n2(y)}" r="13" fill="${o.c || INK524}"/><circle cx="${n2(x + 60)}" cy="${n2(y)}" r="13" fill="${o.c || INK524}"/>`; };
// standalone symbols with short wire ends (origin the middle; about 300 wide), for the ZOOM IN! inserts
const symBat524 = (o = {}) => ln524("M-150 0 H-18 M18 0 H150", SW524, o.c) + batSym524(0, 0, o);
// the pair's + and − marks: − by the left battery's short line, + by the right battery's long line
const pm2524 = (x, y) => T(x + 108, y - 74, "+", 50, "#C2183A") + T(x - 106, y - 46, "−", 56, "#2F6FD6");
const symBat2524 = (o = {}) => ln524("M-210 0 H-78 M-42 0 H42 M78 0 H210", SW524, o.c) + batSym524(-60, 0, { c: o.c }) + batSym524(60, 0, { c: o.c }) + (o.pm ? pm2524(0, 0) : "");
const symBulb524 = (o = {}) => ln524("M-170 0 H-56 M56 0 H170", SW524, o.c) + bulbSym524(0, 0, o);
const symWire524 = (o = {}) => ln524("M-170 0 H170", SW524, o.c);
const symSwitch524 = (open, o = {}) => ln524("M-180 0 H-60 M60 0 H180", SW524, o.c) + swSym524(0, 0, open, o);

/* ================================================================ the circuit diagram ================================================================ */
// origin its middle; the loop 840 x 500: two batteries joined long line to short line on the top side (the long line of the right one is +),
// the bulb on the right side, the switch on the bottom side. LOOP524 = the path electricity takes, out of + and back to −.
const DG524 = { W: 420, H: 250, bat: [0, -250], bulb: [420, 0], sw: [0, 250] };
const LOOP524 = [[78, -250], [420, -250], [420, 250], [-420, 250], [-420, -250], [-78, -250]];
function diagram524(t, o = {}) { const W = DG524.W, H = DG524.H, open = o.open === undefined ? 0 : clamp(o.open), c = o.c || INK524, hl = o.hl || {};
  let s = "";
  if (o.paper) s += `<g filter="url(#dropS)"><rect x="${-W - 90}" y="${-H - 120}" width="${2 * W + 180}" height="${2 * H + 220}" rx="24" fill="${o.paper}"/></g>`;
  s += glow524(0, -H, 230, hl.bat || 0) + glow524(W, 0, 190, hl.bulb || 0) + glow524(0, H, 190, hl.sw || 0);
  s += ln524(`M-78 ${-H} H${-W} V${H} H-60 M60 ${H} H${W} V56 M${W} -56 V${-H} H78 M-42 ${-H} H42`, SW524, c);
  // the flow dashes: ONLY in a closed circuit; they all move together (never one part before another)
  // fix 12 Dec: small round beads riding ON the solid ink line (the 26-on / 54-off dashes, wider than the line, read as a broken wire in stills)
  if (o.flow > .02 && open < .03) { const off = n2(-((t * (o.speed || 160)) % 60)), da = `stroke-dasharray="0.1 59.9" stroke-dashoffset="${off}"`;
    const d = `M78 ${-H} H${W} V${H} H${-W} V${-H} H-78 M-42 ${-H} H42`;
    s += `<path d="${d}" stroke="#FFF6B0" stroke-width="28" fill="none" ${da} stroke-linecap="round" opacity="${n2(o.flow * .45)}"/><path d="${d}" stroke="#FFC21A" stroke-width="17" fill="none" ${da} stroke-linecap="round" opacity="${n2(o.flow)}"/>`; }
  s += batSym524(-60, -H, { c }) + batSym524(60, -H, { c }) + (o.pm ? pm2524(0, -H) : "") + bulbSym524(W, 0, { c, lit: o.lit || 0 }) + swSym524(0, H, open, { c });
  return s; }

/* ================================================================ the train-style map (made up) ================================================================ */
// a rounded-rectangle path (half sizes w, h; corner radius r)
const rrect524 = (w, h, r) => { r = Math.max(0, Math.min(r, w, h)); return `M${n2(-w + r)} ${-h} H${n2(w - r)} Q${w} ${-h} ${w} ${n2(-h + r)} V${n2(h - r)} Q${w} ${h} ${n2(w - r)} ${h} H${n2(-w + r)} Q${-w} ${h} ${-w} ${n2(h - r)} V${n2(-h + r)} Q${-w} ${-h} ${n2(-w + r)} ${-h}Z`; };
const mixC524 = (a, b, u) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, "0")).join(""); };
// o.m 0..1: the map (0) becomes the circuit diagram (1); o.open: the diagram's switch
function trainMap524(t, o = {}) { const m = clamp(o.m || 0), W = DG524.W, H = DG524.H, fade = 1 - clamp(m * 1.6);
  let s = "";
  const lineA = `M-520 -40 H-160 L60 160 H540`, lineB = `M-140 -360 V-120 Q-140 -60 -80 -20 L280 360`;
  if (fade > .01) s += OP(fade, `<path d="${lineA}" stroke="#0F9E8E" stroke-width="22" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${lineB}" stroke="#8B5CF6" stroke-width="22" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`);
  s += `<path d="${rrect524(W, H, lerp(130, 0, m))}" stroke="${mixC524("#F28C28", INK524, m)}" stroke-width="${n2(lerp(24, SW524, m))}" fill="none" stroke-linejoin="${m > .9 ? "miter" : "round"}"/>`;
  if (fade > .01) { const st = [[-300, -250], [130, -250], [420, -60], [420, 140], [200, 250], [-200, 250], [-420, 60], [-420, -110], [-360, -40], [260, 160], [-140, -250], [-140, -160]];
    s += OP(fade, st.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 4 === 0 ? 22 : 16}" fill="#fff" stroke="${INK524}" stroke-width="7"/>` + (i % 4 === 0 ? `<circle cx="${x}" cy="${y}" r="8" fill="${INK524}"/>` : "")).join("")); }
  if (m > .3) { const k = clamp((m - .3) / .5); s += OP(k, `<rect x="-120" y="${-H - 80}" width="240" height="160" fill="${o.bgc || "#FFFDF6"}"/><rect x="${W - 80}" y="-80" width="160" height="160" fill="${o.bgc || "#FFFDF6"}"/><rect x="-90" y="${H - 50}" width="180" height="80" fill="${o.bgc || "#FFFDF6"}"/>`
    + ln524(`M-120 ${-H} H-78 M-42 ${-H} H42 M78 ${-H} H120 M${W} -80 V-56 M${W} 56 V80 M-90 ${H} H-60 M60 ${H} H90`) + batSym524(-60, -H) + batSym524(60, -H) + bulbSym524(W, 0, { fill: o.bgc }) + swSym524(0, H, o.open === undefined ? 1 : o.open)); }
  return s; }
// the Help Desk's wall screen (origin its middle, 640 x 420) showing the map
function screen524(t, o = {}) { return `<path d="M-30 210 L-60 330 M30 210 L60 330" stroke="#4A5A6A" stroke-width="12" stroke-linecap="round" opacity="${o.stand ? 1 : 0}"/>`
    + `<g filter="url(#drop)"><rect x="-330" y="-220" width="660" height="440" rx="26" fill="#2B2F3A"/></g><rect x="-306" y="-196" width="612" height="392" rx="12" fill="#FFFDF6"/>`
    + TF(0, 6, .62, trainMap524(t, { m: o.m || 0, open: o.open })); }

/* ================================================================ Momo's worksheet ================================================================ */
// origin its middle, 520 x 680: "Build this circuit." and the diagram with the switch drawn OPEN
function worksheet524(t, o = {}) { return `<g filter="url(#dropS)"><rect x="-260" y="-340" width="520" height="680" rx="10" fill="#FFFFFF"/></g><rect x="-260" y="-340" width="520" height="80" rx="10" fill="#DFF1FF"/>`
    + T(0, -286, "WORKSHEET", 40, "#1F5FA8", { ls: 4 }) + `<text x="-220" y="-200" font-family="${FAM524}" font-weight="700" font-size="34" fill="${INK524}">Build this circuit.</text>`
    + TF(0, 20, .44, diagram524(t, { open: o.open === undefined ? 1 : o.open }))
    + [200, 250, 300].map((y) => `<path d="M-220 ${y} H220" stroke="#C9D6E6" stroke-width="4"/>`).join(""); }

/* ================================================================ the slow shaded drawing ================================================================ */
// a careful pencil drawing of a real battery and bulb (origin the middle, about 760 x 420); o.u 0..1 how much is drawn (left to right)
function shaded524(t, o = {}) { const u = o.u === undefined ? 1 : clamp(o.u), cid = id524("sh"), g = "#6E6A7A", hatch = (x0, y0, x1, y1, n, a = 1) => [...Array(n)].map((_, i) => { const f = i / (n - 1); return `<path d="M${n2(lerp(x0, x1, f))} ${y0} l${n2(-30 * a)} ${y1 - y0}" stroke="${g}" stroke-width="3" opacity=".55"/>`; }).join("");
  let s = `<rect x="-380" y="-200" width="400" height="190" rx="40" fill="none" stroke="${g}" stroke-width="5"/><rect x="-380" y="-200" width="400" height="190" rx="40" fill="#E8E4EE" opacity=".5"/>`
    + hatch(-350, -190, -30, -20, 16) + `<path d="M20 -150 h26 v90 h-26" fill="none" stroke="${g}" stroke-width="5"/><path d="M-370 -180 Q-200 -196 0 -182" stroke="#fff" stroke-width="10" fill="none" opacity=".7"/>`
    + `<path d="M-370 -160 Q-372 -110 -370 -30 M-330 -194 Q-332 -110 -330 -14" stroke="${g}" stroke-width="2.5" opacity=".6"/>` + T(-240, -86, "−", 46, g) + T(-110, -86, "+", 46, g);
  s += `<circle cx="210" cy="-40" r="120" fill="#EEF0F6" stroke="${g}" stroke-width="5"/>` + hatch(110, -120, 300, 60, 12, .6)
    + `<path d="M150 70 H270 V170 H150Z" fill="#DDD8E4" stroke="${g}" stroke-width="5"/>` + [90, 110, 130, 150].map((y) => `<path d="M150 ${y} Q210 ${y + 8} 270 ${y}" stroke="${g}" stroke-width="4" fill="none"/>`).join("")
    + `<path d="M185 70 L180 -30 L195 -55 L210 -30 L225 -55 L240 -30 L235 70" stroke="${g}" stroke-width="4" fill="none"/><path d="M130 -110 Q150 -150 196 -150" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  if (u >= 1) return s;
  return `<clipPath id="${cid}"><rect x="-400" y="-260" width="${n2(820 * u)}" height="480"/></clipPath><g clip-path="url(#${cid})">${s}</g>`
    + (u > 0 ? `<g transform="translate(${n2(-400 + 820 * u)} ${n2(-60 + 60 * Math.sin(t * 14))}) rotate(30)"><rect x="-10" y="-120" width="20" height="110" fill="#FFC24A" stroke="${INK524}" stroke-width="4"/><path d="M-10 -10 L0 16 L10 -10Z" fill="#E9C8A0" stroke="${INK524}" stroke-width="4"/><path d="M-3 8 L0 16 L3 8Z" fill="${INK524}"/></g>` : ""); }

/* ================================================================ the tray of parts, the curly wire ================================================================ */
// a tray of real parts (origin the tray's middle, 900 x 300); o.gone = parts already taken out ({bat, bulb, sw, wire})
function tray524(t, o = {}) { const g = o.gone || {};
  let s = `<g filter="url(#drop)"><path d="M-450 -120 H450 L420 150 H-420Z" fill="url(#e524Tray)" stroke="${INK524}" stroke-width="7" stroke-linejoin="round"/></g><path d="M-440 -110 H440" stroke="#fff" stroke-width="6" opacity=".6"/>`;
  if (!g.bat) s += TF(-290, 10, .8, battery524());
  if (!g.bulb) s += TF(-50, 110, .62, bulb524(t, {}));
  if (!g.wire) s += `<path d="M70 40 q25 -40 50 0 t50 0 t50 0" stroke="${INK524}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M70 40 q25 -40 50 0 t50 0 t50 0" stroke="#E8304A" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  if (!g.sw) s += TF(330, 100, .55, switch524(t, { open: 1 }));
  return s; }
// a curly real wire that straightens into a ruled line with square corners (origin the middle; the L-shape from (-420, -200) to (420, 200))
function curlyWire524(t, o = {}) { const u = eio(clamp(o.u || 0)), N = 60, pts = [];
  const sq = (f) => f < .5 ? [lerp(-420, 420, f / .5), -200] : [420, lerp(-200, 200, (f - .5) / .5)];   // the ruled line: right, then a square corner, down
  for (let i = 0; i <= N; i++) { const f = i / N, [x, y] = sq(f), w = (1 - u) * (60 * Math.sin(f * 30) + 40 * Math.sin(f * 11 + 1)), wy = (1 - u) * (80 * Math.cos(f * 30) + 120 * Math.sin(f * 4));
    pts.push([x + (f < .5 ? 0 : w), y + (f < .5 ? wy : 0) + (1 - u) * 60 * Math.sin(f * 7)]); }
  const d = pl524(pts), col = mixC524("#E8304A", INK524, u);
  return `<path d="${d}" stroke="${INK524}" stroke-width="${n2(lerp(20, SW524 + 4, u))}" fill="none" stroke-linecap="round" stroke-linejoin="${u > .95 ? "miter" : "round"}"/>`
    + `<path d="${d}" stroke="${col}" stroke-width="${n2(lerp(12, SW524, u))}" fill="none" stroke-linecap="round" stroke-linejoin="${u > .95 ? "miter" : "round"}"/>`
    + OP(1 - u, clip524(-420, pts[0][1], 180, "#E8304A") + clip524(pts[N][0], 200 + (1 - u) * 0, 90, "#E8304A")); }

/* ================================================================ the card pictures ================================================================ */
// 1 YES: THE BATTERIES ARE THERE (two batteries and a bright bulb), 2 NO: THE OPEN SWITCH (the open switch symbol, its gap ringed, the bulb
// dark), 3 YES, BUT ONLY DIMLY (a faintly lit bulb); 0 the ring's: a bulb and a "?"
function cardPic524(t, n) { const bgc = ["#E6F2FF", "#FFF4E6", "#EEF2F8", "#F4EEFF"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  if (n === 0) s += TF(-70, 150, 1.15, bulb524(t, {})) + TF(150, 10, 1, `<circle r="80" fill="${P.sun}" stroke="${INK524}" stroke-width="8"/>` + T(0, 34, "?", 104, INK524));
  if (n === 1) s += TF(-150, -40, .78, battery524()) + TF(-150, 60, .78, battery524()) + TF(120, 160, 1.05, bulb524(t, { lit: 1 }));
  if (n === 2) s += TF(-40, -10, 1.15, symSwitch524(1)) + `<circle cx="34" cy="-36" r="62" fill="none" stroke="${TRACE_RED}" stroke-width="9"/>` + TF(150, 210, .6, bulb524(t, { lit: 0 }));
  if (n === 3) s += `<circle cx="0" cy="-20" r="150" fill="url(#e524Glow)" opacity=".28"/>` + TF(0, 150, 1.25, bulb524(t, { lit: .12 }));
  return s; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("A circuit diagram must look like a picture of the real parts."): "must look like a picture of the
// real parts" struck through in red, the green rewrite under it ("A circuit diagram uses circuit symbols, not pictures."); lines 1 and 3 correct
const NTS524 = 46, NX524 = -650;
const NOTES524 = [["Each part of a circuit has", "its own symbol."], ["A circuit diagram must look like", "a picture of the real parts."], ["The long line of a battery symbol", "is its positive terminal."]];
function easelB524(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK524, z = NTS524) => `<text x="${n2(x)}" y="${y}" font-family="${FAM524}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0, band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826, y2 = y1 + 164, y3 = y2 + 164 + g;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX524, y1 + 62, NOTES524[0][0]) + row(NX524, y1 + 120, NOTES524[0][1]);
  // line 2: "A circuit diagram " then the struck part "must look like" / "a picture of the real parts."
  const p0 = "A circuit diagram ", xa = NX524 + tw(p0, NTS524, 700, FAM524), xe = NX524 + tw(NOTES524[1][0], NTS524, 700, FAM524), xe2 = NX524 + tw(NOTES524[1][1], NTS524, 700, FAM524), grey = st > .5 ? "#8E86A8" : INK524;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX524, y2 + 60, p0) + row(xa, y2 + 60, "must look like", grey) + row(NX524, y2 + 118, NOTES524[1][1], grey);
  if (st > .02) { const L1 = xe - xa + 16, L2 = xe2 - NX524 + 16, tot = L1 + L2, a = clamp(st * tot / L1), b = clamp((st * tot - L1) / L2);
    s += `<path d="M${n2(xa - 8)} ${y2 + 44} H${n2(xa - 8 + L1 * a)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + (b > 0 ? `<path d="M${NX524 - 8} ${y2 + 102} H${n2(NX524 - 8 + L2 * b)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "A circuit diagram uses circuit", f2 = "symbols, not pictures.", fz = 42, w = tw(f1, fz, 700, FAM524), cid = id524("bfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX524 - 40}" y="${y2 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX524 - 40}" y="${y2 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX524 + 4} ${y2 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX524 + 40}" y="${y2 + 184}" font-family="${FAM524}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX524 + 40}" y="${y2 + 242}" font-family="${FAM524}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX524, y3 + 60, NOTES524[2][0]) + row(NX524, y3 + 120, NOTES524[2][1]);
  // the doodles (right column): 1 a battery symbol and a bulb symbol; 2 the careful shaded drawing, which turns into neat symbols after the fix;
  // 3 a battery symbol with + on the long line
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 74}) scale(.36)">${ln524("M-260 0 H-118 M-82 0 H40 M150 0 H260", 14) + batSym524(-100, 0) + bulbSym524(96, 0)}</g>`;
  s += `<g transform="translate(${bx - 10} ${y2 + 64 + g / 2})">` + OP(1 - sw, TF(0, 0, .3, shaded524(t, {}))) + OP(sw, `<g transform="scale(.36)">${ln524("M-260 0 H-118 M-82 0 H40 M150 0 H260", 14) + batSym524(-100, 0) + bulbSym524(96, 0)}</g>`) + `</g>`;
  s += `<g transform="translate(${bx} ${y3 + 74}) scale(.42)">${ln524("M-170 0 H-18 M18 0 H170", 14) + batSym524(0, 0, { pm: true })}</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK524}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><path d="M-470 0 h-40 M470 0 h40" stroke="#6E4426" stroke-width="16" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="5"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ SAFE HANDS ================================================================ */
// a warning triangle with "!" (origin its middle)
const warn524 = (k = 1) => `<g transform="scale(${k})"><path d="M0 -62 L66 52 H-66Z" fill="${P.sun}" stroke="${INK524}" stroke-width="9" stroke-linejoin="round"/><path d="M0 -24 V16" stroke="${INK524}" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="34" r="7" fill="${INK524}"/></g>`;
// a wall socket (origin its middle, 240 x 240): three rectangular holes and a small rocker switch; drawn calmly
const socket524 = () => `<g filter="url(#dropS)"><rect x="-120" y="-120" width="240" height="240" rx="22" fill="#FFFFFF" stroke="${INK524}" stroke-width="7"/></g><rect x="-100" y="-100" width="200" height="200" rx="14" fill="#F2F4F8"/>`
  + `<rect x="-12" y="-74" width="24" height="44" rx="4" fill="${INK524}"/><rect x="-62" y="10" width="44" height="22" rx="4" fill="${INK524}"/><rect x="18" y="10" width="44" height="22" rx="4" fill="${INK524}"/>`
  + `<rect x="54" y="-86" width="34" height="50" rx="6" fill="#E6E9EF" stroke="${INK524}" stroke-width="4"/><path d="M58 -64 H84" stroke="#C2183A" stroke-width="5"/>`;
// the badge: origin its middle (1500 x 760): a yellow ⚠ SAFE HANDS header; left: a battery circuit built from a diagram, a big green tick;
// right: a wall socket, a big red cross, NEVER TOUCH. o.a / o.b: how far the left / right panel has come in (0..1)
function safe524(t, o = {}) { const a = clamp(o.a === undefined ? 1 : o.a), b = clamp(o.b === undefined ? 1 : o.b);
  let s = `<g filter="url(#drop)"><rect x="-750" y="-380" width="1500" height="760" rx="44" fill="#FFF8EA" stroke="${INK524}" stroke-width="10"/></g>`
    + `<rect x="-750" y="-380" width="1500" height="150" rx="44" fill="${P.sun}" stroke="${INK524}" stroke-width="10"/><rect x="-745" y="-290" width="1490" height="56" fill="${P.sun}"/>`
    + TF(-330, -305, .9, warn524()) + T(60, -276, "SAFE HANDS", 92, INK524, { ls: 6 }) + TF(440, -305, .9, warn524());
  s += OP(a, TF(-370, 80, .5, realCircuit524(t, { open: 0, lit: 1 })) + TF(-370, 300, 1, tpill(0, 0, "BATTERIES ONLY", 40, "#fff", "#1F8A4C", { w: 700 }))
    + TF(-120, -110, spring(t, o.at || 0, .4), `<circle r="62" fill="#1F8A4C" stroke="#fff" stroke-width="8"/><path d="M-30 2 L-8 26 L32 -24" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`));
  s += OP(b, TF(370, 60, 1.05, socket524()) + TF(370, 60, 1, `<path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke="${TRACE_RED}" stroke-width="26" stroke-linecap="round" opacity=".92"/>`)
    + TF(370, 300, 1, tpill(0, 0, "NEVER TOUCH", 40, "#fff", "#C2183A", { w: 700 })));
  return s; }
// a dripping tap (origin the spout's tip): the tap on a tiled wall, a drop falling every 0.9 s
function tap524(t, o = {}) { const ph = (t / .9) % 1, dy = 260 * ph * ph;
  return `<rect x="-230" y="-120" width="80" height="120" rx="12" fill="url(#e524Silver)" stroke="${INK524}" stroke-width="7"/><path d="M-150 -80 H-30 Q10 -80 10 -40 V-8" stroke="${INK524}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M-150 -80 H-30 Q10 -80 10 -40 V-8" stroke="#C9D2DC" stroke-width="40" fill="none" stroke-linecap="round"/>`
    + `<rect x="-228" y="-190" width="76" height="40" rx="10" fill="#2F6FD6" stroke="${INK524}" stroke-width="6"/><path d="M-190 -150 V-120" stroke="${INK524}" stroke-width="12"/>`
    + `<path d="M${-12} ${n2(14 + dy)} q12 -26 24 0 a12 12 0 0 1 -24 0z" fill="#5CB8F0" stroke="${INK524}" stroke-width="4" opacity="${n2(1 - ph * .3)}"/>`
    + `<ellipse cx="0" cy="300" rx="${n2(30 + 50 * ph)}" ry="${n2(8 + 10 * ph)}" fill="none" stroke="#5CB8F0" stroke-width="5" opacity="${n2(1 - ph)}"/>`; }
