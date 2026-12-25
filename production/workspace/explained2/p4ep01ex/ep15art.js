// ep15art.js: P4 EP15 Explained "How Are Shadows Formed? Light Travels in Straight Lines" (30 Nov 2026): the code art of the episode (no
// new paintings). Loaded after ep14art.js (it reuses torchP, mirrorP, nightBG, e13Warm from ep13art.js, rayP and beamP from ep14art.js,
// redTrace / TRACE_RED from kit/stage.js). Every object is a plain thing drawn in code, true to life at P4 level (no faces, no voices).
// The science (the syllabus 2023, P4 Light): light travels in straight lines (every ray a ruler-straight red line from the torch, its
// arrowheads the way the light goes); a shadow forms BEHIND the object, on the side away from the light, where the light cannot reach;
// the shadow has the outline of the side of the object facing the light (no sizes compared); an object that blocks all the light makes a
// dark shadow, one that lets some through (tracing paper) a faint shadow, clear glass a very faint shadow; light comes out of a straight
// tube, none out of a bent one. No umbra / penumbra, refraction or absorption.
//   litWall    the void deck wall at night, lit by a torch (a warm spot); o.shadow: shadow shapes drawn inside the spot (soft-edged)
//   shBird / shBunny / shLizard / shPaw   paw shadow shapes (a flapping bird, a bunny, Basil's "dragon" that is just a lizard, a paw)
//   pawP       Momo's paw (orange fur, pink pads; the forearm down), PAW_D its outline (the trace and the paw shadow use the same outline)
//   boardP     an object on a little wooden stand: "wood" (a wooden board), "paper" (tracing paper in a wire frame), "glass" (clear glass)
//   sideRig    the side view: a torch, an object, a screen turned towards the light; straight red rays; the shadow on the screen where the
//              rays cannot reach (its darkness by the object: dark / faint / very faint); o.trace: the shadow's edge traced in red
//   frontShadow  a front view: an object in front of a lit wall, its shadow on the wall just behind it (light from the front left)
//   tubeP      a cardboard tube: "straight" or "bent" (a right-angle bend), a torch at its open end; o.on, o.out (light out of the far end)
//   easelE15   Basil's MY NOTES easel (line 1 "Light travels in straight lines." + a torch with straight rays; line 2 "A shadow forms / on the
//              same side as the torch." + a torch, a paw and the shadow drawn on the torch's side; o.strike: the second row struck through in
//              red, o.fix: "behind the object, away from the torch." written under it in green and the little shadow slides to the far side)
//   cardPic15  the three card pictures: 1 A WOODEN BOARD, 2 TRACING PAPER, 3 CLEAR GLASS
let _e15 = 0; const e15id = (p) => p + (++_e15);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<radialGradient id="e15Spot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6D2"/><stop offset=".6" stop-color="#FCE6A6"/><stop offset=".85" stop-color="#E7BD6C" stop-opacity=".8"/><stop offset="1" stop-color="#E7BD6C" stop-opacity="0"/></radialGradient>`
  + `<linearGradient id="e15Wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C2250"/><stop offset="1" stop-color="#2B3368"/></linearGradient>`
  + `<linearGradient id="e15Wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9773E"/><stop offset=".5" stop-color="#D99A5A"/><stop offset="1" stop-color="#A9672F"/></linearGradient>`
  + `<linearGradient id="e15Tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B98A52"/><stop offset=".4" stop-color="#E4BA80"/><stop offset="1" stop-color="#8E6232"/></linearGradient>`
  + `<linearGradient id="e15Scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF8DE"/><stop offset="1" stop-color="#F5DC9C"/></linearGradient>`
  + `<radialGradient id="e15Fur" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#FFC07E"/><stop offset="1" stop-color="#EE8E43"/></radialGradient>`)(window.XDEFSE4C);
const SHC = "#221D45";   // the shadow on a lit wall (a deep blue-grey, never pure black)

/* ---------------------------------------------------------------- the lit wall ---------------------------------------------------------------- */
// the void deck wall at night (tiles, a floor at o.floor, a ceiling lamp strip), the torch's warm spot centred (cx, cy) radius r; o.shadow
// (svg) is drawn inside the spot only (a shadow shows where the wall would otherwise be lit), its edge a little soft
function litWall(t, o = {}) { const cx = o.cx || 960, cy = o.cy || 470, r = (o.r || 520) * (1 + .005 * Math.sin(t * 3.1)), fl = o.floor || 930, id = e15id("lw");
  let s = `<rect width="1920" height="1080" fill="url(#e15Wall)"/>`;
  for (let x = 40; x < 1920; x += 170) s += `<path d="M${x} 0 V${fl}" stroke="#151A40" stroke-width="4"/>`;
  for (let y = 150; y < fl; y += 170) s += `<path d="M0 ${y} H1920" stroke="#151A40" stroke-width="4"/>`;
  if (!o.nolamp) s += `<rect x="${o.lampX || 300}" y="-10" width="420" height="22" rx="11" fill="#FFF3C8" opacity=".9"/><ellipse cx="${(o.lampX || 300) + 210}" cy="30" rx="360" ry="90" fill="url(#e13Warm)" opacity=".35"/>`;
  s += `<ellipse cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(r)}" ry="${n2(r * .9)}" fill="url(#e15Spot)"/>`;
  for (let x = 40; x < 1920; x += 170) if (Math.abs(x - cx) < r) s += `<path d="M${x} ${n2(Math.max(0, cy - r))} V${n2(Math.min(fl, cy + r))}" stroke="#8C6E3A" stroke-width="3" opacity=".25"/>`;
  for (let y = 150; y < fl; y += 170) if (Math.abs(y - cy) < r) s += `<path d="M${n2(cx - r)} ${y} H${n2(cx + r)}" stroke="#8C6E3A" stroke-width="3" opacity=".25"/>`;
  if (o.shadow) s += `<clipPath id="${id}"><ellipse cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(r * .96)}" ry="${n2(r * .87)}"/></clipPath><g clip-path="url(#${id})"><g filter="url(#stB3)" opacity="${o.sop || .93}">${o.shadow}</g></g>`;
  return s + `<rect x="0" y="${fl}" width="1920" height="${1080 - fl}" fill="#14183A"/><path d="M0 ${fl} H1920" stroke="#0C0F2A" stroke-width="6"/>`; }

/* ---------------------------------------------------------------- paw shadow shapes ---------------------------------------------------------------- */
// each centred on (0, 0), filled with the shadow colour; the wrists / forearms (the paws that make them) run down out of the spot
// a bird in flight (the classic two-paw shadow: the hooked thumbs make its head, the fingers its two wings, which flap), the two wrists below
function shBird(t, f = SHC) { const fl = Math.sin(t * 7.5), wing = (sg) => { const tipY = -60 - 150 * fl, midY = -30 - 60 * fl;
    let d = `M${sg * 30} -20 Q${sg * 160} ${n2(midY - 40)} ${sg * 330} ${n2(tipY)}`;
    for (let i = 0; i < 4; i++) d += ` L${n2(sg * (360 - i * 46))} ${n2(tipY + 28 + i * 14)} L${n2(sg * (330 - i * 46))} ${n2(tipY + 34 + i * 18)}`;
    return d + ` Q${sg * 150} ${n2(midY + 70)} ${sg * 30} 40Z`; };
  return `<g fill="${f}"><ellipse cx="0" cy="10" rx="58" ry="74"/><circle cx="0" cy="-74" r="40"/><path d="M14 -100 L70 -128 L30 -78Z"/>`
    + `<path d="${wing(-1)}"/><path d="${wing(1)}"/><path d="M-20 70 L-30 120 L20 120 L20 70Z"/>`
    + `<path d="M-30 90 L-230 760 L-120 760 L30 110Z"/><path d="M30 90 L230 760 L120 760 L-30 110Z"/></g>`
    + `<circle cx="10" cy="-84" r="9" fill="#FCE6A6"/>`; }
// a bunny: a round head, two long ears that twitch, a snout, an eye gap (light shows through it), the wrist below
function shBunny(t, f = SHC) { const w = 6 * Math.sin(t * 5) + (Math.sin(t * 1.7) > .85 ? 10 : 0);
  return `<g fill="${f}"><ellipse cx="0" cy="0" rx="120" ry="96"/><ellipse cx="108" cy="26" rx="52" ry="38"/>`
    + `<g transform="rotate(${n2(-14 + w)} -40 -70)"><ellipse cx="-52" cy="-210" rx="40" ry="150"/></g><g transform="rotate(${n2(10 - w * .6)} 30 -70)"><ellipse cx="40" cy="-215" rx="40" ry="150"/></g>`
    + `<path d="M-80 60 L-120 760 H60 L50 70Z"/></g><circle cx="46" cy="-22" r="15" fill="#FCE6A6"/>`; }
// Basil's "fearsome dragon": a lizard from above (a long body, a head with its jaws open on ROAR!, four splayed legs, a curling tail), the wrist below
function shLizard(t, f = SHC, roar = 0) { const tw2 = 18 * Math.sin(t * 3), jaw = 6 + 16 * clamp(roar);
  return `<g fill="${f}"><ellipse cx="-30" cy="0" rx="210" ry="62"/>`
    + `<path d="M150 -44 C220 -70 300 -${n2(40 + jaw)} 340 -${n2(10 + jaw)} L260 0 L340 ${n2(10 + jaw)} C300 ${n2(40 + jaw)} 220 66 150 44Z"/>`
    + `<path d="M90 -40 Q120 -110 180 -138 L196 -120 Q140 -90 126 -30Z"/><path d="M90 40 Q120 110 180 138 L196 120 Q140 90 126 30Z"/>`
    + `<path d="M-160 -44 Q-190 -120 -130 -158 L-114 -142 Q-160 -110 -124 -44Z"/><path d="M-160 44 Q-190 120 -130 158 L-114 142 Q-160 110 -124 44Z"/>`
    + `<path d="M-220 -26 C-340 -${n2(50 + tw2)} -440 ${n2(60 - tw2)} -600 ${n2(10 + tw2)} C-460 ${n2(100 - tw2)} -330 ${n2(30 + tw2)} -220 30Z"/>`
    + `<path d="M-90 50 L-130 760 H40 L20 56Z"/></g><circle cx="240" cy="-26" r="10" fill="#FCE6A6"/>`; }
// Momo's paw: the outline (fingers up, the forearm down to y 400); the shadow of the paw has this same outline
const PAW_D = "M-72 400 L-72 150 C-122 130 -152 60 -140 -20 Q-152 -112 -76 -100 Q-52 -178 0 -126 Q52 -178 76 -100 Q152 -112 140 -20 C152 60 122 130 72 150 L72 400Z";
const shPaw = (f = SHC) => `<path d="${PAW_D}" fill="${f}"/>`;
function pawP(t, o = {}) { const tw3 = o.still ? 0 : 3 * Math.sin(t * 2.2);
  return `<g transform="rotate(${n2(tw3)} 0 300)"><path d="${PAW_D}" fill="url(#e15Fur)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + [[-72, 210], [-72, 290], [-72, 370]].map(([x, y]) => `<path d="M${x} ${y} q40 -14 70 6" stroke="#D3742C" stroke-width="10" fill="none" stroke-linecap="round"/>`).join("")
    + [[72, 230], [72, 320]].map(([x, y]) => `<path d="M${x} ${y} q-40 -14 -70 6" stroke="#D3742C" stroke-width="10" fill="none" stroke-linecap="round"/>`).join("")
    + `<ellipse cx="0" cy="34" rx="70" ry="54" fill="#F7B3BF" stroke="#C97786" stroke-width="5"/>`
    + [[-104, -50], [-40, -96], [40, -96], [104, -50]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="28" fill="#F7B3BF" stroke="#C97786" stroke-width="4"/>`).join("") + `</g>`; }

/* ---------------------------------------------------------------- the objects on stands ---------------------------------------------------------------- */
// origin = the middle of the stand's bottom; the panel x -120..120, y -380..-34 (BOARD_D), on a small wooden stand
const BOARD_D = "M-120 -380 H120 V-34 H-120Z";
function boardP(t, kind, o = {}) { let s = `<rect x="-150" y="-40" width="300" height="40" rx="10" fill="#8E5A2E" stroke="${P.ink}" stroke-width="6"/><rect x="-128" y="-48" width="256" height="14" rx="5" fill="#6E4320"/>`;
  if (kind === "wood") s += `<rect x="-120" y="-380" width="240" height="346" rx="8" fill="url(#e15Wood)" stroke="${P.ink}" stroke-width="7"/>`
    + [[-60, -360, -84, -60], [10, -370, 30, -50], [70, -350, 54, -70]].map(([x0, y0, x1, y1]) => `<path d="M${x0} ${y0} C${x0 + 20} ${(y0 + y1) / 2} ${x1 - 20} ${(y0 + y1) / 2} ${x1} ${y1}" stroke="#8E5526" stroke-width="5" fill="none" opacity=".55"/>`).join("")
    + `<ellipse cx="-30" cy="-200" rx="16" ry="10" fill="none" stroke="#8E5526" stroke-width="4" opacity=".6"/>`;
  else if (kind === "paper") s += `<rect x="-120" y="-380" width="240" height="346" fill="#FFFFFF" opacity=".55"/><rect x="-120" y="-380" width="240" height="346" fill="none" stroke="#8E9AA8" stroke-width="7"/>`
    + `<path d="M-90 -300 l60 30 M20 -250 l70 -26 M-70 -150 l50 40 M30 -110 l60 20" stroke="#C8CFD8" stroke-width="4" opacity=".8"/>` + `<circle cx="0" cy="-380" r="12" fill="#C9D2DC" stroke="${P.ink}" stroke-width="4"/>`;
  else s += `<rect x="-120" y="-380" width="240" height="346" rx="6" fill="#DFF3FF" opacity=".22"/><rect x="-120" y="-380" width="240" height="346" rx="6" fill="none" stroke="#6FAED3" stroke-width="7"/>`
    + `<path d="M-80 -330 L-10 -400 M-80 -270 L40 -390 M40 -120 L100 -180" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".8" transform="translate(0 40)"/>`;
  return s; }
// the darkness of each object's shadow (the share of the light it stops), by the syllabus words: blocks all / lets some / lets most through
const SHADE = { wood: .86, paper: .4, glass: .12, paw: .86 };

/* ---------------------------------------------------------------- the side view: torch, object, screen ---------------------------------------------------------------- */
// The torch lies at (TX, TY) facing right (k TK); its bulb B. The object stands at ox (its panel's middle at the bulb's height). The screen
// is a board turned towards the torch: a parallelogram, left edge x SL (y SY0..SY0 + SH), right edge x SR, raised by the slant SS.
// The shadow on the screen: the outline of the object (o.shape: "board" or "paw") mapped onto the screen, its height set by the two edge
// rays from the bulb past the object's top and bottom. Rays: o.rays (0..1 drawn), straight red lines; rays that hit an object that blocks
// all the light end at it; through paper they go on thin and faint, through glass a little fainter.
function sideRig(t, o = {}) { const kind = o.kind || "wood", isPaw = kind === "paw", TX = o.TX || 300, TY = o.TY || 560, TK = o.TK || 1.05, B = [TX + 150 * TK, TY];
  const ox = o.ox || (isPaw ? 1100 : 1000), ok = o.ok || (isPaw ? .55 : .7), SL = o.SL || 1430, SR = o.SR || 1700, SY0 = o.SY0 || 190, SH = o.SH || 700, SS = o.SS || 70, Q = .42;
  const oh = (isPaw ? 540 : 346) * ok, top = TY - oh / 2, bot = TY + oh / 2, hw = (isPaw ? 140 : 120) * ok;
  const sx = (SL + SR) / 2, kz = (sx - B[0]) / (ox - B[0]), sc = kz * ok, slope = -SS / (SR - SL), shade = SHADE[kind], id = e15id("sr");
  const atX = (x, y) => TY + (y - TY) * (x - B[0]) / (ox - B[0]);   // where the straight line from the bulb through (ox, y) is at x
  let s = `<rect width="1920" height="1080" fill="${o.bgc || "#262D60"}"/><rect x="0" y="930" width="1920" height="150" fill="#1A2048"/><path d="M0 930 H1920" stroke="#11163A" stroke-width="6"/>`;
  const scr = `M${SL} ${SY0} L${SR} ${SY0 - SS} L${SR} ${SY0 - SS + SH} L${SL} ${SY0 + SH}Z`;
  s += `<path d="M${sx} ${SY0 + SH - 60} V950" stroke="#5B4A3A" stroke-width="22"/><ellipse cx="${sx}" cy="952" rx="120" ry="18" fill="#5B4A3A"/>`
    + `<path d="${scr}" fill="url(#e15Scr)" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round"/>`;
  // the light cone from the bulb (faint) and, behind the object, the region the light cannot reach (as dark as the object blocks)
  s += `<path d="M${n2(B[0])} ${B[1] - 10} L${SL} ${SY0 + 10} L${SL} ${SY0 + SH - 10} L${n2(B[0])} ${B[1] + 10}Z" fill="#FFF3C0" opacity=".16"/>`
    + `<path d="M${ox} ${n2(top)} L${SL} ${n2(atX(SL, top))} L${SL} ${n2(atX(SL, bot))} L${ox} ${n2(bot)}Z" fill="#0B0D26" opacity="${n2(.45 * shade)}"/>`;
  // the shadow ON the screen: the object's outline mapped onto the screen face (an affine slant), as tall as the two edge rays allow
  const map = `matrix(1 ${n2(slope)} 0 1 0 ${n2(-slope * SL)})`, cys = TY;
  const local = isPaw ? pawPath(sc * Q, sc, -130) : `M${n2(-120 * sc * Q)} ${n2(-173 * sc)} H${n2(120 * sc * Q)} V${n2(173 * sc)} H${n2(-120 * sc * Q)}Z`;
  s += `<clipPath id="${id}"><path d="${scr}"/></clipPath><g clip-path="url(#${id})"><g transform="${map}"><g transform="translate(${n2(sx)} ${n2(cys)})"><path d="${local}" fill="${SHC}" opacity="${shade}"/></g></g></g>`;
  if (o.trace) s += `<g transform="${map}"><g transform="translate(${n2(sx)} ${n2(cys)})">${redTrace(local, clamp(o.trace), 10)}</g></g>`;
  // the torch and the object
  s += TF(TX, TY, TK, torchP(t, { on: 1 })) + (isPaw ? TF(ox, TY - 130 * ok, ok, pawP(t)) : TF(ox, TY + 207 * ok, ok, boardP(t, kind)));
  // the rays: two edge rays just past the top and bottom, on to the screen; three into the object (stopped by wood and the paw; through
  // paper thin and faint; through glass a little fainter)
  const u = o.rays === undefined ? 1 : o.rays, edge = (y) => [sx, atX(sx, y)];
  let r = rayP([B, edge(top - 8)], u, { w: 9, hk: .9 }) + rayP([B, edge(bot + 8)], u, { w: 9, hk: .9 });
  [-.28, 0, .28].forEach((f, i) => { const y = TY + f * oh, uu = clamp(u * 1.1 - i * .05), yh = atX(ox - hw, y);
    r += rayP([B, [ox - hw, yh]], uu, { w: 9, hk: .9 });
    if (shade < .8 && uu >= 1) r += rayP([[ox + hw + 10, atX(ox + hw + 10, y)], edge(y)], clamp((u - .9) * 6), { w: kind === "paper" ? 5 : 8, op: kind === "paper" ? .45 : .8, hk: .7 }); });
  return s + r; }
// the paw outline scaled (sx, sy) after a shift dy, as a path (the shadow on the screen and its trace)
const pawPath = (sx, sy, dy = 0) => PAW_D.replace(/-?\d+(\.\d+)? -?\d+(\.\d+)?/g, (m) => { const [a, b] = m.split(" ").map(Number); return `${n2(a * sx)} ${n2((b + dy) * sy)}`; });

/* ---------------------------------------------------------------- the front view: an object and its shadow on the wall ---------------------------------------------------------------- */
// the object stands at (x, y) (its stand's bottom), size k; the wall behind it is lit by a torch at the front left, so its shadow falls on
// the wall just behind the object, up and to the right, a little bigger; o.trace traces the shadow's edge
function frontShadow(t, x, y, k, kind, o = {}) { const dx = 70 * k, dy = -40 * k, g = 1.12, shade = SHADE[kind];
  const shp = kind === "paw" ? `<path d="${PAW_D}"/>` : `<rect x="-120" y="-380" width="240" height="346"/>`, base = kind === "paw" ? `translate(${n2(x + dx)} ${n2(y + dy)}) scale(${n2(k * g)})` : `translate(${n2(x + dx)} ${n2(y + dy)}) scale(${n2(k * g)})`;
  return `<g transform="${base}" fill="${SHC}" opacity="${shade}">${shp}</g>` + (o.trace ? `<g transform="${base}">${redTrace(kind === "paw" ? PAW_D : BOARD_D, clamp(o.trace), 10, k * g)}</g>` : "")
    + TF(x, y, k, kind === "paw" ? pawP(t) : boardP(t, kind)); }

/* ---------------------------------------------------------------- the tubes ---------------------------------------------------------------- */
// a cardboard tube on its side (origin = the middle of its open LEFT end, where the torch shines in); "straight": 640 long to the right;
// "bent": 340 to the right, then a right-angle bend up 300 (its far end opens upwards). o.on: the torch at the left end lit; o.out 0..1:
// light comes out of the far end (only the straight tube: a bright spot on a little card). TUBE_C: the centre lines (for the red traces)
const TUBE_C = { straight: "M0 0 H640", bent: "M0 0 H300 Q380 0 380 -80 V-300" };
function tubeP(t, kind, o = {}) { const on = o.on ? 1 : 0, out = clamp(o.out || 0); let s = "";
  if (kind === "straight") s += (out > .02 ? `<path d="M650 -50 L900 -150 L900 150 L650 50Z" fill="#FFF3C0" opacity="${n2(.55 * out)}"/><rect x="900" y="-170" width="24" height="340" rx="8" fill="#F4EBD6" stroke="${P.ink}" stroke-width="5"/><circle cx="900" cy="0" r="${n2(90 * out)}" fill="url(#e13Warm)"/><ellipse cx="900" cy="0" rx="14" ry="${n2(70 * out)}" fill="#FFF8D0"/>` : `<rect x="900" y="-170" width="24" height="340" rx="8" fill="#F4EBD6" stroke="${P.ink}" stroke-width="5"/>`)
    + `<rect x="0" y="-62" width="640" height="124" fill="url(#e15Tube)" stroke="${P.ink}" stroke-width="7"/><ellipse cx="640" cy="0" rx="24" ry="62" fill="#3A2A1A" stroke="${P.ink}" stroke-width="7"/>`;
  else s += `<path d="M0 0 H300 Q380 0 380 -80 V-300" stroke="${P.ink}" stroke-width="138" fill="none"/><path d="M0 0 H300 Q380 0 380 -80 V-300" stroke="url(#e15Tube)" stroke-width="124" fill="none"/>`
    + `<ellipse cx="380" cy="-300" rx="62" ry="22" fill="#3A2A1A" stroke="${P.ink}" stroke-width="7"/>${o.nocard ? "" : `<rect x="290" y="-430" width="180" height="24" rx="8" fill="#F4EBD6" stroke="${P.ink}" stroke-width="5"/>`}`;
  s += `<ellipse cx="0" cy="0" rx="24" ry="62" fill="#5A4026" stroke="${P.ink}" stroke-width="7"/>` + TF(-170, 0, .72, torchP(t, { on }));
  return s; }

/* ---------------------------------------------------------------- Basil's notes ---------------------------------------------------------------- */
// a wooden easel (origin = the middle of its feet), the cream MY NOTES sheet, Basil's two lines with a small drawing each
const NTS15 = 48, NX15 = -590, FAM15 = "Atkinson Hyperlegible";
function easelE15(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink) => `<text x="${n2(x)}" y="${y}" font-family="${FAM15}" font-weight="700" font-size="${NTS15}" fill="${col}">${esc(txt)}</text>`;
  // line 1
  if (lit[0] > .02) s += `<rect x="-672" y="-686" width="1170" height="96" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-636" cy="-650" r="30" fill="#4FA23A"/>` + T(-636, -636, "1", 40, "#fff") + row(NX15, -634, "Light travels in straight lines.") + `<path d="M-650 -592 H480" stroke="#D9C9A8" stroke-width="3"/>`;
  // line 2: "A shadow forms" / "on the same side as the torch." (struck) / "behind the object, away from the torch." (green)
  if (lit[1] > .02) s += `<rect x="-672" y="-560" width="1170" height="176" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const w2 = tw("on the same side as the torch.", NTS15, 700, FAM15);
  s += `<circle cx="-636" cy="-522" r="30" fill="#4FA23A"/>` + T(-636, -508, "2", 40, "#fff") + row(NX15, -506, "A shadow forms") + row(NX15, -430, "on the same side as the torch.", st > .5 ? "#8E86A8" : P.ink);
  if (st > .02) s += `<path d="M${NX15 - 6} -446 H${n2(NX15 - 6 + (w2 + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const wf = tw("behind the object, away from the torch.", NTS15, 700, FAM15), cid = e15id("nfx");
    s += `<clipPath id="${cid}"><rect x="${NX15 - 10}" y="-404" width="${n2(fx * (wf + 30))}" height="80"/></clipPath><g clip-path="url(#${cid})">${row(NX15, -350, "behind the object, away from the torch.", "#1F8A4C")}</g>`; }
  else s += `<path d="M-650 -390 H480" stroke="#D9C9A8" stroke-width="3"/>`;
  // the small drawings: a torch with straight rays · a torch, a paw, and the shadow (on the torch's side; moved behind the paw when fixed)
  s += TF(470, -650, .36, torchP(t, { on: 1 })) + [-.35, 0, .35].map((a) => `<path d="M${n2(530 + Math.cos(a) * 30)} ${n2(-650 + Math.sin(a) * 30)} l${n2(Math.cos(a) * 110)} ${n2(Math.sin(a) * 110)}" stroke="#E0A800" stroke-width="6" stroke-linecap="round"/>`).join("");
  // line 2's drawing, left to right: the torch (shining right), Basil's shadow on the torch's side of the paw (the mistake), the paw; when
  // fixed, the shadow slides to the far side of the paw, away from the torch
  const shx = lerp(492, 640, eo(fx));
  s += TF(395, -462, .3, torchP(t, { on: 1 })) + `<g transform="translate(${n2(shx)} -462) scale(.15 .19)"><path d="${PAW_D}" fill="#3A3360" opacity=".85"/></g>` + `<g transform="translate(565 -462) scale(.13)"><path d="${PAW_D}" fill="#F3A15A" stroke="${P.ink}" stroke-width="30"/></g>`;
  return `<ellipse cx="0" cy="2" rx="470" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-280 -740 L-440 0 M280 -740 L440 0 M0 -760 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-470" y="-196" width="940" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-710" y="-820" width="1420" height="630" rx="18" fill="#FFFDF6"/></g><rect x="-710" y="-820" width="1420" height="100" rx="18" fill="#DDF0D2"/><circle cx="-650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-650, -746, "MY NOTES", 58, "#2E7D32", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// 1 A WOODEN BOARD · 2 TRACING PAPER · 3 CLEAR GLASS, each on its stand on a soft night-blue square with the torch's warm light behind
// (the card's picture box: x -220..220, y -180..140)
function cardPic15(t, n) { const kind = ["wood", "paper", "glass"][n - 1];
  return `<rect x="-230" y="-200" width="460" height="360" fill="#2B3570"/><ellipse cx="0" cy="-30" rx="200" ry="170" fill="url(#e15Spot)" opacity=".85"/>` + TF(0, 150, .78, boardP(t, kind)); }
