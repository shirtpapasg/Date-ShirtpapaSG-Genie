// p5e19art.js: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood | What Is Your Heart Pumping? | P5 EP19" (3 Dec 2026):
// the code art of the episode (no new paintings). Loaded after p5e18art.js; reuses EP16's lungs (LUNGL516 / LUNGR516) and the gas colours.
// Every name ends in 519 (EP5's lesson: a new name can clash with an older art file).
//   BG.field519       the school field before PE (world -192..2112 x -108..1188): the sky, the school block far off, the red running track,
//                     the grass, a wooden bench in front (FIELD519.sy its seat top: the buddies sit ON it)
//   bottle519 / sandwich519 / heldBottle519 / heldSandwich519   Basil's water bottle and sandwich (on the bench; held in the paws of his
//                     SITTING (talking) painting, P4 EP20's held prop)
//   heart519          the heart (the ORGAN, never a love-heart symbol): maroon, rounded, a little tilted, two short blood vessels at its top;
//                     it beats (about 75 a minute); never chambers or valves
//   body519           the circulatory system in a simple neutral body outline (front view, origin between the feet, about 1000 tall): the
//                     heart a little to the body's left in the chest, the red blood vessels to the head, the arms and fingers, the legs and
//                     toes; o.lit {heart, vessels}; o.dim; o.lungs (the pink lungs, faint); o.flow (chevrons the way the blood flows); o.drop
//   drop519           a drop of blood (bright red; o.dark: darker red), the riders' raft in the ride
//   tag519 / riders519  a word rider (OXYGEN, CARBON DIOXIDE, DIGESTED FOOD, WATER): a small word pill (a gas is a word, never a dot)
//   vesselCut519      one blood vessel cut away: red blood flowing inside the way the arrow points (o.dark: the darker red from the body)
//   loop519           the loop: LUNGS (top) -> HEART -> BODY (bottom) -> HEART -> LUNGS, curved arrows (flow only, never numbered)
//   rideLung519 / rideHeart519 / rideTube519 / rideMuscle519   the ride's grounds (screen units)
//   cardPic519        the card pictures (1 OXYGEN, DIGESTED FOOD AND WATER, 2 AIR, 3 ONLY OXYGEN), 0 the lock-in ring's picture
//   easelP519         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 1: "The lungs pump blood around the
//                     body." (o.strike: red through "lungs pump"; o.fix: the green rewrite "The heart pumps blood around the body.")
// THE SCIENCE IN THE PICTURES (P5 vocabulary): the circulatory system is the heart, the blood vessels and the blood; the heart (maroon,
// about the size of a fist, in the chest a little to the left) pumps blood through the blood vessels to all parts of the body; blood is
// ALWAYS red (from the body a darker red, never blue); blood carries oxygen, digested food and water to the body parts and carbon dioxide
// away; both gases are on board all the way round, in different amounts. Never artery, vein, capillary, chambers or valves; no needles.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e519Sky", [[0, "#7CC8F2"], [.65, "#C4E9FB"], [1, "#EAF8FF"]]) + lg("e519Grass", [[0, "#8FD066"], [1, "#5DAA3E"]])
  + rg("e519Heart", [[0, "#C2475A"], [.55, "#93243C"], [1, "#5E1026"]], .38, .32, .8) + lg("e519Skin", [[0, "#F4FAFF"], [1, "#D6EAF8"]])
  + lg("e519Blood", [[0, "#F0324A"], [.5, "#D7263D"], [1, "#B5162E"]]) + lg("e519BloodDk", [[0, "#A8233A"], [.5, "#8E1B30"], [1, "#6E1426"]])
  + lg("e519Wall", [[0, "#F7A9B4"], [1, "#E07A8C"]]) + rg("e519Glow", [[0, "#FFF6B0", .95], [1, "#FFF6B0", 0]])
  + lg("e519Bottle", [[0, "#BFE6FF", .85], [.5, "#E9F7FF", .6], [1, "#9ED3F5", .85]], 1, 0) + lg("e519Muscle", [[0, "#E8707E"], [1, "#B83A50"]]))(window.XDEFSE4C);
const INK519 = INK516, FAM519 = "Atkinson Hyperlegible";
const OXC519 = GAS516.o, COC519 = GAS516.c, FOODC519 = "#E07A10", WATC519 = "#2F7FC1", RED519 = "#D7263D", DRED519 = "#8E1B30";
let _i519 = 0; const id519 = (p) => p + "519_" + (++_i519);
const glow519 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e519Glow)" opacity="${n2(a)}"/>` : "";
const beat519 = (t) => Math.pow(Math.max(0, Math.sin(2 * Math.PI * 1.25 * t)), 6);   /* about 75 beats a minute */
const arrow519 = (x0, y0, x1, y1, col, a = 1, w = 26) => arrow518(x0, y0, x1, y1, col, a, w);
// a curved arrow along a quadratic (x0,y0) -> (x1,y1) through the control (cx,cy); a = how much of it is drawn
function carrow519(x0, y0, cx, cy, x1, y1, col, a = 1, w = 22) { if (a <= .02) return ""; const N = 24, pts = []; for (let i = 0; i <= N * a; i++) { const u = i / N; pts.push([(1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * cx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * cy + u * u * y1]); }
  if (pts.length < 2) return ""; const [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 2], ang = Math.atan2(ey - py, ex - px), d = pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
  const hx = ex + Math.cos(ang) * w * .9, hy = ey + Math.sin(ang) * w * .9, nx = -Math.sin(ang) * w * 1.15, ny = Math.cos(ang) * w * 1.15;
  return `<path d="${d}" stroke="${INK519}" stroke-width="${w + 12}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`
    + `<path d="M${n2(ex + nx)} ${n2(ey + ny)} L${n2(hx)} ${n2(hy)} L${n2(ex - nx)} ${n2(ey - ny)}Z" fill="${col}" stroke="${INK519}" stroke-width="6" stroke-linejoin="round"/>`; }

/* ================================================================ the school field ================================================================ */
const FIELD519 = { sy: 820, x0: 160, x1: 1760 };   // the bench seat top (the buddies sit on it) and its ends
BG.field519 = () => { let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e519Sky)"/>`;
  for (const [x, y, k] of [[200, 110, 1], [900, 60, .7], [1650, 130, 1.05]]) s += `<g transform="translate(${x} ${y}) scale(${k})" opacity=".92"><ellipse rx="120" ry="40" fill="#fff"/><ellipse cx="-70" cy="10" rx="70" ry="32" fill="#fff"/><ellipse cx="80" cy="12" rx="80" ry="30" fill="#fff"/><ellipse cx="10" cy="-26" rx="70" ry="38" fill="#fff"/></g>`;
  // the school block far off (plain, no names): a long low building, rows of windows, a covered walkway
  s += `<rect x="-200" y="300" width="2330" height="150" fill="#F1E3C6"/><rect x="-200" y="290" width="2330" height="20" fill="#C9775A"/>` + [...Array(26)].map((_, i) => `<rect x="${-170 + i * 90}" y="330" width="56" height="40" rx="4" fill="#8FB8D6"/><rect x="${-170 + i * 90}" y="392" width="56" height="40" rx="4" fill="#8FB8D6"/>`).join("");
  s += [...Array(7)].map((_, i) => { const x = -80 + i * 330; return `<ellipse cx="${x}" cy="430" rx="110" ry="70" fill="#4E9A48"/><ellipse cx="${x + 60}" cy="410" rx="80" ry="60" fill="#5FAE52"/>`; }).join("");
  // the field and the red running track (two white lanes)
  s += `<rect x="-200" y="450" width="2330" height="760" fill="url(#e519Grass)"/><path d="M-200 520 Q960 470 2130 520 L2130 610 Q960 560 -200 610Z" fill="#C8553D"/><path d="M-200 550 Q960 500 2130 550 M-200 580 Q960 530 2130 580" stroke="#fff" stroke-width="4" fill="none" opacity=".85"/>`;
  for (let i = 0; i < 46; i++) { const x = -180 + i * 50, y = 660 + 460 * hash(i, 91); s += `<path d="M${x} ${n2(y)} l8 -24 l8 24 M${x + 10} ${n2(y)} l10 -18" stroke="#4A9036" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  // the bench (wooden slats on green metal legs), the seat at FIELD519.sy
  const { sy, x0, x1 } = FIELD519;
  s += `<ellipse cx="${(x0 + x1) / 2}" cy="${sy + 170}" rx="${(x1 - x0) / 2 + 60}" ry="26" fill="${INK519}" opacity=".16"/>`
    + `<path d="M${x0 + 60} ${sy + 20} V${sy + 170} M${x1 - 60} ${sy + 20} V${sy + 170} M${(x0 + x1) / 2} ${sy + 20} V${sy + 170}" stroke="#3E6E4A" stroke-width="22" stroke-linecap="round"/>`
    + `<rect x="${x0}" y="${sy}" width="${x1 - x0}" height="34" rx="10" fill="#B9773E" stroke="#7E4F27" stroke-width="5"/><rect x="${x0 + 10}" y="${sy + 40}" width="${x1 - x0 - 20}" height="26" rx="8" fill="#A9693A" stroke="#7E4F27" stroke-width="5"/>`;
  return s; };

/* ================================================================ Basil's water bottle and sandwich ================================================================ */
// origin = the bottom middle; h its height
function bottle519(t, h = 220, o = {}) { const w = h * .4, lv = clamp(o.level === undefined ? .8 : o.level), id = id519("bt"), ang = o.ang || 0, ar = ang * Math.PI / 180, ext = h * .82 * Math.abs(Math.cos(ar)) + w * Math.abs(Math.sin(ar)), sy = -h * .41 + ext * (.5 - lv), body = `M${n2(-w / 2)} ${n2(-h * .08)} Q${n2(-w / 2)} 0 ${n2(-w / 2 + 10)} 0 H${n2(w / 2 - 10)} Q${n2(w / 2)} 0 ${n2(w / 2)} ${n2(-h * .08)} V${n2(-h * .72)} Q${n2(w / 2)} ${n2(-h * .8)} ${n2(w * .28)} ${n2(-h * .84)} H${n2(-w * .28)} Q${n2(-w / 2)} ${n2(-h * .8)} ${n2(-w / 2)} ${n2(-h * .72)}Z`;
  return `<ellipse cx="0" cy="3" rx="${n2(w * .6)}" ry="${n2(h * .04)}" fill="${INK519}" opacity=".18"/><clipPath id="${id}"><path d="${body}"/></clipPath>`
    + `<path d="${body}" fill="url(#e519Bottle)"/><g clip-path="url(#${id})"><g transform="rotate(${n2(-ang)} 0 ${n2(-h * .41)})"><rect x="${n2(-h)}" y="${n2(sy)}" width="${n2(h * 2)}" height="${n2(h * 2)}" fill="#5DB4EA" opacity=".75"/><path d="M${n2(-h)} ${n2(sy)} q${n2(h / 2)} ${n2(-6 * Math.sin(t * 3))} ${n2(h)} 0 t${n2(h)} 0" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/></g></g>`
    + `<path d="${body}" fill="none" stroke="${INK519}" stroke-width="6" stroke-linejoin="round"/><path d="M${n2(-w * .3)} ${n2(-h * .12)} V${n2(-h * .66)}" stroke="#fff" stroke-width="${n2(w * .1)}" stroke-linecap="round" opacity=".7"/>`
    + `<rect x="${n2(-w * .3)}" y="${n2(-h)}" width="${n2(w * .6)}" height="${n2(h * .17)}" rx="8" fill="#2F6FD6" stroke="${INK519}" stroke-width="6"/>`; }
// a triangle sandwich standing on its edge (origin the bottom middle); o.bite 0..1 a round bite out of its top corner
function sandwich519(t, k = 1, o = {}) { const id = id519("sw"), b = clamp(o.bite || 0);
  const tri = "M-110 0 L110 0 L-10 -150Z";
  return `<g transform="scale(${n2(k)})"><ellipse cx="0" cy="3" rx="120" ry="10" fill="${INK519}" opacity=".18"/><clipPath id="${id}"><path d="M-200 -300 H200 V20 H-200Z${b > .02 ? ` M${n2(-10 + 0)} -150 m-${n2(46 * b)} 0 a${n2(46 * b)} ${n2(46 * b)} 0 1 0 ${n2(92 * b)} 0 a${n2(46 * b)} ${n2(46 * b)} 0 1 0 -${n2(92 * b)} 0Z` : ""}" clip-rule="evenodd"/></clipPath>`
    + `<g clip-path="url(#${id})"><path d="${tri}" fill="#F1C98A" stroke="#B98A4A" stroke-width="14" stroke-linejoin="round"/><path d="M-80 -14 L80 -14 L-8 -122Z" fill="#FFF2D6"/><path d="M-72 -30 Q-20 -40 50 -26" stroke="#5FAE43" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-60 -48 Q-10 -58 36 -46" stroke="#E8574A" stroke-width="10" fill="none" stroke-linecap="round"/>`
    + `<path d="${tri}" fill="none" stroke="${INK519}" stroke-width="6" stroke-linejoin="round"/></g></g>`; }
// o.ang: the bottle's turn in degrees; the water keeps a level (world-horizontal) surface and lies at the low end (fix 12 Dec)
// held in Basil's SITTING (talking) painting: his paws meet in front of his tummy (sprite px about 440..530, 470..520)
function heldBottle519(o = {}) { return (name, t) => { if (!/^basil_sit_/.test(name)) return ""; const tilt = typeof o.tilt === "function" ? o.tilt(t) : (o.tilt || 0), lv = typeof o.level === "function" ? o.level(t) : (o.level === undefined ? .8 : o.level);
  return `<g transform="translate(${n2(486 + 262 * tilt)} ${n2(560 - 395 * tilt)}) rotate(${n2(-120 * tilt)})">${bottle519(t, 200, { level: lv, ang: -120 * tilt })}</g>`; }; }
function heldSandwich519(o = {}) { return (name, t) => { if (!/^basil_sit_/.test(name)) return ""; const bite = typeof o.bite === "function" ? o.bite(t) : (o.bite || 0);
  return `<g transform="translate(486 548) rotate(-4)">${sandwich519(t, .8, { bite })}</g>`; }; }

/* ================================================================ the heart (the organ) ================================================================ */
// origin = its middle; about 280 wide, 330 tall with its top vessels (k scales it). Maroon, rounded, a little tilted; it beats.
const HEARTD519 = "M-30 -110 C-100 -125 -145 -60 -138 10 C-130 85 -55 135 20 160 C60 140 130 80 135 0 C140 -70 95 -115 30 -105 C10 -102 -10 -104 -30 -110Z";
function heart519(t, k = 1, o = {}) { const b = o.still ? 0 : beat519(t + (o.ph || 0)), sc = 1 + .11 * b;   /* fix 12 Dec: a beat you can see even when small */
  const tubes = `<path d="M-62 -96 C-70 -140 -88 -168 -96 -190" stroke="${INK519}" stroke-width="50" fill="none" stroke-linecap="round"/><path d="M-62 -96 C-70 -140 -88 -168 -96 -190" stroke="${DRED519}" stroke-width="36" fill="none" stroke-linecap="round"/>`
    + `<path d="M-4 -96 C-12 -170 30 -214 72 -204 C108 -196 118 -162 110 -120" stroke="${INK519}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M-4 -96 C-12 -170 30 -214 72 -204 C108 -196 118 -162 110 -120" stroke="${RED519}" stroke-width="40" fill="none" stroke-linecap="round"/>`
    + `<path d="M50 -100 C56 -130 64 -150 74 -166" stroke="${INK519}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M50 -100 C56 -130 64 -150 74 -166" stroke="${DRED519}" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  const body = `<path d="${HEARTD519}" fill="url(#e519Heart)" stroke="${INK519}" stroke-width="9" stroke-linejoin="round"/>`
    + `<path d="M14 -98 C2 -30 28 50 58 126" stroke="#5E1026" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/><path d="M24 -20 C50 -10 76 10 96 40 M18 40 C-10 50 -40 70 -60 96" stroke="#C2475A" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>`
    + `<ellipse cx="-78" cy="-38" rx="28" ry="50" fill="#fff" opacity=".22" transform="rotate(20 -78 -38)"/>`;
  return `<g transform="scale(${n2(k)}) rotate(${o.rot === undefined ? -14 : o.rot}) scale(${n2(sc)})">${tubes}${body}</g>`; }

/* ================================================================ the circulatory system in a body outline ================================================================ */
const BODY519 = { heart: [42, -650], head: [0, -905], handL: [-226, -398], handR: [226, -398], footL: [-92, -24], footR: [92, -24], chest: [0, -640], toeL: [-104, -16], toeR: [104, -16] };
// the blood vessels (fix 12 Dec, audit pattern B: the old routes were straight sticks with dead ends, a bar over the belly and a Y over the
// face): ONE CLOSED SYSTEM. Each loop goes OUT of the heart (bright red), branches into a body part (head, both arms and hands, the gut, both
// legs and feet) and comes BACK to the heart (darker red); nothing ends in mid-air. The head loop runs up the neck and round the top of the
// head, never across the face. Body units; out[] starts at the heart, back[] ends at the heart; fan[] = the branches joining them.
const offP519 = (P, d) => P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [p[0] - dy / L * d, p[1] + dx / L * d]; });
const mkLoop519 = (out, d, fan, back) => { const bk = back || offP519(out, d).reverse(); return { out, back: bk, fan }; };
const armOut519 = [[12, -690], [-50, -748], [-140, -768], [-186, -650], [-206, -520], [-216, -436]];
const legOut519 = [[24, -612], [0, -548], [-8, -472], [-54, -436], [-66, -240], [-76, -84], [-86, -48]];
const mirX519 = (P) => P.map(([x, y]) => [-x, y]);
const VLOOP519 = {
  head: mkLoop519([[26, -700], [8, -770], [-12, -840], [-48, -872], [-64, -915], [-50, -958], [-18, -978]], 0, [[0, -990], [0, -952]], [[18, -978], [50, -958], [64, -915], [48, -872], [14, -840], [34, -770], [56, -702]]),
  armL: mkLoop519(armOut519, -18, [[-262, -330], [-232, -318], [-200, -330]]),
  armR: mkLoop519([[64, -700], [110, -752], [150, -768], [186, -650], [206, -520], [216, -436]], 18, [[262, -330], [232, -318], [200, -330]]),
  gut: mkLoop519([[62, -615], [92, -566], [108, -510]], 0, [[150, -468], [122, -440], [92, -452]], [[72, -494], [56, -552], [46, -606]]),
  legL: mkLoop519(legOut519, 16, [[-150, -8], [-108, 2], [-66, 4]]),
  legR: mkLoop519(mirX519(legOut519).map(([x, y], i) => i < 3 ? legOut519[i] : [x, y]), -16, [[150, -8], [108, 2], [66, 4]]) };
const VLOOPS519 = Object.values(VLOOP519);
// with the lungs shown (o.lungs): large vessels leave the top of the heart and branch INTO each lung, and come back to the heart
const VLUNG519 = [mkLoop519([[30, -696], [-20, -742], [-92, -722], [-128, -660]], 0, [[-190, -560], [-140, -530], [-92, -566]], [[-96, -622], [-52, -668], [12, -676]]),
  mkLoop519([[58, -702], [104, -742], [150, -700], [156, -640]], 0, [[204, -560], [156, -530], [112, -566]], [[126, -620], [100, -668], [56, -676]])];
const pl519 = (pts, dx = 0, dy = 0) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0] + dx) + " " + n2(p[1] + dy)).join(" ");
const fanD519 = (L) => { const e1 = L.out[L.out.length - 1], e2 = L.back[0]; return L.fan.map(([cx, cy]) => `M${n2(e1[0])} ${n2(e1[1])} Q${cx} ${cy} ${n2(e2[0])} ${n2(e2[1])}`).join(" "); };
// the old names (kept for the scenes): VROUTES519[9] the right arm's way out; VTRACE519 every loop
const VROUTES519 = []; VROUTES519[9] = VLOOP519.armR.out;
const VTRACE519 = VLOOPS519.map((L) => pl519(L.out) + " " + pl519(L.back)).join(" ");
function body519(t, o = {}) { const L = o.lit || {}, dim = o.dim === undefined ? 0 : o.dim, op = (k) => clamp(1 - dim * (1 - (L[k] || 0))); let s = "";
  // the outline (one merged shape: ink wide, then the skin): head, neck, chest, arms, hands, legs, feet
  const sil = (pad, col) => `<circle cx="0" cy="-905" r="${84 + pad}" fill="${col}"/><rect x="${-30 - pad}" y="${-835 - pad}" width="${60 + 2 * pad}" height="${60 + 2 * pad}" fill="${col}"/>`
    + `<path d="M-150 -800 Q-176 -790 -172 -720 L-142 -440 Q-100 -398 0 -398 Q100 -398 142 -440 L172 -720 Q176 -790 150 -800Z" fill="${col}" stroke="${col}" stroke-width="${pad * 2}" stroke-linejoin="round"/>`
    + `<path d="M-160 -770 L-198 -620 L-226 -440 M160 -770 L198 -620 L226 -440" stroke="${col}" stroke-width="${62 + pad * 2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<circle cx="-228" cy="-400" r="${34 + pad}" fill="${col}"/><circle cx="228" cy="-400" r="${34 + pad}" fill="${col}"/>`
    + `<path d="M-64 -440 L-74 -230 L-82 -50 M64 -440 L74 -230 L82 -50" stroke="${col}" stroke-width="${82 + pad * 2}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<ellipse cx="-100" cy="-24" rx="${58 + pad}" ry="${28 + pad}" fill="${col}"/><ellipse cx="100" cy="-24" rx="${58 + pad}" ry="${28 + pad}" fill="${col}"/>`;
  s += sil(7, INK519) + sil(0, "url(#e519Skin)");
  const bl = ((t + .7) % 4.1) < .13 ? 1 : 0;
  s += [-30, 30].map((dx) => bl ? `<path d="M${dx - 11} -918 q11 6 22 0" stroke="${INK519}" stroke-width="5" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${dx}" cy="-920" rx="9" ry="13" fill="${INK519}"/>`).join("");
  // the lungs, faint (o.lungs): EP16's two pink lungs, scaled into the chest, behind the heart
  if (o.lungs) s += OP(o.lungs, `<g transform="translate(0 -428) scale(.74)">` + [LUNGL516, LUNGR516].map((d) => `<path d="${d}" fill="url(#e516Lung)" stroke="#B5455F" stroke-width="7" stroke-linejoin="round"/>`).join("") + `</g>`);
  // glows behind the lit parts
  s += glow519(BODY519.heart[0], BODY519.heart[1], 150, .9 * (L.heart || 0)) + (L.vessels ? [[-200, -560], [200, -560], [-76, -200], [76, -200], [0, -880]].map(([x, y]) => glow519(x, y, 120, .55 * L.vessels)).join("") : "");
  // the blood vessels: closed loops, out of the heart (bright red) and back to it (darker red), branching in every body part
  const v = VLOOPS519.map((L) => `<path d="${fanD519(L)}" stroke="#C2283E" stroke-width="5" fill="none" stroke-linecap="round"/><path d="${pl519(L.back)}" stroke="${DRED519}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl519(L.out)}" stroke="${RED519}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
  s += OP(op("vessels"), v);
  if (o.lungs) s += OP(Math.max(op("vessels"), op("heart")), VLUNG519.map((L) => `<path d="${fanD519(L)}" stroke="#C2283E" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${pl519(L.back)}" stroke="${RED519}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl519(L.out)}" stroke="${DRED519}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join(""));
  // the flow (o.flow 0..1): white chevrons moving OUT from the heart along the bright red vessels and BACK to it along the darker ones
  if (o.flow) for (const L of VLOOPS519) for (const P of [L.out, L.back]) for (let i = 0; i < 2; i++) { const u = ((i / 2 + t * .4) % 1), [x, y] = along515(P, u), [x2, y2] = along515(P, Math.min(1, u + .02)), a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
    s += OP(o.flow, `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"><path d="M-8 -10 L5 0 L-8 10" stroke="${INK519}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -10 L5 0 L-8 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`); }
  // the heart (maroon, about the size of a fist: compare the hands), a little to the body's left
  s += OP(op("heart"), TF(BODY519.heart[0], BODY519.heart[1], 1, heart519(t, .3)));
  // a drop of blood (o.drop = [x, y]) in a blood vessel
  if (o.drop) s += TF(o.drop[0], o.drop[1], o.dropK || .22, drop519(t, 100, {}));
  return s; }

/* ================================================================ a drop of blood and its riders ================================================================ */
// a drop of blood, pointing back the way it came (origin its middle; r its half-width): bright red, or darker red (o.dark)
function drop519(t, r = 200, o = {}) { const c = o.dark ? "url(#e519BloodDk)" : "url(#e519Blood)", d = `M${n2(-1.55 * r)} 0 Q${n2(-.7 * r)} ${n2(-.66 * r)} 0 ${n2(-.66 * r)} A${n2(r)} ${n2(.66 * r)} 0 0 1 0 ${n2(.66 * r)} Q${n2(-.7 * r)} ${n2(.66 * r)} ${n2(-1.55 * r)} 0Z`, w = 1 + .02 * Math.sin(t * 4);
  return `<g transform="scale(${n2(w)} ${n2(2 - w)})"><path d="${d}" fill="${c}" stroke="${INK519}" stroke-width="${n2(Math.max(5, r * .04))}" stroke-linejoin="round"/><ellipse cx="${n2(r * .25)}" cy="${n2(-r * .32)}" rx="${n2(r * .3)}" ry="${n2(r * .12)}" fill="#fff" opacity=".35"/></g>`; }
const TAGC519 = { OXYGEN: OXC519, "CARBON DIOXIDE": COC519, "DIGESTED FOOD": FOODC519, WATER: WATC519 };
const tag519 = (w, z = 30) => tpill(0, 0, w, z, TAGC519[w] || INK519, "#fff", { w: 700 });
// a row of word riders centred on x (o.gap); each [word, alpha, dy]
function riders519(list, x, y, z = 30, gap = 14) { const ws = list.map(([w]) => tw(w, z, 700) + z * 1.5); let cx = x - (ws.reduce((a, b) => a + b, 0) + gap * (ws.length - 1)) / 2, s = "";
  list.forEach(([w, a = 1, dy = 0], i) => { s += OP(a, TF(cx + ws[i] / 2, y + dy, 1, tag519(w, z))); cx += ws[i] + gap; }); return s; }

/* ================================================================ one blood vessel cut away ================================================================ */
// origin = its middle; len x h; the front wall cut away: red blood flowing (to the right), round blood cells, a flow arrow; o.dark: darker red
function vesselCut519(t, len = 1200, h = 260, o = {}) { const id = id519("vc"), dark = !!o.dark, bc = dark ? "url(#e519BloodDk)" : "url(#e519Blood)", cell = dark ? ["#A12A40", "#6E1426"] : ["#F04A60", "#A8152C"];
  let s = `<rect x="${-len / 2}" y="${-h / 2 - 34}" width="${len}" height="${h + 68}" rx="${h / 2}" fill="url(#e519Wall)" stroke="${INK519}" stroke-width="8"/>`
    + `<clipPath id="${id}"><rect x="${-len / 2 + 20}" y="${-h / 2}" width="${len - 40}" height="${h}" rx="${h / 2 - 20}"/></clipPath><g clip-path="url(#${id})"><rect x="${-len / 2}" y="${-h / 2}" width="${len}" height="${h}" fill="${bc}"/>`;
  for (let i = 0; i < 14; i++) { const x = ((i / 14 + t * .12) % 1) * (len + 200) - len / 2 - 100, y = -h * .32 + h * .64 * hash(i, 73);
    s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(h * .13)}" ry="${n2(h * .085)}" fill="${cell[0]}" stroke="${cell[1]}" stroke-width="4"/><ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(h * .05)}" ry="${n2(h * .03)}" fill="${cell[1]}" opacity=".6"/>`; }
  for (let i = 0; i < 5; i++) { const u = (i / 5 + t * .4) % 1; s += `<path d="M${n2(-len / 2 + u * len)} ${n2(-h * .1 + 30 * Math.sin(i * 2))} h${n2(h * .5)}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${n2(.35 * Math.sin(u * Math.PI))}"/>`; }
  s += `</g><path d="M${-len / 2 + 30} ${-h / 2 - 2} H${len / 2 - 30}" stroke="#FFD0D6" stroke-width="6" opacity=".7"/>`;
  if (o.arrow !== false) s += arrow519(len * .18, h / 2 + 90, len * .42, h / 2 + 90, dark ? DRED519 : RED519, 1, 26);
  return s; }

/* ================================================================ the loop ================================================================ */
// origin = the heart's place; LUNGS at (0, -330), the HEART at (0, 0), the BODY at (0, 330); four curved arrows (flow only, no numbers):
// lungs -> heart (left, bright red), heart -> body (right, bright red), body -> heart (left, darker red), heart -> lungs (right, darker red)
const LOOPA519 = [[-60, -250, -250, -120, -80, -40, RED519], [80, 40, 250, 120, 60, 250, RED519], [-60, 250, -250, 120, -80, 40, DRED519], [80, -40, 250, -120, 60, -250, DRED519]];
function loop519(t, o = {}) { const hl = o.hl === undefined ? -1 : o.hl, a = o.a || [1, 1, 1, 1]; let s = "";
  s += TF(0, -330, .42, `<g transform="translate(0 280)">` + [LUNGL516, LUNGR516].map((d) => `<path d="${d}" fill="url(#e516Lung)" stroke="#B5455F" stroke-width="8" stroke-linejoin="round"/>`).join("") + `</g>`);
  s += TF(0, 0, .52, heart519(t, 1));
  s += TF(0, 430, .13, `<g transform="translate(0 0)">${body519(t, { dim: 0 })}</g>`);
  LOOPA519.forEach(([x0, y0, cx, cy, x1, y1, c], i) => { s += (hl === i ? `<g filter="url(#glowS)">` : "<g>") + carrow519(x0, y0, cx, cy, x1, y1, c, a[i], hl === i ? 30 : 22) + `</g>`; });
  if (o.labels !== false) s += T(-200, -360, "LUNGS", 44, INK519, { ls: 2 }) + T(220, 20, "HEART", 44, "#7A1630", { ls: 2 }) + T(-200, 420, "BODY", 44, INK519, { ls: 2 });
  return s; }

/* ================================================================ the ride ================================================================ */
// inside a blood vessel: the walls top and bottom (pink-red, soft folds), the blood a red river flowing (dir 1: right), cells and streaks
function rideTube519(t, o = {}) { const dark = !!o.dark, sp = o.speed || 1, dir = o.dir || 1; let s = `<rect width="1920" height="1080" fill="${dark ? "#6E1426" : "#B5162E"}"/>`;
  s += `<rect y="160" width="1920" height="760" fill="${dark ? "url(#e519BloodDk)" : "url(#e519Blood)"}"/>`;
  for (let i = 0; i < 18; i++) { const u = (((i / 18) + dir * t * .18 * sp) % 1 + 1) % 1, x = u * 2200 - 140, y = 220 + 640 * hash(i, 81), r = 34 + 18 * hash(i, 82);
    s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r)}" ry="${n2(r * .62)}" fill="${dark ? "#A12A40" : "#F04A60"}" stroke="${dark ? "#5A0E20" : "#8E1428"}" stroke-width="5" opacity=".85"/><ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * .38)}" ry="${n2(r * .2)}" fill="${dark ? "#5A0E20" : "#B81C34"}" opacity=".6"/>`; }
  for (let i = 0; i < 12; i++) { const u = (((i / 12) + dir * t * .7 * sp) % 1 + 1) % 1, y = 240 + i * 52; s += `<path d="M${n2(-300 + u * 2500)} ${y} h${n2(-dir * 160)}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${n2(.4 * Math.sin(u * Math.PI))}"/>`; }
  const wall = (y0, flip) => { let p = `M-20 ${flip ? 1100 : -20} V${y0}`; for (let x = -20; x <= 1960; x += 120) { const ph = ((x / 120) + t * dir * .6 * sp) % 2; p += ` Q${x + 60} ${y0 + (flip ? -1 : 1) * (40 + 16 * Math.sin(ph * Math.PI))} ${x + 120} ${y0}`; } return p + ` V${flip ? 1100 : -20}Z`; };
  s += `<path d="${wall(150, false)}" fill="${dark ? "#C86A7C" : "url(#e519Wall)"}" stroke="${dark ? "#5A0E20" : "#B5455F"}" stroke-width="8"/><path d="${wall(930, true)}" fill="${dark ? "#C86A7C" : "url(#e519Wall)"}" stroke="${dark ? "#5A0E20" : "#B5455F"}" stroke-width="8"/>`;
  return s; }
// at the lungs: the soft spongy lung above (round air spaces), a thin wall, the blood vessel below; OXYGEN goes from the air space into the
// blood (a green arrow and its word), CARBON DIOXIDE comes out of the blood into the air space (a purple arrow): arrows and words, never dots
function rideLung519(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#F29AAE"/>`;
  for (let i = 0; i < 24; i++) { const x = (i % 8) * 270 + 60 * hash(i, 61) - 20, y = Math.floor(i / 8) * 150 + 20 + 40 * hash(i, 62), r = 90 + 40 * hash(i, 63), br = 1 + .03 * Math.sin(t * 1.8 + i);
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * br)}" fill="url(#e516Space)" stroke="#E0708A" stroke-width="8"/>`; }
  s += `<path d="M-20 430 Q480 400 960 430 T1940 430 V1100 H-20Z" fill="#E07A8C" stroke="#B5455F" stroke-width="8"/>`;
  s += `<rect x="-20" y="470" width="1960" height="610" fill="url(#e519Blood)"/>`;
  for (let i = 0; i < 12; i++) { const u = ((i / 12 + t * .12) % 1), x = u * 2200 - 140, y = 540 + 480 * hash(i, 84), r = 32 + 14 * hash(i, 85); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r)}" ry="${n2(r * .62)}" fill="#F04A60" stroke="#8E1428" stroke-width="5" opacity=".85"/>`; }
  const ox = clamp(o.ox || 0), co = clamp(o.co || 0);
  s += carrow519(330, 215, 300, 370, 420, 560, OXC519, ox, 30) + carrow519(1560, 560, 1640, 370, 1585, 225, COC519, co, 30);
  return s; }
// at the heart: a dark red ground, the heart big and beating at the right; the blood vessel from the lungs comes in at its top
function rideHeart519(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#4A0E1E"/><g opacity=".22">${[...Array(7)].map((_, i) => `<circle cx="${n2(200 + 260 * i)}" cy="${n2(540 + 380 * Math.sin(i * 1.7))}" r="${n2(110 + 50 * hash(i, 86))}" fill="#C2475A"/>`).join("")}</g>`;
  const id = id519("rh"), y = 330;
  s += `<path d="M-40 ${y} H1060 Q1190 ${y} 1230 ${y + 90}" stroke="${INK519}" stroke-width="250" fill="none" stroke-linecap="round"/><path d="M-40 ${y} H1060 Q1190 ${y} 1230 ${y + 90}" stroke="#E07A8C" stroke-width="234" fill="none" stroke-linecap="round"/><path d="M-40 ${y} H1060 Q1190 ${y} 1230 ${y + 90}" stroke="url(#e519Blood)" stroke-width="190" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 8; i++) { const u = ((i / 8 + t * .25) % 1), x = u * 1200 - 60; s += `<path d="M${n2(x)} ${y - 40 + 80 * hash(i, 87)} h-110" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${n2(.4 * Math.sin(u * Math.PI))}"/>`; }
  s += TF(1420, 640, 1.45, heart519(t, 1, { rot: -10 }));
  return s; }
// a leg muscle: bundles of red-pink muscle fibres above, the blood vessel along the bottom
function rideMuscle519(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#7A1E30"/>`;
  for (let i = 0; i < 7; i++) { const y = 20 + i * 66, sw = 1 + .015 * Math.sin(t * 2 + i); s += `<rect x="-40" y="${y}" width="2000" height="62" rx="31" fill="url(#e519Muscle)" stroke="#7A1E30" stroke-width="5" transform="translate(0 ${n2(y + 31)}) scale(1 ${n2(sw)}) translate(0 ${n2(-y - 31)})"/>` + [...Array(10)].map((_, j) => `<path d="M${j * 200 + (i % 2) * 100} ${y + 12} v38" stroke="#F4A0AC" stroke-width="4" opacity=".6"/>`).join(""); }
  s += `<path d="M-20 500 Q480 470 960 500 T1940 500 V1100 H-20Z" fill="#E07A8C" stroke="#B5455F" stroke-width="8"/><rect x="-20" y="540" width="1960" height="560" fill="${o.dark ? "url(#e519BloodDk)" : "url(#e519Blood)"}"/>`;
  for (let i = 0; i < 10; i++) { const u = ((i / 10 + t * .1) % 1), x = u * 2200 - 140, y = 600 + 420 * hash(i, 88), r = 30 + 14 * hash(i, 89); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r)}" ry="${n2(r * .62)}" fill="#E8485C" stroke="#8E1428" stroke-width="5" opacity=".8"/>`; }
  return s; }

/* ================================================================ the card pictures ================================================================ */
// 1: a drop with OXYGEN, DIGESTED FOOD and WATER riders; 2: a drop with an AIR cloud; 3: a drop with ONE rider, OXYGEN; 0: the lock-in's (a drop and a "?")
function cardPic519(t, n) { const bgc = ["#FFF0F3", "#FFF4E6", "#EAF4FF", "#F3ECFA"][n];
  let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  s += TF(40, 110, 1, drop519(t, 150, {}));
  if (n === 0) return s + TF(150, -150, 1.2, `<circle r="52" fill="${P.sun}" stroke="${INK519}" stroke-width="7"/>` + T(0, 21, "?", 66, INK519));
  if (n === 1) return s + TF(0, -175, 1, tag519("OXYGEN", 44)) + TF(0, -90, 1, tag519("DIGESTED FOOD", 44)) + TF(0, -5, 1, tag519("WATER", 44));
  if (n === 2) return s + `<g transform="translate(20 -130)"><ellipse rx="150" ry="62" fill="#fff" stroke="#8FB8D6" stroke-width="8"/><ellipse cx="-80" cy="10" rx="80" ry="44" fill="#fff" stroke="#8FB8D6" stroke-width="8"/><ellipse cx="90" cy="14" rx="90" ry="42" fill="#fff" stroke="#8FB8D6" stroke-width="8"/><ellipse rx="140" ry="56" fill="#fff"/></g>` + T(20, -112, "AIR", 64, "#4E7FA8", { ls: 4 });
  return s + TF(0, -130, 1, tag519("OXYGEN", 46)); }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 1 ("The lungs pump blood around the body."): "lungs pump" struck through in red, the green rewrite
// "The heart pumps blood around the body." under it; line 2 and line 3 correct
const NTS519 = 46, NX519 = -650;
function easelP519(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK519, z = NTS519) => `<text x="${n2(x)}" y="${y}" font-family="${FAM519}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 62 : 0;
  // fix 12 Dec (audit): o.ptr = a yellow pointer arrow bobbing beside the line being read (lit), so the board never sits still while it is read
  const ptr = (y) => `<g transform="translate(${n2(-790 + 14 * Math.sin(t * 7))} ${y})"><path d="M-70 -20 H-10 V-40 L30 0 L-10 40 V20 H-70Z" fill="${P.sun}" stroke="${INK519}" stroke-width="6" stroke-linejoin="round"/></g>`;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (the mistake): one row; "lungs pump" struck through; the green rewrite under it
  const y1 = -826, p0 = "The ", w0 = "lungs pump", X = (str) => NX519 + tw(str, NTS519, 700, FAM519), xa = X(p0), xb = X(p0 + w0);
  s += band(0, y1, 92 + g) + num(1, y1 + 46) + row(NX519, y1 + 62, p0) + row(xa, y1 + 62, w0, st > .5 ? "#8E86A8" : INK519) + row(xb, y1 + 62, " blood around the body.");
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y1 + 46} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "The heart pumps blood around the body.", fz = 42, w = tw(f1, fz, 700, FAM519), cid = id519("pfx");
    s += `<clipPath id="${cid}"><rect x="${NX519 - 40}" y="${y1 + 80}" width="${n2(clamp(fx) * (w + 220))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX519 + 4} ${y1 + 98} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX519 + 40}" y="${y1 + 128}" font-family="${FAM519}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // line 2 (correct): two rows
  const y2 = y1 + 106 + g;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150) + num(2, y2 + 44) + row(NX519, y2 + 60, "The heart, blood vessels and blood") + row(NX519, y2 + 118, "make up the circulatory system.");
  // line 3 (correct): one row
  const y3 = y2 + 164;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 92) + num(3, y3 + 44) + row(NX519, y3 + 60, "Blood flows from the lungs to the heart.");
  // the doodles (right column): 1 two lungs with a PUMP? tag before the fix, the heart after it (cross-faded); 2 a heart joined to red
  // tubes; 3 two lungs -> an arrow -> a heart
  const bx = 600, sw = clamp((fx - .3) / .5);
  const lungsD = (k) => `<g transform="scale(${k})"><path d="M-14 -60 V-20 M14 -60 V-20" stroke="#B5455F" stroke-width="10"/><path d="M-14 -20 C-60 -40 -80 20 -70 50 C-60 70 -20 66 -14 40Z M14 -20 C60 -40 80 20 70 50 C60 70 20 66 14 40Z" fill="#F7A1B5" stroke="#B5455F" stroke-width="6"/></g>`;
  s += `<g transform="translate(${bx} ${y1 + 56})">` + OP(1 - sw, lungsD(.8) + T(-110, 20, "PUMP?", 24, "#C2410C")) + OP(sw, TF(0, 0, .26, heart519(t, 1, { still: 1 })) + T(-110, 20, "PUMP", 24, "#1F8A4C")) + `</g>`;
  s += `<g transform="translate(${bx} ${y2 + 70})">${TF(-50, 0, .2, heart519(t, 1, { still: 1 }))}<path d="M-20 -10 Q40 -40 90 -20 M-20 10 Q40 40 90 30" stroke="${RED519}" stroke-width="8" fill="none" stroke-linecap="round"/></g>`;
  s += `<g transform="translate(${bx - 40} ${y3 + 40})">${lungsD(.5)}${arrow519(36, 10, 86, 10, RED519, 1, 12)}${TF(120, 10, .16, heart519(t, 1, { still: 1 }))}</g>`;
  if (o.ptr) [y1 + 46, y2 + 44, y3 + 44].forEach((y, i) => { if (lit[i] > .5) s += ptr(y); });
  const Hh = 584 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK519}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-236" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }
