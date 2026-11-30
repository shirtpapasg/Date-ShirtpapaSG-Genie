// ep22art.js: P4 EP22 Explained "Expansion and Contraction: Open a Stuck Lid" (30 Nov 2026): the code art of the episode (no new
// paintings). Loaded after ep21art.js (it reuses heatLine19 / HL21, vessel19, burner20's flame gradient, iceCube20 / heldIce20, ebalE10,
// redTrace, partTag, the palette). Everything is a plain object drawn in code (no faces, no voices). THE SCIENCE PICTURES (P4, the book's
// Ch 7 Effects of Heat, pp. 150-154): objects EXPAND when they gain heat (the volume increases) and CONTRACT when they lose heat; the mass
// stays the same (the balance reads 120 g cold and hot); the metal ball and ring (cold: the ball passes through; heated over a lab burner's
// flame, held by a clamp: it rests on the ring; cooled in cold water: it passes again); the hot ball's outline drawn only a little bigger
// (a red outline just outside the cold one); the flask of air with a balloon over its mouth (on a tray of hot water the air gains heat,
// expands and takes up more space: the balloon inflates; off the hot water the air loses heat and contracts: the balloon goes floppy); the
// coloured water in a test tube with a thin glass tube (the level rises in hot water); a road joint (a wider gap on a cool day, a narrower
// gap on a hot day: the road expands) and a road with no gap that cracks; heat changes the state of matter (ICE -> WATER -> STEAM when heat
// is gained, back when it is lost; STEAM is a labelled box, never a drawn white cloud: FLAG 2); the metal jar lid in hot water gains heat
// and expands, so it gets looser (in ice water it would contract and grip tighter). Safe: hot tap water in a shallow bowl, nobody holds a
// hot thing, the jar opened with a cloth, the burner only in the ZOOM IN! inserts with nobody near it. No particles. No made-up readings
// (the only numbers drawn are the balance's 120 g, said as "the same").
//   jarE22         a glass jar with a metal screw lid (origin: the middle of what it stands on); o.kind kaya | jam, o.inv upside down (lid
//                  down), o.open (no lid), o.hot (the lid warm), o.grow (the lid a little wider), o.gap (a small dark gap at the glass)
//   lidE22         the metal lid alone (origin its middle), o.cloth: wrapped in a checked cloth
//   bowlE22        a shallow clear glass bowl ({ back, front }); o.water "ice" (cold water, ice cubes) | "hot" (warm water)
//   toastE22       a plate of kaya toast; clothE22 a folded checked tea towel
//   ballE22 / ringBackE22 / ringFrontE22 / standE22 / bunsenE22 / beakerE22: the ball and ring, its stand, the burner, cold water
//   flaskE22       a conical flask with a balloon over its mouth (o.inf 0 floppy .. 1 full; o.glow the air warm); trayE22 hot water
//   flaskInE22     the inside of the flask for the ride (screen units): glass walls, the neck, the balloon above, the warm air (o.glow,
//                  o.rise: the warm air swelling up into the neck)
//   balloonInE22   inside the balloon (o.inf: 1 a big round dome, 0 sagging folds round the riders)
//   tubeE22        a test tube of coloured water, a thin glass tube through its stopper (o.level 0..1 up the thin tube)
//   roadE22        a road joint seen from the side (o.gap px; o.day "cool" | "hot"; o.crack: no gap, cracked)
//   stateBoxE22    one box of the state card (ICE / WATER / STEAM), arrowE22 a HEAT GAINED / HEAT LOST arrow
//   easelE22       Pip's MY NOTES easel (o.lit, o.strike (red through "contract"), o.fix (the green "expand" written under it))
//   cardPicE22     the three card pictures (1 IT GRIPS TIGHTER · 2 IT GETS LOOSER · 3 IT MELTS A LITTLE)
//   heldIceE22 / heldLidE22: props drawn inside Basil's sitting painting (lib.js buddy0 o.held): an ice cube, the jam jar's lid in a cloth
let _e22 = 0; const e22id = (p) => p + (++_e22);
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e22Lid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6E7884"/><stop offset=".35" stop-color="#F3F6F9"/><stop offset=".6" stop-color="#C2CBD4"/><stop offset="1" stop-color="#5F6A76"/></linearGradient>`
  + `<linearGradient id="e22LidHot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A6A4E"/><stop offset=".35" stop-color="#FFE2C4"/><stop offset=".6" stop-color="#E9B48C"/><stop offset="1" stop-color="#8C5C40"/></linearGradient>`
  + `<linearGradient id="e22Kaya" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9C6420"/><stop offset=".4" stop-color="#D9A04E"/><stop offset="1" stop-color="#8E5A1C"/></linearGradient>`
  + `<linearGradient id="e22Jam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8E1426"/><stop offset=".4" stop-color="#D93A4E"/><stop offset="1" stop-color="#7E1020"/></linearGradient>`
  + `<linearGradient id="e22Hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFC79A"/><stop offset="1" stop-color="#F0894E"/></linearGradient>`
  + `<linearGradient id="e22Cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE6FF"/><stop offset="1" stop-color="#5FA8DD"/></linearGradient>`
  + `<radialGradient id="e22Ball" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".3" stop-color="#C9D2DC"/><stop offset=".8" stop-color="#7C8794"/><stop offset="1" stop-color="#4E5965"/></radialGradient>`
  + `<radialGradient id="e22BallHot" cx=".36" cy=".32" r=".75"><stop offset="0" stop-color="#FFF4E0"/><stop offset=".3" stop-color="#F2B07A"/><stop offset=".8" stop-color="#B9603A"/><stop offset="1" stop-color="#7A3A22"/></radialGradient>`
  + `<radialGradient id="e22Air" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#FFB15C" stop-opacity=".85"/><stop offset="1" stop-color="#FFB15C" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e22Balloon" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FF8A8A"/><stop offset=".6" stop-color="#E8303A"/><stop offset="1" stop-color="#A8141E"/></radialGradient>`
  + `<linearGradient id="e22Tar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A5F66"/><stop offset="1" stop-color="#3C4047"/></linearGradient>`
  + `<linearGradient id="e22Conc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C9C2B4"/><stop offset="1" stop-color="#A59D8E"/></linearGradient>`)(window.XDEFSE4C);
const FAM22 = "Atkinson Hyperlegible", HOT22 = "#E8642A", COLD22 = "#1F6FD0";

/* ---------------------------------------------------------------- the jar and its lid ---------------------------------------------------------------- */
// the jar upright: the glass from y 0 up to -JH22, the neck, the lid -JH22-LH22..-JH22. o.inv draws it upside down (the lid at the bottom, on y 0)
const JW22 = 200, JH22 = 230, NW22 = 176, LW22 = 204, LH22 = 50;
function lidE22(o = {}) { const g = 1 + .06 * (o.grow || 0), w = LW22 * g, hot = clamp(o.hot || 0);
  let s = `<rect x="${n2(-w / 2)}" y="${-LH22 / 2}" width="${n2(w)}" height="${LH22}" rx="10" fill="url(#e22Lid)" stroke="${P.ink}" stroke-width="6"/>`;
  if (hot > .02) s += `<rect x="${n2(-w / 2)}" y="${-LH22 / 2}" width="${n2(w)}" height="${LH22}" rx="10" fill="url(#e22LidHot)" opacity="${n2(hot * .8)}"/><rect x="${n2(-w / 2)}" y="${-LH22 / 2}" width="${n2(w)}" height="${LH22}" rx="10" fill="none" stroke="${P.ink}" stroke-width="6"/>`;
  for (let i = 1; i < 14; i++) s += `<path d="M${n2(-w / 2 + i * w / 14)} ${-LH22 / 2 + 8} V${LH22 / 2 - 8}" stroke="#56606B" stroke-width="3" opacity=".55"/>`;
  s += `<path d="M${n2(-w / 2 + 10)} ${-LH22 / 2 + 4} H${n2(w / 2 - 10)}" stroke="#fff" stroke-width="5" opacity=".6"/>`;
  if (o.cloth) { const cl = `M${n2(-w / 2 - 50)} ${n2(LH22 * .8)} L${n2(-w / 2 - 20)} ${n2(-LH22 * 1.6)} Q0 ${n2(-LH22 * 2.6)} ${n2(w / 2 + 20)} ${n2(-LH22 * 1.6)} L${n2(w / 2 + 50)} ${n2(LH22 * .8)} Q${n2(w / 2)} ${n2(LH22 * 1.6)} 0 ${n2(LH22 * 1.3)} Q${n2(-w / 2)} ${n2(LH22 * 1.6)} ${n2(-w / 2 - 50)} ${n2(LH22 * .8)}Z`;
    s = `<path d="${cl}" fill="#F7F1E4" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>` + [-70, -25, 25, 70].map((x) => `<path d="M${x * 1.2} ${n2(-LH22 * 1.9)} L${x * 1.4} ${n2(LH22 * 1.3)}" stroke="#E0484E" stroke-width="12" opacity=".7"/>`).join("")
      + `<path d="M${n2(-w / 2 - 34)} ${n2(-LH22 * .9)} H${n2(w / 2 + 34)} M${n2(-w / 2 - 44)} ${n2(LH22 * .4)} H${n2(w / 2 + 44)}" stroke="#E0484E" stroke-width="12" opacity=".7"/><path d="${cl}" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
      + `<ellipse cx="0" cy="${-LH22 / 2}" rx="${n2(w / 2)}" ry="${n2(w * .2)}" fill="url(#e22Lid)" stroke="${P.ink}" stroke-width="6"/>` + s.replace(/<path d="M[^"]*" stroke="#fff" stroke-width="5" opacity=".6"\/>/, "")
      + `<ellipse cx="0" cy="${-LH22 / 2}" rx="${n2(w * .34)}" ry="${n2(w * .12)}" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>`; }
  return s; }
function jarE22(t, o = {}) { const kind = o.kind || "kaya", fill = kind === "jam" ? "url(#e22Jam)" : "url(#e22Kaya)";
  const body = `M${-JW22 / 2} -24 Q${-JW22 / 2} 0 ${-JW22 / 2 + 24} 0 H${JW22 / 2 - 24} Q${JW22 / 2} 0 ${JW22 / 2} -24 V${-JH22 + 46} Q${JW22 / 2} ${-JH22 + 18} ${NW22 / 2} ${-JH22 + 10} V${-JH22} H${-NW22 / 2} V${-JH22 + 10} Q${-JW22 / 2} ${-JH22 + 18} ${-JW22 / 2} ${-JH22 + 46}Z`;
  let s = `<path d="${body}" fill="#EAF6FD" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-JW22 / 2 + 12} -18 Q${-JW22 / 2 + 12} -10 ${-JW22 / 2 + 28} -10 H${JW22 / 2 - 28} Q${JW22 / 2 - 12} -10 ${JW22 / 2 - 12} -18 V${-JH22 + 50} Q${JW22 / 2 - 14} ${-JH22 + 32} ${NW22 / 2 - 12} ${-JH22 + 26} H${-NW22 / 2 + 12} Q${-JW22 / 2 + 14} ${-JH22 + 32} ${-JW22 / 2 + 12} ${-JH22 + 50}Z" fill="${fill}"/>`
    // the label: a cream band with a picture (a pandan leaf for kaya, a strawberry for jam); no words, so nothing reads upside down
    + `<rect x="${-JW22 / 2 + 2}" y="${-JH22 * .66}" width="${JW22 - 4}" height="${JH22 * .36}" fill="#FFF6DE" stroke="${P.ink}" stroke-width="4"/>`
    + (kind === "jam" ? `<g transform="translate(0 ${n2(-JH22 * .48)})"><path d="M-26 -14 Q0 -28 26 -14 Q22 22 0 34 Q-22 22 -26 -14Z" fill="#E8303A" stroke="${P.ink}" stroke-width="4"/><path d="M-20 -16 L-8 -30 L0 -18 L8 -30 L20 -16" fill="#3F9A4A" stroke="${P.ink}" stroke-width="4" stroke-linejoin="round"/>${[[-10, 0], [8, -2], [-2, 14], [12, 14]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#FFE07A"/>`).join("")}</g>`
      : `<g transform="translate(0 ${n2(-JH22 * .48)}) rotate(-25)"><path d="M0 -40 Q30 -10 0 40 Q-30 -10 0 -40Z" fill="#3F9A4A" stroke="${P.ink}" stroke-width="4"/><path d="M0 -34 V34" stroke="#2A6E33" stroke-width="3"/></g>`)
    + `<path d="M${-JW22 / 2 + 22} -30 V${-JH22 + 60}" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".55"/>`
    // the glass thread at the neck
    + `<path d="M${-NW22 / 2} ${-JH22 + 6} H${NW22 / 2}" stroke="#9CC4DD" stroke-width="5"/>`;
  if (!o.open) { const gy = -JH22 - LH22 / 2 - 6 * (o.gap || 0);
    s += TF(0, gy, 1, lidE22({ grow: o.grow, hot: o.hot }));
    if (o.gap > .02) s += `<path d="M${-NW22 / 2 - 6} ${n2(-JH22 - 3 * o.gap)} H${NW22 / 2 + 6}" stroke="${P.ink}" stroke-width="${n2(3 + 4 * o.gap)}" opacity=".7"/>`; }
  else s += `<ellipse cx="0" cy="${-JH22}" rx="${NW22 / 2}" ry="12" fill="${fill}" stroke="${P.ink}" stroke-width="5"/>`;
  return o.inv ? `<g transform="translate(0 ${-(JH22 + LH22)}) scale(1 -1)">${s}</g>` : s; }
// the lid's middle when the jar stands upside down (origin as jarE22): it sits on y 0..-LH22
const LIDINV = [0, -LH22 / 2];

/* ---------------------------------------------------------------- the bowl ---------------------------------------------------------------- */
// a shallow clear glass bowl (origin: the middle of its foot), 460 wide, 120 tall; the water's surface WY; { back, front }: draw back,
// then what stands in it (its foot on y -14), then front. o.water "ice" | "hot"
const BWR = 230, BWH = 120, BWY = -84;
function bowlE22(t, o = {}) { const ice = o.water === "ice", wob = 2 * Math.sin(t * 2.3), wf = ice ? "url(#e22Cold)" : "url(#e22Hot)", id = e22id("bw");
  const wall = `M${-BWR} ${-BWH} Q${-BWR + 10} -10 ${-BWR + 70} 0 H${BWR - 70} Q${BWR - 10} -10 ${BWR} ${-BWH}`;
  const back = `<ellipse cx="0" cy="6" rx="${BWR + 20}" ry="16" fill="${P.ink}" opacity=".16"/><ellipse cx="0" cy="${-BWH}" rx="${BWR}" ry="30" fill="#E3F3FB" stroke="#5E95B8" stroke-width="6" opacity=".9"/>`
    + `<path d="M${-BWR + 8} ${n2(BWY + wob * .4)} Q0 ${n2(BWY - 26)} ${BWR - 8} ${n2(BWY - wob * .4)}" fill="none" stroke="#fff" stroke-width="4" opacity=".6"/>`;
  let front = `<clipPath id="${id}"><path d="${wall} Z"/></clipPath><g clip-path="url(#${id})"><rect x="${-BWR}" y="${n2(BWY + wob * .4)}" width="${BWR * 2}" height="${n2(-BWY + 10)}" fill="${wf}" opacity=".62"/></g>`
    + `<ellipse cx="0" cy="${n2(BWY + wob * .4)}" rx="${BWR - 14}" ry="20" fill="${ice ? "#D8F1FF" : "#FFD9B8"}" opacity=".55"/>`;
  if (ice) front += [[-150, -8], [128, 10], [-86, 22], [178, -14]].map(([x, r], i) => `<g transform="translate(${x} ${n2(BWY - 8 + 3 * Math.sin(t * 1.8 + i))}) rotate(${r})">${iceCube20(t, 50)}</g>`).join("");
  front += `<path d="${wall}" fill="#EAF6FD" opacity=".28" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/><path d="M${-BWR} ${-BWH} A${BWR} 30 0 0 0 ${BWR} ${-BWH}" fill="none" stroke="#5E95B8" stroke-width="7"/>`
    + `<path d="M${-BWR + 26} ${-BWH + 30} Q${-BWR + 34} -30 ${-BWR + 80} -14" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>`;
  return { back, front }; }
// the jar upside down in the bowl (origin the bowl's foot): its lid under the water; o: jarE22's options + o.water; o.lines: heat lines
// from the hot water INTO the lid (0..1)
function jarInBowlE22(t, o = {}) { const b = bowlE22(t, o), jy = -14;
  let mid = TF(0, jy, 1, jarE22(t, { ...o, inv: 1 }));
  if (o.lines) mid += [-1, 1].map((sd, i) => HL21(t, sd * 200, BWY + 18, sd * 118, jy - 24, { w: 10, amp: 7, wl: 24, ph: i * 1.6, u: o.lines })).join("");
  return b.back + mid + b.front; }

/* ---------------------------------------------------------------- the Help Desk props ---------------------------------------------------------------- */
// a plate of kaya toast (origin the middle of the plate's foot), about 340 wide
function toastE22() { const half = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-80 0 L-70 -30 H70 L80 0Z" fill="#E9B46A" stroke="#8A5524" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="-72" y="-44" width="144" height="16" rx="4" fill="#C98A2E" stroke="#7A4A18" stroke-width="4"/><rect x="-30" y="-52" width="54" height="12" rx="3" fill="#FFF1B0" stroke="#C9A23F" stroke-width="3"/>`
    + `<path d="M-74 -46 Q-76 -76 -50 -80 H50 Q76 -76 74 -46Z" fill="#E9B46A" stroke="#8A5524" stroke-width="7" stroke-linejoin="round"/><path d="M-56 -66 H56" stroke="#F6D49A" stroke-width="6" stroke-linecap="round"/></g>`;
  return `<ellipse cx="0" cy="-4" rx="170" ry="30" fill="#FFFFFF" stroke="${P.ink}" stroke-width="6"/><ellipse cx="0" cy="-10" rx="118" ry="18" fill="#EEF2F6"/>` + half(-58, -10, -4) + half(62, -14, 5); }
// a folded checked tea towel (origin the middle of its base), about 220 wide
function clothE22() { let s = `<path d="M-110 0 L-96 -54 H110 L100 0Z" fill="#F7F1E4" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`;
  s += [-70, -30, 10, 50, 86].map((x) => `<path d="M${x} -52 L${x - 6} -2" stroke="#E0484E" stroke-width="9" opacity=".75"/>`).join("") + `<path d="M-104 -30 H104" stroke="#E0484E" stroke-width="9" opacity=".75"/>`;
  return s + `<path d="M-110 0 L-96 -54 H110 L100 0Z" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`; }
// props drawn in Basil's sitting painting (his paws meet at sprite pixel (484, 476)): an ice cube (the cold open) or the jam jar's lid in a
// cloth (the payoff); only on basil_sit_* (a Basil holding a prop keeps his sitting painting)
function heldIceE22() { return (name, t) => /^basil_sit_/.test(name) ? `<g transform="translate(486 452) rotate(-6)">${iceCube20(t, 92)}</g>` + drops20(t, 492, 498, 160, 10, 1.3) : ""; }
function heldLidE22() { return (name) => /^basil_sit_/.test(name) ? `<g transform="translate(490 440) rotate(-8) scale(.74)">${lidE22({ cloth: 1 })}</g>` : ""; }

/* ---------------------------------------------------------------- the ball and ring ---------------------------------------------------------------- */
const RING22 = { R: 96, ry: 26, sw: 22 }, BALLC = 76, BALLH = 92;   // the ring's hole is 85 from its middle to its inner edge: the cold ball (76) passes, the hot one (92, a little bigger) does not
function ballE22(r = BALLC, o = {}) { const hot = clamp(o.hot || 0);
  return `<circle r="${r}" fill="url(#e22Ball)" stroke="${P.ink}" stroke-width="7"/>` + (hot > .02 ? `<circle r="${r}" fill="url(#e22BallHot)" opacity="${n2(hot * .85)}"/><circle r="${r}" fill="none" stroke="${P.ink}" stroke-width="7"/>` : "")
    + `<ellipse cx="${n2(-r * .38)}" cy="${n2(-r * .42)}" rx="${n2(r * .22)}" ry="${n2(r * .13)}" fill="#fff" opacity=".8" transform="rotate(-30 ${n2(-r * .38)} ${n2(-r * .42)})"/>`; }
// the chain the ball hangs from (from the ball's top to (x, y0))
const chainE22 = (x, y0, y1) => `<path d="M${x} ${y0} V${y1}" stroke="${P.ink}" stroke-width="12" stroke-linecap="round"/><path d="M${x} ${y0} V${y1}" stroke="#AEB7C1" stroke-width="6" stroke-dasharray="10 6" stroke-linecap="round"/>`;
const ringBackE22 = (x, y) => `<path d="M${x - RING22.R} ${y} A${RING22.R} ${RING22.ry} 0 0 1 ${x + RING22.R} ${y}" fill="none" stroke="${P.ink}" stroke-width="${RING22.sw + 10}"/><path d="M${x - RING22.R} ${y} A${RING22.R} ${RING22.ry} 0 0 1 ${x + RING22.R} ${y}" fill="none" stroke="#8E99A6" stroke-width="${RING22.sw}"/>`;
const ringFrontE22 = (x, y) => `<path d="M${x - RING22.R} ${y} A${RING22.R} ${RING22.ry} 0 0 0 ${x + RING22.R} ${y}" fill="none" stroke="${P.ink}" stroke-width="${RING22.sw + 10}"/><path d="M${x - RING22.R} ${y} A${RING22.R} ${RING22.ry} 0 0 0 ${x + RING22.R} ${y}" fill="none" stroke="#C9D2DC" stroke-width="${RING22.sw}"/><path d="M${x - RING22.R * .7} ${y + RING22.ry * .62} Q${x} ${y + RING22.ry + 4} ${x + RING22.R * .5} ${y + RING22.ry * .8}" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>`;
// the ring on its stand (origin: the stand's foot); the ring's middle at (rx, ry) = (0, -RY22) relative; the ring held by an arm from the rod
const RY22 = 430;
function standE22(o = {}) { const rx = o.rx || 0, rod = rx - 300;
  return `<rect x="${rod - 120}" y="-30" width="300" height="34" rx="10" fill="#3E4450" stroke="${P.ink}" stroke-width="6"/><rect x="${rod - 12}" y="-700" width="24" height="672" rx="10" fill="#8E9AA8" stroke="${P.ink}" stroke-width="6"/>`
    + `<rect x="${rod - 26}" y="${-RY22 - 22}" width="52" height="44" rx="8" fill="#59616B" stroke="${P.ink}" stroke-width="6"/><path d="M${rod + 20} ${-RY22} H${rx - RING22.R - 6}" stroke="${P.ink}" stroke-width="26" stroke-linecap="round"/><path d="M${rod + 20} ${-RY22} H${rx - RING22.R - 6}" stroke="#B9C3CD" stroke-width="14" stroke-linecap="round"/>`; }
// a lab burner (origin: its foot), the flame's tip about 330 up
function bunsenE22(t) { const h = 150 + 10 * Math.sin(t * 14) + 6 * Math.sin(t * 23);
  return `<path d="M-90 0 L-70 -40 H70 L90 0Z" fill="#3E4450" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/><rect x="-26" y="-190" width="52" height="152" rx="8" fill="#B9C3CD" stroke="${P.ink}" stroke-width="6"/><rect x="-34" y="-110" width="68" height="26" rx="6" fill="#8E9AA8" stroke="${P.ink}" stroke-width="5"/>`
    + `<path d="M-30 -186 Q-36 ${n2(-186 - h * .55)} ${n2(3 * Math.sin(t * 9))} ${n2(-186 - h)} Q36 ${n2(-186 - h * .55)} 30 -186Z" fill="url(#e20Flame)" stroke="#1F4FA8" stroke-width="4" opacity=".95"/>`
    + `<path d="M-14 -186 Q-14 ${n2(-186 - h * .35)} 0 ${n2(-186 - h * .5)} Q14 ${n2(-186 - h * .35)} 14 -186Z" fill="#E6F4FF" opacity=".9"/>`; }
// the flame's tip on a burner at (x, y) scale k
const flameTip = (x, y, k) => [x, y - 330 * k];
// a beaker of cold water with ice (origin the middle of its foot), 360 wide, 380 tall; { back, front }; WL the water's surface
const BKW = 360, BKH = 380, BKWL = -250;
function beakerE22(t, o = {}) { const wob = 2 * Math.sin(t * 2.6), id = e22id("bk");
  const glass = `M${-BKW / 2} ${-BKH} V-20 Q${-BKW / 2} 0 ${-BKW / 2 + 20} 0 H${BKW / 2 - 20} Q${BKW / 2} 0 ${BKW / 2} -20 V${-BKH}`;
  const back = `<path d="${glass}" fill="#EAF6FD" opacity=".5"/>`;
  let front = `<clipPath id="${id}"><path d="${glass}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${-BKW / 2}" y="${n2(BKWL + wob)}" width="${BKW}" height="${-BKWL + 10}" fill="url(#e22Cold)" opacity=".72"/></g>`
    + [[-110, 10], [100, -12]].map(([x, r], i) => `<g transform="translate(${x} ${n2(BKWL - 4 + 3 * Math.sin(t * 1.7 + i))}) rotate(${r})">${iceCube20(t, 56)}</g>`).join("")
    + `<path d="${glass}" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><path d="M${-BKW / 2 - 14} ${-BKH} H${BKW / 2 + 14}" stroke="#5E95B8" stroke-width="8" stroke-linecap="round"/>`
    + `<path d="M${-BKW / 2 + 26} ${-BKH + 30} V-40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>` + T(BKW / 2 - 90, -60, "COLD WATER", 28, COLD22, { read: 1 });
  return { back, front }; }

/* ---------------------------------------------------------------- the flask and the balloon ---------------------------------------------------------------- */
// a conical flask (origin: the middle of its base), 300 wide, the neck 84 wide from y -300 to -390; the balloon over the mouth: o.inf 0
// floppy (a limp red skin drooping to one side) .. 1 full (a round balloon above the neck); o.glow: the air inside warm (0..1)
function balloonE22(t, inf, x, y) { const r = lerp(46, 150, inf), sag = 1 - inf, sw = 3 * Math.sin(t * 1.6) * (1 - sag);
  const round = (op) => `<g transform="translate(${x} ${y}) rotate(${n2(sw)})" opacity="${n2(op)}"><path d="M-40 0 Q${n2(-r * 1.05)} ${n2(-r * .4)} ${n2(-r * .9)} ${n2(-r * 1.25)} Q0 ${n2(-r * 2.4)} ${n2(r * .9)} ${n2(-r * 1.25)} Q${n2(r * 1.05)} ${n2(-r * .4)} 40 0Z" fill="url(#e22Balloon)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="${n2(-r * .38)}" cy="${n2(-r * 1.4)}" rx="${n2(r * .16)}" ry="${n2(r * .28)}" fill="#fff" opacity=".5"/><rect x="-46" y="-8" width="92" height="26" rx="8" fill="#C8202A" stroke="${P.ink}" stroke-width="6"/></g>`;
  // floppy: a limp skin flopped over to the right; between inf .3 and .55 the two shapes cross-fade (no pop)
  const k = sag, fo = 1 - ss(.3, .55, inf);
  if (fo <= .01) return round(1);
  return (fo < .99 ? round(1 - fo) : "") + `<g transform="translate(${x} ${y})" opacity="${n2(fo)}"><path d="M-40 0 Q-60 -70 -10 ${n2(-90 - 20 * (1 - k))} Q${n2(60 + 40 * k)} -120 ${n2(110 + 30 * k)} ${n2(-40 + 30 * k)} Q${n2(120 + 30 * k)} ${n2(10 + 20 * k)} ${n2(80 + 20 * k)} ${n2(-6 + 10 * k)} Q40 -40 40 0Z" fill="url(#e22Balloon)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-14 -60 Q20 -78 50 -66 M10 -40 Q40 -52 70 -36" stroke="#A8141E" stroke-width="5" fill="none" opacity=".7"/><rect x="-46" y="-8" width="92" height="26" rx="8" fill="#C8202A" stroke="${P.ink}" stroke-width="6"/></g>`; }
const FKH = 390;
function flaskE22(t, o = {}) { const g = clamp(o.glow || 0), id = e22id("fk");
  const shape = `M-150 -14 Q-150 0 -130 0 H130 Q150 0 150 -14 L42 -300 V${-FKH} H-42 V-300Z`;
  let s = `<clipPath id="${id}"><path d="${shape}"/></clipPath><path d="${shape}" fill="#EAF6FD" opacity=".6"/>`;
  if (g > .02) s += `<g clip-path="url(#${id})"><ellipse cx="0" cy="${n2(-150 - 120 * g)}" rx="${n2(160 + 40 * g)}" ry="${n2(150 + 170 * g)}" fill="url(#e22Air)" opacity="${n2(g)}"/></g>`;
  s += T(0, -90, "AIR", 40, "#2F6FA8", { read: 1 });
  s += `<path d="${shape}" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><path d="M-110 -30 L-20 -270" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`
    + balloonE22(t, o.inf === undefined ? 1 : o.inf, 0, -FKH + 8);
  return s; }
// a shallow metal tray of hot water (origin the middle of its base), 560 wide; { back, front }
function trayE22(t, o = {}) { const wob = 1.5 * Math.sin(t * 2.4);
  return { back: `<ellipse cx="0" cy="6" rx="300" ry="14" fill="${P.ink}" opacity=".16"/><path d="M-280 -70 H280 L262 0 H-262Z" fill="#9AA5B1" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`,
    front: `<rect x="-270" y="${n2(-56 + wob)}" width="540" height="${n2(50 - wob)}" fill="url(#e22Hot)" opacity=".8"/><path d="M-280 -70 H280 L262 0 H-262Z" fill="none" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/><rect x="-262" y="-24" width="524" height="24" fill="#C9D2DC" stroke="${P.ink}" stroke-width="5"/>`
      + (o.tag === false ? "" : `<g transform="translate(150 -12)"><rect x="-104" y="-22" width="208" height="44" rx="10" fill="#FFFDF4" stroke="${P.ink}" stroke-width="4"/>${T(0, 10, "HOT WATER", 28, "#C2410C", { read: 1 })}</g>`) }; }

// THE RIDE (screen units): inside the flask: the glass walls slope in to the neck at the top, the balloon over the mouth above; the warm air
// a glow that swells up (o.rise 0..1) into the neck; the floor (the flask's base) at FLR
const FLR = 990;
function flaskInE22(t, o = {}) { const g = clamp(o.glow === undefined ? 1 : o.glow), rise = clamp(o.rise || 0), cool = clamp(o.cool || 0);
  let s = `<rect width="1920" height="1080" fill="${cool > .5 ? "#CFE6F5" : "#FBE6D2"}"/>`;
  s += `<ellipse cx="960" cy="${n2(lerp(800, 560, rise))}" rx="${n2(lerp(900, 1100, rise))}" ry="${n2(lerp(420, 760, rise))}" fill="url(#e22Air)" opacity="${n2(g * (1 - cool * .8))}"/>`;
  // the glass walls (thick, pale blue), the neck at the top middle, the balloon's mouth above
  s += `<path d="M-40 1100 L-40 ${FLR} L640 120 V-40 M1960 1100 L1960 ${FLR} L1280 120 V-40" fill="none" stroke="#5E95B8" stroke-width="40" opacity=".55"/><path d="M-40 ${FLR} L640 120 V-40 M1960 ${FLR} L1280 120 V-40" fill="none" stroke="#fff" stroke-width="10" opacity=".7"/>`
    + `<path d="M0 1080 L0 ${FLR + 20} L620 160 V0 H0Z M1920 1080 L1920 ${FLR + 20} L1300 160 V0 H1920Z" fill="#DDEFF9" opacity=".55"/>`
    + `<rect x="0" y="${FLR}" width="1920" height="${1080 - FLR}" fill="#C9E4F3" stroke="#5E95B8" stroke-width="8"/>`;
  if (rise > .02) s += [700, 960, 1220].map((x, i) => HL21(t, x, 760, x + (x - 960) * -.25, lerp(760, 200, rise), { w: 14, amp: 10, wl: 50, ph: i * 1.3, col: "#FF8A2A" })).join("");
  return s; }
// inside the balloon (screen units): the red skin all round; o.inf 1 a high round dome far above, 0 the skin sagging down in folds
function balloonInE22(t, o = {}) { const inf = clamp(o.inf === undefined ? 1 : o.inf), sag = 1 - inf, br = 2 * Math.sin(t * 1.4);
  let s = `<rect width="1920" height="1080" fill="#FFD4C8"/><ellipse cx="960" cy="${n2(1150 - 420 * inf)}" rx="${n2(820 + 300 * inf + br)}" ry="${n2(700 + 360 * inf + br)}" fill="#FFE9DE"/>`;
  s += `<path d="M0 0 H1920 V1080 H0Z M960 ${n2(80 + 600 * sag)} C${n2(1500 + 200 * inf)} ${n2(80 + 600 * sag)} ${n2(1820 - 200 * sag)} ${n2(700 - 100 * sag)} 1800 1080 H120 C${n2(100 + 200 * sag)} ${n2(700 - 100 * sag)} ${n2(420 - 200 * inf)} ${n2(80 + 600 * sag)} 960 ${n2(80 + 600 * sag)}Z" fill="url(#e22Balloon)" fill-rule="evenodd" opacity=".92"/>`;
  if (sag > .3) s += [[-1, 380], [1, 460], [-1, 1500], [1, 1560]].map(([d, x], i) => `<path d="M${x} ${n2(lerp(500, 300, sag))} q${d * 60} ${n2(200 * sag)} ${d * 10} ${n2(420 * sag)}" stroke="#A8141E" stroke-width="10" fill="none" opacity=".6"/>`).join("");
  s += `<path d="M700 1080 Q960 1040 1220 1080" fill="#C8202A"/>`;
  return s; }

/* ---------------------------------------------------------------- liquids, roads ---------------------------------------------------------------- */
// a test tube of coloured water (origin: its round bottom), 120 wide, 420 tall, a rubber stopper, a thin glass tube up through it; o.level
// 0..1: the water's height up the thin tube above the stopper (0 the starting mark)
function tubeE22(t, o = {}) { const lv = clamp(o.level || 0), top = -420, th = -560 - 300 * lv;
  return `<path d="M-60 ${top} V-60 A60 60 0 0 0 60 -60 V${top}" fill="#7B5CF6" opacity=".85"/><path d="M-60 ${top} V-60 A60 60 0 0 0 60 -60 V${top}" fill="none" stroke="#5E95B8" stroke-width="8"/>`
    + `<rect x="-14" y="-760" width="28" height="${760 + top + 20}" fill="#EAF6FD" stroke="#5E95B8" stroke-width="5"/><rect x="-8" y="${n2(th)}" width="16" height="${n2(-th + top)}" fill="#7B5CF6"/>`
    + `<path d="M-70 ${top - 50} H70 L62 ${top + 10} H-62Z" fill="#4A4F57" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-30 -560 H30" stroke="${P.ink}" stroke-width="5"/><path d="M-40 ${top + 40} V-80" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/>`; }
const tubeLevelY = (lv) => -560 - 300 * clamp(lv);
// a road seen from the side (origin: the middle of the joint, on the road's top), 1600 wide, the slabs 140 deep with soil under them;
// o.gap the joint's gap (px), o.crack: no gap, the slabs pushed up and cracked
function roadE22(t, o = {}) { const g = o.gap === undefined ? 40 : o.gap, d = 140;
  let s = `<rect x="-900" y="${d}" width="1800" height="260" fill="#8A6A4A"/><rect x="-900" y="${d}" width="1800" height="30" fill="#6E5236"/>`;
  if (o.crack) { const up = 70;
    s += `<path d="M-900 0 H-60 L0 ${-up} L60 0 H900 V${d} H-900Z" fill="url(#e22Conc)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-900 -24 H-60 L0 ${-up - 24} L60 -24 H900 V0 H60 L0 ${-up} L-60 0 H-900Z" fill="url(#e22Tar)" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
      + `<path d="M-8 ${-up - 20} L14 ${-up + 30} L-10 ${-up + 70} L18 10 L-6 60 L10 ${d}" fill="none" stroke="${P.ink}" stroke-width="9" stroke-linejoin="round"/>`
      + `<path d="M-330 -12 l20 30 l-16 26 l18 40 M380 -12 l-18 34 l14 28" fill="none" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`; }
  else s += [-1, 1].map((sd) => { const x0 = sd * g / 2, x1 = sd * 900; return `<path d="M${x0} -24 H${x1} V${d} H${x0}Z" fill="url(#e22Conc)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><rect x="${Math.min(x0, x1)}" y="-24" width="${Math.abs(x1 - x0)}" height="24" fill="url(#e22Tar)" stroke="${P.ink}" stroke-width="6"/>`
      + [0, 1, 2].map((i) => `<rect x="${n2(x0 + sd * (120 + i * 260) - (sd < 0 ? 140 : 0))}" y="-30" width="140" height="10" fill="#FFFFFF"/>`).join(""); }).join("");
  return s; }
// the joint's gap edges at a given gap (for the red trace)
const gapTrace = (g, y0 = -30, y1 = 150) => `M${-g / 2} ${y0} V${y1} M${g / 2} ${y0} V${y1}`;

/* ---------------------------------------------------------------- the state of matter ---------------------------------------------------------------- */
// one box of the state card (origin its middle), 440 x 400: ICE (an ice cube on a plate, o.melt rounds it and grows a puddle), WATER (a glass
// of water), STEAM (only the word: a pale box with a dashed line, FLAG 2)
function stateBoxE22(t, kind, o = {}) { const lit = clamp(o.lit === undefined ? 1 : o.lit), m = clamp(o.melt || 0);
  const col = kind === "ICE" ? "#2F7FD0" : kind === "WATER" ? "#1F9AB0" : "#7A6FA8";
  let s = `<g filter="url(#drop)"><rect x="-220" y="-200" width="440" height="400" rx="30" fill="#FFFDF6" stroke="${col}" stroke-width="10" ${kind === "STEAM" ? `stroke-dasharray="26 14"` : ""}/></g>`;
  if (kind === "ICE") s += `<ellipse cx="0" cy="70" rx="${n2(130 + 30 * m)}" ry="${n2(18 + 6 * m)}" fill="#F7F4EE" stroke="${P.ink}" stroke-width="5"/>` + (m > .02 ? `<ellipse cx="10" cy="64" rx="${n2(30 + 90 * m)}" ry="${n2(6 + 10 * m)}" fill="#9FD6F2" stroke="#3E83B5" stroke-width="4"/>` : "") + `<g transform="translate(0 ${n2(10 + 14 * m)}) scale(${n2(1 - .3 * m)})">${iceCube20(t, 110, { melt: m })}</g>`;
  else if (kind === "WATER") s += `<path d="M-70 -80 L-56 80 H56 L70 -80Z" fill="#EAF6FD" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/><path d="M-64 -20 L-54 76 H54 L64 -20Z" fill="url(#e22Cold)" opacity=".8"/><path d="M-50 -60 V60" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>`;
  else s += `<rect x="-150" y="-110" width="300" height="200" rx="24" fill="#EFEAFB" opacity=".8"/>`;
  s += T(0, kind === "STEAM" ? 26 : 160, kind, kind === "STEAM" ? 84 : 56, col, { read: 1 });
  return OP(lit, s); }
// a HEAT GAINED (orange, pointing right) or HEAT LOST (blue, pointing left) arrow (origin its middle), 300 long; u grows it
function arrowE22(gain, u = 1, dir) { if (u <= .02) return ""; const L = 220 * u, col = gain ? HOT22 : COLD22, sd = dir || (gain ? 1 : -1), x0 = -sd * 110, x1 = x0 + sd * L;
  return `<path d="M${x0} 0 H${n2(x1)}" stroke="${P.ink}" stroke-width="30" stroke-linecap="round"/><path d="M${x0} 0 H${n2(x1)}" stroke="${col}" stroke-width="18" stroke-linecap="round"/>`
    + `<path d="M${n2(x1 - sd * 30)} -34 L${n2(x1 + sd * 14)} 0 L${n2(x1 - sd * 30)} 34Z" fill="${col}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`; }

/* ---------------------------------------------------------------- Pip's notes ---------------------------------------------------------------- */
// EP21's easel (origin = the middle of its feet; the cream sheet x -760..760, y -930..-190), Pip's two lines with a small drawing each:
// 1 "When an object gains heat, / it expands." (a hot ball too big for a ring) · 2 "Roads have gaps so they can / contract on hot days."
// (a road with a gap, a hot Sun above it). o.strike: red through "contract" · o.fix: the green "expand" written under it (the doodle's two
// slabs then drawn pushing towards the gap: before the fix they are drawn pulling apart, his mistake)
const NTS22 = 46, NX22 = -650;
function easelE22(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = P.ink, z = NTS22) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-762" r="28" fill="#4FA23A"/>` + T(-694, -749, "1", 38, "#fff") + row(NX22, -748, "When an object gains heat,") + row(NX22, -680, "it expands.") + `<path d="M-720 -644 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1160" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const w = "contract", ww = tw(w, NTS22, 700, FAM22);
  s += `<circle cx="-694" cy="-590" r="28" fill="#4FA23A"/>` + T(-694, -577, "2", 38, "#fff") + row(NX22, -576, "Roads have gaps so they can") + row(NX22, -508, w, st > .5 ? "#8E86A8" : P.ink) + row(NX22 + ww, -508, " on hot days.");
  if (st > .02) s += `<path d="M${n2(NX22 - 6)} -524 H${n2(NX22 - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const fw = "expand", z = NTS22 + 4, wf = tw(fw, z, 700, FAM22), cid = e22id("nfx");
    s += `<clipPath id="${cid}"><rect x="${n2(NX22 - 30)}" y="-478" width="${n2(fx * (wf + 60))}" height="84"/></clipPath><g clip-path="url(#${cid})"><text x="${n2(NX22)}" y="-424" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${fw}</text><path d="M${n2(NX22 - 22)} -468 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -380 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the drawings: line 1 the hot ball resting on the ring; line 2 a road with a gap under a hot Sun
  s += `<g transform="translate(560 -690) scale(.42)">${ringBackE22(0, 40)}<g transform="translate(0 -14)">${ballE22(BALLH, { hot: 1 })}</g>${ringFrontE22(0, 40)}</g>`;
  s += `<g transform="translate(560 -500) scale(.17)">${roadE22(t, { gap: 120 })}</g><circle cx="650" cy="-590" r="22" fill="${P.sun}" stroke="#E8A400" stroke-width="5"/>`
    + (fx > .5 ? HL21(t, 470, -534, 535, -534, { w: 6, amp: 3, wl: 12 }) + HL21(t, 650, -534, 585, -534, { w: 6, amp: 3, wl: 12, ph: 1 })
      : HL21(t, 535, -534, 470, -534, { w: 6, amp: 3, wl: 12 }) + HL21(t, 585, -534, 650, -534, { w: 6, amp: 3, wl: 12, ph: 1 }));
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#E7E0FF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#5B3FD6", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// picture box x -220..220, y -180..140: the jar upside down in the bowl of hot water, then 1 short arrows pressing IN on the lid, 2 the lid
// with a small gap and a twist arrow, 3 the lid's edge drooping with drips
function cardPicE22(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#FFF3E2"/>`;
  s += TF(0, 132, .8, jarInBowlE22(t, { water: "hot", gap: n === 2 ? 1 : 0 }));
  const ly = 132 + (-14 - LH22 / 2) * .8;
  if (n === 1) s += [-1, 1].map((sd) => `<path d="M${sd * 205} ${n2(ly)} H${sd * 104}" stroke="${P.ink}" stroke-width="16" stroke-linecap="round"/><path d="M${sd * 205} ${n2(ly)} H${sd * 104}" stroke="#3A8DFF" stroke-width="8" stroke-linecap="round"/><path d="M${sd * 122} ${n2(ly - 20)} L${sd * 98} ${n2(ly)} L${sd * 122} ${n2(ly + 20)}" fill="none" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`).join("");
  if (n === 2) s += `<path d="M-150 ${n2(ly - 70)} A150 40 0 0 0 150 ${n2(ly - 70)}" fill="none" stroke="${P.ink}" stroke-width="16" stroke-linecap="round"/><path d="M-150 ${n2(ly - 70)} A150 40 0 0 0 150 ${n2(ly - 70)}" fill="none" stroke="#7B5CF6" stroke-width="8" stroke-linecap="round"/><path d="M128 ${n2(ly - 96)} L156 ${n2(ly - 68)} L120 ${n2(ly - 56)}" fill="none" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (n === 3) s += [-50, 10, 60].map((x, i) => drop20(x, ly + 40 + 24 * ((t * .8 + i * .33) % 1), 9)).join("") + `<path d="M-64 ${n2(ly + 12)} q10 26 20 0 q10 30 22 0 q12 24 24 0 q10 28 20 0" fill="#C2CBD4" stroke="${P.ink}" stroke-width="5"/>`;
  return s; }
