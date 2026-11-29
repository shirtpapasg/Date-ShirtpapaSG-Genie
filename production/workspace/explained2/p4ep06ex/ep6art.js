// ep6art.js: P4 EP6 Explained "Digestion Part 1: Mouth, Gullet and Stomach" (29 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep5art.js (it uses INK5, the skin gradient bdSkin and the glow filter bdGlow from there).
//   sideE6: the SEE-THROUGH SIDE VIEW of a child (head and body, facing right; a plain outline diagram, never a buddy: one plain eye, no
//           voice). Inside: the mouth (the teeth, the tongue, clear saliva), the throat, then TWO SEPARATE TUBES side by side, never
//           overlapped: the WINDPIPE in front (towards the face; pale blue-grey with rings, the tube for air) and the GULLET behind it
//           (salmon), which runs down to the STOMACH. Organs pink / red / salmon, saliva and juices clear (never green), never purple.
//   spoonE6 (a spoonful of chicken rice), plateE6 (a plate of chicken rice: rice, sliced chicken, cucumber, a chilli dip), bolusE6 (the
//   food rolled into a soft ball), biteE6 (a bite of chicken rice with riders sitting in it), the ride sets mouthRoom (inside the mouth),
//   gulletTube (the tunnel; rings squeeze behind the bite), stomachRoom (the churning stomach with clear digestive juices), the blood
//   stream bloodWall (only tiny bits slip through), cubeE6 (the cube model: one 2 x 2 x 2 cube, then 8 small cubes), and the card pictures.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<radialGradient id="e6Cav" cx=".55" cy=".45" r=".7"><stop offset="0" stop-color="#C4475F"/><stop offset="1" stop-color="#7E1E36"/></radialGradient>`
  + `<radialGradient id="e6Tng" cx=".45" cy=".3" r=".8"><stop offset="0" stop-color="#FFB3BE"/><stop offset=".7" stop-color="#F07C8E"/><stop offset="1" stop-color="#D4566C"/></radialGradient>`
  + `<radialGradient id="e6Sto" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#FFC0A6"/><stop offset=".65" stop-color="#F28B6E"/><stop offset="1" stop-color="#D0684C"/></radialGradient>`
  + `<radialGradient id="e6Room" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#E8788C"/><stop offset=".7" stop-color="#B23A55"/><stop offset="1" stop-color="#6E1630"/></radialGradient>`
  + `<radialGradient id="e6StoRoom" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#FFB49A"/><stop offset=".6" stop-color="#E0785C"/><stop offset="1" stop-color="#8E3424"/></radialGradient>`
  + `<linearGradient id="e6Gul" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9573E"/><stop offset=".25" stop-color="#F4A07A"/><stop offset=".75" stop-color="#F4A07A"/><stop offset="1" stop-color="#B9573E"/></linearGradient>`
  + `<linearGradient id="e6Juice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9F8FF" stop-opacity=".75"/><stop offset="1" stop-color="#BFE6F7" stop-opacity=".85"/></linearGradient>`
  + `<filter id="e6Soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>`)(window.XDEFSE4C);
const SAL = { fill: "#E4F6FF", stroke: "#4E9FD0" };     // saliva and the digestive juices: clear, a faint blue edge (never green)

/* ---------------------------------------------------------------- the see-through side view ---------------------------------------------------------------- */
// local units: the origin at the bottom of the body (the waist line), facing RIGHT (the face at +x); the top of the head at -722
const SIDE_D = "M0 -722 C96 -722 162 -664 166 -584 Q168 -556 178 -540 L200 -512 Q204 -500 186 -498 Q176 -496 178 -486 Q188 -478 182 -470 L160 -464 L182 -456 Q188 -446 174 -436 Q160 -428 166 -416 Q168 -398 140 -392 Q104 -388 86 -372 L88 -312 Q96 -300 150 -286 Q192 -262 194 -190 Q198 -100 180 0 L-150 0 Q-166 -120 -158 -220 Q-150 -282 -70 -306 L-56 -380 Q-140 -420 -148 -540 C-150 -650 -90 -722 0 -722Z";
const SIDE_OPEN_D = SIDE_D.replace("L160 -464 L182 -456", "L156 -466 L184 -446");   // the lips a little apart
// the inside of the mouth (the cavity): the palate above, the floor below, the throat at the back
const CAV_D = "M170 -464 Q170 -500 146 -508 L60 -510 Q14 -508 2 -478 Q-6 -450 -4 -420 L50 -422 Q100 -424 146 -428 Q170 -434 170 -464Z";
const THROAT_D = "M4 -484 Q-10 -456 -4 -412 L48 -412 Q42 -426 36 -440 Q30 -456 40 -470Z";
const TONGUE_D = "M14 -426 Q18 -462 64 -474 Q108 -480 138 -468 Q156 -460 148 -450 Q128 -444 96 -440 Q50 -432 14 -426Z";
const GUL_C = "M18 -430 L12 -360 L10 -220 Q10 -176 34 -160";                      // the gullet's centre line (the food tube from the throat)
const WIND_C = "M40 -410 Q62 -404 64 -384 L64 -262";                             // the windpipe's centre line (in front, the tube for air)
const STO_D = "M24 -164 Q36 -190 82 -182 Q146 -170 156 -108 Q162 -52 116 -36 Q76 -26 54 -50 Q44 -62 50 -76 Q60 -92 82 -98 Q96 -112 86 -132 Q74 -150 46 -146 Q30 -142 24 -164Z";
const STO_TRACE = "M22 -166 Q36 -196 84 -188 Q152 -174 162 -108 Q168 -46 116 -30 Q72 -18 48 -48 Q36 -64 46 -80 Q58 -98 80 -104 Q90 -114 82 -128 Q72 -142 46 -140 Q26 -138 22 -166";
const GUL_TRACE = "M-2 -438 L-6 -360 L-8 -220 Q-8 -168 30 -148";
const WIND_TRACE = "M68 -440 Q82 -420 84 -392 L84 -258";
const TEETH_TRACE = "M66 -476 L164 -476 L164 -504 L66 -508Z M66 -452 L160 -452 L160 -426 L66 -426Z";
const TONGUE_TRACE = "M8 -420 Q10 -470 64 -484 Q112 -490 144 -474 Q166 -462 154 -444 Q130 -436 96 -434 Q50 -426 8 -420";
const SAL_TRACE = "M26 -470 Q64 -484 100 -486 Q132 -484 148 -470";
// the parts' points (local) for labels and the camera
const SDP = { mouth: [100, -466], teeth: [140, -490], tongue: [80, -462], saliva: [110, -470], throat: [20, -440], gullet: [12, -300], wind: [64, -330], stomach: [96, -100], neck: [40, -350] };
const teethRow = (y0, dir, xs) => xs.map((x, i) => { const w = i === 0 ? 15 : 16, h = i < 2 ? 20 : 17; return `<rect x="${n2(x - w / 2)}" y="${n2(dir < 0 ? y0 - h : y0)}" width="${w}" height="${h}" rx="5" fill="#FFFDF6" stroke="${INK5}" stroke-width="3"/>`; }).join("");
function sideLayers(t, o = {}) {
  const L = {};
  L.mouth = `<path d="${CAV_D}" fill="url(#e6Cav)"/><path d="${THROAT_D}" fill="#A8344E"/>`
    + `<path d="M62 -510 L150 -508 Q168 -504 166 -498 L64 -500Z" fill="#E86A86" stroke="#A93250" stroke-width="3"/><path d="M62 -421 L146 -428 Q164 -432 162 -436 L64 -430Z" fill="#E86A86" stroke="#A93250" stroke-width="3"/>`;
  const ch = o.chew ? Math.sin(t * 9) * 2.5 : 0;
  L.tongue = `<g transform="translate(0 ${n2(ch * .6)})"><path d="${TONGUE_D}" fill="url(#e6Tng)" stroke="#B5455F" stroke-width="3"/><path d="M40 -458 Q80 -466 120 -460" stroke="#FFD2DA" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/></g>`;
  L.teeth = teethRow(-500, 1, [156, 139, 122, 105, 88, 72]) + `<g transform="translate(0 ${n2(ch)})">${teethRow(-430, -1, [152, 135, 118, 101, 84, 69])}</g>`;
  // the saliva: clear drops by the gums and a shiny film on the tongue (it moves: the drops drip and grow)
  { let s = `<path d="M30 -458 Q64 -469 100 -471 Q128 -469 142 -461" stroke="${SAL.fill}" stroke-width="5" fill="none" opacity=".9" stroke-linecap="round"/><path d="M30 -458 Q64 -469 100 -471 Q128 -469 142 -461" stroke="${SAL.stroke}" stroke-width="1.2" fill="none" opacity=".6" stroke-linecap="round" transform="translate(0 -2.5)"/>`;
    [[60, -472, 0], [92, -470, .35], [124, -468, .7], [84, -452, .2], [116, -450, .55]].forEach(([x, y, ph], i) => { const u = (t * .5 + ph) % 1, up = i < 3, r = 3.2 + 1.6 * Math.sin(u * Math.PI), yy = y + (up ? 1 : -1) * 4 * u;
      s += `<circle cx="${x}" cy="${n2(yy)}" r="${n2(r)}" fill="${SAL.fill}" stroke="${SAL.stroke}" stroke-width="1.5" opacity=".95"/><circle cx="${n2(x - r * .35)}" cy="${n2(yy - r * .35)}" r="${n2(r * .3)}" fill="#fff"/>`; });
    L.saliva = s; }
  // the two tubes: the windpipe (in front, rings) and the gullet (behind), each its own tube with a gap between them
  L.wind = `<path d="${WIND_C}" stroke="#56738E" stroke-width="36" fill="none" stroke-linecap="round"/><path d="${WIND_C}" stroke="#D3E4F0" stroke-width="28" fill="none" stroke-linecap="round"/>`
    + [...Array(9)].map((_, i) => { const y = -404 + i * 16; return `<path d="M51 ${y} Q64 ${y + 5} 77 ${y}" stroke="#8FA9BF" stroke-width="4" fill="none"/>`; }).join("")
    + `<path d="M64 -262 Q60 -240 42 -226 M64 -262 Q70 -240 88 -228" stroke="#56738E" stroke-width="20" fill="none" stroke-linecap="round" opacity=".55"/><path d="M64 -262 Q60 -240 42 -226 M64 -262 Q70 -240 88 -228" stroke="#D3E4F0" stroke-width="13" fill="none" stroke-linecap="round" opacity=".55"/>`;
  const sq = o.squeeze === undefined ? -1 : o.squeeze;   // a squeezing ring travelling down the gullet (0..1 along it)
  L.gullet = `<path d="${GUL_C}" stroke="#B5523A" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${GUL_C}" stroke="#F4A07A" stroke-width="25" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + (sq >= 0 && sq <= 1 ? (() => { const y = lerp(-420, -200, sq); return `<ellipse cx="${n2(lerp(15, 10, sq))}" cy="${n2(y)}" rx="22" ry="9" fill="#D0684C" opacity=".85"/>`; })() : "");
  // the stomach (a J-shaped bag on the gullet's end), churning: its wall ripples; a short stub of the next part (next time) fades out below
  const cw = o.churn ? 1 + .035 * Math.sin(t * 6) : 1;
  L.stomach = `<path d="M54 -50 Q34 -30 44 -6" stroke="#B5523A" stroke-width="22" fill="none" stroke-linecap="round" opacity=".45"/><path d="M54 -50 Q34 -30 44 -6" stroke="#F7B58C" stroke-width="14" fill="none" stroke-linecap="round" opacity=".45"/>`
    + `<g transform="translate(90 -105) scale(${n2(cw)} ${n2(2 - cw)}) translate(-90 105)"><path d="${STO_D}" fill="url(#e6Sto)" stroke="#B5523A" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M70 -160 Q110 -150 128 -112 M66 -128 Q100 -120 112 -84 M80 -66 Q104 -64 122 -78" stroke="#D0684C" stroke-width="4" fill="none" opacity=".7" stroke-linecap="round"/>`
    + (o.juice ? `<path d="M60 -70 Q90 -60 140 -76 Q146 -50 116 -40 Q80 -32 60 -50Z" fill="${SAL.fill}" opacity=".7"/>` : "") + `</g>`;
  return L; }
// the whole side view. o.lit = {mouth, teeth, tongue, saliva, gullet, wind, stomach} (0..1); o.base = the unlit opacity of the inside
// (default .55); o.open (the lips apart); o.blink; o.food = a soft ball's place along the food path (0 = between the teeth ... 1 = in the
// stomach); o.chew (the lower teeth move); o.squeeze (a ring 0..1 down the gullet); o.churn; o.juice (clear juice in the stomach)
const FOODPATH = [[132, -464], [80, -470], [30, -452], [16, -420], [13, -380], [11, -300], [10, -230], [24, -170], [70, -130], [100, -100]];
function foodAt(u) { const k = clamp(u) * (FOODPATH.length - 1), i = Math.min(FOODPATH.length - 2, Math.floor(k)), f = k - i; return [lerp(FOODPATH[i][0], FOODPATH[i + 1][0], f), lerp(FOODPATH[i][1], FOODPATH[i + 1][1], f)]; }
function sideE6(t, o = {}) { const Lt = o.lit || {}, base = o.base === undefined ? .55 : o.base, op = (k) => clamp(base + (1 - base) * (Lt[k] || 0)), gl = (k) => Lt[k] || 0;
  const lay = sideLayers(t, o), D = o.open ? SIDE_OPEN_D : SIDE_D;
  let s = `<path d="${D}" fill="${INK5}" stroke="${INK5}" stroke-width="16" stroke-linejoin="round"/><path d="${D}" fill="url(#bdSkin)"/>`;
  // the ear and the eye (a diagram: one plain eye, a brow; no buddy face)
  s += `<path d="M-30 -602 Q10 -608 14 -566 Q16 -526 -22 -520 Q-40 -540 -30 -602Z" fill="#DCEEFA" stroke="${INK5}" stroke-width="6"/><path d="M-14 -586 Q2 -582 0 -562" stroke="${INK5}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const bl = clamp(o.blink || 0); s += bl > .7 ? `<path d="M104 -594 q14 8 28 0" stroke="${INK5}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<ellipse cx="118" cy="-594" rx="11" ry="${n2(lerp(15, 3, bl))}" fill="${INK5}"/>`;
  s += `<path d="M98 -624 Q118 -636 140 -626" stroke="${INK5}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  const glowC = "#FFE36E";
  for (const k of ["wind", "gullet", "stomach", "mouth", "tongue", "teeth", "saliva"]) { const g = gl(k), a = op(k); if (a < .01) continue;
    if (g > .02) s += `<g filter="url(#bdGlow)" opacity="${n2(.85 * g)}">${lay[k].replace(/fill="url\(#[a-zA-Z0-9]+\)"/g, `fill="${glowC}"`).replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${glowC}"`).replace(/stroke="#[0-9A-Fa-f]{6}"/g, `stroke="${glowC}"`)}</g>`;
    s += OP(a, lay[k]); }
  if (o.food !== undefined && o.food !== null && o.food >= 0) { const [x, y] = foodAt(o.food), r = o.food < .05 ? 13 : 12; s += bolusE6(x, y, r / 40, t); }
  return s; }

/* ---------------------------------------------------------------- food ---------------------------------------------------------------- */
// a soft ball of chewed food (the rice and chicken rolled with saliva): cream, a few grains, a shine
const bolusE6 = (x, y, k = 1, t = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><circle r="40" fill="#FFF3D6" stroke="#B9874A" stroke-width="5"/>`
  + [[-16, -12, 30], [10, -18, -20], [18, 6, 50], [-8, 14, -40], [-22, 6, 10]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="8" ry="4" fill="#FFFDF4" stroke="#D8C39C" stroke-width="2" transform="rotate(${r} ${a} ${b})"/>`).join("")
  + `<path d="M2 2 q8 -6 14 2 q-6 8 -14 -2Z" fill="#E8A860"/><ellipse cx="-14" cy="-20" rx="10" ry="6" fill="#fff" opacity=".7"/></g>`;
// a grain of rice (o.k scale); a piece of chicken
const grainE6 = (x, y, k = 1, rot = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${n2(k)})"><ellipse rx="34" ry="15" fill="#F3E6C8" stroke="#8C6A3A" stroke-width="${n2(Math.max(2.5, 6 / k))}"/><ellipse cx="-4" cy="2" rx="26" ry="9" fill="#FFFBEF"/><ellipse cx="-12" cy="-5" rx="10" ry="3" fill="#fff"/></g>`;
const chickenE6 = (x, y, k = 1, rot = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${n2(k)})"><path d="M-46 -14 Q-40 -26 0 -24 Q40 -22 46 -10 L42 14 Q0 22 -42 14Z" fill="#F7E7CF" stroke="#B9874A" stroke-width="4"/><path d="M-46 -14 Q-40 -26 0 -24 Q40 -22 46 -10 L44 -4 Q0 -14 -44 -4Z" fill="#E9B266"/></g>`;
// a spoonful of chicken rice: the bowl's centre at the origin, the handle out to the right
const spoonE6 = (k = 1) => `<g transform="scale(${n2(k)})"><path d="M60 6 L300 -26 Q316 -26 316 -12 Q316 0 300 2 L64 22Z" fill="#C9D3DC" stroke="${INK5}" stroke-width="6" stroke-linejoin="round"/>`
  + `<ellipse cx="0" cy="12" rx="84" ry="34" fill="#DDE5EC" stroke="${INK5}" stroke-width="6"/><path d="M-70 4 Q-40 -60 8 -56 Q58 -52 72 6Z" fill="#FFF8EA" stroke="#B9A37A" stroke-width="4"/>`
  + [[-40, -10, 20], [-14, -30, -15], [16, -26, 35], [40, -8, -10], [-20, -2, 60], [8, -6, 5]].map(([a, b, r]) => `<ellipse cx="${a}" cy="${b}" rx="11" ry="5" fill="#fff" stroke="#D8C39C" stroke-width="2" transform="rotate(${r} ${a} ${b})"/>`).join("")
  + `<path d="M-8 -48 Q20 -64 48 -44 L40 -30 Q16 -44 -4 -34Z" fill="#E9B266" stroke="#B9874A" stroke-width="3"/><path d="M-54 18 Q0 36 60 18" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/></g>`;
// a plate of chicken rice (the plate's centre at the origin, about 520 wide): a dome of rice, sliced chicken, cucumber, a chilli dip
function plateE6(k = 1, eaten = 0) { const bites = Math.round(eaten * 3);
  let s = `<ellipse cx="0" cy="14" rx="262" ry="80" fill="#3A2E5C" opacity=".22"/><ellipse cx="0" cy="0" rx="260" ry="78" fill="#FFFFFF" stroke="${INK5}" stroke-width="7"/><ellipse cx="0" cy="-4" rx="200" ry="56" fill="#F1F4F7" stroke="#C9D3DC" stroke-width="4"/>`;
  s += `<path d="M-170 -10 Q-150 -110 -60 -116 Q20 -118 34 -14 Q-60 6 -170 -10Z" fill="#FFF8EA" stroke="#B9A37A" stroke-width="5"/>`;
  for (let i = 0; i < 14; i++) { const a = -150 + (i % 7) * 26, b = -30 - Math.floor(i / 7) * 34 - 20 * Math.sin((i % 7) / 6 * Math.PI); s += `<ellipse cx="${a}" cy="${n2(b)}" rx="10" ry="4.5" fill="#fff" stroke="#D8C39C" stroke-width="2" transform="rotate(${(i * 37) % 70 - 35} ${a} ${n2(b)})"/>`; }
  for (let i = 0; i < 4 - bites; i++) s += chickenE6(70 + i * 34, -26 + i * 6, .9, -18 + i * 6);
  for (let i = 0; i < 3; i++) s += `<g transform="translate(${-200 + i * 40} ${18 + i * 4})"><ellipse rx="26" ry="14" fill="#7DB65A" stroke="#3E7A2C" stroke-width="4"/><ellipse rx="17" ry="8" fill="#DDF2C6"/></g>`;
  s += `<g transform="translate(200 36)"><ellipse rx="42" ry="18" fill="#fff" stroke="${INK5}" stroke-width="5"/><ellipse cy="-2" rx="32" ry="12" fill="#E0472E"/></g>`;
  return `<g transform="scale(${n2(k)})">${s}</g>`; }
// a bite of chicken rice that the trio ride: a soft ball of rice (r = radius), the riders sitting in it (their lower half in the rice)
function biteE6(t, x, y, r, cast = ["momo", "basil", "pip"], o = {}) { const xs = cast.length === 1 ? [0] : cast.length === 2 ? [-.46, .46] : [-.74, 0, .74], h = r * (cast.length === 1 ? 1.5 : cast.length === 2 ? 1.1 : .86);
  const top = y - r * .55, wob = Math.sin(t * 3.1) * r * .01;
  const ball = (front) => { const id = "bt" + Math.round(x) + Math.round(y) + (front ? "f" : "b");
    let g = `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * 1.12)}" ry="${n2(r * .78)}" fill="#FFF3D6" stroke="#B9874A" stroke-width="${n2(Math.max(4, r * .035))}"/>`;
    for (let i = 0; i < 26; i++) { const a = hash(i, 3) * Math.PI * 2, d = Math.sqrt(hash(i, 5)) * .9, gx = x + Math.cos(a) * r * 1.0 * d, gy = y + Math.sin(a) * r * .66 * d; if (front && gy < top + r * .5) continue;
      g += `<ellipse cx="${n2(gx)}" cy="${n2(gy)}" rx="${n2(r * .085)}" ry="${n2(r * .04)}" fill="#FFFDF4" stroke="#D8C39C" stroke-width="${n2(Math.max(1.5, r * .01))}" transform="rotate(${n2(hash(i, 7) * 180)} ${n2(gx)} ${n2(gy)})"/>`; }
    if (!front) g += `<path d="M${n2(x + r * .3)} ${n2(y + r * .2)} q${n2(r * .2)} ${n2(-r * .12)} ${n2(r * .36)} ${n2(r * .04)} q${n2(-r * .12)} ${n2(r * .2)} ${n2(-r * .36)} ${n2(-r * .04)}Z" fill="#E9B266" stroke="#B9874A" stroke-width="3"/>`;
    if (front) return `<clipPath id="${id}"><path d="M${n2(x - r * 1.3)} ${n2(top + r * .42)} Q${n2(x)} ${n2(top + r * .78)} ${n2(x + r * 1.3)} ${n2(top + r * .42)} V${n2(y + r * 1.2)} H${n2(x - r * 1.3)}Z"/></clipPath><g clip-path="url(#${id})">${g}</g><path d="M${n2(x - r * 1.02)} ${n2(top + r * .5)} Q${n2(x)} ${n2(top + r * .8)} ${n2(x + r * 1.02)} ${n2(top + r * .5)}" stroke="#E8D7B0" stroke-width="${n2(r * .03)}" fill="none" opacity=".8"/>`;
    return g; };
  let s = `<ellipse cx="${n2(x)}" cy="${n2(y + r * .82)}" rx="${n2(r * 1.0)}" ry="${n2(r * .12)}" fill="#3A0610" opacity=".22" filter="url(#b4)"/>` + ball(false);
  cast.forEach((w, i) => { s += stageCast(w, x + xs[i] * r, top + r * .62 + wob, h * (w === "basil" ? 1.06 : 1), t, { flip: o.dir < 0, poses: o.poses && o.poses[w] ? o.poses[w] : [[0, "sit"]], look: (o.look || 3) * (o.dir < 0 ? -1 : 1), shadow: false, achieved: true }); });
  return s + ball(true) + `<ellipse cx="${n2(x - r * .5)}" cy="${n2(y + r * .1)}" rx="${n2(r * .2)}" ry="${n2(r * .08)}" fill="#fff" opacity=".6"/>`; }

/* ---------------------------------------------------------------- the ride sets ---------------------------------------------------------------- */
// inside the mouth (seen from the side, inside): the palate and the upper teeth above, the tongue as a pink floor rolling towards the dark
// throat at the left, the lower teeth at the front (right); clear saliva drips
function mouthRoom(t, o = {}) { const roll = o.roll || 0;
  let s = `<rect width="1920" height="1080" fill="url(#e6Room)"/><path d="M0 0 H1920 V170 Q1500 260 960 250 Q420 240 0 300Z" fill="#E06A84"/><path d="M0 300 Q420 240 960 250 Q1500 260 1920 170" stroke="#A93250" stroke-width="10" fill="none"/>`;
  for (let i = 0; i < 4; i++) { const x = 1980 - i * 190; s += `<path d="M${x - 80} 200 Q${x - 84} 330 ${x - 40} 360 Q${x} 372 ${x + 40} 360 Q${x + 84} 330 ${x + 80} 190Z" fill="#FFFDF6" stroke="${INK5}" stroke-width="8"/>`; }
  s += `<ellipse cx="150" cy="560" rx="200" ry="300" fill="#3E0A1C"/><ellipse cx="190" cy="560" rx="150" ry="240" fill="#250510"/>`;
  s += `<path d="M0 1080 V760 Q300 ${n2(640 - 20 * Math.sin(t * 3))} 900 ${n2(650 + 14 * Math.sin(t * 3 + 1))} Q1500 ${n2(660 - 10 * Math.sin(t * 2.6))} 1920 600 V1080Z" fill="url(#e6Tng)" stroke="#B5455F" stroke-width="10"/>`;
  s += `<path d="M300 760 Q900 700 1700 690" stroke="#FFD2DA" stroke-width="10" fill="none" opacity=".55" stroke-linecap="round"/>`;
  for (let i = 0; i < 3; i++) { const x = 1840 - i * 200; s += `<path d="M${x - 70} 1080 L${x - 76} 870 Q${x - 40} 830 ${x} 830 Q${x + 40} 830 ${x + 76} 870 L${x + 70} 1080Z" fill="#FFFDF6" stroke="${INK5}" stroke-width="8"/>`; }
  [[700, 300], [1100, 290], [1450, 270], [520, 330]].forEach(([x, y], i) => { const u = (t * .45 + i * .27) % 1, yy = y + 260 * u * u, r = 14 + 4 * Math.sin(u * 3); s += `<path d="M${x} ${n2(yy - r * 2)} Q${x + r} ${n2(yy)} ${x} ${n2(yy + r)} Q${x - r} ${n2(yy)} ${x} ${n2(yy - r * 2)}Z" fill="${SAL.fill}" stroke="${SAL.stroke}" stroke-width="4" opacity="${n2(.9 * (1 - u * .5))}"/>`; });
  return s; }
// the gullet tunnel (seen from the side: a tube going DOWN the screen); o.ring = where the squeezing ring is (0 top .. 1 bottom); the walls
// bulge in at the ring, just above the bite, and push it down
function gulletTube(t, o = {}) { const ry = o.ring === undefined ? -1 : o.ring, cx = 960, half = 520;
  let s = `<rect width="1920" height="1080" fill="#5A1A14"/>`;
  const wall = (side) => { let d = `M${side * 1100 + cx} -40`; for (let y = -40; y <= 1120; y += 12) { const yy = y / 1080, pinch = ry >= 0 ? 250 * Math.exp(-((yy - ry) ** 2) / .012) : 0, w = half - pinch + 14 * Math.sin(y / 70 + t * 2); d += ` L${n2(cx + side * w)} ${y}`; } return d + ` L${side * 1100 + cx} 1120Z`; };
  s += `<rect x="${cx - half}" y="0" width="${half * 2}" height="1080" fill="url(#e6Gul)" opacity=".55"/>`;
  for (let i = 0; i < 9; i++) { const y = ((i * 140 + t * 160) % 1260) - 90; s += `<path d="M${cx - half + 30} ${n2(y)} Q${cx} ${n2(y + 40)} ${cx + half - 30} ${n2(y)}" stroke="#FFD0B8" stroke-width="8" fill="none" opacity=".4"/>`; }
  for (const side of [-1, 1]) s += `<path d="${wall(side)}" fill="#D0684C" stroke="#8E3424" stroke-width="10" stroke-linejoin="round"/>`;
  for (const side of [-1, 1]) for (let i = 0; i < 8; i++) { const y = ((i * 150 + t * 160) % 1200) - 60; s += `<path d="M${n2(cx + side * (half + 40))} ${n2(y)} q${side * 60} 30 ${side * 140} 0" stroke="#F4A07A" stroke-width="8" fill="none" opacity=".6"/>`; }
  return s; }
// the stomach from inside: a big chamber, folded walls, a pool of clear digestive juices that swirls and sloshes (CHURN!)
function stomachRoom(t, o = {}) { const ch = o.churn === undefined ? 1 : o.churn, sl = Math.sin(t * 2.4) * 40 * ch, lv = (o.level || 720) - 720;
  let s = `<rect width="1920" height="1080" fill="url(#e6StoRoom)"/>`;
  for (let i = 0; i < 7; i++) { const y = 120 + i * 70; s += `<path d="M-40 ${y} Q480 ${n2(y - 60 + 20 * Math.sin(t * 2 + i))} 960 ${y + 10} Q1440 ${n2(y + 70 + 20 * Math.sin(t * 2.3 + i))} 1960 ${y}" stroke="#C8583F" stroke-width="16" fill="none" opacity=".55" stroke-linecap="round"/><path d="M-40 ${y - 8} Q480 ${n2(y - 68 + 20 * Math.sin(t * 2 + i))} 960 ${y + 2} Q1440 ${n2(y + 62 + 20 * Math.sin(t * 2.3 + i))} 1960 ${y - 8}" stroke="#FFC6AE" stroke-width="5" fill="none" opacity=".5"/>`; }
  s += `<path d="M-40 ${n2(720 + lv + sl)} C400 ${n2(660 + lv - sl)} 700 ${n2(700 + lv - sl * .5)} 960 ${n2(720 + lv + sl * .5)} S1600 ${n2(760 + lv - sl)} 1960 ${n2(700 + lv + sl)} V1120 H-40Z" fill="url(#e6Juice)" stroke="${SAL.stroke}" stroke-width="6" opacity=".95"/>`;
  for (let i = 0; i < 5; i++) { const a = t * 1.6 * ch + i * 1.25, cx = 960 + 620 * Math.cos(a * .5 + i), cy = 900 + 90 * Math.sin(a); s += `<path d="M${n2(cx - 90)} ${n2(cy)} q45 -40 90 0 t90 0" stroke="#fff" stroke-width="7" fill="none" opacity=".75" stroke-linecap="round"/>`; }
  for (let i = 0; i < 12; i++) { const u = (t * .3 + hash(i, 4)) % 1, x = 100 + hash(i, 2) * 1720, y = 1060 - 330 * u; s += `<circle cx="${n2(x + 20 * Math.sin(t * 2 + i))}" cy="${n2(y)}" r="${n2(8 + 8 * hash(i, 6))}" fill="#fff" stroke="${SAL.stroke}" stroke-width="3" opacity="${n2(.8 * (1 - u))}"/>`; }
  return s; }
// a blood stream seen across (the wall at the top: only tiny bits slip through its small gaps); o.cells moving right
function bloodWall(t, y0 = 700) { let s = `<rect x="0" y="${y0}" width="1920" height="${1080 - y0}" fill="url(#bdBlood)"/>`;
  for (let i = 0; i < 18; i++) { const x = ((hash(i, 3) * 2400 + t * 160 * (.7 + .5 * hash(i, 9))) % 2400) - 240, y = y0 + 90 + hash(i, 5) * (1000 - y0 - 60), r = 34 + 14 * hash(i, 7);
    s += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2((t * 30 + i * 40) % 360)})"><ellipse rx="${n2(r)}" ry="${n2(r * .62)}" fill="#D9243C" stroke="#7A0F22" stroke-width="4"/><ellipse rx="${n2(r * .45)}" ry="${n2(r * .26)}" fill="#A3192F"/></g>`; }
  let wall = ""; for (let x = 0; x < 1920; x += 120) wall += `<rect x="${x + 14}" y="${y0 - 16}" width="92" height="32" rx="14" fill="#F2A0AC" stroke="#9E1328" stroke-width="5"/>`;
  return s + wall; }
// a red blood vessel seen as a horizontal tube (for the definition shot: the tiny bits ride away in it)
// the stomach seen from above: the folded wall all round, the pool of clear juices swirling (CHURN!); the bite rides the swirl
function stomachSwirl(t, o = {}) { const C = [960, 560]; let s = `<rect width="1920" height="1080" fill="#8E3424"/>`;
  for (let i = 0; i < 9; i++) { const r = 900 - i * 40; s += `<ellipse cx="${C[0]}" cy="${C[1]}" rx="${r * 1.25}" ry="${r * .78}" fill="${i % 2 ? "#D0684C" : "#E88A6C"}"/>`; }
  s += `<ellipse cx="${C[0]}" cy="${C[1]}" rx="700" ry="410" fill="#DFF3FB" stroke="${SAL.stroke}" stroke-width="8"/>`;
  for (let k = 0; k < 5; k++) { let d = ""; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 1.6 + t * 2.2 + k * 1.26, r = 30 + i * 10; d += (i ? "L" : "M") + n2(C[0] + Math.cos(a) * r * 1.6) + " " + n2(C[1] + Math.sin(a) * r * .9); } s += `<path d="${d}" stroke="#fff" stroke-width="10" fill="none" opacity=".8" stroke-linecap="round"/><path d="${d}" stroke="${SAL.stroke}" stroke-width="3" fill="none" opacity=".5" transform="translate(0 6)"/>`; }
  return s; }
/* ---------------------------------------------------------------- the cube model ---------------------------------------------------------------- */
// an isometric cube of side a at (x, y) (the near top corner's foot point = the bottom-front vertex), n x n squares on each visible face;
// o.fill = [top, left, right] colours; o.trace = 0..1 red trace round the visible faces
function cubeE6(x, y, a, n = 2, o = {}) { const c = Math.cos(Math.PI / 6), s = .5, F = o.fill || ["#FFE6A8", "#F2C46A", "#E0A84A"];
  const P0 = [x, y], L = [x - a * c, y - a * s], R = [x + a * c, y - a * s], T0 = [x, y - a], TL_ = [x - a * c, y - a * s - a], TR = [x + a * c, y - a * s - a], TB = [x, y - 2 * a * s - a];
  const poly = (pts, f) => `<path d="M${pts.map((p) => n2(p[0]) + " " + n2(p[1])).join(" L")}Z" fill="${f}" stroke="${INK5}" stroke-width="${o.sw || 6}" stroke-linejoin="round"/>`;
  let g = poly([T0, TL_, TB, TR], F[0]) + poly([P0, L, TL_, T0], F[1]) + poly([P0, R, TR, T0], F[2]);
  const ln = (p, q) => `<path d="M${n2(p[0])} ${n2(p[1])} L${n2(q[0])} ${n2(q[1])}" stroke="${INK5}" stroke-width="${(o.sw || 6) * .6}" opacity=".8"/>`, lp = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
  for (let i = 1; i < n; i++) { const u = i / n; g += ln(lp(P0, L, u), lp(T0, TL_, u)) + ln(lp(P0, T0, u), lp(L, TL_, u)) + ln(lp(P0, R, u), lp(T0, TR, u)) + ln(lp(P0, T0, u), lp(R, TR, u)) + ln(lp(T0, TL_, u), lp(TR, TB, u)) + ln(lp(T0, TR, u), lp(TL_, TB, u)); }
  if (o.juice) g += `<path d="M${n2(T0[0])} ${n2(T0[1])} L${n2(TL_[0])} ${n2(TL_[1])} L${n2(TB[0])} ${n2(TB[1])} L${n2(TR[0])} ${n2(TR[1])}Z" fill="${SAL.fill}" opacity="${n2(.55 * o.juice)}"/><path d="M${n2(P0[0])} ${n2(P0[1])} L${n2(L[0])} ${n2(L[1])} L${n2(TL_[0])} ${n2(TL_[1])} L${n2(T0[0])} ${n2(T0[1])}Z M${n2(P0[0])} ${n2(P0[1])} L${n2(R[0])} ${n2(R[1])} L${n2(TR[0])} ${n2(TR[1])} L${n2(T0[0])} ${n2(T0[1])}Z" fill="${SAL.fill}" opacity="${n2(.4 * o.juice)}"/>`;
  if (o.trace) g += redTrace(`M${n2(P0[0])} ${n2(P0[1])} L${n2(L[0])} ${n2(L[1])} L${n2(TL_[0])} ${n2(TL_[1])} L${n2(TB[0])} ${n2(TB[1])} L${n2(TR[0])} ${n2(TR[1])} L${n2(R[0])} ${n2(R[1])} Z M${n2(P0[0])} ${n2(P0[1])} L${n2(T0[0])} ${n2(T0[1])} L${n2(TL_[0])} ${n2(TL_[1])} M${n2(T0[0])} ${n2(T0[1])} L${n2(TR[0])} ${n2(TR[1])}`, o.trace, o.tw || 8);
  return g; }
// eight small cubes (a 2 x 2 x 2 stack pulled apart by gap g, 0 = together): drawn back to front
// (x, y) = the front-bottom vertex of the front cube; i goes back to the right, j back to the left, k up
function cubes8(x, y, a, g, o = {}) { const c = Math.cos(Math.PI / 6), d = a + g, list = [];
  if (o.flat) { for (let r = 0; r < 2; r++) for (let q = 0; q < 4; q++) list.push({ i: 0, j: -r, k: 0, x: x + (q - 1.5) * a * 2.3 + (r ? a * .9 : 0), y: y - (1 - r) * a * 2.2 }); return list.map((p) => cubeE6(p.x, p.y, a, 1, { ...o, sw: o.sw || 5 })).join(""); }
  for (const k of [0, 1]) for (const j of [0, 1]) for (const i of [0, 1]) list.push({ i, j, k, x: x + (i - j) * d * c, y: y - (i + j) * d * .5 - k * (a + g * 1.7) });
  list.sort((p, q) => ((q.i + q.j) - (p.i + p.j)) || (p.k - q.k));
  return list.map((p) => cubeE6(p.x, p.y, a, 1, { ...o, sw: o.sw || 5 })).join(""); }

/* ---------------------------------------------------------------- small pictures ---------------------------------------------------------------- */
// the three card pictures (each about 400 x 300, centred): 1 STOMACH, 2 GULLET, 3 MOUTH, from the side view itself (true to the diagram)
function partPic(t, kind, o = {}) { const lit = o.lit === undefined ? .5 + .4 * Math.sin(t * 2.4) : o.lit;
  if (kind === "stomach") return TF(-170, 220, 2.4, sideE6(t, { lit: { stomach: lit, gullet: .2 }, base: .35, churn: 1 }));
  if (kind === "gullet") return TF(-60, 1000, 2.6, sideE6(t, { lit: { gullet: lit }, base: .25, food: .52 + .14 * ((t * .3) % 1) }));
  return TF(-260, 1260, 2.8, sideE6(t, { lit: { teeth: lit * .7, tongue: lit * .7, saliva: lit }, base: .9, open: 1, chew: 1 })); }
