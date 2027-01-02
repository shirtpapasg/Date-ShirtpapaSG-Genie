// p6e06art.js: P6 EP6 Explained "Kinetic Energy: Speed, Mass | Same Speed, More Passengers: Which Has More Energy? | P6 EP6"
// (10 Dec 2026): the code art of the episode (no new paintings). It replaces P6 EP3's p6e03art.js in this folder (loaded in its place, after
// p5e20art.js). It reuses P4 EP17's void deck (BG.vdp4 and its gradients, the paved floor of P4 EP3's vd3), the stand fan (standFan27), P5
// EP18's arrows (arrow518) and P5 EP19's word tags (tag519). Every top-level name ends in 606 (EP5 and EP19's lesson: a new name can clash
// with an older art file).
//   BG.deck606        the void deck by day (BG.vdp4 + a paved floor from y 900), world -192..2112 x -108..1188; through its open side at the
//                     left, a viaduct far off where an MRT train rumbles past every few seconds (deckTrain606, live: RUMBLE!)
//   RAMP606 / ramp606 the short toy ramp: two plank lanes side by side (the back lane a little up and to the right) on a stack of books, a
//                     ruler held across the top as a gate (o.gate 0 down .. 1 lifted), a paper cup at the foot of each lane
//   truck606          a toy dump truck (origin the middle of its wheels' contact line, facing +x, about 150 long): o.full (its bed heaped
//                     with marbles) or empty, o.rot its wheels' turn (degrees), o.rumble a small shake
//   cup606            a paper cup upside down (origin its rim's middle on the floor), o.tilt (degrees, as it is pushed)
//   trucksRun606      where both trucks and both cups are at time t (o.go: the release time; null keeps them at the top): the same ramp, the
//                     same speed at the foot; the FULL truck (more mass) pushes its cup much further than the empty one
//   BG.platform606    an MRT station platform (above ground, by day): the roof and its lights, HDB blocks and trees beyond, the track pit
//                     with its rails (y 880), the platform floor with its yellow line (from y 900)
//   train606          an MRT train seen side on (origin the rail under its first wheel, facing +x): white cars with a blue stripe, windows and
//                     doors, o.pax 0 (empty) .. 1 (packed with passengers), o.cars, o.rot the wheels' turn, o.lines speed lines behind it;
//                     no logo, no line name. TRAINL606 the length of one car
//   wheel606          one big train wheel on its rail (origin the wheel's centre): o.rot, o.blur (a motion blur arc while it turns)
//   speedChip606      a cream chip with a small dial: SPEED 60 km/h (the same reading on both trains)
//   keBar606          a KINETIC ENERGY bar (origin its foot; o.v 0..1 its fill; o.label)
//   meter606          the cab's speed meter (a dial; o.v 0..1, no numbers but 0 at the left)
//   cab606            the ride: inside the driver's cab, looking out of the big front window: the viaduct track streaking towards us
//                     (o.v the speed 0..1: the streaks, the posts and the sleepers move at that speed; 0 is the next platform, still)
//   bird606, pupil606, fanSpin606   the ZOOM IN! chips' pictures (a bird flapping, a pupil walking, the stand fan spinning)
//   bowl606           the bowling lane side by side: a bowling ball and a football rolling at the same speed towards two sets of pins
//                     (o.u 0..1 the roll; the bowling ball scatters all its pins (CRASH!), the football knocks two)
//   brake606          the packed train and the empty train braking into the station from the same speed: the packed one's brake line
//                     longer (o.u 0..1)
//   cardPic606        the card pictures 1 THE PACKED TRAIN, 2 THE SAME (two trains with an =), 3 THE EMPTY TRAIN; 0 the lock-in ring's (the
//                     two trains and a "?")
//   easelM606         Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "Only big things like trains have
//                     kinetic energy, not a little rolling marble." (o.strike: red through "Only big things like trains" and "not a little
//                     rolling marble"; o.fix: the green rewrite "All moving objects have kinetic energy, even a marble." under it)
// THE SCIENCE IN THE PICTURES (the script's science checks, P6 words): energy is required for things to work; kinetic energy is a form of
// energy that a moving object has; all moving objects have it (big or small); it increases when the speed increases (the bar rises with the
// speed meter, falls as it slows, is empty when it stops) and when the mass increases (at the same speed the packed train's bar is taller;
// the bowling ball knocks down more pins than the football). "Kinetic energy", never "moving energy"; mass, never weight; no numbers of energy.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e606Plank", [[0, "#E8C38A"], [1, "#C8954E"]]) + lg("e606Truck", [[0, "#FFD34D"], [1, "#F2A81D"]]) + lg("e606Car", [[0, "#FFFFFF"], [1, "#DCE3EC"]])
  + lg("e606Glass", [[0, "#BFE6FF"], [1, "#7FB8E0"]]) + lg("e606Sky", [[0, "#8FD3FF"], [.7, "#D6F0FF"], [1, "#FFF6DE"]]) + lg("e606Floor", [[0, "#D8D2C4"], [1, "#BDB5A4"]])
  + lg("e606Lane", [[0, "#F4D9A6"], [1, "#D9B077"]], 1, 0) + rg("e606Ball", [[0, "#6A86FF"], [.6, "#2A3FB8"], [1, "#151F66"]], .35, .3, .7)
  + lg("e606Bar", [[0, "#FFB52E"], [1, "#FF6A3D"]], 0, 1) + lg("e606Cab", [[0, "#3A4A66"], [1, "#1E2840"]]))(window.XDEFSE4C);
const INK606 = INK519, FAM606 = "Atkinson Hyperlegible";
let _i606 = 0; const id606 = (p) => p + "606_" + (++_i606);
const h606 = (i, s = 1) => hash(i, s + 606);

/* ================================================================ the void deck ================================================================ */
// the MRT train far off on its viaduct, through the void deck's open side (world x -200..360, y 120..680): it rumbles past every TRAINP606 s
const TRAINP606 = 6.5, TRAIN0606 = -2.08;   // the first pass started before the first frame: at 0:00 the train is crossing the open side
const deckTrainX606 = (t) => { const u = (((t - TRAIN0606) % TRAINP606) + TRAINP606) % TRAINP606 / 2.6; return u > 1 ? null : lerp(-900, 520, u); };
// FACES: right (the passing train on the viaduct runs to +x, nose first)
function deckTrain606(t) { let s = `<clipPath id="dk606"><rect x="-200" y="120" width="560" height="560"/></clipPath><g clip-path="url(#dk606)">`;
  // the viaduct (a long grey beam on round piers), drawn over the vdp4 open side
  s += `<rect x="-200" y="470" width="560" height="34" fill="#C9CED6" stroke="#8E97A4" stroke-width="4"/>` + [-120, 120, 330].map((x) => `<rect x="${x - 16}" y="504" width="32" height="140" fill="#C9CED6" stroke="#8E97A4" stroke-width="3"/>`).join("");
  const x = deckTrainX606(t);
  if (x !== null) s += TF(x, 470, .22, train606(t, { cars: 3, pax: .5, rot: t * 400, shake: 1 }));
  return s + `</g>`; }
window.BG_OBST = Object.assign(window.BG_OBST || {}, { deck606: [[VD_PLAQUE_X + 16, 220, 88, 60, "214"]] });   // the bubbles keep off the block number
BG.deck606 = () => { let s = BG.vdp4();
  s += `<rect x="-200" y="900" width="2320" height="320" fill="url(#floorV2)"/><path d="M-200 900 H2120" stroke="#B5AA95" stroke-width="5"/>`;
  for (let i = 0; i < 26; i++) s += `<path d="M${-200 + i * 100} 900 L${-520 + i * 140} 1210" stroke="#C2B8A4" stroke-width="3" opacity=".65"/>`;
  for (const y of [960, 1040, 1130]) s += `<path d="M-200 ${y} H2120" stroke="#C2B8A4" stroke-width="3" opacity=".65"/>`;
  return s + deckTrain606(window._T || 0); };

/* ================================================================ the toy ramp, the trucks and the cups ================================================================ */
// the FRONT lane: from its top (TOP) down to the floor (FOOT); the BACK lane is the same, moved by BACK606 (further back = up and to the right)
const RAMP606 = { top: [480, 822], foot: [900, 1000], back: [0, -120], cup: 1140, plank: 16 };   // the back lane: the same ramp further back (higher up the floor), so both trucks and both cups show whole
const RAMPL606 = Math.hypot(RAMP606.foot[0] - RAMP606.top[0], RAMP606.foot[1] - RAMP606.top[1]), RAMPA606 = Math.atan2(RAMP606.foot[1] - RAMP606.top[1], RAMP606.foot[0] - RAMP606.top[0]) * 180 / Math.PI;
// one plank lane (world coordinates, origin at the lane's own offset)
function plank606(dx, dy, o = {}) { const a = RAMPA606 * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), x0 = n2(RAMP606.top[0] - 40 * c), y0 = n2(RAMP606.top[1] - 40 * sn), x1 = n2(RAMP606.foot[0] + 20 * c), y1 = n2(RAMP606.foot[1] + 20 * sn), th = RAMP606.plank;   // its top edge runs exactly through TOP and FOOT (the wheels roll on it)
  return `<g transform="translate(${dx} ${dy})"><path d="M${x0} ${y0} L${x1} ${y1} L${x1} ${y1 + 6} L${x0} ${y0 + th}Z" fill="url(#e606Plank)" stroke="#7E4F27" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M${x0} ${y0 - 10} L${x1} ${y1 - 10}" stroke="#A9703C" stroke-width="6" stroke-linecap="round" opacity="${o.rail === false ? 0 : .9}"/>`
    + [.2, .45, .7].map((u) => `<path d="M${n2(lerp(x0, x1, u))} ${n2(lerp(y0, y1, u) + 4)} l18 7" stroke="#A9703C" stroke-width="3" opacity=".5"/>`).join("") + `</g>`; }
// the stack of books under the top of both lanes, and the ruler gate across the top (o.gate 0 down .. 1 lifted out of the way)
function books606(o = {}) { const [dx, dy] = o.off || [0, 0], x0 = RAMP606.top[0] + dx, y0 = RAMP606.top[1] + dy, yb = 1000 + dy, cols = o.cols || ["#3A8DFF", "#FF6F61", "#43BF6C", "#FFC83A", "#9B6BFF"], H = (yb - y0) / 5;
  let s = `<ellipse cx="${x0 - 10}" cy="${yb + 4}" rx="110" ry="12" fill="${INK606}" opacity=".2"/>`;
  for (let i = 0; i < 5; i++) { const y = yb - (i + 1) * H, w = 170 - (i % 2) * 14, x = x0 - 95 + (i % 2) * 8; s += `<rect x="${x}" y="${n2(y)}" width="${w}" height="${n2(H - 3)}" rx="6" fill="${cols[i]}" stroke="${INK606}" stroke-width="4"/><rect x="${x + 6}" y="${n2(y + 6)}" width="${w - 16}" height="6" fill="#fff" opacity=".5"/>`; }
  return s; }
function gate606(o = {}) { const g = clamp(o.gate || 0), [dx, dy] = o.off || [0, 0], x0 = RAMP606.top[0] + dx, y0 = RAMP606.top[1] + dy, a = -80 * eio(g);
  return `<g transform="translate(${x0 + 150} ${y0 + 40}) rotate(${n2(a)})"><rect x="-8" y="-150" width="22" height="170" rx="5" fill="#F6E27A" stroke="${INK606}" stroke-width="4"/>${[...Array(8)].map((_, i) => `<path d="M-8 ${-140 + i * 20} h8" stroke="${INK606}" stroke-width="3"/>`).join("")}</g>`; }
// the toy dump truck (origin: the middle of the line its wheels stand on; facing +x)
function truck606(t, o = {}) { const rot = o.rot || 0, sh = o.rumble ? 1.6 * Math.sin(t * 37) : 0, full = !!o.full;
  const whl = (x) => `<g transform="translate(${x} -22) rotate(${n2(rot)})"><circle r="22" fill="#2B2F36" stroke="${INK606}" stroke-width="4"/><circle r="9" fill="#C9D1DA"/><path d="M-15 0 H15 M0 -15 V15" stroke="#59616B" stroke-width="4"/></g>`;
  let s = `<ellipse cx="0" cy="2" rx="80" ry="8" fill="${INK606}" opacity=".18"/><g transform="translate(0 ${n2(sh)})">`;
  s += `<rect x="-78" y="-56" width="150" height="22" rx="6" fill="#59616B" stroke="${INK606}" stroke-width="4"/>`;                                    // the chassis
  s += `<path d="M24 -56 V-100 Q24 -110 34 -110 H58 Q74 -110 78 -92 L84 -64 V-56Z" fill="url(#e606Truck)" stroke="${INK606}" stroke-width="5" stroke-linejoin="round"/><path d="M38 -100 H60 L68 -78 H38Z" fill="url(#e606Glass)" stroke="${INK606}" stroke-width="3"/>`;   // the cab
  s += `<path d="M-82 -58 L-76 -104 H16 L20 -58Z" fill="#E5484D" stroke="${INK606}" stroke-width="5" stroke-linejoin="round"/><path d="M-70 -92 H10" stroke="#fff" stroke-width="4" opacity=".5"/>`;   // the tipper bed
  if (full) { const M = ["#3A8DFF", "#43BF6C", "#FFC83A", "#FF6F61", "#9B6BFF", "#2EC4B6", "#FF8FB1", "#fff"];
    for (let i = 0; i < 19; i++) { const r = i < 11 ? 0 : 1, k = r ? i - 11 : i, n = r ? 8 : 11, x = -70 + (k + .5) * (r ? 82 / n : 86 / n) + (r ? 4 : 0) + (r ? 0 : 0), y = -110 - r * 15 - 4 * Math.sin(k * 1.3);
      s += `<circle cx="${n2(x + (r ? 2 : -2))}" cy="${n2(y)}" r="9" fill="${M[i % M.length]}" stroke="${INK606}" stroke-width="2.5"/><circle cx="${n2(x - 3 + (r ? 2 : -2))}" cy="${n2(y - 3)}" r="2.5" fill="#fff" opacity=".8"/>`; } }
  s += whl(-50) + whl(52) + `</g>`;
  return s; }
// a paper cup upside down (origin its rim's middle, on the floor)
const cup606 = (o = {}) => `<ellipse cx="0" cy="3" rx="50" ry="7" fill="${INK606}" opacity=".18"/><g transform="rotate(${n2(o.tilt || 0)} 40 0)"><path d="M-46 0 L-32 -96 H32 L46 0Z" fill="#FFFFFF" stroke="${INK606}" stroke-width="5" stroke-linejoin="round"/><path d="M-42 -26 H42" stroke="#3A8DFF" stroke-width="7"/><path d="M-38 -48 H38" stroke="#FFC83A" stroke-width="5"/><rect x="-36" y="-104" width="72" height="10" rx="4" fill="#E6EAF2" stroke="${INK606}" stroke-width="4"/></g>`;
// where the trucks and cups are (world). The trucks roll down together (the same ramp: the same speed at the foot); each meets its cup and
// pushes it: the full truck (more mass, more kinetic energy) pushes its cup PUSH606.full, the empty one PUSH606.empty, then they stop.
const PUSH606 = { full: 200, empty: 40 }, TRUCKH606 = 124;   // TRUCKH606: the truck's front (78) + the cup's half width (46): the contact distance
function trucksRun606(t, go) { const L = RAMPL606, a0 = RAMPA606 * Math.PI / 180, acc = 720;   // px/s^2 along the ramp
  const res = {}; for (const lane of ["full", "empty"]) { const off = lane === "full" ? [0, 0] : RAMP606.back, cup0 = RAMP606.cup + off[0];
    let s = 0, cupx = cup0, v = 0, rot = 0;
    if (go !== null && t > go) { const tt = t - go, tr = Math.sqrt(2 * L / acc), vf = acc * tr;
      if (tt < tr) { s = .5 * acc * tt * tt; v = acc * tt; }
      else { const xc = cup0 - TRUCKH606 - (RAMP606.foot[0] + off[0] + 70), tc = tr + xc / vf, D = PUSH606[lane], T = 2 * D / vf;
        if (tt < tc) { s = L + vf * (tt - tr); v = vf; }
        else { const u = Math.min(1, (tt - tc) / T), d = D * (1 - (1 - u) * (1 - u)); s = L + xc + d; cupx = cup0 + d; v = vf * (1 - u); } } }
    let x, y, ang; if (s <= L) { x = RAMP606.top[0] + 70 * Math.cos(a0) + s * Math.cos(a0); y = RAMP606.top[1] + 70 * Math.sin(a0) + s * Math.sin(a0); ang = RAMPA606; if (s + 70 > L) { const k = (s + 70 - L) / 70; ang = RAMPA606 * (1 - k); } }
    else { x = RAMP606.foot[0] + 70 + (s - L); y = RAMP606.foot[1] - 2; ang = 0; }
    rot = s * 2.6; res[lane] = { x: x + off[0], y: y + off[1], ang, rot, cupx, cupy: RAMP606.foot[1] + off[1] + 4, v }; }
  return res; }
// the whole set (world coordinates): the back lane, its truck and cup first, then the front lane, its truck and cup, the books and the gate
function rampSet606(t, o = {}) { const R = trucksRun606(t, o.go === undefined ? null : o.go), E = R.empty, F = R.full, [bx, by] = RAMP606.back;
  const rumble = o.go === undefined || o.go === null;
  let s = books606({ off: RAMP606.back, cols: ["#FF8FB1", "#2EC4B6", "#FFB52E", "#5B7FD6", "#E5484D"] }) + TF(E.cupx, E.cupy, .92, cup606({ tilt: E.cupx > RAMP606.cup + bx + 2 ? 6 : 0 })) + plank606(bx, by)
    + TF(E.x, E.y, .92, truck606(t, { full: false, rot: E.rot, rumble: rumble && o.rumble }), E.ang) + gate606({ gate: o.gate || 0, off: RAMP606.back });
  s += books606() + plank606(0, 0) + TF(F.cupx, F.cupy, 1, cup606({ tilt: F.cupx > RAMP606.cup + 2 ? Math.min(14, (F.cupx - RAMP606.cup) * .2) : 0 }))
    + TF(F.x, F.y, 1, truck606(t, { full: true, rot: F.rot, rumble: rumble && o.rumble }), F.ang) + gate606({ gate: o.gate || 0 });
  return s; }

/* ================================================================ the MRT platform and the train ================================================================ */
const TRAINL606 = 900, RAILY606 = 880;
// one MRT train seen side on (origin the rail under the FRONT of the first car, the train running towards +x; the cars trail to -x)
// FACES: right (the nose is on the +x side and the train always runs to +x; checked on a still, 2026-12-10)
function train606(t, o = {}) { const cars = o.cars || 3, pax = clamp(o.pax || 0), rot = o.rot || 0, L = TRAINL606, H = 300, sh = o.shake ? 1.2 * Math.sin(t * 29) : 0;
  let s = `<g transform="translate(0 ${n2(sh)})">`;
  for (let c = 0; c < cars; c++) { const x0 = -L * (c + 1) + 10, x1 = -L * c - 10, nose = c === 0;
    // the body: white with a blue stripe, the roof line, a rounded nose on the first car
    s += `<path d="M${x0} -64 V${-64 - H} H${nose ? x1 - 90 : x1} ${nose ? `Q${x1 - 10} ${-64 - H} ${x1} ${-64 - H + 120} V-64` : `V-64`}Z" fill="url(#e606Car)" stroke="${INK606}" stroke-width="7" stroke-linejoin="round"/>`
      + `<rect x="${x0}" y="${-64 - H * .3}" width="${x1 - x0}" height="26" fill="#2F6FD6"/><rect x="${x0}" y="${-64 - H * .3 + 30}" width="${x1 - x0}" height="8" fill="#E5484D"/>`
      + `<rect x="${x0}" y="${-64 - H - 14}" width="${x1 - x0 - (nose ? 90 : 0)}" height="18" rx="6" fill="#C9D1DA" stroke="${INK606}" stroke-width="4"/>`;
    if (nose) s += `<path d="M${x1 - 70} ${-64 - H + 20} Q${x1 - 14} ${-64 - H + 26} ${x1 - 6} ${-64 - H + 120} H${x1 - 70}Z" fill="url(#e606Glass)" stroke="${INK606}" stroke-width="5"/><circle cx="${x1 - 20}" cy="-100" r="10" fill="#FFE27A" stroke="${INK606}" stroke-width="3"/>`;
    // the windows and the doors, with passengers (o.pax: 0 no one, 1 packed)
    const nw = 4; for (let w = 0; w < nw; w++) { const wx = x0 + 60 + w * ((x1 - x0 - (nose ? 200 : 120)) / nw), ww = (x1 - x0 - (nose ? 200 : 120)) / nw - 30, wy = -64 - H + 40, wh = 120, door = w % 2 === 1;
      const id = id606("tw"); s += `<clipPath id="${id}"><rect x="${n2(wx)}" y="${wy}" width="${n2(ww)}" height="${door ? 200 : wh}" rx="12"/></clipPath>`;
      s += `<rect x="${n2(wx)}" y="${wy}" width="${n2(ww)}" height="${door ? 200 : wh}" rx="12" fill="url(#e606Glass)"/>`;
      if (pax > .02) { const n = Math.round(pax * 5); let p = "";
        for (let k = 0; k < n; k++) { const px = wx + ww * (k + .5) / Math.max(n, 1) + 6 * Math.sin(k * 2.1 + w), py = wy + 52 + 10 * ((k + w) % 2), col = ["#E5484D", "#3A8DFF", "#43BF6C", "#FFC83A", "#9B6BFF", "#FF9838"][(k + w * 2 + c) % 6], sk = ["#F2C9A0", "#D9A06C", "#8A5A36", "#F6D7B8"][(k + w) % 4];
          p += `<rect x="${n2(px - 22)}" y="${n2(py + 22)}" width="44" height="90" rx="18" fill="${col}" stroke="${INK606}" stroke-width="3"/><circle cx="${n2(px)}" cy="${n2(py)}" r="20" fill="${sk}" stroke="${INK606}" stroke-width="3"/><path d="M${n2(px - 20)} ${n2(py - 6)} Q${n2(px)} ${n2(py - 30)} ${n2(px + 20)} ${n2(py - 6)}" fill="#3A2A1E"/>`; }
        s += `<g clip-path="url(#${id})">${OP(Math.min(1, pax * 3), p)}</g>`; }
      s += `<rect x="${n2(wx)}" y="${wy}" width="${n2(ww)}" height="${door ? 200 : wh}" rx="12" fill="none" stroke="${INK606}" stroke-width="5"/>` + (door ? `<path d="M${n2(wx + ww / 2)} ${wy} V${wy + 200}" stroke="${INK606}" stroke-width="4"/>` : "")
        + `<path d="M${n2(wx + 10)} ${wy + 12} L${n2(wx + 40)} ${wy + 12}" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/>`; }
    // the bogies and the wheels (two bogies a car, two wheels a bogie)
    for (const bx of [x0 + 150, x1 - 150]) { s += `<rect x="${bx - 120}" y="-74" width="240" height="30" rx="8" fill="#59616B" stroke="${INK606}" stroke-width="5"/>`;
      for (const wx of [bx - 70, bx + 70]) s += `<g transform="translate(${wx} -32) rotate(${n2(rot)})"><circle r="32" fill="#3A3F48" stroke="${INK606}" stroke-width="5"/><circle r="12" fill="#C9D1DA"/>${[0, 1, 2].map((i) => `<circle cx="${n2(20 * Math.cos(i * 2.094))}" cy="${n2(20 * Math.sin(i * 2.094))}" r="5" fill="#8E97A4"/>`).join("")}</g>`; }
    if (c < cars - 1) s += `<rect x="${x0 - 22}" y="${-64 - H * .7}" width="44" height="${H * .5}" fill="#59616B" stroke="${INK606}" stroke-width="4"/>`; }
  s += `</g>`;
  if (o.lines) for (let i = 0; i < 6; i++) { const y = -90 - i * 50, u = ((t * 2.2 + h606(i, 7)) % 1), x = -L * cars - 60 - u * 300; s += OP(o.lines * (1 - u), `<path d="M${n2(x)} ${y} h${n2(-140 - 80 * h606(i, 8))}" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`); }
  return s; }
// the platform (world -192..2112 x -108..1188): the roof, the view beyond (HDB blocks, trees), the track pit and rails, the platform floor
BG.platform606 = () => { let s = `<rect x="-200" y="-120" width="2320" height="1320" fill="url(#e606Sky)"/>`;
  s += [[-120, 260, 300, 560, "#EAD9F0", "#E58A6B"], [260, 330, 260, 480, "#F2E2C4", "#7BB0E0"], [1180, 250, 320, 560, "#DCEBD9", "#43BF6C"], [1600, 300, 300, 500, "#EAD9F0", "#E58A6B"]].map(([x, y, w, h, c, r]) => blockP4(x, y, w, h, c, r)).join("");
  s += [80, 640, 1020, 1480, 1980].map((x, i) => tree27(x, 640 + (i % 2) * 14, .55)).join("");
  // the roof canopy and its lights, the pillars
  s += `<path d="M-200 -120 H2120 V120 L-200 150Z" fill="#E9E4D8"/><path d="M-200 150 L2120 120" stroke="#B8B0A0" stroke-width="10"/>` + [...Array(10)].map((_, i) => `<rect x="${-120 + i * 240}" y="40" width="150" height="16" rx="8" fill="#fff"/>`).join("")
    + [0, 1, 2].map((i) => `<rect x="${-40 + i * 900}" y="130" width="70" height="560" fill="#E2DCCF" stroke="#B8B0A0" stroke-width="5"/>`).join("");
  // the far platform edge and the track pit (the rails the train runs on: y 880)
  s += `<rect x="-200" y="640" width="2320" height="60" fill="#CFC8B8"/><rect x="-200" y="700" width="2320" height="200" fill="#6E6A66"/>` + [...Array(30)].map((_, i) => `<rect x="${-200 + i * 80}" y="866" width="40" height="24" fill="#8A6A48"/>`).join("")
    + `<path d="M-200 ${RAILY606} H2120" stroke="#B9C1CB" stroke-width="10"/><path d="M-200 ${RAILY606 - 4} H2120" stroke="#E8EDF2" stroke-width="3"/>`;
  // our platform: its edge, the yellow safety line, the tiles
  s += `<rect x="-200" y="900" width="2320" height="320" fill="url(#e606Floor)"/><rect x="-200" y="900" width="2320" height="16" fill="#9A9488"/><rect x="-200" y="934" width="2320" height="18" fill="#FFC83A"/>`
    + [...Array(24)].map((_, i) => `<path d="M${-200 + i * 100} 952 L${-460 + i * 130} 1200" stroke="#ABA392" stroke-width="3" opacity=".6"/>`).join("") + [1030, 1120].map((y) => `<path d="M-200 ${y} H2120" stroke="#ABA392" stroke-width="3" opacity=".6"/>`).join("");
  return s; };
// one big train wheel on its rail (origin the wheel's centre; R its radius): a solid disc wheel with a flange, holes, the axle hub
function wheel606(t, o = {}) { const R = o.R || 300, rot = o.rot || 0, b = clamp(o.blur || 0);
  let s = `<rect x="-1100" y="${R - 6}" width="2200" height="60" fill="#8E97A4" stroke="${INK606}" stroke-width="7"/><rect x="-1100" y="${R - 6}" width="2200" height="14" fill="#E8EDF2"/>`
    + `<g transform="rotate(${n2(rot)})"><circle r="${R + 26}" fill="#4A515C" stroke="${INK606}" stroke-width="9"/><circle r="${R}" fill="#6A727E" stroke="${INK606}" stroke-width="7"/><circle r="${R * .78}" fill="#7C8592"/>`
    + [0, 1, 2, 3, 4].map((i) => `<circle cx="${n2(R * .52 * Math.cos(i * 1.2566))}" cy="${n2(R * .52 * Math.sin(i * 1.2566))}" r="${n2(R * .12)}" fill="#3A3F48" stroke="${INK606}" stroke-width="5"/>`).join("")
    + `<circle r="${R * .22}" fill="#C9D1DA" stroke="${INK606}" stroke-width="7"/><circle r="${R * .08}" fill="#59616B"/><path d="M${-R * .7} ${-R * .3} A${R * .76} ${R * .76} 0 0 1 ${-R * .2} ${-R * .72}" stroke="#fff" stroke-width="10" opacity=".35" fill="none" stroke-linecap="round"/></g>`;
  if (b > .02) s += OP(b * .8, [0, 1, 2].map((i) => `<path d="M${n2((R + 60 + i * 26) * Math.cos(-2.4 + i * .1))} ${n2((R + 60 + i * 26) * Math.sin(-2.4 + i * .1))} A${R + 60 + i * 26} ${R + 60 + i * 26} 0 0 1 ${n2((R + 60 + i * 26) * Math.cos(-.9))} ${n2((R + 60 + i * 26) * Math.sin(-.9))}" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/>`).join(""));
  return s; }
// a cream chip with a small dial: SPEED, the reading (the same on both trains)
const speedChip606 = (txt = "60 km/h", o = {}) => `<g filter="url(#dropS)"><rect x="-170" y="-50" width="340" height="100" rx="50" fill="#FFFDF6" stroke="${INK606}" stroke-width="5"/></g>`
  + `<circle cx="-112" cy="0" r="32" fill="#fff" stroke="${INK606}" stroke-width="5"/><path d="M-112 0 L${n2(-112 + 24 * Math.cos(-.6 + (o.wob || 0)))} ${n2(24 * Math.sin(-.6 + (o.wob || 0)))}" stroke="#E1251B" stroke-width="6" stroke-linecap="round"/>`
  + T(-60, -8, "SPEED", 26, "#5A5470", { a: "start", ls: 2 }) + T(-60, 30, txt, 40, INK606, { a: "start" });
// a KINETIC ENERGY bar (origin its foot's middle): o.v 0..1 its fill, o.h its full height, o.label under it
function keBar606(t, o = {}) { const v = clamp(o.v || 0), Hh = o.h || 420, W = o.w || 110;
  let s = `<rect x="${-W / 2 - 10}" y="${-Hh - 10}" width="${W + 20}" height="${Hh + 20}" rx="20" fill="#FFFDF6" stroke="${INK606}" stroke-width="6"/>`
    + (v > .005 ? `<rect x="${-W / 2}" y="${n2(-Hh * v)}" width="${W}" height="${n2(Hh * v)}" rx="12" fill="url(#e606Bar)"/><rect x="${-W / 2 + 10}" y="${n2(-Hh * v + 8)}" width="16" height="${n2(Math.max(0, Hh * v - 16))}" rx="8" fill="#fff" opacity=".35"/>` : "")
    + [.25, .5, .75].map((q) => `<path d="M${W / 2 - 18} ${-Hh * q} h18" stroke="${INK606}" stroke-width="3" opacity=".5"/>`).join("");
  if (o.label !== false) s += T(0, 58, o.label || "KINETIC", 34, o.labc || INK606) + T(0, 96, o.label2 || "ENERGY", 34, o.labc || INK606);
  return s; }
// the cab's speed meter (a dial, origin its centre): o.v 0..1
function meter606(t, o = {}) { const v = clamp(o.v || 0), R = 170, a = lerp(200, 340, v) * Math.PI / 180;
  let s = `<circle r="${R + 16}" fill="#2B2F36" stroke="${INK606}" stroke-width="7"/><circle r="${R}" fill="#FFFDF6"/>`;
  for (let i = 0; i <= 8; i++) { const b = lerp(200, 340, i / 8) * Math.PI / 180; s += `<path d="M${n2((R - 14) * Math.cos(b))} ${n2((R - 14) * Math.sin(b))} L${n2((R - 40) * Math.cos(b))} ${n2((R - 40) * Math.sin(b))}" stroke="${INK606}" stroke-width="${i % 2 ? 4 : 7}"/>`; }
  s += `<path d="M${n2((R - 30) * Math.cos(200 * Math.PI / 180))} ${n2((R - 30) * Math.sin(200 * Math.PI / 180))} A${R - 30} ${R - 30} 0 0 1 ${n2((R - 30) * Math.cos(a))} ${n2((R - 30) * Math.sin(a))}" stroke="#43BF6C" stroke-width="14" fill="none" stroke-linecap="round" opacity="${v > .01 ? .9 : 0}"/>`
    + `<path d="M0 0 L${n2((R - 50) * Math.cos(a))} ${n2((R - 50) * Math.sin(a))}" stroke="#E1251B" stroke-width="12" stroke-linecap="round"/><circle r="20" fill="${INK606}"/>` + T(0, 80, "SPEED", 40, INK606, { ls: 3 })
    + T(n2((R - 64) * Math.cos(200 * Math.PI / 180)), n2((R - 64) * Math.sin(200 * Math.PI / 180) + 12), "0", 34, INK606);
  return s; }
// the ride: inside the cab, looking out of the big front window at the viaduct track running towards us (o.v the speed 0..1, o.pos how far it
// has gone: the sleepers, the posts and the streaks move by pos; o.station 0..1 the next platform coming up at the far end)
function cab606(t, o = {}) { const pos = o.pos || 0, v = clamp(o.v || 0), st = clamp(o.station || 0), VX = 960, VY = 470;
  let s = `<rect width="1920" height="1080" fill="url(#e606Sky)"/>` + [[-80, 260, 260, 340, "#EAD9F0", "#E58A6B"], [260, 330, 200, 270, "#F2E2C4", "#7BB0E0"], [1340, 300, 220, 300, "#DCEBD9", "#43BF6C"], [1620, 250, 280, 360, "#EAD9F0", "#E58A6B"]].map(([x, y, w, h, c, r]) => blockP4(x, y, w, h, c, r)).join("");
  s += `<rect y="${VY}" width="1920" height="610" fill="#7FB05A"/>`;
  // the viaduct deck: two rails meeting at the vanishing point, sleepers sliding towards us
  s += `<path d="M${VX - 30} ${VY} L-300 1080 H2220 L${VX + 30} ${VY}Z" fill="#B9B4AA"/>`;
  for (let i = 0; i < 16; i++) { const u = ((i / 16 + pos * .06) % 1), z = u * u, y = VY + z * 610, hw = 30 + z * 1150; s += `<path d="M${n2(VX - hw * .62)} ${n2(y)} H${n2(VX + hw * .62)}" stroke="#7A5A40" stroke-width="${n2(3 + z * 26)}" opacity=".9"/>`; }
  s += [-1, 1].map((sd) => `<path d="M${VX + sd * 12} ${VY} L${VX + sd * 520} 1080" stroke="#D9DEE4" stroke-width="16"/>`).join("");
  // the posts at the sides sliding past
  for (let i = 0; i < 8; i++) { const u = ((i / 8 + pos * .06) % 1), z = u * u; for (const sd of [-1, 1]) { const x = VX + sd * (60 + z * 1500), y = VY + z * 610, hh = 20 + z * 700; s += `<path d="M${n2(x)} ${n2(y)} V${n2(y - hh)}" stroke="#8E97A4" stroke-width="${n2(4 + z * 30)}" stroke-linecap="round"/>`; } }
  // the next platform at the far end (o.station: it grows as the train slows and arrives)
  if (st > .02) { const k = lerp(.15, 1.6, eio(st)); s += `<g transform="translate(${VX} ${VY + 20 * k}) scale(${n2(k)})"><rect x="-520" y="-150" width="360" height="150" fill="#E2DCCF" stroke="#8E97A4" stroke-width="4"/><rect x="160" y="-150" width="360" height="150" fill="#E2DCCF" stroke="#8E97A4" stroke-width="4"/><path d="M-560 -170 H560" stroke="#B8B0A0" stroke-width="16"/><rect x="-520" y="-14" width="360" height="12" fill="#FFC83A"/><rect x="160" y="-14" width="360" height="12" fill="#FFC83A"/></g>`; }
  // speed streaks (only while moving)
  if (v > .05) for (let i = 0; i < 18; i++) { const a = h606(i, 3) * Math.PI * 2, u = ((t * (1.2 + 2 * v) + h606(i, 4)) % 1), r0 = 200 + u * 900; s += OP(v * .7 * Math.sin(Math.PI * u), `<path d="M${n2(VX + Math.cos(a) * r0)} ${n2(VY + Math.sin(a) * r0 * .7)} L${n2(VX + Math.cos(a) * (r0 + 160 * v))} ${n2(VY + Math.sin(a) * (r0 + 160 * v) * .7)}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`); }
  // the cab frame and the dashboard
  s += `<path d="M0 0 H1920 V1080 H0Z M150 90 H1770 Q1820 90 1810 150 L1760 640 H160 L110 150 Q100 90 150 90Z" fill="url(#e606Cab)" fill-rule="evenodd"/><path d="M150 90 H1770 Q1820 90 1810 150 L1760 640 H160 L110 150 Q100 90 150 90Z" fill="none" stroke="${INK606}" stroke-width="10"/>`
    + `<path d="M960 90 V640" stroke="#1E2840" stroke-width="18"/><rect x="0" y="700" width="1920" height="380" fill="#2B3448"/><path d="M0 700 H1920" stroke="#4A5670" stroke-width="10"/>`;
  return s; }

/* ================================================================ the ZOOM IN! chips: a train, a pupil, a bird, a fan ================================================================ */
const fanSpin606 = (t, sp = 1) => standFan27(t * 900 * sp);
function bird606(t, o = {}) { const fl = Math.sin(t * 9), k = o.k || 1;
  return `<g transform="scale(${k})"><path d="M-10 -10 Q${n2(-70)} ${n2(-70 - 60 * fl)} ${n2(-130)} ${n2(-40 - 70 * fl)} Q-70 0 -10 10Z" fill="#8A5A36" stroke="${INK606}" stroke-width="5" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="0" rx="70" ry="44" fill="#B07A4A" stroke="${INK606}" stroke-width="6"/><ellipse cx="10" cy="14" rx="44" ry="24" fill="#F2D7B0"/><circle cx="58" cy="-22" r="34" fill="#B07A4A" stroke="${INK606}" stroke-width="6"/><circle cx="68" cy="-28" r="7" fill="${INK606}"/><path d="M88 -22 L118 -14 L88 -8Z" fill="#FFC83A" stroke="${INK606}" stroke-width="4" stroke-linejoin="round"/>`
    + `<path d="M-64 -4 L-112 -26 L-104 10Z" fill="#8A5A36" stroke="${INK606}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M10 -14 Q${n2(-30)} ${n2(-80 - 70 * fl)} ${n2(-100)} ${n2(-70 - 80 * fl)} Q-40 -10 10 6Z" fill="#9A6A40" stroke="${INK606}" stroke-width="5" stroke-linejoin="round"/></g>`; }
function pupil606(t, o = {}) { const sw = 22 * Math.sin(t * 6), k = o.k || 1;
  const limb = (x, y, a, L, col, w) => `<path d="M${x} ${y} l${n2(L * Math.sin(a * Math.PI / 180))} ${n2(L * Math.cos(a * Math.PI / 180))}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  /* fix pass: a step bob with each stride, so the pupil walks rather than waves its legs on the spot */
  return `<g transform="scale(${k}) translate(0 ${n2(-9 * Math.abs(Math.sin(t * 6)))})">` + limb(-10, 40, sw, 110, "#2F4F88", 30) + limb(10, 40, -sw, 110, "#2F4F88", 30)
    + `<rect x="-46" y="-110" width="92" height="160" rx="30" fill="#FFFFFF" stroke="${INK606}" stroke-width="6"/><rect x="-46" y="10" width="92" height="40" rx="10" fill="#2F4F88" stroke="${INK606}" stroke-width="5"/>`
    /* fix pass (teacher: check every person): the arms hang from the shoulders at the sides and swing a little with the stride, each with a
       hand, instead of crossing in a V over the shirt */
    + [[-44, -1], [44, 1]].map(([x, d], j) => { const a = d * 9 + 7 * Math.sin(t * 6 + j * Math.PI), r = a * Math.PI / 180, hx = x + 96 * Math.sin(r), hy = -92 + 96 * Math.cos(r);
        return limb(x, -92, a, 96, "#F2C9A0", 22) + `<circle cx="${n2(hx)}" cy="${n2(hy)}" r="15" fill="#F2C9A0" stroke="${INK606}" stroke-width="4"/>`; }).join("")
    + `<circle cx="0" cy="-160" r="52" fill="#F2C9A0" stroke="${INK606}" stroke-width="6"/><path d="M-52 -168 Q-40 -226 0 -222 Q44 -224 52 -166 Q20 -196 -52 -168Z" fill="#2B2147"/><circle cx="-18" cy="-158" r="6" fill="${INK606}"/><circle cx="18" cy="-158" r="6" fill="${INK606}"/><path d="M-14 -134 Q0 -124 14 -134" stroke="${INK606}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + `<rect x="-60" y="-120" width="24" height="90" rx="10" fill="#FF6F61" stroke="${INK606}" stroke-width="4"/></g>`; }
// a chip card: a picture on its own ground and a label under it (o.lit 0..1)
function thingCard606(t, pic, lab, col, o = {}) { const lit = clamp(o.lit || 0); o = { id: id606("tc"), ...o };
  return `<g filter="url(#drop)"><rect x="-190" y="-230" width="380" height="460" rx="30" fill="#FFF8EA" stroke="${lit > .5 ? P.sun : "#fff"}" stroke-width="${n2(6 + 8 * lit)}"/></g>`
    + `<clipPath id="${o.id}"><rect x="-176" y="-216" width="352" height="320" rx="22"/></clipPath><g clip-path="url(#${o.id})"><rect x="-176" y="-216" width="352" height="320" fill="${col}"/>${pic}</g>`
    + T(0, 172, lab, lab.length > 8 ? 46 : 52, INK606); }

/* ================================================================ side by side: the bowling lane ================================================================ */
const pin606 = (o = {}) => `<g transform="rotate(${n2(o.r || 0)})"><path d="M0 -150 C-22 -150 -26 -120 -16 -100 C-8 -86 -10 -78 -22 -60 C-40 -32 -36 -8 -22 0 H22 C36 -8 40 -32 22 -60 C10 -78 8 -86 16 -100 C26 -120 22 -150 0 -150Z" fill="#fff" stroke="${INK606}" stroke-width="5"/><path d="M-12 -96 H12 M-14 -86 H14" stroke="#E5484D" stroke-width="5"/></g>`;
const bowlBall606 = (r, rot) => `<g transform="rotate(${n2(rot)})"><circle r="${r}" fill="url(#e606Ball)" stroke="${INK606}" stroke-width="6"/>${[[-.25, -.35], [.1, -.42], [-.05, -.12]].map(([x, y]) => `<circle cx="${n2(r * x)}" cy="${n2(r * y)}" r="${n2(r * .1)}" fill="#0C1240"/>`).join("")}<ellipse cx="${n2(-r * .4)}" cy="${n2(r * .3)}" rx="${n2(r * .18)}" ry="${n2(r * .1)}" fill="#fff" opacity=".35"/></g>`;
const football606 = (r, rot) => `<g transform="rotate(${n2(rot)})"><circle r="${r}" fill="#fff" stroke="${INK606}" stroke-width="6"/><path d="M0 ${n2(-r * .3)} L${n2(r * .29)} ${n2(-r * .09)} L${n2(r * .18)} ${n2(r * .24)} L${n2(-r * .18)} ${n2(r * .24)} L${n2(-r * .29)} ${n2(-r * .09)}Z" fill="${INK606}"/>${[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + i * 1.2566; return `<path d="M${n2(r * .3 * Math.cos(a))} ${n2(r * .3 * Math.sin(a))} L${n2(r * .78 * Math.cos(a))} ${n2(r * .78 * Math.sin(a))}" stroke="${INK606}" stroke-width="4"/><circle cx="${n2(r * .92 * Math.cos(a))}" cy="${n2(r * .92 * Math.sin(a))}" r="${n2(r * .16)}" fill="${INK606}"/>`; }).join("")}</g>`;
// the two lanes (screen coordinates): the bowling ball above, the football below, the same speed (o.u 0..1 the roll; pins at the right)
function bowl606(t, o = {}) { const u = clamp(o.u || 0), X0 = 260, XP = 1420, ys = [520, 900], rr = [92, 80];
  let s = "";
  ys.forEach((y, li) => { s += `<rect x="0" y="${y + 4}" width="1920" height="60" fill="url(#e606Lane)"/><path d="M0 ${y + 4} H1920" stroke="#B07A4A" stroke-width="5"/>`;
    const hit = clamp((u - .62) / .38), x = lerp(X0, XP - 60, Math.min(1, u / .62)) + (li === 0 ? 260 : 60) * eo(hit), rot = x * 1.4;
    // the pins: four, standing; hit: the bowling ball scatters all four, the football knocks two over
    for (let k = 0; k < 4; k++) { const px = XP + 30 + k * 90, fall = li === 0 ? 1 : (k < 2 ? 1 : 0), fk = clamp((hit * 1.6 - k * .12)) * fall;
      s += TF(px + 120 * fk * (1 + k * .4), y - 10 - 160 * Math.sin(Math.PI * Math.min(1, fk)) * (li === 0 ? 1 : .3), .9, pin606({ r: 90 * fk * (k % 2 ? 1 : -1) * (li === 0 ? 1.2 : 1) })); }
    if (u > .02 && u < .62) s += [0, 1, 2].map((i) => `<path d="M${n2(x - rr[li] - 30 - i * 40)} ${y - rr[li] * (.4 + .3 * i)} h${-90 - 20 * i}" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`).join("");
    s += TF(x, y - rr[li], 1, li === 0 ? bowlBall606(rr[li], rot) : football606(rr[li], rot)); });
  return s; }

/* ================================================================ the answer: braking into the station ================================================================ */
// two trains braking from the same speed (screen): the packed one above, the empty one below; each stops at its own mark; the packed one's
// brake line (from where the brakes went on to where it stopped) is longer. o.u 0..1
function brake606(t, o = {}) { const u = clamp(o.u || 0), X0 = 300, ys = [540, 930], D = [980, 620], k = .55;
  let s = "";
  ys.forEach((y, i) => { const stop = Math.min(1, u * (i === 0 ? 1 : 1.25)), d = D[i] * (1 - (1 - stop) * (1 - stop)), x = X0 + d;
    s += `<rect x="0" y="${y}" width="1920" height="20" fill="#8E97A4"/><path d="M0 ${y} H1920" stroke="#E8EDF2" stroke-width="4"/>`;
    s += TF(x, y, k, train606(t, { cars: 2, pax: i === 0 ? 1 : 0, rot: d * 2, lines: stop < 1 ? .8 : 0 }));
    s += `<path d="M${X0} ${y + 46} H${n2(x)}" stroke="${i === 0 ? "#E5484D" : "#3A8DFF"}" stroke-width="12" stroke-linecap="round"/><circle cx="${X0}" cy="${y + 46}" r="12" fill="${INK606}"/>`; });
  return s; }

/* ================================================================ the card pictures ================================================================ */
function cardPic606(t, n) { const sky = `<rect x="-300" y="-300" width="600" height="600" fill="${["#E6F2FF", "#E6F2FF", "#FFF3DC", "#EAF6DC"][n]}"/>`;
  const tr = (x, y, k, pax) => TF(x, y, k, train606(t, { cars: 1, pax, rot: t * 300, lines: .7 })) + `<rect x="${x - 900 * k}" y="${y}" width="${1000 * k}" height="${10}" fill="#8E97A4"/>`;
  if (n === 1) return sky + tr(250, 90, .5, 1);
  if (n === 3) return sky + tr(250, 90, .5, 0);
  if (n === 2) return sky + tr(250, -20, .3, 1) + tr(250, 150, .3, 0) + TF(-170, 60, 1, `<circle r="46" fill="${P.sun}" stroke="${INK606}" stroke-width="6"/>` + T(0, 22, "=", 72, INK606));
  return sky + tr(260, -40, .34, 1) + tr(260, 170, .34, 0) + TF(140, -170, 1, `<circle r="66" fill="${P.sun}" stroke="${INK606}" stroke-width="8"/>` + T(0, 30, "?", 90, INK606)); }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("Only big things like trains have kinetic energy, not a little rolling marble."): "Only big things
// like trains" and "not a little rolling marble" struck through in red, the green rewrite under it ("All moving objects have kinetic
// energy, even a marble.", two rows); lines 1 and 3 correct. Line 3 moves down when the rewrite opens under line 2.
const NTS606 = 46, NX606 = -650;
function easelM606(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK606, z = NTS606) => `<text x="${n2(x)}" y="${y}" font-family="${FAM606}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#E36A12"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0, X = (str) => NX606 + tw(str, NTS606, 700, FAM606);
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX606, y1 + 62, "A moving object has") + row(NX606, y1 + 120, "kinetic energy.");
  // line 2, three rows: "Only big things like trains have" / "kinetic energy, not a little" / "rolling marble."
  const y2 = y1 + 164, r1a = "Only big things like trains", r1b = " have", r2a = "kinetic energy, ", r2b = "not a little", r3 = "rolling marble.";
  const gone = st > .5 ? "#8E86A8" : INK606;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 208 + g) + num(2, y2 + 44)
    + row(NX606, y2 + 60, r1a, gone) + row(X(r1a), y2 + 60, r1b, gone) + row(NX606, y2 + 118, r2a, gone) + row(X(r2a), y2 + 118, r2b, gone) + row(NX606, y2 + 176, r3, gone);
  /* fix pass 12 Dec (audit: "have kinetic energy," was left unstruck): the red line runs through the whole old sentence, row by row */
  if (st > .02) { const u1 = clamp(st * 3), u2 = clamp(st * 3 - 1), u3 = clamp(st * 3 - 2), xa = X(r1a + r1b), xb0 = NX606, xb1 = X(r2a + r2b), xc = X("rolling marble");
    s += `<path d="M${NX606 - 8} ${y2 + 44} H${n2(NX606 - 8 + (xa - NX606 + 16) * u1)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
      + (u2 > .02 ? `<path d="M${n2(xb0 - 8)} ${y2 + 102} H${n2(xb0 - 8 + (xb1 - xb0 + 16) * u2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : "")
      + (u3 > .02 ? `<path d="M${NX606 - 8} ${y2 + 160} H${n2(NX606 - 8 + (xc - NX606 + 16) * u3)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "All moving objects have kinetic", f2 = "energy, even a marble.", fz = 42, w = tw(f1, fz, 700, FAM606), cid = id606("mfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX606 - 40}" y="${y2 + 194}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX606 - 40}" y="${y2 + 252}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX606 + 4} ${y2 + 212} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX606 + 40}" y="${y2 + 242}" font-family="${FAM606}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX606 + 40}" y="${y2 + 300}" font-family="${FAM606}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  const y3 = y2 + 222 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX606, y3 + 60, "A faster train has more") + row(NX606, y3 + 118, "kinetic energy.");
  // the doodles (right column): 1 a train on a track; 2 a tiny marble rolling (and a big train); 3 a train with speed lines
  const bx = 520;
  s += `<g transform="translate(${bx} ${y1 + 110})">` + TF(110, 0, .2, train606(t, { cars: 1, pax: .4 })) + `<path d="M-90 2 H130" stroke="#8E97A4" stroke-width="6"/></g>`;
  const mr = ((t * 60) % 120) - 60;
  s += `<g transform="translate(${bx} ${y2 + 150})"><path d="M-110 20 H130" stroke="#8E97A4" stroke-width="5"/>` + TF(mr, 4, 1, `<circle r="16" fill="#3A8DFF" stroke="${INK606}" stroke-width="4"/><circle cx="-5" cy="-5" r="4" fill="#fff"/>`, mr * 3) + `<path d="M${n2(mr - 26)} -2 h-30 M${n2(mr - 26)} 10 h-20" stroke="#8E97A4" stroke-width="4" stroke-linecap="round"/></g>`;
  s += `<g transform="translate(${bx} ${y3 + 110})">` + TF(110, 0, .2, train606(t, { cars: 1, pax: .4, lines: 1 })) + `<path d="M-90 2 H130" stroke="#8E97A4" stroke-width="6"/></g>`;
  const Hh = 848 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK606}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE2CC"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#E36A12", { a: "start", ls: 5 }) + s; }
