// p5e25art.js: P5 EP25 Explained "Batteries in Series: Terminals, Brightness | Why Does the Fan Need Two Batteries? | P5 EP25"
// (10 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e20art.js in place of p5e24art.js (EP24's art is not on this
// page; the parts it shares are copied here under their own names). Reuses P5 EP14's Help Desk (desk514 = P4 EP2's deskV3 with the plain
// SCIENCE HELP DESK sign) on the baked void deck vdv2. Every top-level name ends in 525 (EP5 and EP19's lesson: a new name can clash).
//   battery525        a real battery (side view, origin its middle, 230 x 84): the BUMP (+, the positive terminal) and the FLAT END (−, the
//                     negative terminal), both marked (o.dir -1: the bump at the left); o.hl {bump, flat} a soft glow on one end
//   batRow525         batteries end to end in a holder (o.n 1..3; o.flip: the index of one battery turned round; o.wire: the index of a slot
//                     filled with a short wire instead): the battery train, flat end to bump; BR525(n) its half length
//   bulb525           a real bulb in a bulb holder (origin the holder's foot); o.lit 0..1, the glow grows with it, never a flash that hides
//                     the bulb (the brightness scores 2 / 5 / 8 are lit .3 / .65 / 1)
//   bench525          the bench 6.1 circuit on a board: a row of batteries, a bulb in its holder, two wires; o.n, o.flip, o.lit, o.flow
//                     (flow dashes ONLY in a closed circuit; more batteries: the dashes crowd closer and move faster); BENCH525.loop the path
//                     the riders take (out of +, through the bulb, back to −)
//   torch525          a torch, cut away: two batteries end to end (bumps to the front), the spring at the back, the metal strip along the case
//                     (the way back), the bulb in its reflector; o.out 0..1 the back battery lifted out; o.wire 0..1 a short wire in its place;
//                     o.lit 0..1 (a soft beam); o.flow: dashes all the way round
//   fan525            the pasar malam handheld toy fan (a prop only: no motor science), its battery cover open: two batteries inside
//   remote525         a TV remote seen from the back, its battery bay open: two batteries side by side, a small metal strip joining one's bump
//                     to the other's flat end (still in series); REM525.strip the strip's ends
//   graph525          a line graph "Brightness score" against "Number of batteries in series": 2, 5, 8, a bulb beside each point glowing more;
//                     GR525.pt(i) the screen-free point i (origin the graph's middle)
//   table525          the results table: three runs for each number of batteries, then the AVERAGE row (2, 5, 8)
//   batSym525 ...     the circuit symbols to the standard (Q17, the teacher, 30 Nov): a battery = a long thin line (+) and a short thick line
//                     (−); a bulb = a circle with a cross; a wire = a straight line (only in the answer's two small diagrams)
//   cardPic525        the card pictures: 1 BRIGHTER (a bright bulb, an up arrow), 2 THE SAME (two equal bulbs and =), 3 DIMMER (a dim bulb,
//                     a down arrow); 0 the ring's (a torch and a "?")
//   easelP525         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2 (as the script): "Batteries work however
//                     they are turned." (o.strike: red through "work however they are turned"; o.fix: the green rewrite "Batteries must be
//                     joined positive to negative."; the doodle's bright bulb goes dim: three batteries, the middle one turned round)
//   safe525           the yellow ⚠ SAFE HANDS badge: a battery circuit with a tick; a wall socket and a glass of water, each with a cross
//   shortWire525      a battery, a wire held well away from its ends; a wire straight across its two ends with a big cross (never do this)
// THE SCIENCE IN THE PICTURES (P5 vocabulary): batteries in series are joined in a line, the bump (+) of one to the flat end (−) of the next;
// electricity flows out of the batteries, through the bulb and back; more batteries in series: more electric current flows and the bulb is
// brighter; one battery turned round: as dim as one battery; nothing is "used up"; no electrons, voltage or resistance; never "cell".
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e525Bat", [[0, "#FFC24A"], [.5, "#FF9838"], [1, "#D9641C"]]) + lg("e525Wood", [[0, "#F2DDB4"], [1, "#DDBF8A"]])
  + lg("e525Silver", [[0, "#F4F6FA"], [.5, "#B8C0CA"], [1, "#8E98A6"]]) + lg("e525Tube", [[0, "#7FC8F2"], [.5, "#3E9BD6"], [1, "#2270A8"]])
  + lg("e525Pink", [[0, "#FFB3D0"], [1, "#F0679C"]]) + lg("e525Remote", [[0, "#4A4F60"], [1, "#2B2F3A"]])
  + rg("e525Glow", [[0, "#FFF6B0", .95], [.45, "#FFD34D", .55], [1, "#FFB13B", 0]]) + lg("e525Beam", [[0, "#FFF6B0", .75], [1, "#FFF6B0", 0]], 1, 0))(window.XDEFSE4C);
const INK525 = INK519, FAM525 = "Atkinson Hyperlegible";
let _i525 = 0; const id525 = (p) => p + "525_" + (++_i525);
const along525 = (P, u) => { const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i] || i === L.length - 1) { const f = L[i] ? Math.min(1, r / L[i]) : 0; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)]; } r -= L[i]; } return P[P.length - 1]; };
const glow525 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e525Glow)" opacity="${n2(Math.min(1, a))}"/>` : "";
const pl525 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
// the flow (only ever drawn in a closed circuit): small glowing beads that move along a path d ON TOP of a solid wire (the wire stays one
// unbroken line; 12 Dec fix: the old 26-on / 54-off dashes read as a broken wire); gap smaller = beads crowded closer
const dashes525 = (t, d, o = {}) => { const g = o.gap || 54, per = 26 + g, off = n2(-((t * (o.speed || 160)) % per)), da = `stroke-dasharray="0.01 ${n2(per - .01)}" stroke-dashoffset="${off}"`, w = o.w || 12, a = o.a === undefined ? 1 : o.a;
  return `<path d="${d}" stroke="#FFF6B0" stroke-width="${n2(w * 1.5)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(a * .55)}"/><path d="${d}" stroke="#FFC21A" stroke-width="${n2(w * .95)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(a)}"/>`
    + `<path d="${d}" stroke="#FFFBE0" stroke-width="${n2(w * .4)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(a * .9)}"/>`; };
// a solid wire along the points P: dark ink edge, coloured plastic core (col)
const wire525 = (P, col, w = 20) => { const d = typeof P === "string" ? P : pl525(P); return `<path d="${d}" stroke="${INK525}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${n2(w * .6)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };

/* ================================================================ the real parts ================================================================ */
// a battery (side view), origin its middle, 230 x 84: the BUMP (+) at the right (o.dir -1: at the left), the FLAT END (−) at the other end
function battery525(o = {}) { const d = o.dir || 1, hl = o.hl || {};
  return glow525(d * 112, 0, 90, hl.bump || 0) + glow525(-d * 116, 0, 90, hl.flat || 0)
    + `<g transform="scale(${d} 1)"><rect x="-112" y="-42" width="210" height="84" rx="14" fill="url(#e525Bat)" stroke="${INK525}" stroke-width="6"/>`
    + `<rect x="46" y="-42" width="52" height="84" fill="#3A3550" stroke="${INK525}" stroke-width="6"/><path d="M-104 -26 H90" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>`
    + `<rect x="97" y="-17" width="17" height="34" rx="5" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="5"/><rect x="-119" y="-30" width="9" height="60" rx="3" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="3"/></g>`
    + (o.nomarks ? "" : T(d * 72, 17, "+", 50, "#fff") + T(-d * 72, 15, "−", 56, INK525)); }
// the battery train: n slots end to end in a holder (origin its middle); each battery's bump points right (+ out at the right end); o.flip the
// index of one battery turned round; o.wire the index of a slot with a short wire instead; o.lift {i, u} one battery lifted out
const BR525 = (n) => n * 115 + 14;
function batRow525(n, o = {}) { const L = BR525(n);
  let s = `<rect x="${-L}" y="-56" width="${2 * L}" height="112" rx="16" fill="#3C4A5C" stroke="${INK525}" stroke-width="6"/><rect x="${-L + 8}" y="-46" width="${2 * L - 16}" height="92" rx="12" fill="#2A3442"/>`
    + `<rect x="${-L - 8}" y="-22" width="16" height="44" rx="4" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="4"/><rect x="${L - 8}" y="-22" width="16" height="44" rx="4" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="4"/>`;
  for (let i = 0; i < n; i++) { const x = -L + 14 + 115 + i * 230;
    if (o.wire === i) { s += wireBit525(x, 0, 230); continue; }
    const lu = o.lift && o.lift.i === i ? eio(clamp(o.lift.u)) : 0;
    s += TF(x, -230 * lu, 1, battery525({ dir: o.flip === i ? -1 : 1, hl: o.hl && o.hl[i] }), -12 * lu); }
  return s; }
// a short wire filling a battery's place (origin its middle, length L): red plastic, bare copper ends
const wireBit525 = (x, y, L) => `<g transform="translate(${n2(x)} ${n2(y)})"><path d="M${-L / 2 + 4} 0 H${L / 2 - 4}" stroke="${INK525}" stroke-width="24" stroke-linecap="round"/><path d="M${-L / 2 + 30} 0 H${L / 2 - 30}" stroke="#E8304A" stroke-width="14" stroke-linecap="round"/>`
  + `<path d="M${-L / 2 + 4} 0 H${-L / 2 + 28} M${L / 2 - 28} 0 H${L / 2 - 4}" stroke="#D98A3A" stroke-width="12" stroke-linecap="round"/><path d="M${-L / 2 + 34} -4 H${L / 2 - 34}" stroke="#fff" stroke-width="3" opacity=".4"/></g>`;
// a bulb in a bulb holder, origin the holder's foot (12 Dec fix: the two terminals sit on metal tabs OUTSIDE the plate, screws at (±104, -22),
// so a lead ends visibly at its screw and never runs under the plate; brass strips on the plate join each screw to the bulb's cap; inside the
// glass two lead-in wires hold the filament). BULB525.path: the current's way through the bulb: left screw, up the left lead-in, across the
// filament, down the right lead-in, right screw. o.lit 0..1 (the glow grows and breathes with it); o.leads {L, R}: the wire colours of the
// two leads clamped under the screws (each lead comes in level from outside); o.flow {gap, speed, dir}: beads through the bulb (dir 1 left
// to right, -1 right to left; only in a closed circuit); o.empty: no bulb in the holder (an empty holder: the two screws, no way across)
const BULB525 = { L: [-104, -22], R: [104, -22], lead: 30 };
BULB525.path = [[-104, -22], [-48, -22], [-28, -44], [-14, -94], [-16, -150], [16, -150], [14, -94], [28, -44], [48, -22], [104, -22]];
function bulb525(t, o = {}) { const L = clamp(o.lit || 0), br = .9 + .1 * Math.sin(t * 2.6), fl = L > .02 ? (.95 + .05 * Math.sin(t * 11)) * br : 0;
  let s = o.empty ? "" : glow525(0, -150, (90 + 130 * L) * (.96 + .04 * br), (.35 + .6 * L) * L * 1.4 * (fl || 1));
  s += [-1, 1].map((d) => `<rect x="${d < 0 ? -124 : 74}" y="-36" width="50" height="28" rx="6" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="4"/>`).join("")
    + `<rect x="-84" y="-44" width="168" height="44" rx="10" fill="#4A5A6E" stroke="${INK525}" stroke-width="6"/>`
    + [-1, 1].map((d) => `<path d="M${d * 100} -22 H${d * 48} L${d * 28} -44" stroke="#D9A53A" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M${d * 100} -22 H${d * 48} L${d * 28} -44" stroke="${INK525}" stroke-width="2" fill="none" opacity=".45" stroke-linejoin="round"/>`).join("");
  if (o.leads) s += [["L", -1], ["R", 1]].map(([k, d]) => o.leads[k] ? wire525(`M${d * (104 + BULB525.lead)} -22 H${d * 104}`, o.leads[k]) : "").join("");
  s += [-104, 104].map((x) => `<circle cx="${x}" cy="-22" r="13" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="4"/><path d="M${x - 5} -17 L${x + 5} -27" stroke="${INK525}" stroke-width="3" stroke-linecap="round"/>`).join("")
    + `<rect x="-34" y="-92" width="68" height="50" rx="6" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="5"/>` + [-80, -68, -56].map((y) => `<path d="M-32 ${y} H32" stroke="#7E8896" stroke-width="4"/>`).join("");
  if (o.empty) return s.replace(/<rect x="-34" y="-92"[^]*$/, "") + `<ellipse cx="0" cy="-46" rx="30" ry="7" fill="#2A3442"/>`;
  const gc = L > .02 ? mixC525("#F2F6FF", "#FFF2A0", Math.min(1, L * 1.3 * (.92 + .08 * br))) : "#EAF4FF";
  s += `<circle cx="0" cy="-150" r="62" fill="${gc}" stroke="${INK525}" stroke-width="6" opacity=".95"/>`
    + `<path d="M-14 -94 L-16 -150 M14 -94 L16 -150" stroke="#6A6A72" stroke-width="5" stroke-linecap="round"/>`
    + `<path d="M-16 -150 l6 -10 l6 10 l6 -10 l6 10 l6 -10" stroke="${L > .02 ? mixC525("#C8641E", "#FF8A1E", L) : "#7A6A5A"}" stroke-width="${n2(4 + 3 * L)}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
    + `<path d="M-38 -176 Q-40 -196 -22 -202" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  const nr = L > .5 ? 10 : L > .25 ? 6 : 0;
  for (let i = 0; i < nr; i++) { const a = i * 2 * Math.PI / nr + .2, r0 = 80; if (Math.sin(a) > .55) continue;   // no ray down across the holder
    const r1 = 80 + 46 * L * (.82 + .18 * Math.sin(t * 4.2 + i * 1.7)); s += `<path d="M${n2(Math.cos(a) * r0)} ${n2(-150 + Math.sin(a) * r0)} L${n2(Math.cos(a) * r1)} ${n2(-150 + Math.sin(a) * r1)}" stroke="#FFC21A" stroke-width="8" stroke-linecap="round" opacity="${n2(L * .9)}"/>`; }
  if (o.flow) { const P = o.flow.dir < 0 ? BULB525.path.slice().reverse() : BULB525.path; s += dashes525(t, pl525(P), { gap: o.flow.gap, speed: o.flow.speed, w: 7 }); }
  return s; }
const mixC525 = (a, b, u) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, "0")).join(""); };
// the brightness of the bulb for n batteries in series (the scores 2 / 5 / 8)
const LIT525 = (n) => [0, .3, .65, 1][n] || 0;

/* ================================================================ the bench circuit ================================================================ */
// origin the board's middle (1000 x 620): the battery row across the top (its middle at (-80, -170)), the bulb at the right (foot (330, 200)).
// 12 Dec fix: wire A (red) from + (the row's right end) right to the board's edge, down, and in level to the bulb holder's RIGHT screw; the
// current goes up through the filament and down to the LEFT screw; wire B (dark) from the left screw round the bottom and up the left side
// back to − (the row's left end). No wire passes under the holder or behind the glass.
const BENCH525 = { row: [-80, -170], bulb: [330, 200] };
BENCH525.wA = (n) => [[-80 + BR525(n) + 6, -170], [466, -170], [466, 178], [434, 178]];
BENCH525.wB = (n) => [[226, 178], [180, 178], [180, 262], [-460, 262], [-460, -170], [-80 - BR525(n) - 6, -170]];
BENCH525.thru = () => BULB525.path.slice().reverse().map(([x, y]) => [330 + x, 200 + y]);
BENCH525.loop = (n) => [...BENCH525.wA(n), ...BENCH525.thru(), ...BENCH525.wB(n), [-80 + BR525(n) + 6, -170]];
function bench525(t, o = {}) { const n = o.n || 3, lit = o.lit === undefined ? (o.flip !== undefined ? LIT525(Math.max(1, n - 2)) : LIT525(n)) : o.lit, [rx, ry] = BENCH525.row, [lx, ly] = BENCH525.bulb;
  let s = o.board === false ? "" : `<g filter="url(#drop)"><rect x="-500" y="-310" width="1000" height="620" rx="26" fill="url(#e525Wood)" stroke="#A9703C" stroke-width="8"/></g>`
    + [-230, -60, 90, 220].map((y, i) => `<path d="M-470 ${y} Q-200 ${y + 10 * Math.sin(i)} 0 ${y - 6} T470 ${y + 4}" stroke="#C9A46E" stroke-width="3" fill="none" opacity=".6"/>`).join("");
  s += wire525(BENCH525.wA(n), "#E8304A") + wire525(BENCH525.wB(n), "#2B2F3A");
  const g = o.gap || [0, 64, 44, 28][n], sp = o.speed || [0, 120, 170, 230][n];
  s += TF(rx, ry, 1, batRow525(n, { flip: o.flip, hl: o.hl })) + TF(lx, ly, 1, bulb525(t, { lit, leads: { L: "#2B2F3A", R: "#E8304A" }, flow: o.flow ? { gap: g, speed: sp, dir: -1 } : 0 }));
  if (o.flow) s += dashes525(t, pl525(BENCH525.wA(n)), { gap: g, speed: sp }) + dashes525(t, pl525(BENCH525.wB(n)), { gap: g, speed: sp });
  return s; }

/* ================================================================ the torch (cut away) ================================================================ */
// origin the tube's middle; the tube from x -340 to 180 (160 high), the head (the reflector) from 170 to 390, the lens at 390; inside: the
// spring at the back (-310), the BACK battery (-175), the FRONT battery (45), both bumps to the front; the bulb at (250, 0); the metal strip
// along the bottom of the case from the spring to the bulb holder (the way back). o.out 0..1 lifts the back battery out of the window; o.wire
// 0..1 a short wire drops into its place; o.lit 0..1 a soft beam; o.flow dashes all the way round (only when closed: both slots filled)
const TOR525 = { back: -175, front: 45, bulb: 250 };
function torch525(t, o = {}) { const out = clamp(o.out || 0), wi = clamp(o.wire || 0), lit = clamp(o.lit || 0), cid = id525("tw");
  let s = "";
  if (lit > .02) s += `<path d="M380 -120 L${n2(380 + (o.beamL || 900))} ${n2(-120 - 330 * (o.beamL || 900) / 900 * (.6 + .4 * lit))} V${n2(120 + 330 * (o.beamL || 900) / 900 * (.6 + .4 * lit))} L380 120Z" fill="url(#e525Beam)" opacity="${n2((.25 + .55 * lit) * (.88 + .12 * Math.sin(t * 2.3)))}"/>`;
  // the case: the tube, the head, the end cap, the push switch
  s += `<g filter="url(#drop)"><rect x="-350" y="-80" width="530" height="160" rx="30" fill="url(#e525Tube)" stroke="${INK525}" stroke-width="8"/>`
    + `<path d="M170 -84 L380 -128 V128 L170 84Z" fill="url(#e525Tube)" stroke="${INK525}" stroke-width="8" stroke-linejoin="round"/></g>`
    + `<rect x="-370" y="-62" width="40" height="124" rx="12" fill="#2270A8" stroke="${INK525}" stroke-width="7"/><rect x="40" y="-108" width="70" height="34" rx="12" fill="#E8304A" stroke="${INK525}" stroke-width="6"/>`
    + `<rect x="374" y="-132" width="26" height="264" rx="10" fill="#DDEFFF" stroke="${INK525}" stroke-width="7"/>`;
  // the cut-away window (inside the tube and the head)
  s += `<clipPath id="${cid}"><rect x="-332" y="-58" width="496" height="116" rx="16"/><path d="M178 -70 L366 -108 V108 L178 70Z"/></clipPath><g clip-path="url(#${cid})"><rect x="-340" y="-130" width="730" height="260" fill="#1E2A3A"/>`
    + `<path d="M178 -70 L366 -108 V108 L178 70Z" fill="url(#e525Silver)" opacity=".9"/>`
    + `<path d="M-312 48 H190 V22" stroke="url(#e525Silver)" stroke-width="12" fill="none"/><path d="M-312 48 H190 V22" stroke="${INK525}" stroke-width="2" fill="none" opacity=".5"/>`   // the metal strip (the way back)
    + `<path d="M-456 -30 l10 12 l-10 12 l10 12 l-10 12 l10 12" stroke="#C9D2DC" stroke-width="7" fill="none" stroke-linejoin="round" transform="translate(140 -6)"/><path d="M-312 -40 V48" stroke="url(#e525Silver)" stroke-width="10"/>`   // the spring
    + `</g>`;
  // the batteries (the back one lifts OUT of the window), the wire drops in
  s += TF(TOR525.front, 0, .96, battery525({}));
  if (wi > .01) s += OP(clamp(wi * 3), TF(TOR525.back, -260 * (1 - eio(wi)), 1, wireBit525(0, 0, 226)));
  if (!o.gone) s += TF(TOR525.back - 40 * eio(out), -250 * eio(out), .96, battery525({}), -16 * eio(out));   // o.gone: the back battery taken away
  // the bulb in the reflector: its base touches the front battery's bump
  const L = lit, bx = TOR525.bulb;
  s += `<rect x="${bx - 92}" y="-24" width="60" height="48" rx="6" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="5"/>` + glow525(bx, 0, 70 + 90 * L, L * 1.2)
    + `<circle cx="${bx}" cy="0" r="40" fill="${L > .02 ? mixC525("#F2F6FF", "#FFF2A0", Math.min(1, L * 1.3)) : "#EAF4FF"}" stroke="${INK525}" stroke-width="5"/>`
    + `<path d="M${bx - 10} 0 l5 -8 l5 8 l5 -8 l5 8" stroke="${L > .02 ? "#FF8A1E" : "#7A6A5A"}" stroke-width="${n2(3 + 3 * L)}" fill="none" stroke-linejoin="round"/>`;
  if (o.flow && (out < .02 || o.gone) && (wi > .98 || !o.wire)) { const g = o.gap || 54, sp = o.speed || 150;
    s += dashes525(t, `M${TOR525.front + 116} 0 H${bx - 92}`, { gap: g, speed: sp, w: 10 }) + dashes525(t, `M${bx - 60} 22 V48 H-312 V0`, { gap: g, speed: sp, w: 10 }); }
  return s; }

/* ================================================================ the toy fan (a prop only) ================================================================ */
// origin the bottom of the handle: a pastel handle, a round guard with three soft blades (o.spin turns them), the battery cover open (two
// batteries inside, side by side); a pasar malam toy, no words, no logo
function fan525(t, o = {}) { const a = (o.spin || 0) * t * 900;
  let s = `<rect x="-62" y="-380" width="124" height="380" rx="56" fill="url(#e525Pink)" stroke="${INK525}" stroke-width="8"/><path d="M-40 -350 V-40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".35"/>`
    + `<rect x="-44" y="-300" width="88" height="220" rx="14" fill="#2A3442" stroke="${INK525}" stroke-width="5"/>`
    + TF(-20, -190, .44, battery525({ nomarks: 1 }), 90) + TF(20, -190, .44, battery525({ nomarks: 1, dir: -1 }), 90)
    + `<g transform="translate(118 -150) rotate(22)"><rect x="-44" y="-110" width="88" height="220" rx="14" fill="url(#e525Pink)" stroke="${INK525}" stroke-width="6"/><path d="M-20 -80 h40" stroke="#fff" stroke-width="6" opacity=".5"/></g>`
    + `<circle cx="-28" cy="-340" r="12" fill="#FFE066" stroke="${INK525}" stroke-width="4"/><path d="M-36 -340 h16" stroke="${INK525}" stroke-width="3"/>`;
  s += `<rect x="-30" y="-440" width="60" height="70" rx="12" fill="#F0679C" stroke="${INK525}" stroke-width="7"/>`
    + `<circle cx="0" cy="-590" r="180" fill="#E9F6FF" stroke="${INK525}" stroke-width="9"/>`
    + `<g transform="translate(0 -590) rotate(${n2(a % 360)})">${[0, 120, 240].map((d) => `<g transform="rotate(${d})"><path d="M0 0 C40 -40 50 -120 10 -160 C-30 -150 -40 -60 0 0Z" fill="#3FC6B8" stroke="${INK525}" stroke-width="6" stroke-linejoin="round"/></g>`).join("")}</g>`
    + `<circle cx="0" cy="-590" r="36" fill="#F0679C" stroke="${INK525}" stroke-width="7"/>` + [-150, -100, -50, 0, 50, 100, 150].map((x) => `<path d="M${x} ${n2(-590 - Math.sqrt(180 * 180 - x * x))} V${n2(-590 + Math.sqrt(180 * 180 - x * x))}" stroke="${INK525}" stroke-width="3" opacity=".35"/>`).join("");
  return s; }

/* ================================================================ the TV remote's battery bay ================================================================ */
// origin the middle of the remote's back (300 x 980), the bay open: the LEFT battery bump UP, the RIGHT battery bump DOWN; at the top a small
// metal strip joins the left bump to the right flat end (so they are still in series); springs at the bottom
const REM525 = { L: [-62, 40], R: [62, 40], strip: [[-62, -84], [62, -84]] };
function remote525(t, o = {}) { const hl = o.hl || 0;
  let s = `<g filter="url(#drop)"><rect x="-150" y="-490" width="300" height="980" rx="70" fill="url(#e525Remote)" stroke="${INK525}" stroke-width="8"/></g>`
    + `<rect x="-118" y="-190" width="236" height="440" rx="18" fill="#1A1E28" stroke="${INK525}" stroke-width="6"/>`
    + [-400, -330, -260].map((y, i) => `<circle cx="${[-60, 0, 60][i]}" cy="${y}" r="14" fill="#5A6070"/>`).join("");
  s += TF(REM525.L[0], REM525.L[1], .98, battery525({ hl: o.bhl }), -90) + TF(REM525.R[0], REM525.R[1], .98, battery525({ hl: o.bhl2 }), 90);
  s += glow525(0, -84, 120, hl * (.8 + .2 * Math.sin(t * 2.8))) + `<path d="M-92 -96 H92 V-76 H-92Z" fill="url(#e525Silver)" stroke="${INK525}" stroke-width="5"/>`;   // the metal strip
  s += [-62, 62].map((x) => `<path d="M${x - 22} 176 l11 -8 l11 8 l11 -8 l11 8" stroke="#C9D2DC" stroke-width="6" fill="none"/>`).join("");
  return s; }

/* ================================================================ the graph ================================================================ */
// origin the plot's middle (about 1100 x 700): x = the number of batteries in series (1, 2, 3), y = the brightness score (0..10); o.n how many
// points are shown (0..3, fractional = the next one popping in), o.line 0..1 the line between them, o.bulbs a bulb beside each point
const GR525 = { x0: -440, y0: 260, w: 840, h: 520 };
GR525.pt = (i) => [GR525.x0 + (i + 1) * GR525.w / 3.4, GR525.y0 - [2, 5, 8][i] * GR525.h / 10];
function graph525(t, o = {}) { const { x0, y0, w, h } = GR525, n = o.n === undefined ? 3 : o.n, ln = clamp(o.line === undefined ? 1 : o.line);
  let s = `<g filter="url(#drop)"><rect x="${x0 - 160}" y="${y0 - h - 90}" width="${w + 260}" height="${h + 260}" rx="26" fill="#FFFDF6"/></g>`;
  for (let k = 0; k <= 10; k += 2) s += `<path d="M${x0} ${n2(y0 - k * h / 10)} H${x0 + w}" stroke="#DCE6F0" stroke-width="3"/>` + T(x0 - 34, n2(y0 - k * h / 10 + 14), String(k), 36, INK525, { read: 1 });
  s += `<path d="M${x0} ${y0 - h - 20} V${y0} H${x0 + w + 20}" stroke="${INK525}" stroke-width="8" fill="none" stroke-linejoin="miter"/>`;
  for (let i = 0; i < 3; i++) { const [px] = GR525.pt(i); s += `<path d="M${n2(px)} ${y0} v16" stroke="${INK525}" stroke-width="6"/>` + T(px, y0 + 58, String(i + 1), 42, INK525, { read: 1 }); }
  s += T(x0 + w / 2, y0 + 120, "Number of batteries in series", 38, INK525, { read: 1 }) + `<g transform="translate(${x0 - 100} ${y0 - h / 2}) rotate(-90)">${T(0, 0, "Brightness score", 38, INK525, { read: 1 })}</g>`;
  const P = [0, 1, 2].map(GR525.pt);
  if (ln > 0 && n >= 2) { const d = pl525(P.slice(0, Math.min(3, Math.floor(n)))); s += `<path d="${d}" stroke="#1F5FA8" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${n2(ln)} 2"/>`; }
  for (let i = 0; i < 3; i++) { const k = clamp(n - i); if (k <= 0) continue; const [px, py] = P[i], sc = spring(t, (o.at || [0, 0, 0])[i], .4);
    const pr = (t * .9 + i * .33) % 1;   // 12 Dec: a soft ring keeps pulsing out of each point once it is in
    s += (k >= 1 ? `<circle cx="${n2(px)}" cy="${n2(py)}" r="${n2(22 + 26 * pr)}" fill="none" stroke="#1F5FA8" stroke-width="5" opacity="${n2(.5 * (1 - pr))}"/>` : "") + TF(px, py, Math.max(.01, Math.min(k * 3, 1) * (o.at ? sc : 1)), `<circle r="20" fill="#1F5FA8" stroke="#fff" stroke-width="6"/>`)
      + (o.bulbs === false ? "" : TF(px + 92, py + 70, .44 * Math.min(1, k * 3), bulb525(t, { lit: LIT525(i + 1) * clamp(k * 2) })))
      + TF(px - 4, py - 44, Math.min(1, k * 3), `<rect x="-30" y="-28" width="60" height="50" rx="12" fill="${P_SUN525()}" stroke="${INK525}" stroke-width="4"/>` + T(0, 12, String([2, 5, 8][i]), 36, INK525, { read: 1 })); }
  return s; }
const P_SUN525 = () => P.sun;

/* ================================================================ the results table ================================================================ */
// origin the middle (1080 x 620): rows Run 1, Run 2, Run 3, AVERAGE; columns 1, 2, 3 batteries; o.rows 0..3 (the runs shown), o.avg 0..1 the
// AVERAGE row lights up (2, 5, 8)
const RUNS525 = [[2, 3, 1], [5, 4, 6], [8, 9, 7]];   // RUNS525[col][run]: the averages are 2, 5, 8
function table525(t, o = {}) { const rows = o.rows === undefined ? 3 : o.rows, av = clamp(o.avg || 0), cw = 230, rh = 104, x0 = -540, y0 = -310, c0 = 300;
  let s = `<g filter="url(#drop)"><rect x="${x0}" y="${y0}" width="1080" height="${rh * 5 + 100}" rx="24" fill="#FFFDF6"/></g>`
    + `<rect x="${x0}" y="${y0}" width="1080" height="${rh + 50}" rx="24" fill="#DFF1FF"/>` + T(x0 + c0 / 2, y0 + 70, "Number of", 34, "#1F5FA8", { read: 1 }) + T(x0 + c0 / 2, y0 + 112, "batteries", 34, "#1F5FA8", { read: 1 });
  for (let c = 0; c < 3; c++) s += [...Array(c + 1)].map((_, j) => TF(x0 + c0 + cw * c + cw / 2 + (j - c / 2) * 62, y0 + 70, .26, battery525({ nomarks: 1 }), 90)).join("") + T(x0 + c0 + cw * c + cw / 2, y0 + 136, String(c + 1), 40, INK525, { read: 1 });
  const lab = ["Run 1", "Run 2", "Run 3"];
  for (let r = 0; r < 3; r++) { const y = y0 + rh + 50 + r * rh, k = clamp(rows - r); s += `<path d="M${x0 + 20} ${y} H${x0 + 1060}" stroke="#D8E6F2" stroke-width="3"/>`;
    if (k <= 0) continue; s += OP(k, T(x0 + c0 / 2, y + 66, lab[r], 40, INK525, { read: 1 }) + [0, 1, 2].map((c) => T(x0 + c0 + cw * c + cw / 2, y + 66, String(RUNS525[c][r]), 46, INK525, { read: 1 })).join("")); }
  const ya = y0 + rh + 50 + 3 * rh;
  s += `<path d="M${x0 + 20} ${ya} H${x0 + 1060}" stroke="${INK525}" stroke-width="5"/>`;
  if (av > 0) s += OP(av, `<rect x="${x0 + 14}" y="${ya + 10}" width="1052" height="${rh - 6}" rx="18" fill="${P.sun}" opacity=".85"/>` + T(x0 + c0 / 2, ya + 70, "AVERAGE", 40, "#C2410C") + [0, 1, 2].map((c) => T(x0 + c0 + cw * c + cw / 2, ya + 72, String([2, 5, 8][c]), 54, INK525, { read: 1 })).join(""));
  for (let c = 0; c < 3; c++) s += `<path d="M${x0 + c0 + cw * c} ${y0 + 20} V${y0 + rh * 5 + 80}" stroke="#D8E6F2" stroke-width="3"/>`;
  return s; }

/* ================================================================ the circuit symbols (to the standard, Q17) ================================================================ */
const SW525 = 10;
const ln525 = (d, w = SW525, c = INK525) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="square" stroke-linejoin="miter"/>`;
// one battery on a horizontal wire at (x, y): the short thick line (−) at the left, the long thin line (+) at the right
const batSym525 = (x, y, o = {}) => `<path d="M${n2(x - 18)} ${n2(y - 34)} V${n2(y + 34)}" stroke="${o.c || INK525}" stroke-width="20"/><path d="M${n2(x + 18)} ${n2(y - 68)} V${n2(y + 68)}" stroke="${o.c || INK525}" stroke-width="9"/>`
  + (o.pm ? T(x + 48, y - 74, "+", 50, "#C2183A") + T(x - 46, y - 46, "−", 56, "#2F6FD6") : "");
const bulbSym525 = (x, y, o = {}) => { const r = 56, c = .7071 * r; return (o.lit > .02 ? glow525(x, y, 80 + 90 * o.lit, o.lit) : "") + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${o.lit > .02 ? mixC525("#FFFDF6", "#FFF2A8", o.lit) : (o.fill || "#FFFDF6")}" stroke="${o.c || INK525}" stroke-width="${SW525}"/>`
  + `<path d="M${n2(x - c)} ${n2(y - c)} L${n2(x + c)} ${n2(y + c)} M${n2(x + c)} ${n2(y - c)} L${n2(x - c)} ${n2(y + c)}" stroke="${o.c || INK525}" stroke-width="${SW525}"/>`; };
// a small circuit diagram (origin its middle; loop 640 x 360): n battery symbols on the top side joined long line to short line, the bulb on the
// right side; o.wire: one battery's place on the top line is a plain wire instead (the pick's torch); o.lit; o.flow dashes (closed)
function diag525(t, o = {}) { const n = o.n || 2, W = 320, H = 180, xs = n === 2 ? [-60, 60] : [60];
  let s = ln525(`M${-W} ${-H} V${H} H${W} V56 M${W} -56 V${-H}`);
  const segs = []; let cx = W; for (const x of xs.slice().reverse()) { segs.push([cx, x + 18]); cx = x - 18; } segs.push([cx, -W]);
  s += segs.map(([a, b]) => ln525(`M${a} ${-H} H${b}`)).join("");
  if (o.flow) s += dashes525(t, `M${xs[xs.length - 1] + 18} ${-H} H${W} V${H} H${-W} V${-H} H${xs[0] - 18}`, { gap: o.gap || 54, speed: o.speed || 150, w: 10 });
  s += xs.map((x) => batSym525(x, -H)).join("") + bulbSym525(W, 0, { lit: o.lit || 0 });
  if (o.wireMark) s += `<path d="M-110 ${-H} H20" stroke="#E8304A" stroke-width="18" stroke-linecap="round"/>`;
  return s; }

/* ================================================================ the card pictures ================================================================ */
// 1 BRIGHTER (a bright bulb, an up arrow), 2 THE SAME (two equal bulbs and an =), 3 DIMMER (a dim bulb, a down arrow); 0 the ring's: a torch and a "?"
const arrow525 = (x, y, up, col) => `<g transform="translate(${x} ${y}) scale(1 ${up ? 1 : -1})"><path d="M0 -110 L70 -20 H28 V100 H-28 V-20 H-70Z" fill="${col}" stroke="${INK525}" stroke-width="8" stroke-linejoin="round"/></g>`;
function cardPic525(t, n) { const bgc = ["#E6F2FF", "#FFF4E6", "#EEF2F8", "#F0ECF8"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  if (n === 0) s += TF(-60, 40, .5, torch525(t, { lit: 0 })) + TF(170, -120, 1, `<circle r="80" fill="${P.sun}" stroke="${INK525}" stroke-width="8"/>` + T(0, 34, "?", 104, INK525));
  if (n === 1) s += TF(-60, 190, 1.05, bulb525(t, { lit: 1 })) + arrow525(170, -20, 1, "#FF8A1E");
  if (n === 2) s += TF(-140, 170, .8, bulb525(t, { lit: .65 })) + TF(140, 170, .8, bulb525(t, { lit: .65 })) + T(0, 30, "=", 140, INK525);
  if (n === 3) s += TF(-60, 190, 1.05, bulb525(t, { lit: .14 })) + arrow525(170, 0, 0, "#5A7AB0");
  return s; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("Batteries work however they are turned."): "work however they are turned" struck through in red,
// the green rewrite under it ("Batteries must be joined positive to negative."); lines 1 and 3 correct
const NTS525 = 46, NX525 = -650;
const NOTES525 = [["The greater the number of batteries", "in series, the brighter the bulb."], ["Batteries work however", "they are turned."], ["The flat end of a battery is", "its negative terminal."]];
// three small batteries in a row with the middle one turned round (o.flip) and a small bulb: the doodle (origin the middle, about 520 wide)
const miniTrain525 = (t, o = {}) => { const e = BR525(3) * .52, bx = 250, by = 110, k = .5, lx = bx - 104 * k, rx = bx + 104 * k, sy = by - 22 * k;   // 12 Dec: two leads close the loop (a bulb never lights with no circuit)
  return wire525(`M${n2(-40 + e + 2)} -20 H${n2(rx + 34)} V${n2(sy)} H${n2(rx)}`, "#E8304A", 12) + wire525(`M${n2(lx)} ${n2(sy)} H${n2(lx - 30)} V${n2(by + 26)} H${n2(-40 - e - 22)} V-20 H${n2(-40 - e - 2)}`, "#2B2F3A", 12)
    + TF(-40, -20, .52, batRow525(3, { flip: o.flip ? 1 : undefined })) + TF(bx, by, k, bulb525(t, { lit: o.lit === undefined ? 1 : o.lit })); };
function easelP525(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK525, z = NTS525) => `<text x="${n2(x)}" y="${y}" font-family="${FAM525}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0, band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i] * (.8 + .2 * Math.sin(t * 3.4)))}"/>` : "";
  const y1 = -826, y2 = y1 + 164, y3 = y2 + 164 + g;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX525, y1 + 62, NOTES525[0][0]) + row(NX525, y1 + 120, NOTES525[0][1]);
  // line 2: "Batteries " then the struck part "work however" / "they are turned."
  const p0 = "Batteries ", xa = NX525 + tw(p0, NTS525, 700, FAM525), xe = NX525 + tw(NOTES525[1][0], NTS525, 700, FAM525), xe2 = NX525 + tw(NOTES525[1][1], NTS525, 700, FAM525), grey = st > .5 ? "#8E86A8" : INK525;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX525, y2 + 60, p0) + row(xa, y2 + 60, "work however", grey) + row(NX525, y2 + 118, NOTES525[1][1], grey);
  if (st > .02) { const L1 = xe - xa + 16, L2 = xe2 - NX525 + 16, tot = L1 + L2, a = clamp(st * tot / L1), b = clamp((st * tot - L1) / L2);
    s += `<path d="M${n2(xa - 8)} ${y2 + 44} H${n2(xa - 8 + L1 * a)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + (b > 0 ? `<path d="M${NX525 - 8} ${y2 + 102} H${n2(NX525 - 8 + L2 * b)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "Batteries must be joined", f2 = "positive to negative.", fz = 42, w = tw(f1, fz, 700, FAM525), cid = id525("pfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX525 - 40}" y="${y2 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX525 - 40}" y="${y2 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX525 + 4} ${y2 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX525 + 40}" y="${y2 + 184}" font-family="${FAM525}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX525 + 40}" y="${y2 + 242}" font-family="${FAM525}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX525, y3 + 60, NOTES525[2][0]) + row(NX525, y3 + 120, NOTES525[2][1]);
  // the doodles (right column): 1 a small rising line; 2 three batteries, the middle one upside down, and a BRIGHT bulb (Pip's idea), which
  // goes dim after the fix (the truth: as dim as one battery); 3 one battery, its flat end marked −
  const bx = 590, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 80})"><path d="M-90 50 V-60 M-90 50 H100" stroke="${INK525}" stroke-width="6" fill="none"/><path d="M-60 30 L0 -5 L60 -45" stroke="#1F5FA8" stroke-width="8" fill="none" stroke-linecap="round"/>${[[-60, 30], [0, -5], [60, -45]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#1F5FA8"/>`).join("")}</g>`;
  s += `<g transform="translate(${bx - 170} ${y2 + 50 + g / 2})">${miniTrain525(t, { flip: 1, lit: lerp(1, .3, sw) })}</g>`;
  s += `<g transform="translate(${bx} ${y3 + 70}) scale(.5)">${battery525({})}</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK525}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><path d="M-470 0 h-40 M470 0 h40" stroke="#6E4426" stroke-width="16" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="5"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ SAFE HANDS ================================================================ */
const warn525 = (k = 1) => `<g transform="scale(${k})"><path d="M0 -62 L66 52 H-66Z" fill="${P.sun}" stroke="${INK525}" stroke-width="9" stroke-linejoin="round"/><path d="M0 -24 V16" stroke="${INK525}" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="34" r="7" fill="${INK525}"/></g>`;
const socket525 = () => `<g filter="url(#dropS)"><rect x="-120" y="-120" width="240" height="240" rx="22" fill="#FFFFFF" stroke="${INK525}" stroke-width="7"/></g><rect x="-100" y="-100" width="200" height="200" rx="14" fill="#F2F4F8"/>`
  + `<rect x="-12" y="-74" width="24" height="44" rx="4" fill="${INK525}"/><rect x="-62" y="10" width="44" height="22" rx="4" fill="${INK525}"/><rect x="18" y="10" width="44" height="22" rx="4" fill="${INK525}"/>`
  + `<rect x="54" y="-86" width="34" height="50" rx="6" fill="#E6E9EF" stroke="${INK525}" stroke-width="4"/><path d="M58 -64 H84" stroke="#C2183A" stroke-width="5"/>`;
// a glass of water (origin its middle, 180 x 240)
const glass525 = () => `<path d="M-80 -120 L-62 120 H62 L80 -120Z" fill="#EAF6FF" stroke="${INK525}" stroke-width="7" stroke-linejoin="round"/><path d="M-72 -40 L-62 112 H62 L72 -40Z" fill="#7CC8F2" opacity=".85"/><path d="M-72 -40 Q0 -28 72 -40" stroke="#3E9BD6" stroke-width="5" fill="none"/><path d="M-50 -90 L-40 80" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`;
const cross525 = (r = 150) => `<path d="M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}" stroke="${TRACE_RED}" stroke-width="26" stroke-linecap="round" opacity=".92"/>`;
const tick525 = () => `<circle r="62" fill="#1F8A4C" stroke="#fff" stroke-width="8"/><path d="M-30 2 L-8 26 L32 -24" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
// the badge: origin its middle (1560 x 780): the yellow ⚠ SAFE HANDS header; left: a battery circuit and a big green tick (BATTERIES ONLY);
// middle: a wall socket with a big red cross (NEVER THE SOCKETS); right: a glass of water with a cross (WATER AND ELECTRICITY DON'T MIX).
// o.a / o.b / o.c: how far each panel has come in (0..1)
function safe525(t, o = {}) { const a = clamp(o.a === undefined ? 1 : o.a), b = clamp(o.b === undefined ? 1 : o.b), c = clamp(o.c === undefined ? 1 : o.c);
  let s = `<g filter="url(#drop)"><rect x="-780" y="-390" width="1560" height="780" rx="44" fill="#FFF8EA" stroke="${INK525}" stroke-width="10"/></g>`
    + `<rect x="-780" y="-390" width="1560" height="150" rx="44" fill="${P.sun}" stroke="${INK525}" stroke-width="10"/><rect x="-775" y="-300" width="1550" height="56" fill="${P.sun}"/>`
    + TF(-340, -315, .9, warn525()) + T(60, -286, "SAFE HANDS", 92, INK525, { ls: 6 }) + TF(450, -315, .9, warn525());
  const bob = (i) => n2(5 * Math.sin(t * 2.2 + i * 2.1));   // 12 Dec: the three icons keep a gentle bob
  s += OP(a, TF(-500, 60 + +bob(0), .42, bench525(t, { n: 2, lit: LIT525(2), flow: 1 })) + TF(-500, 300, 1, tpill(0, 0, "BATTERIES ONLY", 36, "#fff", "#1F8A4C", { w: 700 })) + TF(-300, -120, 1, tick525()));
  s += OP(b, TF(0, 50 + +bob(1), .95, socket525()) + TF(0, 50 + +bob(1), .9, cross525()) + TF(0, 300, 1, tpill(0, 0, "NEVER THE SOCKETS", 36, "#fff", "#C2183A", { w: 700 })));
  s += OP(c, TF(500, 50 + +bob(2), 1, glass525()) + TF(500, 50 + +bob(2), .9, cross525()) + TF(500, 300, 1, tpill(0, 0, "DON'T MIX", 36, "#fff", "#C2183A", { w: 700 })));
  return s; }
// a battery big, a wire held well away from its ends (safe), and a wire straight across its two ends with a big red cross (never do this);
// origin the middle (about 760 x 640); o.x 0..1 the cross drawn
function shortWire525(t, o = {}) { const x = clamp(o.x === undefined ? 1 : o.x);
  return `<g filter="url(#drop)"><rect x="-380" y="-320" width="760" height="640" rx="36" fill="#FFFDF6"/></g>` + TF(0, 80, 1.9, battery525({}))
    + `<path d="M224 80 C240 -160 -240 -160 -226 80" stroke="${INK525}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M224 80 C240 -160 -240 -160 -226 80" stroke="#E8304A" stroke-width="13" fill="none" stroke-linecap="round"/>`
    + (x > 0 ? TF(0, -40, .9 * eo(x), cross525(170)) : ""); }
