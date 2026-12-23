// p6e07art.js: P6 EP7 Explained "Potential Energy: Gravitational, Elastic, Chemical | What Is Hiding in a Wound-Up Toy? | P6 EP7"
// (22 Dec 2026): the code art of the episode (no new paintings). Loaded AFTER p6e06art.js (it reuses P6 EP6's void deck BG.deck606, its
// energy bar keBar606, its pupil606 and its gradients). Every top-level name ends in 707 (EP5 and EP19's lesson: a new name can clash with
// an older art file).
//   toy707          the wind-up toy car seen side on (origin: the middle of its wheels' contact line, facing +x, about 300 long): a red body,
//                   a CLEAR back panel showing the coiled (spiral) spring inside, a winding key on top; o.wind 0 loose .. 1 wound tight,
//                   o.rot the wheels' turn (degrees), o.key the key's turn, o.glow the spring glowing (stored energy), o.tremble
//   spiral707       a coiled spiral spring (origin its centre): wind 1 = many turns packed tight, 0 = few turns spread loose
//   bench707        the springs_row bench: a wound spiral spring on a stand, a coil spring with a ball on top (o.press, o.jump), a rubber
//                   band on a Y stand with a paper ball (o.loose: the ball drops limply from a LOOSE band; o.pull: the band stretched back;
//                   o.fly: the ball flies into an EMPTY BOX at the bench's right end, away from everyone)
//   circuit707      a battery on the bench joined by copper wires to a switch (o.closed) and a lamp (o.lit)
//   inBattery707    inside the battery: glowing chemical chips (no spring anywhere), the wire leading out to the switch and the lamp far off
//   car707, stove707, foodPic707   the fuel pictures: a car driving off (petrol), a gas stove flame under a pot (natural gas), a pupil playing
//   durian707       a durian (origin its centre): spiky, green-brown, on a short stalk
//   BG.orchard707   a fenced, EMPTY durian orchard by day: the durian tree (two branches), a low wooden fence across the front at the left,
//                   a CLOSED sign; the trio always stand outside the fence (x < 560); world -192..2112 x -108..1188
//   orchardProps707 the durians on the tree (8 m and 2 m), their measured height lines, a dotted fall path (o.path), a durian on the ground
//                   (o.ground, 0 m), sand trays under them (o.trays) and the drop (o.drop 0..1: both fall into the soft sand, THUD!)
//   dents707        the two sand dents in cross-section: 4 cm (from 8 m) and 1 cm (from 2 m), with measured lines
//   massPair707     two durians at the SAME height on one level line: 1000 g (small) and 2000 g (big), each with a GRAVITATIONAL POTENTIAL
//                   ENERGY bar; the 2000 g bar twice as tall (o.bars 0..1 the rise)
//   floor707        the let-go floor: the toy with its spring showing, two bars above it: ELASTIC POTENTIAL ENERGY and KINETIC ENERGY
//                   (o.go: the release time; the first bar falls as the second rises; the toy rolls off to the right)
//   cardPic707      the pick's card pictures: 1 NO ENERGY, 2 KINETIC ENERGY, 3 ELASTIC POTENTIAL ENERGY; 0 the lock-in ring's (the toy and a ?)
//   easelM707       Momo's MY NOTES easel, THREE statements, the mistake on LINE 2: "A durian high up on its tree has gravitational
//                   energy." (o.strike: a red caret and ring where a word is missing; o.fix: the green "potential" written in)
// THE SCIENCE IN THE PICTURES: potential energy is stored energy, due to an object's position or state; a wound, stretched or compressed
// spring (or band) has elastic potential energy; batteries, food and fuels store chemical potential energy; an object above the ground has
// gravitational potential energy: the higher, the more (the 8 m durian's dent is deeper); the more mass, the more (at the same height the
// 2000 g bar is twice the 1000 g bar). Letting go converts the stored energy into kinetic energy. SAFETY: nobody stands under or near the
// durian tree: the orchard is fenced and empty, the trio watch from outside the fence; the paper ball flies into an empty box.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e707Body", [[0, "#FF6B5A"], [1, "#D6342A"]]) + lg("e707Sky", [[0, "#8FD3FF"], [.75, "#D6F0FF"], [1, "#FFF6DE"]]) + lg("e707Grass", [[0, "#7CC35A"], [1, "#4E9A3A"]])
  + lg("e707Sand", [[0, "#F3D9A0"], [1, "#D9B56E"]]) + lg("e707Wood", [[0, "#C98A50"], [1, "#9A6232"]]) + lg("e707Chem", [[0, "#2A1E4A"], [1, "#123A3A"]])
  + lg("e707Bar", [[0, "#8BE07A"], [1, "#2FA35A"]], 0, 1) + lg("e707Floor", [[0, "#F2EAD8"], [1, "#DCCFB2"]]))(window.XDEFSE4C);
const INK707 = INK606, FAM707 = FAM606;
let _i707 = 0; const id707 = (p) => p + "707_" + (++_i707);
const h707 = (i, s = 1) => hash(i, s + 707);

/* ================================================================ the spring and the toy ================================================================ */
// a coiled spiral spring (a clock-type spring), origin its centre: R the outer size; wind 1 = 7 turns packed tight in a small coil, 0 = 3 turns
// spread loose to R
function spiral707(R, wind, o = {}) { const w = clamp(wind), turns = lerp(3, 7, w), r0 = R * .1, r1 = R * lerp(1, .62, w), N = Math.round(turns * 40), rot = (o.rot || 0) * Math.PI / 180;
  let d = ""; for (let i = 0; i <= N; i++) { const u = i / N, a = u * turns * 2 * Math.PI + rot, r = r0 + (r1 - r0) * u; d += (i ? "L" : "M") + n2(r * Math.cos(a)) + " " + n2(r * Math.sin(a)); }
  const ea = turns * 2 * Math.PI + rot, ex = r1 * Math.cos(ea), ey = r1 * Math.sin(ea);
  return (o.glow ? `<circle r="${n2(r1 + 14)}" fill="#FFE27A" opacity="${n2(.55 * clamp(o.glow))}" filter="url(#b4)"/>` : "")
    + `<path d="${d}" fill="none" stroke="${INK707}" stroke-width="${n2(o.sw || R * .09 + 3)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${o.col || "#C9D2DC"}" stroke-width="${n2(o.sw ? o.sw * .55 : R * .05 + 1)}" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<circle r="${n2(r0 * 1.3)}" fill="#8E9AA8" stroke="${INK707}" stroke-width="3"/><circle cx="${n2(ex)}" cy="${n2(ey)}" r="${n2(R * .06 + 2)}" fill="#8E9AA8" stroke="${INK707}" stroke-width="3"/>`; }
// a coil (helix) spring standing up, seen side on: origin its foot's middle; h its height (pressed = short), w its width
function coil707(h, w = 80, o = {}) { const n = 7; let d = `M${-w / 2} 0`; for (let i = 0; i < n; i++) { const y0 = -h * i / n, y1 = -h * (i + .5) / n, y2 = -h * (i + 1) / n; d += ` L${w / 2} ${n2(y1)} L${-w / 2} ${n2(y2)}`; }
  return (o.glow ? `<rect x="${-w / 2 - 16}" y="${n2(-h - 16)}" width="${w + 32}" height="${n2(h + 32)}" rx="20" fill="#FFE27A" opacity="${n2(.55 * clamp(o.glow))}" filter="url(#b4)"/>` : "")
    + `<path d="${d}" fill="none" stroke="${INK707}" stroke-width="10" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#C9D2DC" stroke-width="5" stroke-linejoin="round"/>`
    + `<rect x="${-w / 2 - 14}" y="-6" width="${w + 28}" height="12" rx="6" fill="#8E9AA8" stroke="${INK707}" stroke-width="3"/><rect x="${-w / 2 - 14}" y="${n2(-h - 6)}" width="${w + 28}" height="12" rx="6" fill="#8E9AA8" stroke="${INK707}" stroke-width="3"/>`; }
// the winding key (seen side on; k its turn: the butterfly wings narrow and widen as it turns)
const key707 = (k) => { const c = Math.cos(k * Math.PI / 180), w = 34 * Math.max(.12, Math.abs(c));
  return `<rect x="-6" y="-30" width="12" height="32" fill="#B8B0A0" stroke="${INK707}" stroke-width="4"/><ellipse cx="${n2(-w)}" cy="-46" rx="${n2(w)}" ry="24" fill="#F2C230" stroke="${INK707}" stroke-width="5"/><ellipse cx="${n2(w)}" cy="-46" rx="${n2(w)}" ry="24" fill="#F2C230" stroke="${INK707}" stroke-width="5"/><circle cx="0" cy="-46" r="9" fill="#B8B0A0" stroke="${INK707}" stroke-width="4"/>`; };
const wheel707 = (x, r, rot) => `<g transform="translate(${x} ${-r}) rotate(${n2(rot)})"><circle r="${r}" fill="#2B2147"/><circle r="${n2(r * .55)}" fill="#E8E2D6" stroke="${INK707}" stroke-width="4"/>${[0, 60, 120].map((a) => `<path d="M0 0 L${n2(r * .5)} 0" stroke="${INK707}" stroke-width="5" transform="rotate(${a})"/>`).join("")}<circle r="${n2(r * .14)}" fill="${INK707}"/></g>`;
// the toy car: origin the middle of the wheels' contact line, facing +x
function toy707(t, o = {}) { const wind = o.wind === undefined ? 1 : o.wind, tr = o.tremble ? 1.4 * Math.sin(t * 40) : 0, rot = o.rot || 0;
  const sp = TF(-70, -118, 1, spiral707(46, wind, { glow: o.glow, rot: o.srot || 0 }));
  return `<ellipse cx="0" cy="4" rx="150" ry="12" fill="${INK707}" opacity=".18"/>` + `<g transform="translate(0 ${n2(tr * .3)})">`
    + `<path d="M-150 -40 L-150 -150 Q-150 -170 -130 -170 L30 -170 Q60 -170 80 -140 L105 -100 L140 -92 Q156 -88 156 -70 L156 -40 Q156 -30 146 -30 L-140 -30 Q-150 -30 -150 -40Z" fill="url(#e707Body)" stroke="${INK707}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M20 -160 L52 -160 Q66 -160 76 -142 L92 -112 L20 -112Z" fill="#BFE6FF" stroke="${INK707}" stroke-width="5" stroke-linejoin="round"/>`
    /* the clear back panel: the spring inside */
    + `<rect x="-132" y="-162" width="124" height="90" rx="14" fill="#E8F6FF" stroke="${INK707}" stroke-width="5"/>` + `<clipPath id="tp707"><rect x="-130" y="-160" width="120" height="86" rx="12"/></clipPath><g clip-path="url(#tp707)">${sp}</g>`
    + `<path d="M-124 -154 L-100 -154" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`
    + `<circle cx="140" cy="-62" r="9" fill="#FFE27A" stroke="${INK707}" stroke-width="3"/>`
    + `<g transform="translate(-70 -170) rotate(${n2(tr * 2)})">${key707(o.key || 0)}</g>`
    + wheel707(-92, 36, rot) + wheel707(98, 36, rot) + `</g>`; }

/* ================================================================ the springs_row bench ================================================================ */
// world-free (origin: the bench top's middle, y 0 the top surface; the bench spans x -820..820). Left to right: the wound spiral spring on its
// stand (x -600), the coil spring with a ball on top (x -230), the rubber band on its Y stand (x 210), the empty box (x 640). The paper ball
// leaves the band towards the box, away from everyone.
const BENCH707 = { spr: -600, coil: -230, band: 210, box: 640 };
function bench707(t, o = {}) { let s = `<rect x="-840" y="0" width="1680" height="44" rx="10" fill="url(#e707Wood)" stroke="${INK707}" stroke-width="6"/><rect x="-780" y="44" width="34" height="260" fill="#9A6232" stroke="${INK707}" stroke-width="5"/><rect x="746" y="44" width="34" height="260" fill="#9A6232" stroke="${INK707}" stroke-width="5"/>`;
  // 1 the wound spiral spring on a little stand
  s += `<g transform="translate(${BENCH707.spr} 0)"><rect x="-70" y="-24" width="140" height="24" rx="8" fill="#8A6A48" stroke="${INK707}" stroke-width="4"/><rect x="-8" y="-80" width="16" height="60" fill="#8E9AA8" stroke="${INK707}" stroke-width="4"/>${TF(0, -150, 1, spiral707(78, o.swind === undefined ? 1 : o.swind, { glow: o.glowS, rot: t * 0 }))}</g>`;
  // 2 the coil spring with a ball on top: o.press 0..1 pressed down; o.jump 0..1 the ball's jump after it is let go
  { const pr = clamp(o.press || 0), h = lerp(150, 60, pr), j = clamp(o.jump || 0), by = -h - 40 - (j > 0 && j < 1 ? 520 * 4 * j * (1 - j) : 0);
    s += `<g transform="translate(${BENCH707.coil} 0)">${coil707(h, 90, { glow: o.glowC })}<circle cx="0" cy="${n2(by)}" r="40" fill="#3A8DFF" stroke="${INK707}" stroke-width="6"/><circle cx="-12" cy="${n2(by - 12)}" r="10" fill="#fff"/>`
      + (pr > .02 && j <= 0 ? `<g transform="translate(0 ${n2(by - 64)})"><ellipse cx="0" cy="0" rx="58" ry="22" fill="#F7C9A8" stroke="${INK707}" stroke-width="5"/>${[-30, -10, 10, 30].map((x) => `<ellipse cx="${x}" cy="-14" rx="10" ry="12" fill="#F7C9A8" stroke="${INK707}" stroke-width="4"/>`).join("")}</g>` : "") + `</g>`; }
  // 3 the rubber band on a Y stand; the paper ball
  { const bx = BENCH707.band, pl = clamp(o.pull || 0), fl = clamp(o.fly || 0), ls = clamp(o.loose || 0), py = -190, gx = 70;
    const relX = fl > 0 ? 0 : -150 * pl, sag = pl > 0 || fl > 0 ? 0 : 26;   // the band's middle
    s += `<g transform="translate(${bx} 0)"><rect x="-60" y="-24" width="120" height="24" rx="8" fill="#8A6A48" stroke="${INK707}" stroke-width="4"/><path d="M0 -24 V-120 M0 -120 L-0 -120 M0 -120 Q0 -150 -30 -${-py} M0 -120 Q0 -150 30 -${-py}" stroke="#8A5A36" stroke-width="16" stroke-linecap="round" fill="none"/>`
      + `<path d="M-30 ${py} Q${n2(relX - 10)} ${py + sag} ${n2(relX)} ${py + sag / 2} M30 ${py} Q${n2(relX + 10)} ${py + sag} ${n2(relX)} ${py + sag / 2}" stroke="#E8473B" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    // the paper ball: on the band (pulled with it), dropping from the loose band, or flying into the box
    let bxp = relX - 22, byp = py + sag / 2, show = true;
    if (o.loose !== undefined && pl <= 0 && fl <= 0) { bxp = -22 + 10 * ls; byp = py + sag / 2 + (166 + sag / 2) * ls * ls; if (ls >= 1) byp = -24; }
    if (fl > 0) { const X1 = BENCH707.box - bx - 10, Y1 = -110; bxp = lerp(relX - 22, X1, fl); byp = lerp(py, Y1, fl) - 360 * 4 * fl * (1 - fl); if (fl >= 1) show = false; }
    if (show) s += `<g transform="translate(${n2(bxp)} ${n2(byp)}) rotate(${n2(fl * 720)})"><circle r="24" fill="#F4F1E8" stroke="${INK707}" stroke-width="5"/><path d="M-12 -8 L6 2 M-4 12 L10 -10 M-14 6 L2 -14" stroke="#B8B0A0" stroke-width="3"/></g>`;
    s += `</g>`; }
  // 4 the empty box (the ball lands in it)
  { const x = BENCH707.box, inb = clamp(o.fly || 0) >= 1; s += `<g transform="translate(${x} 0)"><path d="M-90 0 L-100 -130 L100 -130 L90 0Z" fill="#D9A866" stroke="${INK707}" stroke-width="6" stroke-linejoin="round"/><path d="M-100 -130 L-130 -170 M100 -130 L130 -170" stroke="${INK707}" stroke-width="6"/>${inb ? `<circle cx="10" cy="-140" r="24" fill="#F4F1E8" stroke="${INK707}" stroke-width="5"/>` : ""}</g>`; }
  return s; }

/* ================================================================ the battery circuit ================================================================ */
// screen-space (the whole 1920 x 1080 picture minus the ground the caller draws): the battery lying on the bench at the left, a copper wire
// to the switch (o.closed 0..1) and on to the lamp (o.lit 0..1), the return wire under them
function battery707(o = {}) { const L = o.L || 420, H = o.H || 170;
  return `<g filter="url(#drop)"><rect x="${-L / 2}" y="${-H / 2}" width="${L}" height="${H}" rx="${H / 2.6}" fill="#2B2147" stroke="${INK707}" stroke-width="8"/></g><rect x="${L * .08}" y="${-H / 2}" width="${L * .42 - 4}" height="${H}" rx="${H / 2.6}" fill="#F2B233"/><rect x="${L * .08}" y="${-H / 2}" width="40" height="${H}" fill="#F2B233"/>`
    + `<rect x="${L / 2 - 4}" y="-26" width="34" height="52" rx="8" fill="#B8B0A0" stroke="${INK707}" stroke-width="6"/>` + T(L * .3, 22, "+", 70, "#fff") + T(-L * .3, 20, "−", 70, "#fff")
    + (o.glow ? `<rect x="${-L / 2 - 14}" y="${-H / 2 - 14}" width="${L + 28}" height="${H + 28}" rx="${H / 2}" fill="none" stroke="#FFE27A" stroke-width="10" opacity="${n2(.8 * clamp(o.glow))}"/>` : ""); }
const lamp707 = (lit) => `${lit > .02 ? `<circle cx="0" cy="-70" r="${n2(90 + 30 * lit)}" fill="#FFE27A" opacity="${n2(.55 * lit)}" filter="url(#b4)"/>` : ""}<path d="M-26 -12 L-26 -34 Q-60 -60 -60 -96 A60 60 0 1 1 60 -96 Q60 -60 26 -34 L26 -12Z" fill="${lit > .5 ? "#FFF1A6" : "#EEF2F6"}" stroke="${INK707}" stroke-width="6"/><path d="M-14 -40 L-8 -90 L0 -70 L8 -90 L14 -40" fill="none" stroke="${lit > .5 ? "#E0A800" : "#8E97A4"}" stroke-width="5"/><rect x="-30" y="-14" width="60" height="30" rx="6" fill="#B8B0A0" stroke="${INK707}" stroke-width="5"/>`;
const switch707 = (c) => `<rect x="-70" y="-14" width="140" height="28" rx="10" fill="#8A6A48" stroke="${INK707}" stroke-width="5"/><circle cx="-46" cy="-14" r="10" fill="#B8B0A0" stroke="${INK707}" stroke-width="4"/><circle cx="46" cy="-14" r="10" fill="#B8B0A0" stroke="${INK707}" stroke-width="4"/><path d="M-46 -14 L${n2(-46 + 92 * Math.cos(lerp(-35, 0, clamp(c)) * Math.PI / 180))} ${n2(-14 + 92 * Math.sin(lerp(-35, 0, clamp(c)) * Math.PI / 180))}" stroke="${INK707}" stroke-width="10" stroke-linecap="round"/>`;
function circuit707(t, o = {}) { const bx = o.bx || 520, by = o.by || 760, cu = "#D9822B";
  let s = `<path d="M${bx + 240} ${by} H1050 M1190 ${by} H1500 V${by - 10}" stroke="${INK707}" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M${bx + 240} ${by} H1050 M1190 ${by} H1500 V${by - 10}" stroke="${cu}" stroke-width="9" fill="none" stroke-linejoin="round"/>`
    + `<path d="M${bx - 210} ${by} H${bx - 260} V${by + 120} H1560 V${by - 10}" stroke="${INK707}" stroke-width="16" fill="none" stroke-linejoin="round"/><path d="M${bx - 210} ${by} H${bx - 260} V${by + 120} H1560 V${by - 10}" stroke="${cu}" stroke-width="9" fill="none" stroke-linejoin="round"/>`;
  if (clamp(o.lit || 0) > .3) for (let i = 0; i < 6; i++) { const u = ((t * .6 + i / 6) % 1), x = bx + 240 + u * 1000; s += `<circle cx="${n2(Math.min(1500, x))}" cy="${by}" r="7" fill="#FFE27A"/>`; }
  s += TF(1120, by + 2, 1, switch707(o.closed || 0)) + TF(1530, by - 6, 1.2, lamp707(o.lit || 0)) + TF(bx, by, 1, battery707({ glow: o.glow }));
  return s; }
// inside the battery: a dim chamber of glowing chemical chips (hexagons, round blobs) drifting; the + end opens at the right onto the copper
// wire, which runs off to the switch and the lamp, small and far (o.closed, o.lit). No spring anywhere.
const CHEMC707 = ["#7CE0A0", "#7AB8FF", "#FFB86B", "#E08BFF", "#FFE27A"];
function chemChip707(t, i, k = 1) { const c = CHEMC707[i % 5], sh = i % 3, g = .55 + .45 * Math.sin(t * 2.2 + i * 1.3);
  const core = sh === 0 ? `<path d="M0 -40 L35 -20 L35 20 L0 40 L-35 20 L-35 -20Z" fill="${c}" stroke="${INK707}" stroke-width="5"/>` : sh === 1 ? `<circle r="34" fill="${c}" stroke="${INK707}" stroke-width="5"/><circle cx="40" cy="-26" r="18" fill="${c}" stroke="${INK707}" stroke-width="5"/>` : `<rect x="-30" y="-30" width="60" height="60" rx="16" fill="${c}" stroke="${INK707}" stroke-width="5"/><circle cx="-38" cy="30" r="16" fill="${c}" stroke="${INK707}" stroke-width="5"/>`;
  return TF(0, 0, k, `<circle r="62" fill="${c}" opacity="${n2(.3 * g)}" filter="url(#b4)"/>` + core + `<circle cx="-10" cy="-12" r="8" fill="#fff" opacity=".7"/>`); }
function inBattery707(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e707Chem)"/>`;
  for (let i = 0; i < 22; i++) { const x = 80 + h707(i, 3) * 1300, y = 120 + h707(i, 5) * 760 + 18 * Math.sin(t * .8 + i), k = .6 + .7 * h707(i, 7);
    s += TF(n2(x + 14 * Math.sin(t * .5 + i * 2)), n2(y), k, chemChip707(t, i)); }
  // the + end: an opening at the right, the wire running off to the switch and the lamp, far off
  s += `<path d="M1460 0 H1920 V1080 H1460 Q1400 540 1460 0Z" fill="#141028"/><ellipse cx="1560" cy="560" rx="140" ry="300" fill="#FFF6DE"/>`
    + `<path d="M1430 600 H1520" stroke="${INK707}" stroke-width="22"/><path d="M1430 600 H1520" stroke="#D9822B" stroke-width="13"/>`
    + `<g transform="translate(1560 560)"><rect x="-140" y="-300" width="280" height="600" fill="url(#e707Sky)" opacity=".9"/><path d="M-40 40 H20" stroke="#D9822B" stroke-width="7"/>${TF(30, 44, .35, switch707(o.closed || 0))}<path d="M56 40 H90 V-10" stroke="#D9822B" stroke-width="7" fill="none"/>${TF(90, -6, .5, lamp707(o.lit || 0))}</g>`;
  if (clamp(o.lit || 0) > .3) for (let i = 0; i < 8; i++) { const u = ((t * .7 + i / 8) % 1); s += `<circle cx="${n2(lerp(900, 1520, u))}" cy="${n2(600 + 10 * Math.sin(u * 12))}" r="9" fill="#FFE27A"/>`; }
  return s; }
// the fuel pictures (origin their middle, about 360 x 300)
function car707(t, o = {}) { const rot = o.rot || 0;
  return `<ellipse cx="0" cy="84" rx="170" ry="12" fill="${INK707}" opacity=".18"/><path d="M-170 70 L-170 10 Q-170 -10 -150 -14 L-90 -20 L-50 -80 Q-40 -92 -20 -92 L70 -92 Q90 -92 100 -78 L140 -20 L160 -14 Q176 -10 176 10 L176 70Z" fill="#3A8DFF" stroke="${INK707}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-36 -78 L-6 -78 L-6 -24 L-76 -24Z M10 -78 L66 -78 Q78 -78 86 -66 L114 -24 L10 -24Z" fill="#BFE6FF" stroke="${INK707}" stroke-width="5"/>` + `<g transform="translate(0 70)">${wheel707(-100, 34, rot)}${wheel707(110, 34, rot)}</g>`
    + (o.lines ? [0, 1, 2].map((i) => `<path d="M${-230 - i * 30} ${n2(-40 + i * 34)} h-90" stroke="#9AA6B4" stroke-width="8" stroke-linecap="round" opacity=".8"/>`).join("") : "")
    + (o.pump ? `<g transform="translate(-300 70)"><rect x="-44" y="-180" width="88" height="180" rx="10" fill="#E8473B" stroke="${INK707}" stroke-width="6"/><rect x="-28" y="-160" width="56" height="44" rx="6" fill="#FFF6DE" stroke="${INK707}" stroke-width="4"/><path d="M44 -120 Q90 -120 90 -60 L110 -60" stroke="${INK707}" stroke-width="8" fill="none"/></g>` : ""); }
function stove707(t) { const f = (i) => { const h = 70 + 16 * Math.sin(t * 9 + i * 1.7); return `<path d="M${-110 + i * 55} 30 Q${-130 + i * 55} ${-h / 2} ${-110 + i * 55} ${-h} Q${-90 + i * 55} ${-h / 2} ${-110 + i * 55} 30Z" fill="#3A8DFF" opacity=".9"/><path d="M${-110 + i * 55} 30 Q${-120 + i * 55} ${-h / 4} ${-110 + i * 55} ${-h * .55} Q${-100 + i * 55} ${-h / 4} ${-110 + i * 55} 30Z" fill="#BFE6FF"/>`; };
  return `<rect x="-200" y="40" width="400" height="80" rx="14" fill="#5A6270" stroke="${INK707}" stroke-width="6"/><circle cx="-130" cy="80" r="16" fill="#C9D2DC" stroke="${INK707}" stroke-width="4"/><circle cx="130" cy="80" r="16" fill="#C9D2DC" stroke="${INK707}" stroke-width="4"/>`
    + [0, 1, 2, 3, 4].map(f).join("") + `<path d="M-150 -70 L150 -70 L130 -190 L-130 -190Z" fill="#8E97A4" stroke="${INK707}" stroke-width="7" stroke-linejoin="round"/><path d="M-170 -190 H170" stroke="${INK707}" stroke-width="10" stroke-linecap="round"/>`
    + [0, 1, 2].map((i) => `<path d="M${-60 + i * 60} -210 q-16 -30 0 -60 q16 -30 0 -60" stroke="#fff" stroke-width="7" fill="none" opacity="${n2(.4 + .3 * Math.sin(t * 3 + i))}"/>`).join(""); }
const foodPic707 = (t) => TF(-60, 130, .8, pupil606(t)) + `<g transform="translate(120 40)"><path d="M-70 0 Q0 90 70 0Z" fill="#fff" stroke="${INK707}" stroke-width="6"/><ellipse cx="0" cy="0" rx="70" ry="16" fill="#F6F1E4" stroke="${INK707}" stroke-width="5"/><circle cx="-24" cy="-8" r="14" fill="#F2C230"/><circle cx="10" cy="-12" r="12" fill="#4FA23A"/><circle cx="34" cy="-6" r="11" fill="#E8473B"/></g>`;

/* ================================================================ the durian orchard ================================================================ */
// a durian, origin its centre (r its radius)
function durian707(r, o = {}) { let sp = ""; const n = 22; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, x = Math.cos(a) * r * .98, y = Math.sin(a) * r * 1.05; sp += `<path d="M${n2(x - Math.sin(a) * r * .12)} ${n2(y + Math.cos(a) * r * .12)} L${n2(Math.cos(a) * r * 1.22)} ${n2(Math.sin(a) * r * 1.28)} L${n2(x + Math.sin(a) * r * .12)} ${n2(y - Math.cos(a) * r * .12)}Z" fill="#7A8F2E" stroke="${INK707}" stroke-width="3" stroke-linejoin="round"/>`; }
  let dots = ""; for (let i = 0; i < 16; i++) { const a = h707(i, 11) * Math.PI * 2, d = Math.sqrt(h707(i, 13)) * r * .8; dots += `<path d="M${n2(Math.cos(a) * d)} ${n2(Math.sin(a) * d * 1.05 - r * .09)} l${n2(r * .09)} ${n2(r * .18)} l${n2(-r * .18)} 0Z" fill="#5E7322"/>`; }
  return (o.glow ? `<ellipse rx="${n2(r * 1.5)}" ry="${n2(r * 1.55)}" fill="#FFE27A" opacity="${n2(.5 * clamp(o.glow))}" filter="url(#b4)"/>` : "") + sp
    + `<ellipse rx="${r}" ry="${n2(r * 1.06)}" fill="#9AAE3E" stroke="${INK707}" stroke-width="${n2(Math.max(3, r * .07))}"/>` + dots + `<ellipse cx="${n2(-r * .35)}" cy="${n2(-r * .4)}" rx="${n2(r * .22)}" ry="${n2(r * .12)}" fill="#fff" opacity=".35"/>`
    + (o.stalk === false ? "" : `<path d="M0 ${n2(-r * 1.04)} V${n2(-r * 1.4)}" stroke="#6A4A2A" stroke-width="${n2(Math.max(5, r * .12))}" stroke-linecap="round"/>`); }
// the orchard (world): ground from y 900; 1 m = 95 px; the tree's trunk at x 1380; the high durian on the left branch at 8 m (x 1150), the low
// one on the right branch at 2 m (x 1640); the fence: a low wooden fence running from the bottom left (x 560) up to the back (x 720)
const OG707 = 900, M707 = 95, DUR707 = { hi: [1150, OG707 - 8 * M707 + 40], lo: [1640, OG707 - 2 * M707 + 50], r: 46 };
BG.orchard707 = () => { let s = `<rect x="-200" y="-120" width="2320" height="1320" fill="url(#e707Sky)"/>`;
  s += [[-120, 610, 260], [260, 560, 300], [1880, 560, 320], [2080, 620, 220]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .8}" fill="#6FAF55" opacity=".55"/>`).join("");
  s += `<rect x="-200" y="${OG707 - 20}" width="2320" height="420" fill="url(#e707Grass)"/><path d="M-200 ${OG707 - 20} H2120" stroke="#4E8A34" stroke-width="6"/>`;
  for (let i = 0; i < 70; i++) { const x = -180 + h707(i, 21) * 2280, y = OG707 + h707(i, 23) * 260; s += `<path d="M${n2(x)} ${n2(y)} l6 -18 l6 18" stroke="#3E7A2A" stroke-width="4" fill="none"/>`; }
  // the tree: trunk, two branches, a big leafy crown above the high branch
  s += `<path d="M1340 ${OG707} L1360 420 Q1366 360 1400 330 L1420 ${OG707}Z" fill="#7A5434" stroke="${INK707}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M1370 300 Q1280 250 1150 ${DUR707.hi[1] - 80}" stroke="#7A5434" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M1370 300 Q1280 250 1150 ${DUR707.hi[1] - 80}" stroke="${INK707}" stroke-width="5" fill="none" opacity=".3"/>`
    + `<path d="M1405 ${DUR707.lo[1] - 160} Q1520 ${DUR707.lo[1] - 170} 1640 ${DUR707.lo[1] - 100}" stroke="#7A5434" stroke-width="26" fill="none" stroke-linecap="round"/>`;
  [[1380, 110, 300], [1150, 150, 220], [1600, 170, 230], [1300, 40, 220]].forEach(([x, y, r], i) => { s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .62}" fill="${["#3E8A3A", "#4FA23A", "#46963A", "#3A7E34"][i]}" stroke="${INK707}" stroke-width="5"/>`; });
  s += `<ellipse cx="1700" cy="${DUR707.lo[1] - 140}" rx="120" ry="60" fill="#4FA23A" stroke="${INK707}" stroke-width="5"/>`;
  // the fence: posts from (560, 1080) back to (760, 860), two rails, and a CLOSED sign on it
  for (let i = 0; i <= 6; i++) { const u = i / 6, x = lerp(560, 760, u), y = lerp(1100, 870, u), h = lerp(200, 110, u); s += `<rect x="${n2(x - 10 * (1 - u * .5))}" y="${n2(y - h)}" width="${n2(20 * (1 - u * .5))}" height="${n2(h)}" fill="#C98A50" stroke="${INK707}" stroke-width="4"/>`; }
  s += `<path d="M560 940 L760 806 M560 1010 L760 844" stroke="#C98A50" stroke-width="14"/><path d="M560 940 L760 806 M560 1010 L760 844" stroke="${INK707}" stroke-width="3" opacity=".4"/>`
    + `<g transform="translate(640 900) rotate(-6)"><rect x="-70" y="-40" width="140" height="58" rx="8" fill="#FFF6DE" stroke="${INK707}" stroke-width="5"/>${T(0, 0, "CLOSED", 30, "#D9452B")}</g>`;
  return s; };
const swayX707 = (t, i) => 6 * Math.sin(t * 1.3 + i * 1.7);
// the durians on the tree and what is drawn on them (world): o.trace 0..1 red rings; o.lines the height lines; o.path the dotted fall path from
// the high one; o.ground a third durian lying on the ground (0 m); o.trays the sand trays; o.drop 0..1 both falling into the sand; o.glowHi
function orchardProps707(t, o = {}) { let s = ""; const r = DUR707.r, dr = Math.max(0, o.drop || 0);   /* o.drop past 1: the sand puffs settle */
  if (o.trays) [DUR707.hi[0], DUR707.lo[0]].forEach((x, i) => { s += `<path d="M${x - 130} ${OG707 - 10} L${x - 115} ${OG707 + 34} L${x + 115} ${OG707 + 34} L${x + 130} ${OG707 - 10}Z" fill="#8A6A48" stroke="${INK707}" stroke-width="5"/><ellipse cx="${x}" cy="${OG707 - 10}" rx="128" ry="16" fill="url(#e707Sand)" stroke="${INK707}" stroke-width="4"/>`; });
  [["hi", 0], ["lo", 1]].forEach(([k, i]) => { const [x0, y0] = DUR707[k], yLand = OG707 - 10 - r * .6, fallT = i === 0 ? 1 : .5;   /* the low one lands sooner (shorter drop) */
    const u = clamp(dr / fallT), y = dr > 0 ? lerp(y0, yLand, u * u) : y0, x = dr > 0 ? x0 : x0 + swayX707(t, i), rk = dr > 0 ? 0 : 4 * Math.sin(t * 1.6 + i);
    if (dr <= 0) s += `<path d="M${x0} ${y0 - r * 1.4 - 40} L${n2(x)} ${n2(y0 - r * 1.2)}" stroke="#6A4A2A" stroke-width="7"/>`;
    s += TF(n2(x), n2(y), 1, `<g transform="rotate(${n2(rk)})">${durian707(r, { glow: k === "hi" ? o.glowHi : o.glowLo, stalk: dr <= 0 })}</g>`);
    if (u >= 1 && dr < fallT + .6) { const p = clamp((dr - fallT) / .6); s += OP(1 - p, [...Array(7)].map((_, j) => `<circle cx="${n2(x0 + (j - 3) * 34 * (1 + p))}" cy="${n2(OG707 - 20 - 50 * p * Math.sin((j + 1) * .7))}" r="${n2(10 + 8 * p)}" fill="#E8CC8A"/>`).join("")); }
    if (o.trace) s += redTrace(ringTrace(x0, y0, r * 1.55), clamp(o.trace), 9); });
  if (o.lines) [["hi", "8 m"], ["lo", "2 m"]].forEach(([k, lab], i) => { const [x0, y0] = DUR707[k], lx = x0 + (i === 0 ? -110 : 110), top = y0 + r * 1.1;
    s += OP(clamp(o.lines), `<path d="M${lx} ${n2(top)} V${OG707 - 6}" stroke="${INK707}" stroke-width="5" stroke-dasharray="14 10"/><path d="M${lx - 16} ${n2(top + 18)} L${lx} ${n2(top)} L${lx + 16} ${n2(top + 18)} M${lx - 16} ${OG707 - 24} L${lx} ${OG707 - 6} L${lx + 16} ${OG707 - 24}" stroke="${INK707}" stroke-width="5" fill="none"/>`
      + TF(lx + (i === 0 ? -62 : 62), n2((top + OG707) / 2), 1, `<rect x="-56" y="-34" width="112" height="64" rx="16" fill="#FFF6DE" stroke="${INK707}" stroke-width="5"/>` + T(0, 14, lab, 40, INK707))); });
  if (o.path) { const [x0, y0] = DUR707.hi, u = clamp(o.path); s += `<path d="M${x0} ${y0 + r * 1.2} V${OG707 - 10}" stroke="#D9452B" stroke-width="7" stroke-dasharray="4 18" stroke-linecap="round" pathLength="1" opacity=".9"/>` + OP(u, `<path d="M${x0 - 22} ${OG707 - 50} L${x0} ${OG707 - 14} L${x0 + 22} ${OG707 - 50}" stroke="#D9452B" stroke-width="8" fill="none" stroke-linecap="round"/>`)
    + OP(.45 * u, TF(x0, lerp(y0, OG707 - 70, (t * .5) % 1), 1, durian707(r, { stalk: false }))); }
  if (o.ground) { const x = 920, y = OG707 + 30; s += TF(x, y, 1, `<g transform="rotate(80)">${durian707(r, { stalk: false })}</g>`) + TF(x + 120, y - 10, 1, `<rect x="-56" y="-34" width="112" height="64" rx="16" fill="#FFF6DE" stroke="${INK707}" stroke-width="5"/>` + T(0, 14, "0 m", 40, INK707)); }
  return s; }
// the two sand dents in cross-section (screen, a whole picture): 4 cm from 8 m (left), 1 cm from 2 m (right); measured lines; o.u 0..1 the reveal
function dents707(t, o = {}) { const u = o.u === undefined ? 1 : clamp(o.u); let s = `<rect width="1920" height="1080" fill="#FFF6E6"/>`;
  [[520, 4, "FROM 8 m"], [1400, 1, "FROM 2 m"]].forEach(([x, cm, lab], i) => { const d = cm * 50 * u, top = 560;
    s += `<path d="M${x - 360} ${top} H${x - 120} Q${x} ${top + 2 * d} ${x + 120} ${top} H${x + 360} V900 H${x - 360}Z" fill="url(#e707Sand)" stroke="${INK707}" stroke-width="7" stroke-linejoin="round"/>`
      + [...Array(30)].map((_, j) => `<circle cx="${n2(x - 340 + h707(j, 31 + i) * 680)}" cy="${n2(top + 60 + h707(j, 37 + i) * 300)}" r="4" fill="#C9A35E"/>`).join("")
      + TF(x, top + d - DUR707.r * .9, 1, `<g transform="rotate(${i * 30})">${durian707(DUR707.r, { stalk: false })}</g>`)
      + (u > .3 ? `<path d="M${x + 170} ${top} V${n2(top + d)}" stroke="#D9452B" stroke-width="6"/><path d="M${x + 152} ${top} H${x + 188} M${x + 152} ${n2(top + d)} H${x + 188}" stroke="#D9452B" stroke-width="6"/>` + TF(x + 270, top + d / 2 + 4, 1, `<rect x="-76" y="-36" width="152" height="68" rx="16" fill="#fff" stroke="#D9452B" stroke-width="5"/>` + T(0, 14, `${cm} cm`, 42, "#D9452B")) : "")
      + T(x, 980, lab, 44, INK707, { ls: 2 }); });
  return s; }
// two durians at the SAME height (one level line), 1000 g and 2000 g, each with a GRAVITATIONAL POTENTIAL ENERGY bar (the 2000 g one twice as
// tall; o.bars 0..1 the rise; o.trace the red ring round the taller bar); screen picture; o.masses 0..1 the mass tags
function massPair707(t, o = {}) { const b = clamp(o.bars || 0), y = 420, xs = [560, 1140], rr = [44, 64];
  let s = softGround("#E2F6EA", "#FFFFFF", 791) + `<rect x="0" y="900" width="1920" height="180" fill="url(#e707Grass)"/>` + `<path d="M260 ${y - 120} H1360" stroke="#7A5434" stroke-width="26" stroke-linecap="round"/><path d="M250 ${y - 20} H1380" stroke="#2F6FD6" stroke-width="5" stroke-dasharray="18 12"/>`
    + T(1500, y - 6, "SAME HEIGHT", 34, "#2F6FD6", { a: "start" });
  xs.forEach((x, i) => { s += `<path d="M${x} ${y - 120} V${y - rr[i] * 1.4}" stroke="#6A4A2A" stroke-width="7"/>` + TF(x + 4 * Math.sin(t * 1.4 + i), y, 1, durian707(rr[i]))
    + OP(clamp(o.masses || 0), TF(x, y + rr[i] * 1.4 + 60, 1, `<rect x="-90" y="-36" width="180" height="68" rx="18" fill="#fff" stroke="${INK707}" stroke-width="5"/>` + T(0, 14, i ? "2000 g" : "1000 g", 40, INK707)));
    s += TF(x + 230, 860, 1, keBar606(t, { v: b * (i ? .9 : .45), h: 380, w: 90, label: "GRAVITATIONAL", label2: "POTENTIAL ENERGY", labc: INK707 })); });
  if (o.trace) s += redTrace(`M${xs[1] + 160} ${860 - 380 * .9 * b - 30} H${xs[1] + 300} V880 H${xs[1] + 160}Z`, clamp(o.trace), 9);
  return s; }

/* ================================================================ the let-go floor ================================================================ */
// a long clear floor (screen): the toy at the left, its spring showing; two bars at the top right: ELASTIC POTENTIAL ENERGY and KINETIC ENERGY.
// o.go: the release time (null: held still, the bars full / empty); then over GOD707 s the spring loosens, the first bar falls, the second rises,
// and the toy rolls off to the right (it leaves the floor by ~2.4 s)
const GOD707 = 1.8;
const letState707 = (t, go) => { if (go === null || go === undefined || t < go) return { u: 0, x: 420, rot: 0, epe: 1, ke: 0 }; const g = t - go, u = clamp(g / GOD707), e = eio(u);
  const x = 420 + 900 * g * g / 2 * (g < GOD707 ? 1 : 0) + (g >= GOD707 ? 900 * GOD707 * GOD707 / 2 + 900 * GOD707 * (g - GOD707) : 0);
  return { u, x, rot: (x - 420) * 1.6, epe: 1 - .9 * e, ke: .9 * e }; };
function floor707(t, o = {}) { const S = letState707(t, o.go), fy = 900;
  let s = `<rect width="1920" height="1080" fill="#EAF2FB"/><rect x="0" y="${fy}" width="1920" height="180" fill="url(#e707Floor)"/><path d="M0 ${fy} H1920" stroke="#BDB2A0" stroke-width="6"/>`;
  for (let i = 0; i < 12; i++) s += `<path d="M${i * 180} ${fy + 20} l-40 160" stroke="#CFC4AE" stroke-width="4"/>`;
  s += TF(n2(S.x), fy, 1.25, toy707(t, { wind: 1 - .8 * S.u, rot: S.rot, srot: -S.u * 300, glow: S.u < .05 ? (o.glow || 0) : 0 }));
  if (S.u > 0 && S.u < 1 && S.x < 1900) s += [0, 1, 2].map((i) => `<path d="M${n2(S.x - 230 - i * 20)} ${fy - 60 - i * 40} h-${n2(60 + 100 * S.u)}" stroke="#9AA6B4" stroke-width="8" stroke-linecap="round"/>`).join("");
  if (o.bars !== false) s += TF(1320, 620, 1, keBar606(t, { v: S.epe, h: 400, w: 96, label: "ELASTIC", label2: "POTENTIAL", labc: INK707 })) + TF(1680, 620, 1, keBar606(t, { v: S.ke, h: 400, w: 96, label: "KINETIC", label2: "ENERGY", labc: INK707 }));
  return s; }
// the durian inset (a round picture's content, screen-free: origin its middle, about 600 x 600): the empty fenced orchard in small, a durian
// falling from high into sand, and its two bars: GRAVITATIONAL POTENTIAL ENERGY falls as KINETIC ENERGY rises (o.u 0..1 the fall; loops if o.loop)
function durFall707(t, o = {}) { const u = o.loop ? clamp(((t * .45) % 1.25)) : clamp(o.u || 0), y = lerp(-220, 170, u * u);
  return `<rect x="-320" y="-320" width="640" height="640" fill="url(#e707Sky)"/><rect x="-320" y="210" width="640" height="120" fill="url(#e707Grass)"/><path d="M-260 -230 H-60" stroke="#7A5434" stroke-width="18" stroke-linecap="round"/><ellipse cx="-180" cy="-270" rx="140" ry="60" fill="#3E8A3A" stroke="${INK707}" stroke-width="4"/>`
    + `<ellipse cx="-150" cy="214" rx="80" ry="12" fill="url(#e707Sand)" stroke="${INK707}" stroke-width="3"/>` + TF(-150, y, 1, durian707(30, { stalk: u <= 0 }))
    + [...Array(4)].map((_, i) => `<rect x="${-300 + i * 24}" y="${180 - i * 14}" width="10" height="${50 - i * 6}" fill="#C98A50"/>`).join("")
    + TF(0, 170, .85, keBar606(t, { v: .9 * (1 - u * u), h: 300, w: 70, label: "GRAV.", label2: "POTENTIAL", labc: INK707 })) + TF(190, 170, .85, keBar606(t, { v: .9 * u * u, h: 300, w: 70, label: "KINETIC", label2: "ENERGY", labc: INK707 })); }

/* ================================================================ the pick's cards and the lock-in ring ================================================================ */
function cardPic707(t, n) { const sky = `<rect x="-300" y="-300" width="600" height="600" fill="${["#E6F2FF", "#EDEBF2", "#FFF3DC", "#EAF6DC"][n]}"/><rect x="-300" y="120" width="600" height="200" fill="#DCCFB2"/>`;
  const toy = (o) => TF(0, 140, 1.25, toy707(t, o));
  if (n === 1) return sky + toy({ wind: 1 }) + TF(170, -150, 1, `<circle r="62" fill="#fff" stroke="${INK707}" stroke-width="7"/>` + T(0, 26, "0", 74, INK707));
  if (n === 2) return sky + toy({ wind: 1, rot: t * 400 }) + [0, 1, 2].map((i) => `<path d="M${-210 - i * 18} ${n2(10 + i * 40)} h-70" stroke="#9AA6B4" stroke-width="9" stroke-linecap="round"/>`).join("");
  if (n === 3) return sky + toy({ wind: 1, glow: .6 + .4 * Math.sin(t * 3) }) + TF(-110, -150, 1, `<circle r="58" fill="#FFE27A" stroke="${INK707}" stroke-width="6"/>` + TF(0, 0, 1, spiral707(34, 1, {})));
  return sky + toy({ wind: 1, tremble: 1 }) + TF(170, -170, 1, `<circle r="66" fill="${P.sun}" stroke="${INK707}" stroke-width="8"/>` + T(0, 30, "?", 90, INK707)); }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("A durian high up on its tree has gravitational energy.": a word is missing). o.strike: a red ring
// round "gravitational energy" and a red caret between the two words; o.fix: the green word "potential" written in above the caret
const NTS707 = 46, NX707 = -650;
function easelM707(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK707, z = NTS707) => `<text x="${n2(x)}" y="${y}" font-family="${FAM707}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#E36A12"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const X = (str) => NX707 + tw(str, NTS707, 700, FAM707);
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -800;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX707, y1 + 62, "A stretched rubber band has") + row(NX707, y1 + 120, "elastic potential energy.");
  const y2 = y1 + 190, a = "has gravitational", b = " energy.";
  s += `<path d="M-720 ${y2 - 20} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 10, 180) + num(2, y2 + 60) + row(NX707, y2 + 72, "A durian high up on its tree")
    + row(NX707, y2 + 140, a) + row(X(a), y2 + 140, b);
  if (st > .02) { const xc = X(a) + 6; s += redTrace(`M${NX707 - 12} ${y2 + 152} Q${NX707 - 20} ${y2 + 92} ${n2((NX707 + X(a + b)) / 2)} ${y2 + 90} Q${n2(X(a + b) + 24)} ${y2 + 94} ${n2(X(a + b) + 16)} ${y2 + 130} Q${n2(X(a + b))} ${y2 + 160} ${NX707} ${y2 + 158}`, st, 7)
    + OP(clamp(st * 2 - 1), `<path d="M${n2(xc - 18)} ${y2 + 170} L${n2(xc)} ${y2 + 146} L${n2(xc + 18)} ${y2 + 170}" stroke="${TRACE_RED}" stroke-width="7" fill="none" stroke-linecap="round"/>`); }
  if (fx > .02) { const xc = X(a) + 6, cid = id707("mfx"), w = tw("potential", 44, 700, FAM707);
    s += `<clipPath id="${cid}"><rect x="${n2(xc - w / 2 - 10)}" y="${y2 + 54}" width="${n2(fx * (w + 20))}" height="60"/></clipPath><g clip-path="url(#${cid})"><text x="${n2(xc)}" y="${y2 + 100}" text-anchor="middle" font-family="${FAM707}" font-weight="700" font-size="44" fill="#1F8A4C">potential</text></g>`
      + (fx > .9 ? T(n2(X(a + b) + 60), y2 + 140, "✔", 54, "#1F8A4C") : ""); }
  const y3 = y2 + 210;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX707, y3 + 60, "A battery stores chemical") + row(NX707, y3 + 118, "potential energy.");
  // the doodles (right column): 1 a stretched band; 2 a durian on a branch; 3 a battery
  const bx = 540;
  s += `<g transform="translate(${bx} ${y1 + 90})"><path d="M-80 -30 L-80 40 M80 -30 L80 40" stroke="#8A5A36" stroke-width="12" stroke-linecap="round"/><path d="M-80 -24 L${n2(-10 + 10 * Math.sin(t * 2))} 30 L80 -24" stroke="#E8473B" stroke-width="7" fill="none"/></g>`
    + `<g transform="translate(${bx} ${y2 + 90})"><path d="M-90 -50 H60" stroke="#7A5434" stroke-width="12" stroke-linecap="round"/><path d="M0 -50 V-30" stroke="#6A4A2A" stroke-width="5"/>${TF(0, 2, 1, `<g transform="rotate(${n2(5 * Math.sin(t * 1.5))})">${durian707(26, { stalk: false })}</g>`)}</g>`
    + `<g transform="translate(${bx} ${y3 + 70})">${TF(0, 0, .3, battery707({}))}</g>`;
  const Hh = 860;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK707}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE2CC"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#E36A12", { a: "start", ls: 5 }) + s; }
