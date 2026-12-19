// ep12art.js: P4 EP12 Explained "Hypothesis and Fair Test: Does Squashing Plasticine Change Its Mass?" (30 Nov 2026): the code art of the
// episode (no new paintings). Loaded after ep11art.js (it reuses EP10's electronic balance ebalE10 / EB, redTrace, TRACE_RED). Everything
// is a plain object drawn in code (no faces, no voices; no particles: P4 does not show them):
//   ballP      a ball of green plasticine sitting on y = 0 (radius o.r), a few finger dents, its shine
//   pancakeP   the SAME plasticine squashed flat, seen a little from above: R = 2.26 r and thickness .26 r, so its volume (pi R^2 h) equals the
//              ball's (4/3 pi r^3): the same amount of plasticine. o.bite: a bite-sized piece pinched off the rim (about a tenth: 45 g of 50 g)
//   pieceP     the pinched-off piece (a small lump), so the missing piece is visible
//   squashP    the ball part-way to a pancake (f 0..1): a squashed blob with the same volume (W^2 * H / 2 = r^3), side view
//   pinP       a wooden rolling pin (side view: the barrel and two handles); pinEnd: the same pin seen end-on (the ride)
//   cubeP      a 3 cm cube, plasticine (green) or wood (light pine), the SAME size; o.trace (red outline), o.dims ("3 cm", plain lines)
//   planBoard  the scientist's plan: a board with three boxes, 1 HYPOTHESIS, 2 FAIR TEST, 3 RESULT (o.show, o.lit; o.pics)
//   cardPic12  the three card pictures (1 THE SAME, 2 MORE, 3 LESS): the pancake on a small balance reading "? g", and a sign (=, up, down)
//   easelE12   Basil's MY NOTES easel (two ruled lines, a small drawing each; o.lit, o.strike (red through "a wild guess"), o.fix (the green
//              rewrite under it, two lines))
//   rideWorld12 / rideBlob / rideTopY: the ride set (screen units): the plasticine as one big blob on the desk top, flattening (f 0..1)
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<radialGradient id="e12Pl" cx=".36" cy=".3" r=".85"><stop offset="0" stop-color="#C8F08E"/><stop offset=".5" stop-color="#7DCB3C"/><stop offset="1" stop-color="#3F8E1E"/></radialGradient>`
  + `<linearGradient id="e12PlTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B9EB7A"/><stop offset="1" stop-color="#6DBB33"/></linearGradient>`
  + `<linearGradient id="e12PlSide" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CAA2A"/><stop offset="1" stop-color="#3A7F1A"/></linearGradient>`
  + `<linearGradient id="e12Wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DDB0"/><stop offset="1" stop-color="#D9B077"/></linearGradient>`
  + `<linearGradient id="e12Pin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3CF92"/><stop offset=".55" stop-color="#D9A35C"/><stop offset="1" stop-color="#A8743A"/></linearGradient>`
  + `<linearGradient id="e12Desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9D3AE"/><stop offset="1" stop-color="#C9A570"/></linearGradient>`)(window.XDEFSE4C);
const PLINK = "#2F6A14";

/* ---------------------------------------------------------------- the plasticine ---------------------------------------------------------------- */
// a ball of plasticine sitting on y = 0 (it sags a very little where it sits); finger dents; o.r (default 70)
function ballP(t, o = {}) { const r = o.r || 70, rx = r * 1.03, ry = r * .97;
  return `<ellipse cx="0" cy="3" rx="${n2(r * .9)}" ry="${n2(r * .13)}" fill="#2B2147" opacity=".22"/>`
    + `<ellipse cx="0" cy="${n2(-ry)}" rx="${n2(rx)}" ry="${n2(ry)}" fill="url(#e12Pl)" stroke="${PLINK}" stroke-width="${n2(Math.max(4, r * .07))}"/>`
    + [[-.35, -1.25, .22], [.3, -1.45, .18], [.1, -.7, .2]].map(([x, y, s]) => `<path d="M${n2(r * x - r * s)} ${n2(r * y)} q${n2(r * s)} ${n2(r * s * .55)} ${n2(r * s * 2)} 0" stroke="${PLINK}" stroke-width="${n2(Math.max(2.5, r * .035))}" fill="none" opacity=".45" stroke-linecap="round"/>`).join("")
    + `<ellipse cx="${n2(-r * .38)}" cy="${n2(-ry * 1.42)}" rx="${n2(r * .26)}" ry="${n2(r * .14)}" fill="#fff" opacity=".45" transform="rotate(-25 ${n2(-r * .38)} ${n2(-ry * 1.42)})"/>`; }
// the same plasticine squashed flat (a pancake), seen a little from above: radius R = 2.26 r, thickness h = .26 r (the same volume as the
// ball of radius r). o.bite: a bite-sized piece missing from the front-right rim (o.biteTrace 0..1: a red trace round the gap)
const PAN = { R: 2.26, h: .26, sq: .3 };
function pancakeP(t, o = {}) { const r = o.r || 70, R = PAN.R * r, h = PAN.h * r, ry = R * PAN.sq, sw = Math.max(4, r * .07), id = "pk" + (o.id || "0");
  const bx = R * .78, by = -h + ry * .55, br = R * .34;   // the bite: a circle cutting into the rim at the front right
  let body = `<path d="M${n2(-R)} ${n2(-h)} V0 A${n2(R)} ${n2(ry)} 0 0 0 ${n2(R)} 0 V${n2(-h)}Z" fill="url(#e12PlSide)" stroke="${PLINK}" stroke-width="${n2(sw)}" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="${n2(-h)}" rx="${n2(R)}" ry="${n2(ry)}" fill="url(#e12PlTop)" stroke="${PLINK}" stroke-width="${n2(sw)}"/>`
    + [[-.45, -.1, .2], [.1, .25, .16], [.35, -.3, .14], [-.1, -.45, .12]].map(([x, y, s]) => `<path d="M${n2(R * x - R * s / 2)} ${n2(-h + ry * y)} q${n2(R * s / 2)} ${n2(ry * .18)} ${n2(R * s)} 0" stroke="${PLINK}" stroke-width="${n2(sw * .5)}" fill="none" opacity=".4" stroke-linecap="round"/>`).join("")
    + `<ellipse cx="${n2(-R * .42)}" cy="${n2(-h - ry * .45)}" rx="${n2(R * .2)}" ry="${n2(ry * .16)}" fill="#fff" opacity=".4"/>`;
  const shadow = `<ellipse cx="0" cy="${n2(6)}" rx="${n2(R * 1.02)}" ry="${n2(ry * .9)}" fill="#2B2147" opacity=".18"/>`; let s = "";
  body = shadow + body;
  if (o.bite) { s += `<defs><mask id="${id}"><rect x="${n2(-R - 50)}" y="${n2(-h - ry - 50)}" width="${n2(2 * R + 100)}" height="${n2(2 * ry + h + 100)}" fill="#fff"/><circle cx="${n2(bx)}" cy="${n2(by)}" r="${n2(br)}" fill="#000"/></mask></defs>`
      + `<g mask="url(#${id})">${body}</g>`
      // the torn edge of the gap (the plasticine's side seen inside the bite) and its outline
      + `<path d="M${n2(bx - br * .97)} ${n2(by - br * .24)} A${n2(br)} ${n2(br)} 0 0 0 ${n2(bx - br * .5)} ${n2(by + br * .86)}" stroke="${PLINK}" stroke-width="${n2(sw)}" fill="none" stroke-linecap="round"/>`;
    if (o.biteTrace) s += redTrace(`M${n2(bx - br - 10)} ${n2(by)} a${n2(br + 10)} ${n2(br + 10)} 0 1 0 ${n2(2 * br + 20)} 0 a${n2(br + 10)} ${n2(br + 10)} 0 1 0 ${n2(-2 * br - 20)} 0`, o.biteTrace, 10, o.k || 1); }
  else s += body;
  if (o.trace) s += redTrace(`M${n2(-R - 10)} ${n2(-h)} V4 A${n2(R + 10)} ${n2(ry + 10)} 0 0 0 ${n2(R + 10)} 4 V${n2(-h)} A${n2(R + 10)} ${n2(ry + 10)} 0 0 0 ${n2(-R - 10)} ${n2(-h)}Z`, o.trace, 10, o.k || 1);
  return s; }
// the pinched-off piece (a small lump about a tenth of the plasticine), sitting on y = 0
function pieceP(k = 1, o = {}) { return TF(0, 0, k, `<ellipse cx="0" cy="3" rx="40" ry="7" fill="#2B2147" opacity=".2"/><path d="M-38 0 Q-44 -34 -14 -44 Q12 -52 30 -34 Q46 -16 36 0Z" fill="url(#e12Pl)" stroke="${PLINK}" stroke-width="5" stroke-linejoin="round"/><path d="M-16 -30 q10 6 20 0" stroke="${PLINK}" stroke-width="3" fill="none" opacity=".45"/>`
  + (o.trace ? redTrace(`M-52 -22 a54 36 0 1 0 108 0 a54 36 0 1 0 -108 0`, o.trace, 9, o.k || k) : "")); }
// the ball part-way to a pancake (f 0..1), side view: a squashed blob of the SAME volume (an ellipsoid W x H/2 x W: W^2 H / 2 = r^3)
function squashP(t, f, o = {}) { const r = o.r || 70; f = clamp(f); if (f <= .001) return ballP(t, o); if (f >= .999) return pancakeP(t, o);
  const W = lerp(r * 1.0, PAN.R * r, eo(f)), Hh = 2 * r * r * r / (W * W), sw = Math.max(4, r * .07);
  const flat = OP(1 - clamp((f - .8) / .2), `<ellipse cx="0" cy="3" rx="${n2(W * .95)}" ry="${n2(r * .12)}" fill="#2B2147" opacity=".2"/><path d="M${n2(-W)} 0 C${n2(-W)} ${n2(-Hh * 1.05)} ${n2(-W * .45)} ${n2(-Hh * 1.02)} 0 ${n2(-Hh)} C${n2(W * .45)} ${n2(-Hh * 1.02)} ${n2(W)} ${n2(-Hh * 1.05)} ${n2(W)} 0Z" fill="url(#e12Pl)" stroke="${PLINK}" stroke-width="${n2(sw)}" stroke-linejoin="round"/>`
    + `<ellipse cx="${n2(-W * .35)}" cy="${n2(-Hh * .72)}" rx="${n2(W * .18)}" ry="${n2(Math.max(4, Hh * .1))}" fill="#fff" opacity=".4"/>`);
  return flat + (f > .8 ? OP(clamp((f - .8) / .2), pancakeP(t, o)) : ""); }

/* ---------------------------------------------------------------- the rolling pin ---------------------------------------------------------------- */
// side view (origin the middle of the barrel): the barrel 520 long, 88 thick, a handle each end; o.rot spins its grain lines
function pinP(k = 1, o = {}) { const sp = ((o.rot || 0) % 60 + 60) % 60;
  let g = `<rect x="-380" y="-20" width="120" height="40" rx="20" fill="url(#e12Pin)" stroke="${P.ink}" stroke-width="6"/><rect x="260" y="-20" width="120" height="40" rx="20" fill="url(#e12Pin)" stroke="${P.ink}" stroke-width="6"/>`
    + `<rect x="-270" y="-44" width="540" height="88" rx="22" fill="url(#e12Pin)" stroke="${P.ink}" stroke-width="7"/>`;
  for (let x = -250 + sp; x < 260; x += 60) g += `<path d="M${n2(x)} -36 q10 36 0 72" stroke="#A8743A" stroke-width="3" fill="none" opacity=".5"/>`;
  return TF(0, 0, k, g + `<rect x="-256" y="-36" width="512" height="14" rx="7" fill="#fff" opacity=".3"/>`); }
// end-on (origin the centre): the barrel's round end, its growth rings, the handle's stub in the middle (o.rot turns the rings' mark)
function pinEnd(R, o = {}) { const a = (o.rot || 0) * Math.PI / 180;
  return `<circle r="${R}" fill="url(#e12Pin)" stroke="${P.ink}" stroke-width="10"/>` + [.78, .55, .32].map((q) => `<circle r="${n2(R * q)}" fill="none" stroke="#A8743A" stroke-width="5" opacity=".5"/>`).join("")
    + `<path d="M${n2(Math.cos(a) * R * .4)} ${n2(Math.sin(a) * R * .4)} L${n2(Math.cos(a) * R * .9)} ${n2(Math.sin(a) * R * .9)}" stroke="#8A5A2A" stroke-width="7" opacity=".6" stroke-linecap="round"/>`
    + `<circle r="${n2(R * .2)}" fill="#E8BC7A" stroke="${P.ink}" stroke-width="7"/>`; }

// the ride's rolling pin, seen end-on at an angle (origin: the centre of its near end; R its radius): the barrel runs back into the picture
// (up and to the right, a little smaller far away), its round near end with growth rings, and the near handle sticking out towards us
function pinPersp(R, o = {}) { const a = (o.rot || 0) * Math.PI / 180, bx = R * 1.5, by = -R * 1.0, kb = .8, rx = R * .62;
  return `<ellipse cx="${n2(bx)}" cy="${n2(by)}" rx="${n2(rx * kb)}" ry="${n2(R * kb)}" fill="#C98B47" stroke="${P.ink}" stroke-width="9"/>`
    + `<path d="M0 ${n2(-R)} L${n2(bx)} ${n2(by - R * kb)} L${n2(bx)} ${n2(by + R * kb)} L0 ${n2(R)}Z" fill="url(#e12Pin)" stroke="${P.ink}" stroke-width="9" stroke-linejoin="round"/>`
    + [.25, .5, .75].map((q) => `<path d="M${n2(bx * q)} ${n2(-R + (by - R * kb + R) * q)} q${n2(-rx * .3)} ${n2(R * (1 - .2 * q))} 0 ${n2(2 * R * (1 - .2 * q * (1 - kb) * 5) * (1 - (1 - kb) * q))}" stroke="#A8743A" stroke-width="4" fill="none" opacity=".45"/>`).join("")
    + `<path d="M${n2(R * .2)} ${n2(-R * .78)} L${n2(bx * .9)} ${n2(by - R * kb * .8)}" stroke="#fff" stroke-width="10" opacity=".35" stroke-linecap="round"/>`
    + `<ellipse rx="${n2(rx)}" ry="${R}" fill="url(#e12Pin)" stroke="${P.ink}" stroke-width="10"/>` + [.7, .42].map((q) => `<ellipse rx="${n2(rx * q)}" ry="${n2(R * q)}" fill="none" stroke="#A8743A" stroke-width="5" opacity=".5"/>`).join("")
    + `<path d="M${n2(Math.cos(a) * rx * .2)} ${n2(Math.sin(a) * R * .2)} L${n2(Math.cos(a) * rx * .85)} ${n2(Math.sin(a) * R * .85)}" stroke="#8A5A2A" stroke-width="6" opacity=".5" stroke-linecap="round"/>`
    + `<path d="M0 0 L${n2(-R * .75)} ${n2(R * .55)}" stroke="${P.ink}" stroke-width="${n2(R * .36 + 12)}" stroke-linecap="round"/><path d="M0 0 L${n2(-R * .75)} ${n2(R * .55)}" stroke="#E8BC7A" stroke-width="${n2(R * .36)}" stroke-linecap="round"/>`
    + `<ellipse cx="${n2(-R * .78)}" cy="${n2(R * .57)}" rx="${n2(R * .16)}" ry="${n2(R * .22)}" fill="#D9A35C" stroke="${P.ink}" stroke-width="7"/>`; }

/* ---------------------------------------------------------------- the two cubes ---------------------------------------------------------------- */
// a 3 cm cube (origin: the bottom middle of its front face; the front face 200 x 200, depth 80): plasticine (green) or wood (light pine);
// o.trace 0..1 (a red line round its outline); o.dims ("3 cm" on the front edges, plain lines, no arrowheads)
function cubeP(k = 1, o = {}) { const s = 200, d = 80, x0 = -s / 2, wood = !!o.wood, f = wood ? ["#F6DDB0", "#EBCB92", "#D6AE6E"] : ["#86D046", "#A6E06A", "#5CA82A"], ed = wood ? "#7A5527" : PLINK;
  let g = `<ellipse cx="${d / 2}" cy="4" rx="${s * .72}" ry="14" fill="#2B2147" opacity=".18"/>`
    + `<path d="M${x0} 0 V${-s} H${x0 + s} V0Z" fill="${f[0]}" stroke="${ed}" stroke-width="7" stroke-linejoin="round"/><path d="M${x0} ${-s} L${x0 + d} ${-s - d} H${x0 + s + d} L${x0 + s} ${-s}Z" fill="${f[1]}" stroke="${ed}" stroke-width="7" stroke-linejoin="round"/><path d="M${x0 + s} 0 V${-s} L${x0 + s + d} ${-s - d} V${-d}Z" fill="${f[2]}" stroke="${ed}" stroke-width="7" stroke-linejoin="round"/>`;
  if (wood) g += [40, 85, 130, 170].map((y) => `<path d="M${x0 + 10} ${-y} q${s / 3} -10 ${s / 1.6} 2 t${s / 3} -4" stroke="#B8894C" stroke-width="3.5" fill="none" opacity=".6"/>`).join("") + `<ellipse cx="${x0 + 140}" cy="-60" rx="12" ry="7" fill="none" stroke="#B8894C" stroke-width="3" opacity=".7"/>`;
  else g += [[x0 + 50, -150], [x0 + 120, -70]].map(([x, y]) => `<path d="M${x} ${y} q16 10 32 0" stroke="${PLINK}" stroke-width="4" fill="none" opacity=".45"/>`).join("");
  if (o.trace) g += redTrace(`M${x0 - 12} 10 V${-s - 6} L${x0 + d - 4} ${-s - d - 12} H${x0 + s + d + 12} V${-d + 6} L${x0 + s + 8} 10Z`, o.trace, 10, (o.k || 1) * k);
  if (o.dims) { const dl = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${P.ink}" stroke-width="5"/>`;
    g += OP(o.dims, dl(x0, 30, x0 + s, 30) + dl(x0, 18, x0, 42) + dl(x0 + s, 18, x0 + s, 42) + T(0, 86, "3 cm", 44, P.ink) + dl(x0 - 30, 0, x0 - 30, -s) + dl(x0 - 42, 0, x0 - 18, 0) + dl(x0 - 42, -s, x0 - 18, -s) + T(x0 - 100, -s / 2 + 15, "3 cm", 44, P.ink)); }
  return TF(0, 0, k, g); }

/* ---------------------------------------------------------------- the plan board ---------------------------------------------------------------- */
// origin = the board's centre (1560 x 820). Three boxes (420 x 540) at x -500, 0, 500: a number, a title (o.show[i] 0..1), a small picture
// (o.pics); o.lit[i] 0..1 (a sun-yellow glow round the box). The titles are the book's: HYPOTHESIS · FAIR TEST · RESULT.
const PLAN = [["HYPOTHESIS", "#C2410C"], ["FAIR TEST", "#1F5FD0"], ["RESULT", "#1F8A4C"]], PBX = [-500, 0, 500];
function planPic(t, i) {
  if (i === 0) return `<path d="M-120 40 Q-150 -20 -100 -50 Q-90 -110 -20 -100 Q30 -140 80 -95 Q140 -90 130 -30 Q160 30 100 50 Q60 90 0 60 Q-60 90 -120 40Z" fill="#FFF6E8" stroke="${P.ink}" stroke-width="6"/>`
      + `<circle cx="-60" cy="110" r="16" fill="#FFF6E8" stroke="${P.ink}" stroke-width="5"/><circle cx="-90" cy="150" r="10" fill="#FFF6E8" stroke="${P.ink}" stroke-width="4"/>`
      + TF(-40, 20, .55, ballP(t, { r: 70 })) + T(40, 0, "?", 90, "#C2410C");
  if (i === 1) return TF(-110, 60, .62, ballP(t, { r: 70 })) + `<path d="M-50 10 H20 M4 -6 L20 10 L4 26" stroke="${P.ink}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + TF(110, 62, .36, pancakeP(t, { r: 70 }));
  return TF(0, 110, .42, ebalE10(t, { read: "50" })); }
function planBoard(t, o = {}) { const show = o.show || [0, 0, 0], lit = o.lit || [0, 0, 0], only = o.only;
  let s = only === undefined ? `<g filter="url(#drop)"><rect x="-780" y="-410" width="1560" height="820" rx="30" fill="#FFFDF6" stroke="#8A5A36" stroke-width="18"/></g>` + T(0, -335, "PLAN A FAIR TEST", 54, P.ink, { ls: 4 }) : "";
  PBX.forEach((x, i) => { if (only !== undefined && only !== i) return; const [title, col] = PLAN[i];
    if (lit[i] > .02) s += `<rect x="${x - 228}" y="-288" width="456" height="676" rx="34" fill="none" stroke="${P.sun}" stroke-width="${n2(18 * lit[i])}" opacity="${n2(Math.min(1, lit[i]))}"/>`;
    s += `<rect x="${x - 210}" y="-270" width="420" height="640" rx="26" fill="${lit[i] > .5 ? "#FFF4C8" : "#F4F1EA"}" stroke="${col}" stroke-width="8"/>`
      + `<circle cx="${x}" cy="-200" r="44" fill="${col}"/>` + T(x, -182, String(i + 1), 56, "#fff")
      + (show[i] > .02 ? OP(show[i], T(x, -100, title, title.length > 9 ? 50 : 56, col, { ls: 2 })) : T(x, -90, "?", 70, "#B8B0A0"))
      + (show[i] > .02 ? OP(show[i], TF(x, 120, 1, planPic(t, i))) : ""); });
  return s; }

/* ---------------------------------------------------------------- the card pictures (centre 0, 0; about 400 x 300) ---------------------------------------------------------------- */
// the pancake on a small balance reading "? g" at the left, a big sign at the right: 1 "=" (THE SAME), 2 an up arrow (MORE), 3 a down arrow (LESS)
function cardPic12(t, n) { const col = ["#1F5FD0", "#E36A12", "#6B3FD0"][n - 1];
  const sign = n === 1 ? `<path d="M-46 -22 H46 M-46 22 H46" stroke="${col}" stroke-width="22" stroke-linecap="round"/>`
    : n === 2 ? `<path d="M0 70 V-50 M-46 -6 L0 -60 L46 -6" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    : `<path d="M0 -70 V50 M-46 6 L0 60 L46 6" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return TF(-70, 120, .5, ebalE10(t, { read: "?", on: pancakeP(t, { r: 70 }) })) + TF(130, 0, 1, sign); }

/* ---------------------------------------------------------------- Basil's MY NOTES easel ---------------------------------------------------------------- */
// origin = between the easel's feet on the floor (EP11's easel, Basil's notes). Two ruled lines in his hand, each with a small drawing: a
// big question mark · the ball and the pancake, one arrow. Line 1 is the mistake: "a wild guess". o.lit [2] (the line he reads glows),
// o.strike 0..1 (a red line through "a wild guess" only), o.fix 0..1 (the green rewrite written UNDER it on two lines, wiping in as if by hand)
const NOTES12 = [["A hypothesis is ", "a wild guess", "."], ["In a fair test, change only one variable.", "", ""]], NOTE_FIX12 = ["what you think will happen,", "based on what you already know."];
const NTS12 = 44, NX12 = -590, NY12 = -640, NDY12 = 300;
function easelE12(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0), fam = "Atkinson Hyperlegible"; let s = "";
  NOTES12.forEach(([a, b, c], i) => { const y = NY12 + i * NDY12, wa = tw(a, NTS12, 700, fam), wb = tw(b, NTS12, 700, fam);
    if (lit[i] > .02) s += `<rect x="-672" y="${y - 58}" width="1236" height="100" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>`;
    s += `<path d="M-650 ${y + 44} H560" stroke="#D9C9A8" stroke-width="3"/><circle cx="-636" cy="${y - 12}" r="30" fill="${P.basil}"/>` + T(-636, y + 3, String(i + 1), 40, "#fff")
      + `<text x="${NX12}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS12}" fill="${P.ink}">${esc(a)}</text>`;
    if (b) { const bx = NX12 + wa; s += `<text x="${n2(bx)}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS12}" fill="${st > .5 ? "#8E86A8" : P.ink}">${esc(b)}</text>`
        + `<text x="${n2(bx + wb + 2)}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS12}" fill="${P.ink}">${esc(c)}</text>`;
      if (st > .02) s += `<path d="M${n2(bx - 6)} ${y - 12} H${n2(bx - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
      if (fx > .02) { const fsz = NTS12, w0 = tw(NOTE_FIX12[0], fsz, 700, fam), w1 = tw(NOTE_FIX12[1], fsz, 700, fam), tot = w0 + w1, u = fx * (tot + 60);
        s += `<defs><clipPath id="nfx12a"><rect x="${NX12 - 20}" y="${y + 50}" width="${n2(Math.min(u, w0 + 30))}" height="80"/></clipPath><clipPath id="nfx12b"><rect x="${NX12 - 20}" y="${y + 120}" width="${n2(Math.max(0, u - w0 - 30))}" height="80"/></clipPath></defs>`
          + `<g clip-path="url(#nfx12a)"><text x="${NX12}" y="${y + 104}" font-family="${fam}" font-weight="700" font-size="${fsz}" fill="#1F8A4C">${esc(NOTE_FIX12[0])}</text></g>`
          + `<g clip-path="url(#nfx12b)"><text x="${NX12}" y="${y + 172}" font-family="${fam}" font-weight="700" font-size="${fsz}" fill="#1F8A4C">${esc(NOTE_FIX12[1])}</text><path d="M${NX12 - 4} ${y + 186} q${n2(w1 / 2)} 8 ${n2(w1 + 8)} 0" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; } }
    // the small drawings: a big question mark · the ball, one arrow, the pancake
    if (i === 0) s += T(640, y + 30, "?", 110, "#C2410C");
    else s += TF(560, y + 36, .3, ballP(t, { r: 70 })) + `<path d="M600 ${y + 10} H640 M630 ${y} L641 ${y + 10} L630 ${y + 20}" stroke="${P.ink}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + TF(700, y + 36, .2, pancakeP(t, { r: 70 })); });
  return `<ellipse cx="0" cy="2" rx="470" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-280 -740 L-440 0 M280 -740 L440 0 M0 -760 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-470" y="-196" width="940" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-710" y="-820" width="1420" height="630" rx="18" fill="#FFFDF6"/></g><rect x="-710" y="-820" width="1420" height="100" rx="18" fill="#D5F7F2"/><circle cx="-650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-650, -746, "MY NOTES", 58, "#0F766E", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the ride set (screen units) ---------------------------------------------------------------- */
// The plasticine is one big blob on the desk top (the desk's surface from y RDK down; the void deck far behind, blurred). Its side profile at
// squash f (0 ball .. 1 pancake): half-width W, height Hh with W^2 Hh / 2 = RB^3 (the same volume all through). rideTopY(f, x) = the top
// surface's y at screen x (where a rider stands). The rolling pin (end-on) presses the middle.
const RB = 330, RDK = 930, RCX = 960;
const rideW = (f) => lerp(RB, PAN.R * RB * .92, eo(clamp(f))), rideH = (f) => 2 * RB * RB * RB / (rideW(f) * rideW(f));
const rideTopY = (f, x) => { const W = rideW(f), Hh = rideH(f), u = clamp(Math.abs(x - RCX) / W, 0, .999); return RDK - Hh / 2 - (Hh / 2) * Math.sqrt(1 - u * u); };
function rideBlob(t, f, o = {}) { const W = rideW(f), Hh = rideH(f), cy = RDK - Hh / 2;
  // a squashed blob (an ellipse sitting on the desk), finger dents, the shine; the dent the pin presses (o.dent: x, depth)
  let s = `<ellipse cx="${RCX}" cy="${RDK + 8}" rx="${n2(W * 1.02)}" ry="26" fill="#2B2147" opacity=".22"/>`
    + `<ellipse cx="${RCX}" cy="${n2(cy)}" rx="${n2(W)}" ry="${n2(Hh / 2)}" fill="url(#e12Pl)" stroke="${PLINK}" stroke-width="12"/>`
    + `<ellipse cx="${n2(RCX - W * .4)}" cy="${n2(cy - Hh * .3)}" rx="${n2(W * .2)}" ry="${n2(Math.max(10, Hh * .08))}" fill="#fff" opacity=".35"/>`;
  for (let i = 0; i < 9; i++) { const u = -0.8 + i * .2, x = RCX + u * W, y = rideTopY(f, x) + 30 + 30 * hash(i, 2) * Math.min(1, Hh / 300), w = 40 + 30 * hash(i, 5);
    if (Math.abs(u) < .9) s += `<path d="M${n2(x - w / 2)} ${n2(y)} q${n2(w / 2)} 12 ${n2(w)} 0" stroke="${PLINK}" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round"/>`; }
  if (o.streak) for (let i = 0; i < 8; i++) { const sgn = i % 2 ? 1 : -1, ph = ((t * 1.6 + hash(i, 3)) % 1), x = RCX + sgn * W * (.2 + .7 * ph), y = rideTopY(f, x) + 40 + 40 * hash(i, 7);
    s += OP(o.streak * (1 - ph), `<path d="M${n2(x - sgn * 70)} ${n2(y)} H${n2(x)}" stroke="#E8FFD0" stroke-width="8" stroke-linecap="round"/>`); }
  return s; }
// the world behind the blob: the void deck huge and blurred, the desk's top (wood) from RDK down
function rideWorld12(t, o = {}) { return stageBG("vd3", o.wp || [700, 380], o.z || 3.0, [960, 420], { blur: 8 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".2"/>`
  + `<rect x="-200" y="${RDK - 10}" width="2320" height="400" fill="url(#e12Desk)"/><path d="M-200 ${RDK - 10} H2120" stroke="#A3865A" stroke-width="6"/>`
  + [0, 1, 2].map((i) => `<path d="M-200 ${RDK + 50 + i * 45} H2120" stroke="#B89466" stroke-width="3" opacity=".5"/>`).join(""); }
