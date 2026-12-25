// p5e27art.js: P5 EP27 Explained "One Bulb Out: Series, Parallel, Household Circuits | Why Didn't the Whole Flat Go Dark? | P5 EP27"
// (10 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e20art.js in place of p5e24art.js (EP24's art is not on this
// page; the parts it shares were COPIED here under new names). Reuses P5 EP14's Help Desk (desk514 = P4 EP2's deskV3 with the plain SCIENCE
// HELP DESK sign) on the baked void deck vdv2. Every top-level name ends in 527 (EP5 and EP19's lesson: a new name can clash with older art).
//   bat527            a real battery (a cylinder, side view): + at the bump end, − at the flat end, both marked (copied from battery524)
//   bulb527           a real bulb in a bulb holder (origin the holder's foot; leads at (±62, -24)): o.lit 0..1 (a soft glow), o.fused 0..1 (the
//                     thin filament BROKEN: a small gap in it, never smoke, sparks or cracked glass), o.out 0..1 (unscrewed and lifted out of
//                     its holder), o.empty (the holder with no bulb), o.ring (the gap ringed in red)
//   switch527         a real lever switch on its base (copied from switch524), o.open 0..1
//   series527         two bulbs in holders and one battery joined in ONE loop on a board (o.lit, o.flow, o.out [a, b], o.fused [a, b]):
//                     the flow dashes run only while the loop is closed and ALL stop at once when one bulb is out or fused
//   parallel527       one battery and two bulbs, each on its OWN branch (a ladder): branch 0 (the near one, "our path") and branch 1 (the
//                     far one, "the other"); o.out [a, b]: a bulb lifting out leaves a gap in ITS branch only: its dashes stop, the other
//                     branch keeps flowing and its bulb stays lit, as brightly as before
//   eye527 / robot527 the cardboard toy robot with two small bulb eyes joined in series with a battery in its chest (o.eyes [l, r] lit,
//                     o.fused [l, r], o.empty [l, r], o.loop: the series loop drawn over it, o.flow, o.sw: a switch in series in the loop,
//                     o.back: seen from behind (the cold open: its face turned away), o.newEye: a new bulb twisting into the left eye)
//   robotHead527      the robot's head alone, big (the pick close-ups and the card pictures)
//   showCard527       Momo's SUPER EYE SHOW card (cardboard, felt-pen letters)
//   flat527           the HDB flat cut-away at NIGHT (kitchen, living room, bedroom; a ceiling bulb in each room, a fridge in the kitchen):
//                     o.rooms {k, l, b} 0..1 lit, o.fridge 0..1, o.fusedK (the kitchen bulb fused), o.wire "series" | "parallel" (a SIMPLE
//                     DIAGRAM OVERLAY: plain lines from one supply box to each room and the fridge; never real mains cables, sockets or
//                     anyone changing a mains bulb), o.flow (dashes on the overlay, only where a path is closed)
//   screen527         the Help Desk's wall screen showing the flat
//   cardPic527        the card pictures: 1 IT GOES OUT (the fused eye and the other eye dark), 2 IT STAYS LIT (the other eye lit), 3 IT GETS
//                     BRIGHTER (the other eye extra bright); 0 the ring's (the robot head and a "?")
//   easelB527         Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 3: "Removing one bulb always switches
//                     off all the others." (o.strike: red through "always switches off all the others"; o.fix: the green rewrite "Removing
//                     one bulb in parallel leaves the others lit."; the line-3 doodle's other branch lights)
//   safe527           the yellow ⚠ SAFE HANDS badge: a wall socket and a ceiling light fitting, each with a cross (drawn calmly)
//   towel527          a wet towel on a rail, dripping (for "water and electricity don't mix")
// THE SCIENCE IN THE PICTURES (P5 vocabulary): electricity flows out of the battery, along the wires, through each bulb and back; in series
// there is ONE path, so a gap anywhere (a bulb removed, or fused: its filament broken) opens the circuit and every bulb goes out; in
// parallel each bulb has its own path, so a gap in one path leaves the other paths closed and their bulbs lit; household circuits are
// usually in parallel. Batteries + at the bump end. Nothing is "used up"; no electrons, voltage or resistance; never "cell".
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e527Bat", [[0, "#FFC24A"], [.5, "#FF9838"], [1, "#D9641C"]]) + lg("e527Wood", [[0, "#F2DDB4"], [1, "#DDBF8A"]])
  + lg("e527Silver", [[0, "#F4F6FA"], [.5, "#B8C0CA"], [1, "#8E98A6"]]) + lg("e527Card", [[0, "#E6BB80"], [1, "#C9965C"]])
  + lg("e527Night", [[0, "#141B44"], [1, "#27336E"]]) + lg("e527Room", [[0, "#FFE7A0"], [1, "#FFD068"]])
  + rg("e527Glow", [[0, "#FFF6B0", .95], [.45, "#FFD34D", .55], [1, "#FFB13B", 0]]))(window.XDEFSE4C);
const INK527 = INK519, FAM527 = "Atkinson Hyperlegible";
let _i527 = 0; const id527 = (p) => p + "527_" + (++_i527);
const glow527 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e527Glow)" opacity="${n2(Math.min(1, a))}"/>` : "";
const pick527 = (v, i, d = 0) => Array.isArray(v) ? (v[i] === undefined ? d : v[i]) : (v === undefined ? d : v);
// a wire along d: a solid ink line; the flow on top of it as small round beads of light ONLY when on (they all move together; the path's own
// direction = the way electricity flows). 12 Dec fix: beads, not long dashes (the old 26-on/54-off dashes read as a broken wire)
// (12 Dec: a wire is an ink edge round a copper core, 16 wide, so it reads as ONE solid wire; the beads sit inside it)
const wire527 = (d, w = 16) => `<path d="${d}" stroke="${INK527}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#C9803C" stroke-width="${n2(w * .42)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const flow527 = (t, d, on, w = 16, speed = 170) => { if (!on || on < .02) return ""; const b = w * .62, off = n2(-((t * speed) % 80)), da = `stroke-dasharray="0.01 79.99" stroke-dashoffset="${off}"`;
  return `<path d="${d}" stroke="#FFF6B0" stroke-width="${n2(b * 1.5)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(on * .55)}"/><path d="${d}" stroke="#FFC21A" stroke-width="${n2(b * .95)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(on)}"/>`
    + `<path d="${d}" stroke="#FFFBE0" stroke-width="${n2(b * .4)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(on * .9)}"/>`; };
// a polyline's path data
const pl527 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
const dot527 = (x, y, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK527}"/>`;

/* ================================================================ the real parts ================================================================ */
// a battery (side view), origin its middle, 230 x 84: the + bump end at the right (o.dir -1: at the left); + and − marked
function bat527(o = {}) { const d = o.dir || 1;
  return `<g transform="scale(${d} 1)"><rect x="-112" y="-42" width="210" height="84" rx="14" fill="url(#e527Bat)" stroke="${INK527}" stroke-width="6"/>`
    + `<rect x="46" y="-42" width="52" height="84" fill="#3A3550" stroke="${INK527}" stroke-width="6"/><path d="M-104 -26 H90" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>`
    + `<rect x="97" y="-17" width="17" height="34" rx="5" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="5"/><rect x="-119" y="-30" width="9" height="60" rx="3" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="3"/></g>`
    + T(d * 72, 17, "+", 50, "#fff") + T(-d * 72, 15, "−", 56, INK527); }
// the filament inside a bulb glass centred at (0, cy): two supports and a zigzag; fz 0..1: BROKEN (two drooping stubs with a gap between)
function filament527(cy, lit, fz = 0, k = 1) { const c = lit > .02 ? "#FF8A1E" : "#7A6A5A", w = (lit > .02 ? 6 : 4.5) * k, sup = `<path d="M${-14 * k} ${cy + 56 * k} L${-16 * k} ${cy} M${14 * k} ${cy + 56 * k} L${16 * k} ${cy}" stroke="#6A6A72" stroke-width="${5 * k}" stroke-linecap="round"/>`;
  if (fz < .02) return sup + `<path d="M${-16 * k} ${cy} l${6 * k} ${-10 * k} l${6 * k} ${10 * k} l${6 * k} ${-10 * k} l${6 * k} ${10 * k} l${4 * k} ${-6 * k} l${4 * k} ${6 * k}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  const a = 26 * fz;   // the two halves droop apart: a small clear gap in the middle
  return sup + `<g transform="rotate(${n2(a)} ${-16 * k} ${cy})"><path d="M${-16 * k} ${cy} l${6 * k} ${-10 * k} l${6 * k} ${10 * k} l${3 * k} ${-5 * k}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`
    + `<g transform="rotate(${n2(-a)} ${16 * k} ${cy})"><path d="M${16 * k} ${cy} l${-4 * k} ${6 * k} l${-4 * k} ${-6 * k} l${-3 * k} ${5 * k}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round" stroke-linecap="round"/></g>`; }
// a bulb in a bulb holder, origin the holder's foot. 12 Dec fix: the two terminals sit on metal tabs OUTSIDE the plate, screws at (±96, -24),
// so a lead ends visibly at its screw and never runs under the plate; brass strips on the plate join each screw to the socket; inside the
// glass two lead-in wires hold the filament. BULB527.path: the current's way through the bulb (left screw, up, across the filament, down,
// right screw). o.lit 0..1 (the glow breathes), o.fused 0..1 (the thin filament BROKEN), o.out 0..1 (unscrewed and lifted out), o.empty (no
// bulb: two separate terminals, an empty socket, a red X over the gap), o.leads {L, R, from: "side" | "top"}: the two wires clamped under
// the screws; o.flow {dir, speed, a}: beads through the bulb (dir 1 left to right, -1 right to left; only in a closed circuit)
const BULB527 = { sx: 96, sy: -24, lead: 34 };
BULB527.path = [[-96, -24], [-46, -24], [-28, -46], [-14, -94], [-16, -150], [16, -150], [14, -94], [28, -46], [46, -24], [96, -24]];
BULB527.pt = (dir) => dir < 0 ? BULB527.path.slice().reverse() : BULB527.path;
// the way through a bulb whose foot is at (x, y), scale k, entering at the screw on side `from` (-1 left, 1 right)
const thru527 = (x, y, k = 1, from = -1) => BULB527.pt(from < 0 ? 1 : -1).map(([px, py]) => [x + px * k, y + py * k]);
const gapX527 = (t, a) => a > .02 ? `<g opacity="${n2(a * (.85 + .15 * Math.sin(t * 5)))}"><path d="M-17 -95 L17 -61 M17 -95 L-17 -61" stroke="#FFFFFF" stroke-width="15" stroke-linecap="round"/><path d="M-17 -95 L17 -61 M17 -95 L-17 -61" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/></g>` : "";
function bulb527(t, o = {}) { const L = clamp(o.lit || 0), br = .9 + .1 * Math.sin(t * 2.6), fl = L > .02 ? (.95 + .05 * Math.sin(t * 11)) * br : 0, u = clamp(o.out || 0), fz = clamp(o.fused || 0), X = BULB527.sx;
  let h = [-1, 1].map((d) => `<rect x="${d < 0 ? -X - 18 : 76}" y="-38" width="${X - 58}" height="28" rx="6" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="4"/>`).join("")
    + `<rect x="-84" y="-44" width="168" height="44" rx="10" fill="#4A5A6E" stroke="${INK527}" stroke-width="6"/>`
    + [-1, 1].map((d) => `<path d="M${d * (X - 4)} -24 H${d * 46} L${d * 28} -46" stroke="#D9A53A" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M${d * (X - 4)} -24 H${d * 46} L${d * 28} -46" stroke="${INK527}" stroke-width="2" fill="none" opacity=".45" stroke-linejoin="round"/>`).join("");
  if (o.leads) h += [["L", -1], ["R", 1]].map(([k, d]) => o.leads[k] ? wire527(o.leads.from === "top" ? `M${d * X} ${-24 - BULB527.lead} V-24` : `M${d * (X + BULB527.lead)} -24 H${d * X}`, o.leads.w || 16) : "").join("");
  h += [-X, X].map((x) => `<circle cx="${x}" cy="-24" r="13" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="4"/><path d="M${x - 5} -19 L${x + 5} -29" stroke="${INK527}" stroke-width="3" stroke-linecap="round"/>`).join("")
    + `<rect x="-40" y="-58" width="80" height="18" rx="5" fill="#2E3A4A" stroke="${INK527}" stroke-width="5"/>`;
  if (o.empty || u > 0) h += `<ellipse cx="0" cy="-58" rx="30" ry="8" fill="#151225"/>`;
  if (o.empty) return h + gapX527(t, o.x === undefined ? 1 : o.x);
  let b = glow527(0, -150, (120 + 90 * L) * (.96 + .04 * br), (L > .02 ? Math.min(1, .1 + L * .9) : 0) * (fl || 1)) + `<rect x="-34" y="-96" width="68" height="46" rx="6" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="5"/>` + [-84, -72, -60].map((y) => `<path d="M-32 ${y} H32" stroke="#7E8896" stroke-width="4"/>`).join("")
    + `<circle cx="0" cy="-150" r="62" fill="${L > .02 ? "#FFF4B8" : "#EAF4FF"}" stroke="${INK527}" stroke-width="6" opacity=".95"/>` + filament527(-150, L, fz)
    + `<path d="M-38 -176 Q-40 -196 -22 -202" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  if (L > .3) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2; if (Math.sin(a) > .55) continue; const r0 = 82, r1 = 82 + 34 * L * (.8 + .2 * Math.sin(t * 4.2 + i * 1.7)); b += `<path d="M${n2(Math.cos(a) * r0)} ${n2(-150 + Math.sin(a) * r0)} L${n2(Math.cos(a) * r1)} ${n2(-150 + Math.sin(a) * r1)}" stroke="#FFC21A" stroke-width="8" stroke-linecap="round" opacity="${n2(L * .9)}"/>`; }
  if (o.flow && fz < .5 && u < .02) b += flow527(t, pl527(BULB527.pt(o.flow.dir || 1)), o.flow.a === undefined ? 1 : o.flow.a, 12, o.flow.speed || 170);
  if (u > 0) b = `<g transform="translate(${n2(150 * u)} ${n2(-170 * Math.sin(Math.min(1, u * 1.3) * Math.PI / 2) + 40 * Math.max(0, u - .7))}) rotate(${n2(-200 * u)} 0 -110)">${b}</g>`;
  return h + gapX527(t, o.x === undefined ? clamp((u - .6) / .3) : o.x * clamp(u / .3)) + b; }
// a lever switch, origin the base's foot; leads at (±112, -18); o.open 0..1 (copied from switch524)
function switch527(t, o = {}) { const a = -42 * clamp(o.open || 0);
  return `<rect x="-130" y="-36" width="260" height="36" rx="10" fill="#C8955E" stroke="${INK527}" stroke-width="6"/><path d="M-120 -24 H120" stroke="#E0B47E" stroke-width="5" opacity=".7"/>`
    + [-112, 112].map((x) => `<circle cx="${x}" cy="-18" r="10" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="4"/>`).join("")
    + `<rect x="-92" y="-82" width="28" height="48" rx="5" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="5"/>`
    + `<path d="M66 -34 V-82 M94 -34 V-82" stroke="${INK527}" stroke-width="13" stroke-linecap="round"/><path d="M66 -34 V-82 M94 -34 V-82" stroke="#C9D2DC" stroke-width="6" stroke-linecap="round"/>`
    + `<g transform="rotate(${n2(a)} -78 -66)"><rect x="-84" y="-74" width="196" height="16" rx="6" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="5"/><rect x="104" y="-82" width="52" height="32" rx="12" fill="#E8304A" stroke="${INK527}" stroke-width="5"/></g>`
    + `<circle cx="-78" cy="-66" r="9" fill="${INK527}"/>`; }
const board527 = (x0, y0, w, h) => `<g filter="url(#drop)"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="url(#e527Wood)" stroke="#A9703C" stroke-width="8"/></g>`
  + [.18, .42, .66, .86].map((f, i) => `<path d="M${x0 + 30} ${n2(y0 + h * f)} Q${n2(x0 + w * .4)} ${n2(y0 + h * f + 10 * Math.sin(i))} ${n2(x0 + w * .6)} ${n2(y0 + h * f - 6)} T${x0 + w - 30} ${n2(y0 + h * f + 4)}" stroke="#C9A46E" stroke-width="3" fill="none" opacity=".6"/>`).join("");

/* ================================================================ the series loop ================================================================ */
// origin the board's middle (960 x 780: x -480..480, y -470..310): the battery at the bottom (y 230), the rails at x ±400, the top wire at
// y -224 with two bulbs in holders (feet at y -200) at x ∓190. SER527 = the anchor points (bulb glass centres, the battery). 12 Dec fix:
// the top wire is three pieces, each ending at a screw (none runs under a holder); the flow beads and SER527.loop() go up through each filament
const SER527 = { bat: [0, 230], b: [[-190, -200], [190, -200]], glass: [[-190, -350], [190, -350]], top: -224, rail: 400, H: [-470, 310] };
SER527.loop = () => { const y = SER527.top, R = SER527.rail, [bx, by] = SER527.bat, [[l0, f0], [l1, f1]] = SER527.b;
  return [[bx + 120, by], [R, by], [R, y], ...thru527(l1, f1, 1, 1), ...thru527(l0, f0, 1, 1), [-R, y], [-R, by], [bx - 120, by]]; };
function series527(t, o = {}) { const out = [pick527(o.out, 0), pick527(o.out, 1)], fz = [pick527(o.fused, 0), pick527(o.fused, 1)], emp = [pick527(o.empty, 0), pick527(o.empty, 1)];
  const closed = out[0] < .02 && out[1] < .02 && fz[0] < .5 && fz[1] < .5 && !emp[0] && !emp[1], lit = o.lit === undefined ? (closed ? 1 : 0) : o.lit, X = BULB527.sx;
  const y = SER527.top, R = SER527.rail, [bx, by] = SER527.bat, [[l0], [l1]] = SER527.b;
  // out of + (right), up the right rail, along to the right bulb's right screw; between the bulbs; the left bulb's left screw round to −
  const segs = [`M${bx + 120} ${by} H${R} V${y} H${l1 + X}`, `M${l1 - X} ${y} H${l0 + X}`, `M${l0 - X} ${y} H${-R} V${by} H${bx - 120}`];
  const fa = o.flow && closed ? o.flow : 0;
  let s = o.board === false ? "" : board527(-480, -470, 960, 780);
  s += segs.map((d) => wire527(d)).join("") + TF(bx, by, 1, bat527());
  [0, 1].forEach((i) => { s += TF(SER527.b[i][0], SER527.b[i][1], 1, bulb527(t, { lit: closed ? pick527(lit, i) : 0, out: out[i], fused: fz[i], empty: emp[i], leads: { L: 1, R: 1 }, flow: fa ? { dir: -1, a: fa } : 0 })); });
  s += segs.map((d) => flow527(t, d, fa)).join("");
  return s; }

/* ================================================================ the parallel ladder ================================================================ */
// origin the board's middle (960 x 1000: x -480..480, y -640..360): the battery at the bottom (y 300), the rails at x ±400; branch 0 (near,
// "our path") at y 0, branch 1 (far, "the other") at y -360, each with a bulb in its holder at x 0 (feet at y +24, screws on the rung).
// PAR527 = anchor points; PAR527.path(i): out of +, up the right rail, along branch i THROUGH its bulb, down the left rail, back to −.
// 12 Dec fix: each rung ends at its bulb's screws (none runs under a holder); the beads go up through the filament
const PAR527 = { bat: [0, 300], y: [0, -360], rail: 400, glass: [[0, -126], [0, -486]], H: [-640, 360] };
PAR527.path = (i) => { const R = PAR527.rail, [bx, by] = PAR527.bat, y = PAR527.y[i]; return [[bx + 120, by], [R, by], [R, y], ...thru527(0, y + 24, 1, 1), [-R, y], [-R, by], [bx - 120, by]]; };
function parallel527(t, o = {}) { const out = [pick527(o.out, 0), pick527(o.out, 1)], emp = [pick527(o.empty, 0), pick527(o.empty, 1)], fz = [pick527(o.fused, 0), pick527(o.fused, 1)];
  const on = [0, 1].map((i) => out[i] < .02 && !emp[i] && fz[i] < .5), R = PAR527.rail, [bx, by] = PAR527.bat, [ya, yb] = PAR527.y, f = o.flow || 0, X = BULB527.sx;
  const dShared = `M${bx + 120} ${by} H${R} V${ya}`, dShared2 = `M${-R} ${ya} V${by} H${bx - 120}`;
  const dA = [`M${R} ${ya} H${X}`, `M${-X} ${ya} H${-R}`], dB = [`M${R} ${ya} V${yb} H${X}`, `M${-X} ${yb} H${-R} V${ya}`];
  let s = o.board === false ? "" : board527(-480, -640, 960, 1000);
  s += wire527(dShared + " " + dShared2) + dA.map((d) => wire527(d)).join("") + dB.map((d) => wire527(d)).join("");
  s += dot527(R, ya) + dot527(-R, ya) + TF(bx, by, 1, bat527());
  [0, 1].forEach((i) => { s += TF(0, PAR527.y[i] + 24, 1, bulb527(t, { lit: on[i] ? pick527(o.lit === undefined ? 1 : o.lit, i) : 0, out: out[i], empty: emp[i], fused: fz[i], leads: { L: 1, R: 1 }, flow: f && on[i] ? { dir: -1, a: f } : 0 })); });
  s += flow527(t, dShared, f * (on[0] || on[1] ? 1 : 0)) + flow527(t, dShared2, f * (on[0] || on[1] ? 1 : 0)) + dA.map((d) => flow527(t, d, f * (on[0] ? 1 : 0))).join("") + dB.map((d) => flow527(t, d, f * (on[1] ? 1 : 0))).join("");
  return s; }

/* ================================================================ the toy robot ================================================================ */
// one small bulb eye in its socket at (x, y): o.lit 0..1, o.fused 0..1, o.empty, o.bright (extra rays: card 3's wrong idea), o.k scale
function eye527(t, x, y, o = {}) { const k = o.k || 1, L = clamp(o.lit || 0), r = 36 * k;
  let s = `<circle cx="${x}" cy="${y}" r="${n2(r + 12 * k)}" fill="#3A3550" stroke="${INK527}" stroke-width="${n2(6 * k)}"/>`;
  if (o.empty) return s + `<circle cx="${x}" cy="${y}" r="${n2(r * .55)}" fill="#151225"/>`;
  if (L > .02) s = glow527(x, y, (90 + 40 * L + (o.bright ? 120 : 0)) * k, L * (.9 + .1 * Math.sin(t * 11))) + s;
  s += `<circle cx="${x}" cy="${y}" r="${n2(r)}" fill="${L > .02 ? "#FFF4B8" : "#EAF4FF"}" stroke="${INK527}" stroke-width="${n2(5 * k)}"/>`
    + `<g transform="translate(${x} ${y + 6 * k}) scale(${n2(.62 * k)})">${filament527(0, L, o.fused || 0)}</g>`
    + `<path d="M${n2(x - r * .55)} ${n2(y - r * .45)} Q${n2(x - r * .5)} ${n2(y - r * .8)} ${n2(x - r * .15)} ${n2(y - r * .85)}" stroke="#fff" stroke-width="${n2(6 * k)}" fill="none" stroke-linecap="round" opacity=".8"/>`;
  if (o.bright && L > .3) for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + .3, r0 = r + 20 * k, r1 = r + (44 + 10 * Math.sin(t * 9 + i)) * k; if (Math.cos(a) < -.5) continue; s += `<path d="M${n2(x + Math.cos(a) * r0)} ${n2(y + Math.sin(a) * r0)} L${n2(x + Math.cos(a) * r1)} ${n2(y + Math.sin(a) * r1)}" stroke="#FFC21A" stroke-width="${n2(10 * k)}" stroke-linecap="round"/>`; }
  return s; }
// the robot's head alone, origin its middle (260 x 200 at k 1): the left eye (viewer's left) at (-60, -10), the right at (60, -10)
const RH527 = { eyes: [[-60, -10], [60, -10]] };
function robotHead527(t, o = {}) { const k = o.k || 1, E = (i) => ({ lit: pick527(o.eyes, i), fused: pick527(o.fused, i), empty: pick527(o.empty, i), bright: i === 1 && o.bright, k: 1 });
  let s = `<g transform="rotate(${n2(6 * Math.sin(t * 2.7))} 0 -100)"><path d="M0 -100 V-150" stroke="${INK527}" stroke-width="8"/><circle cx="0" cy="-158" r="16" fill="#E8304A" stroke="${INK527}" stroke-width="6"/></g>`
    + `<rect x="-130" y="-100" width="260" height="200" rx="18" fill="url(#e527Card)" stroke="${INK527}" stroke-width="7"/><path d="M-118 -70 H118" stroke="#F3D3A2" stroke-width="5" opacity=".7"/>`
    + `<rect x="-60" y="52" width="120" height="26" rx="8" fill="#B27F48" stroke="${INK527}" stroke-width="5"/>` + [-30, 0, 30].map((x) => `<path d="M${x} 54 V76" stroke="${INK527}" stroke-width="4"/>`).join("")
    + `<rect x="-128" y="18" width="40" height="22" rx="4" fill="#BDE3FF" opacity=".55"/><rect x="88" y="18" width="40" height="22" rx="4" fill="#BDE3FF" opacity=".55"/>`;   // two strips of tape
  s += [0, 1].map((i) => { const [x, y] = RH527.eyes[i], e = E(i);
    if (i === 0 && o.newEye !== undefined && o.newEye < 1) { const u = eio(clamp(o.newEye)); return eye527(t, x, y, { empty: 1 }) + (o.newEye > 0 ? `<g transform="translate(0 ${n2(-150 * (1 - u))}) rotate(${n2(-360 * (1 - u))} ${x} ${y})">${eye527(t, x, y, { lit: 0 })}</g>` : ""); }
    return eye527(t, x, y, e); }).join("");
  return k === 1 ? s : `<g transform="scale(${k})">${s}</g>`; }
// the whole robot, origin its feet (about 300 x 600): the head on a neck; a chest (o.loop: the battery inside, the series loop through both
// eyes drawn over it; o.flow: dashes only while the loop is closed; o.sw 0..1: a switch in series on the loop's right side, open by o.sw)
// 12 Dec: idle motion (the arms swing a little, the antenna wobbles, the head tilts when no loop is drawn over it)
function robot527(t, o = {}) { const aw = (i) => n2((i ? -1 : 1) * (5 + 3 * Math.sin(t * .7)) * Math.sin(t * 1.9 + i * 1.3)), tilt = o.loop ? 0 : n2(2.2 * Math.sin(t * 1.4));
  let s = `<rect x="-78" y="-70" width="56" height="70" rx="10" fill="url(#e527Card)" stroke="${INK527}" stroke-width="6"/><rect x="22" y="-70" width="56" height="70" rx="10" fill="url(#e527Card)" stroke="${INK527}" stroke-width="6"/>`
    + `<g transform="rotate(${aw(0)} -146 -290)"><rect x="-168" y="-300" width="44" height="170" rx="18" fill="url(#e527Card)" stroke="${INK527}" stroke-width="6"/></g><g transform="rotate(${aw(1)} 146 -290)"><rect x="124" y="-300" width="44" height="170" rx="18" fill="url(#e527Card)" stroke="${INK527}" stroke-width="6"/></g>`
    + `<rect x="-124" y="-330" width="248" height="268" rx="16" fill="url(#e527Card)" stroke="${INK527}" stroke-width="7"/><rect x="-30" y="-366" width="60" height="40" fill="#B27F48" stroke="${INK527}" stroke-width="6"/>`;
  if (o.back) return s + `<rect x="-70" y="-270" width="140" height="110" rx="10" fill="#B27F48" stroke="${INK527}" stroke-width="5"/><circle cx="50" cy="-250" r="7" fill="${INK527}"/><circle cx="-50" cy="-180" r="7" fill="${INK527}"/>`
    + `<rect x="-110" y="-210" width="40" height="22" rx="4" fill="#BDE3FF" opacity=".55"/>` + TF(0, -466, 1, `<g transform="rotate(${tilt} 0 100)"><path d="M0 -100 V-150" stroke="${INK527}" stroke-width="8"/><circle cx="0" cy="-158" r="16" fill="#E8304A" stroke="${INK527}" stroke-width="6"/><rect x="-130" y="-100" width="260" height="200" rx="18" fill="url(#e527Card)" stroke="${INK527}" stroke-width="7"/><rect x="-80" y="-40" width="160" height="70" rx="10" fill="#B27F48" stroke="${INK527}" stroke-width="5" opacity=".8"/><path d="M-118 -70 H118" stroke="#F3D3A2" stroke-width="5" opacity=".7"/></g>`);
  // with the loop drawn, the head's own eyes follow the loop (no glow left behind while it is open)
  const lc = !o.loop || ([0, 1].every((i) => pick527(o.fused, i) < .5 && !pick527(o.empty, i)) && clamp(o.sw || 0) < .05);
  s += TF(0, -466, 1, `<g transform="rotate(${tilt} 0 100)">${robotHead527(t, lc ? o : { ...o, eyes: [0, 0] })}</g>`);
  if (o.loop) { const fz = [pick527(o.fused, 0), pick527(o.fused, 1)], emp = [pick527(o.empty, 0), pick527(o.empty, 1)], sw = clamp(o.sw || 0), closed = fz[0] < .5 && fz[1] < .5 && !emp[0] && !emp[1] && sw < .05;
    // + → up the right side (through the switch, when there is one: its two terminals at (112, -240) and (112, -352)) → the right eye → the left eye → down → −
    const ey = -476, d = o.sw !== undefined ? `M64 -200 H112 V-240 M112 -352 V${ey} H96 M24 ${ey} H-24 M-96 ${ey} H-112 V-200 H-64` : `M64 -200 H112 V${ey} H96 M24 ${ey} H-24 M-96 ${ey} H-112 V-200 H-64`, L = d;
    s += `<rect x="-96" y="-250" width="192" height="100" rx="12" fill="#FFF8EA" opacity=".85"/>` + TF(0, -200, .55, bat527())
      + `<path d="${L}" stroke="#fff" stroke-width="20" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".85"/>` + wire527(L, 12);
    if (o.sw !== undefined) s += TF(121, -296, .5, switch527(t, { open: sw }), -90);
    s += flow527(t, d, o.flow && closed ? o.flow : 0, 12, 140);
    // the eyes go on top of the loop so it reads as running THROUGH each bulb
    s += [0, 1].map((i) => eye527(t, RH527.eyes[i][0], -466 + RH527.eyes[i][1], { lit: closed ? pick527(o.eyes, i, 1) : 0, fused: fz[i], empty: emp[i] })).join(""); }
  return s; }
// Momo's SUPER EYE SHOW card on a little cardboard stand (origin its foot; 360 x 260)
function showCard527(t) { const st = (x, y, r) => `<path d="M${x} ${y - r} L${x + r * .3} ${y - r * .3} L${x + r} ${y} L${x + r * .3} ${y + r * .3} L${x} ${y + r} L${x - r * .3} ${y + r * .3} L${x - r} ${y} L${x - r * .3} ${y - r * .3}Z" fill="${P.sun}" stroke="${INK527}" stroke-width="4"/>`;
  return `<path d="M-60 0 L-20 -60 M60 0 L20 -60" stroke="#8A5A36" stroke-width="12" stroke-linecap="round"/><g transform="rotate(-4 0 -150)"><g filter="url(#dropS)"><rect x="-180" y="-270" width="360" height="230" rx="14" fill="url(#e527Card)" stroke="${INK527}" stroke-width="7"/></g>`
    + `<rect x="-160" y="-250" width="320" height="190" rx="10" fill="#FFF4DC"/>` + T(0, -186, "SUPER EYE", 52, "#C2183A", { ls: 2 }) + T(0, -112, "SHOW!", 64, "#1F5FA8", { ls: 3 })
    + st(-130, -220, 18) + st(134, -96, 16) + st(136, -222, 12) + `</g>`; }

/* ================================================================ the HDB flat cut-away at night ================================================================ */
// origin its middle, 1200 x 700 (x -600..600, y -350..350): a roof slab; three rooms (kitchen x -600..-200, living room -200..200, bedroom
// 200..600), floor at y 300, ceiling at y -290; a ceiling bulb in each room at (cx, -186); a fridge in the kitchen. The supply box sits OUT
// at the left (x -690, y -60). FL527 = anchor points
const FL527 = { rooms: [[-400, "k"], [0, "l"], [400, "b"]], bulbY: -186, fridge: [-480, 300], supply: [-690, -60] };
function flatBulb527(t, x, y, L, fz) { return glow527(x, y, 170 * L, L * .9) + `<path d="M${x} -290 V${y - 40}" stroke="${INK527}" stroke-width="5"/><path d="M${x - 46} ${y - 30} Q${x} ${y - 78} ${x + 46} ${y - 30}Z" fill="#E2E6EE" stroke="${INK527}" stroke-width="5"/>`
  + `<circle cx="${x}" cy="${y}" r="24" fill="${L > .02 ? "#FFF4B8" : "#B8C0D8"}" stroke="${INK527}" stroke-width="5"/>` + `<g transform="translate(${x} ${y + 4}) scale(.42)">${filament527(0, L, fz)}</g>`; }
function flat527(t, o = {}) { const R = o.rooms || {}, lv = (c) => clamp(R[c] === undefined ? 0 : R[c]), fr = clamp(o.fridge || 0), cid = id527("fl");
  let s = `<g filter="url(#drop)"><rect x="-630" y="-380" width="1260" height="730" rx="14" fill="#BFB6A6" stroke="${INK527}" stroke-width="8"/></g><rect x="-630" y="-380" width="1260" height="70" fill="#9C9384" stroke="${INK527}" stroke-width="8"/>`;
  FL527.rooms.forEach(([cx, c]) => { const L = lv(c);
    s += `<rect x="${cx - 190}" y="-290" width="380" height="590" fill="#1C2452"/>` + (L > .01 ? `<rect x="${cx - 190}" y="-290" width="380" height="590" fill="url(#e527Room)" opacity="${n2(L)}"/>` : "")
      + `<rect x="${cx - 90}" y="-110" width="180" height="140" rx="6" fill="#0E1436" stroke="${INK527}" stroke-width="6"/><path d="M${cx} -110 V30 M${cx - 90} -40 H${cx + 90}" stroke="${INK527}" stroke-width="5"/><circle cx="${cx + 50}" cy="-80" r="4" fill="#fff"/><circle cx="${cx - 40}" cy="0" r="3" fill="#fff"/>`; });
  // the overlay: a SIMPLE DIAGRAM of plain lines (never real cables): o.wire "series" (ONE loop out of the supply box, through every bulb and
  // the fridge, back to the box) or "parallel" (two lines along the roof from the box; each room's branch goes down from one line, through
  // its bulb and back up to the other; the fridge has its own branch from the box: every branch a closed path of its own); o.ov its
  // opacity; o.flow beads only where a path is closed. 12 Dec fix: no dead-end branches; the lines are drawn over the furniture
  let ovL = "", ovF = "";
  if (o.wire) { const ov = o.ov === undefined ? 1 : o.ov, [sx, sy] = FL527.supply, [fx, fy] = FL527.fridge, by = FL527.bulbY, col = o.wire === "series" ? "#FF7A2E" : "#2EC4B6"; let paths = [];
    if (o.wire === "series") { const p0 = [[sx, sy - 50], [sx, by]], rs = FL527.rooms.map(([x]) => x);
      // along the bulbs (each bulb sits on the line), down the right, back along through the fridge, into the box
      paths = [[pl527([...p0, [rs[0] - 24, by]]), o.fusedK ? 0 : 1], ...rs.slice(0, -1).map((x, i) => [pl527([[x + 24, by], [rs[i + 1] - 24, by]]), o.fusedK ? 0 : 1]),
        [pl527([[rs[2] + 24, by], [560, by], [560, 150], [fx + 70, 150]]), o.fusedK ? 0 : 1], [pl527([[fx - 70, 150], [sx, 150], [sx, sy + 50]]), o.fusedK ? 0 : 1]]; }
    else { const yL = -354, yN = -322, A = sx - 22, B = sx + 22;
      // the two roof lines (out along the top one, back along the lower one), and each room's branch: down, through the bulb, back up
      paths = [[pl527([[A, sy - 50], [A, yL], [FL527.rooms[2][0] - 22, yL]]), 1], [pl527([[FL527.rooms[2][0] + 22, yN], [B, yN], [B, sy - 50]]), 1],
        ...FL527.rooms.map(([x, c]) => [pl527([[x - 22, yL], [x - 22, by - 16], [x, by], [x + 22, by - 16], [x + 22, yN]]), c === "k" && o.fusedK ? 0 : 1]),
        [pl527([[A, sy + 50], [A, 120], [fx - 70, 120]]), 1], [pl527([[fx - 70, 190], [B, 190], [B, sy + 50]]), 1]]; }
    ovL = OP(ov, paths.map(([d]) => `<path d="${d}" stroke="${INK527}" stroke-width="18" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`).join("")
      + (o.wire === "parallel" ? FL527.rooms.map(([x]) => dot527(x - 22, -354, 10) + dot527(x + 22, -322, 10)).join("") : "")
      + `<g filter="url(#dropS)"><rect x="${sx - 52}" y="${sy - 50}" width="104" height="100" rx="14" fill="#5A6478" stroke="${INK527}" stroke-width="7"/></g><rect x="${sx - 32}" y="${sy - 28}" width="64" height="56" rx="6" fill="#3A4256"/><circle cx="${sx}" cy="${sy}" r="12" fill="${P.sun}" stroke="${INK527}" stroke-width="4"/>`);
    ovF = OP(ov, paths.map(([d, on]) => flow527(t, d, (o.flow || 0) * on, 12, 150)).join("")); }
  // furniture: the fridge (kitchen), a sofa (living room), a bed (bedroom); each drawn dim in the dark
  const [fx, fy] = FL527.fridge;
  s += `<rect x="${fx - 70}" y="${fy - 250}" width="140" height="250" rx="12" fill="${fr > .02 ? "#F4F8FF" : "#8E96B0"}" stroke="${INK527}" stroke-width="6"/><path d="M${fx - 70} ${fy - 160} H${fx + 70} M${fx + 48} ${fy - 230} V${fy - 180} M${fx + 48} ${fy - 140} V${fy - 70}" stroke="${INK527}" stroke-width="5"/>`
    + `<circle cx="${fx - 44}" cy="${fy - 226}" r="9" fill="${fr > .02 ? "#2EE07A" : "#3A4058"}" stroke="${INK527}" stroke-width="3"/>` + (fr > .02 ? OP(fr, [0, 1, 2].map((i) => `<path d="M${fx - 30 + i * 20} ${fy - 110} l6 -10 l6 10" stroke="#7FD4FF" stroke-width="4" fill="none"/>`).join("")) : "")
    + `<path d="M-160 300 V230 Q-160 200 -130 200 H130 Q160 200 160 230 V300" fill="${lv("l") > .3 ? "#E8604C" : "#5A3A5A"}" stroke="${INK527}" stroke-width="6"/><rect x="-140" y="250" width="280" height="40" rx="10" fill="${lv("l") > .3 ? "#F2826E" : "#6A4A6A"}" stroke="${INK527}" stroke-width="5"/>`
    + `<rect x="260" y="230" width="300" height="70" rx="12" fill="${lv("b") > .3 ? "#7AB8F0" : "#3A4A78"}" stroke="${INK527}" stroke-width="6"/><rect x="260" y="200" width="70" height="40" rx="10" fill="#fff" opacity="${lv("b") > .3 ? 1 : .4}" stroke="${INK527}" stroke-width="4"/>`;
  s += ovL + FL527.rooms.map(([cx, c]) => flatBulb527(t, cx, FL527.bulbY, lv(c), c === "k" ? clamp(o.fusedK || 0) : 0)).join("") + ovF;
  s += `<path d="M-200 -290 V300 M200 -290 V300" stroke="${INK527}" stroke-width="10"/><path d="M-630 300 H630" stroke="${INK527}" stroke-width="10"/><rect x="-630" y="300" width="1260" height="50" fill="#9C9384"/>`;
  return s; }
// the Help Desk's wall screen (origin its middle, 660 x 440) showing the flat: kitchen dark (its bulb fused), the rest lit, the fridge on
function screen527(t, o = {}) { return `<g filter="url(#drop)"><rect x="-330" y="-220" width="660" height="440" rx="26" fill="#2B2F3A"/></g><rect x="-306" y="-196" width="612" height="392" rx="12" fill="#0E1436"/>`
    + TF(0, 10, .44, flat527(t, { rooms: o.rooms || { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1 })) + TF(-250 + 20 * Math.sin(t * .3), -160, 1, `<circle r="18" fill="#FFF6D0" opacity=".9"/><circle cx="-6" cy="-4" r="5" fill="#E2D6A8"/><circle cx="6" cy="6" r="3.5" fill="#E2D6A8"/><circle cx="5" cy="-8" r="2.5" fill="#E2D6A8"/>`); }   // 12 Dec: the moon has craters

/* ================================================================ the card pictures ================================================================ */
// 1 IT GOES OUT (the fused left eye, the right eye dark too), 2 IT STAYS LIT (the right eye lit as before), 3 IT GETS BRIGHTER (the right eye
// extra bright); 0 the ring's: the robot head, the fused eye, and a "?"
function cardPic527(t, n) { const bgc = ["#F4EEFF", "#E6EEF8", "#FFF4E6", "#FFF0F4"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  const eyes = [[0, 0], [0, 0], [0, 1], [0, 1]][n];
  s += TF(n === 0 ? -60 : 0, 30, 1.7, robotHead527(t, { eyes, fused: [1, 0], bright: n === 3 }));
  if (n === 0) s += TF(170, -150, 1, `<circle r="72" fill="${P.sun}" stroke="${INK527}" stroke-width="8"/>` + T(0, 32, "?", 96, INK527));
  return s; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 3 ("Removing one bulb always switches off all the others."): "always switches off all the others"
// struck through in red, the green rewrite under it ("Removing one bulb in parallel leaves the others lit."); lines 1 and 2 correct
const NTS527 = 46, NX527 = -650;
const NOTES527 = [["A bulb that fuses has a", "broken filament."], ["Bulbs in series are joined", "on one path."], ["Removing one bulb always", "switches off all the others."]];
// the doodles (each about 300 x 130, origin the middle): 1 a bulb with a broken filament; 2 a loop with two bulbs; 3 two branches, one bulb out
const doodle527 = { 1: () => `<circle cx="0" cy="-10" r="48" fill="#EAF4FF" stroke="${INK527}" stroke-width="6"/><rect x="-22" y="36" width="44" height="26" rx="4" fill="#B8C0CA" stroke="${INK527}" stroke-width="5"/>` + `<g transform="translate(0 0) scale(.9)">${filament527(0, 0, 1)}</g>`,
  2: (t, lit) => `<rect x="-140" y="-46" width="280" height="110" rx="6" fill="none" stroke="${INK527}" stroke-width="6"/>` + [-60, 60].map((x) => `<circle cx="${x}" cy="-46" r="26" fill="${lit ? "#FFF4B8" : "#EAF4FF"}" stroke="${INK527}" stroke-width="6"/>`).join("") + `<rect x="-24" y="48" width="48" height="32" fill="#FFC24A" stroke="${INK527}" stroke-width="5"/>`,
  // 3 (12 Dec fix): the top branch is CUT where its bulb was taken out (two wire ends, the dashed ghost bulb lifted above the gap)
  3: (t, fx) => `<path d="M-140 64 V-60 H-36 M36 -60 H140 V64 H-140 M-140 0 H140" fill="none" stroke="${INK527}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + `<circle cx="-36" cy="-60" r="7" fill="${INK527}"/><circle cx="36" cy="-60" r="7" fill="${INK527}"/>`
    + glow527(0, 0, 70, fx) + `<circle cx="0" cy="0" r="24" fill="${fx > .5 ? "#FFF4B8" : "#EAF4FF"}" stroke="${INK527}" stroke-width="6"/>`
    + `<circle cx="0" cy="-104" r="24" fill="#FFFDF6" stroke="${INK527}" stroke-width="5" stroke-dasharray="7 7"/><rect x="-24" y="50" width="48" height="30" fill="#FFC24A" stroke="${INK527}" stroke-width="5"/>` };
function easelB527(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK527, z = NTS527) => `<text x="${n2(x)}" y="${y}" font-family="${FAM527}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0, band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826, y2 = y1 + 164, y3 = y2 + 164;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX527, y1 + 62, NOTES527[0][0]) + row(NX527, y1 + 120, NOTES527[0][1]);
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150) + num(2, y2 + 44) + row(NX527, y2 + 60, NOTES527[1][0]) + row(NX527, y2 + 118, NOTES527[1][1]);
  // line 3: "Removing one bulb " then the struck part "always" / "switches off all the others."
  const p0 = "Removing one bulb ", xa = NX527 + tw(p0, NTS527, 700, FAM527), xe = NX527 + tw(NOTES527[2][0], NTS527, 700, FAM527), xe2 = NX527 + tw(NOTES527[2][1], NTS527, 700, FAM527), grey = st > .5 ? "#8E86A8" : INK527;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150 + g) + num(3, y3 + 44) + row(NX527, y3 + 60, p0) + row(xa, y3 + 60, "always", grey) + row(NX527, y3 + 118, NOTES527[2][1], grey);
  if (st > .02) { const L1 = xe - xa + 16, L2 = xe2 - NX527 + 16, tot = L1 + L2, a = clamp(st * tot / L1), b = clamp((st * tot - L1) / L2);
    s += `<path d="M${n2(xa - 8)} ${y3 + 44} H${n2(xa - 8 + L1 * a)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + (b > 0 ? `<path d="M${NX527 - 8} ${y3 + 102} H${n2(NX527 - 8 + L2 * b)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "Removing one bulb in parallel", f2 = "leaves the others lit.", fz = 42, w = tw(f1, fz, 700, FAM527), cid = id527("bfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX527 - 40}" y="${y3 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX527 - 40}" y="${y3 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX527 + 4} ${y3 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX527 + 40}" y="${y3 + 184}" font-family="${FAM527}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX527 + 40}" y="${y3 + 242}" font-family="${FAM527}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  const bx = 580, lt = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 74}) scale(.9)">${doodle527[1]()}</g>` + `<g transform="translate(${bx} ${y2 + 70}) scale(.78)">${doodle527[2](t, 0)}</g>` + `<g transform="translate(${bx} ${y3 + 74 + g / 2}) scale(.82)">${doodle527[3](t, lt)}</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK527}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><path d="M-470 0 h-40 M470 0 h40" stroke="#6E4426" stroke-width="16" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="5"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ SAFE HANDS ================================================================ */
const warn527 = (k = 1) => `<g transform="scale(${k})"><path d="M0 -62 L66 52 H-66Z" fill="${P.sun}" stroke="${INK527}" stroke-width="9" stroke-linejoin="round"/><path d="M0 -24 V16" stroke="${INK527}" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="34" r="7" fill="${INK527}"/></g>`;
// a wall socket (origin its middle, 240 x 240): three rectangular holes and a small rocker switch; drawn calmly (copied from socket524)
const socket527 = () => `<g filter="url(#dropS)"><rect x="-120" y="-120" width="240" height="240" rx="22" fill="#FFFFFF" stroke="${INK527}" stroke-width="7"/></g><rect x="-100" y="-100" width="200" height="200" rx="14" fill="#F2F4F8"/>`
  + `<rect x="-12" y="-74" width="24" height="44" rx="4" fill="${INK527}"/><rect x="-62" y="10" width="44" height="22" rx="4" fill="${INK527}"/><rect x="18" y="10" width="44" height="22" rx="4" fill="${INK527}"/>`
  + `<rect x="54" y="-86" width="34" height="50" rx="6" fill="#E6E9EF" stroke="${INK527}" stroke-width="4"/><path d="M58 -64 H84" stroke="#C2183A" stroke-width="5"/>`;
// a ceiling light fitting (origin its middle, about 260 x 300): a strip of ceiling, a round ceiling plate, a short cord, a lampshade and a bulb
const fitting527 = () => `<rect x="-150" y="-160" width="300" height="34" fill="#E4E0D8" stroke="${INK527}" stroke-width="6"/><path d="M-50 -126 Q0 -96 50 -126Z" fill="#FFFFFF" stroke="${INK527}" stroke-width="6"/><path d="M0 -112 V-20" stroke="${INK527}" stroke-width="7"/>`
  + `<path d="M-110 50 Q0 -70 110 50Z" fill="#F2F4F8" stroke="${INK527}" stroke-width="7" stroke-linejoin="round"/><circle cx="0" cy="74" r="34" fill="#EAF4FF" stroke="${INK527}" stroke-width="6"/>`;
// the badge: origin its middle (1500 x 760): a yellow ⚠ SAFE HANDS header; left: a wall socket, right: a ceiling light fitting, each with a big
// red cross. o.a / o.b: how far each panel has come in (0..1)
function safe527(t, o = {}) { const a = clamp(o.a === undefined ? 1 : o.a), b = clamp(o.b === undefined ? 1 : o.b), X = `<path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke="${TRACE_RED}" stroke-width="26" stroke-linecap="round" opacity=".92"/>`;
  let s = `<g filter="url(#drop)"><rect x="-750" y="-380" width="1500" height="760" rx="44" fill="#FFF8EA" stroke="${INK527}" stroke-width="10"/></g>`
    + `<rect x="-750" y="-380" width="1500" height="150" rx="44" fill="${P.sun}" stroke="${INK527}" stroke-width="10"/><rect x="-745" y="-290" width="1490" height="56" fill="${P.sun}"/>`
    + TF(-330, -305, .9, warn527()) + T(60, -276, "SAFE HANDS", 92, INK527, { ls: 6 }) + TF(440, -305, .9, warn527());
  const bob = (i) => n2(5 * Math.sin(t * 2.2 + 2.1 * i));
  s += OP(a, TF(-370, 60 + bob(0), 1.05, socket527()) + TF(-370, 60, 1, X) + TF(-370, 290, 1, tpill(0, 0, "A SOCKET", 40, "#fff", "#5A5470", { w: 700 })));
  s += OP(b, TF(370, 40 + bob(1), 1, fitting527()) + TF(370, 60, 1, X) + TF(370, 290, 1, tpill(0, 0, "A LIGHT FITTING", 40, "#fff", "#5A5470", { w: 700 })));
  return s; }
// a wet towel on a rail (origin the rail's middle): drips fall from its hem every 0.8 s
function towel527(t) { const ph = (t / .8) % 1, ph2 = ((t + .4) / .8) % 1;
  return `<rect x="-240" y="-20" width="480" height="28" rx="14" fill="url(#e527Silver)" stroke="${INK527}" stroke-width="6"/><path d="M-200 -6 Q-210 200 -190 420 L190 420 Q214 200 200 -6Z" fill="#4FA8E8" stroke="${INK527}" stroke-width="7" stroke-linejoin="round"/>`
    + [60, 120, 340].map((y) => `<path d="M-196 ${y} Q0 ${y + 14} 198 ${y}" stroke="#FFFFFF" stroke-width="12" fill="none" opacity=".8"/>`).join("") + `<path d="M-150 30 Q-160 200 -140 380" stroke="#2E78B8" stroke-width="8" fill="none" opacity=".6"/>`
    + [[-120, ph], [60, ph2], [150, (ph + .55) % 1]].map(([x, p]) => `<path d="M${x - 12} ${n2(440 + 300 * p * p)} q12 -26 24 0 a12 12 0 0 1 -24 0z" fill="#5CB8F0" stroke="${INK527}" stroke-width="4" opacity="${n2(1 - p * .4)}"/>`).join(""); }
