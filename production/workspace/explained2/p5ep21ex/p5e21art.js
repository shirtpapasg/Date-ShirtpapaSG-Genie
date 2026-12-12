// p5e21art.js: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate | Why Does Your Heart Race at PE? | P5 EP21"
// (4 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e20art.js; reuses EP19's body outline, heart, drop and
// riders (body519, heart519, drop519, riders519, rideTube519, rideMuscle519, rideHeart519), EP16's respiratory system (resp516) and EP5's
// five system icons (sysIcon: dig, resp, circ, skel, musc).
// Every top-level name ends in 521 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   BG.hill521        a park by day (world -192..2112 x -108..1188): the sky, HDB blocks far off, a STEEP grassy hill rising from the left
//                     to a flat top at the right, a paved hill path with a green rail running up it, a park bench at the foot (BENCH521.foot)
//                     and one at the top (BENCH521.top), trees on the top
//   bench521          a park bench seen from the front (origin the seat's front middle, the seat top at y 0)
//   heldPulse521      Momo's pulse: in the pixels of her SITTING (talking) painting her top paw rests on her other wrist (her crossed arms);
//                     a red pulse ring swells from the wrist on every beat and a small red heart beats beside it (o.bpm: slow in the cold
//                     open, fast in the payoff). Never worn: drawn only on momo_sit_* (her talking painting), so her mouth moves
//   pupil521          a pupil in school PE attire (white T-shirt, navy shorts, white socks and shoes), side view, origin the feet, about
//                     300 tall at k 1: modes walk, climb (leaning into a steep hill), march (knees high), sit (on a chair), stand. Code
//                     art, never speaking
//   pupilF521         the same pupil seen from the front: modes stand, jack (jumping jacks), breathe (the chest rising and falling)
//   hbIcon521         a heartbeat icon: a red heart beating at o.bpm beside a scrolling pulse line (faster bpm: closer peaks)
//   stopwatch521      a stopwatch counting 15 seconds
//   wristCount521     a wrist (EP20's wrist520) with two fingers of the other hand on the pulse, the pulse rings, and the stopwatch
//   chest521          a pupil's chest close (front), rising and falling, puffs of breath, a breath counter
//   screen521         a screen on a stand: three pupils SITTING, MARCHING, JUMPING
//   chart521          a bar chart with labelled axes: HEART RATE (beats a minute) 75 / 105 / 140 or BREATHING RATE (breaths a minute)
//                     20 / 30 / 45 for SITTING, MARCHING, JUMPING (bench 4.6); bars rise as said; an optional trend line
//   slope521          a flat path then a steep hill path, side on, for the pick and the answer
//   climbSee521       the pupil on the steep hill, see-through: the heart in the chest beating fast, red blood carried to the legs
//   team521           three round panels round a jumping pupil: DIGESTIVE · RESPIRATORY · CIRCULATORY joined by plain lines (o.lit
//                     lights one), and the SKELETAL and MUSCULAR icons (o.sm)
//   cardPic521        the card pictures: 1 THE SAME, 2 HIGHER, 3 LOWER (a heart and its heartbeat line, an arrow), 0 the ring's ("?")
//   easelB521         Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 3: "The heart beats faster to pump
//                     more air to the muscles." (o.strike: red through "air"; o.fix: the green rewrite "The heart beats faster to pump
//                     more blood to the muscles.")
//   shoe521           a running shoe on a school running track (the thumbnail's subject)
// THE SCIENCE IN THE PICTURES (P5 vocabulary): heart rate = beats a minute, breathing rate = breaths a minute; bench 4.6: sitting about
// 75 and 20, marching about 105 and 30, jumping about 140 and 45; the more vigorous an activity, the higher both rates; the working muscles
// need more oxygen and digested food; the lungs take IN oxygen and give OUT carbon dioxide; the heart (maroon, in the chest) pumps BLOOD
// (never air), and the blood (always red) delivers oxygen and digested food to the muscles and carries carbon dioxide away; the digestive,
// respiratory and circulatory systems work together. Never artery, vein, capillary, alveoli, energy. Safe PE activities only; no strain.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e521Sky", [[0, "#78C2F2"], [.6, "#C2E6FA"], [1, "#EFFAFF"]]) + lg("e521Grass", [[0, "#9AD46C"], [1, "#5AA640"]])
  + lg("e521Hill", [[0, "#7CC25A"], [1, "#4E9A3C"]]) + lg("e521Path", [[0, "#D9906E"], [1, "#B8664A"]])
  + lg("e521Track", [[0, "#D2563C"], [1, "#A83A26"]]) + rg("e521Glow", [[0, "#FFE36E", .95], [.5, "#FFB13B", .5], [1, "#FF6A3D", 0]]))(window.XDEFSE4C);
const INK521 = INK519, FAM521 = "Atkinson Hyperlegible";
let _i521 = 0; const id521 = (p) => p + "521_" + (++_i521);
const pl521 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
const R521 = Math.PI / 180;
// a heartbeat at bpm: a sharp double thump each beat (0..1)
const beatR521 = (t, bpm) => { const ph = (t * bpm / 60) % 1; return Math.exp(-ph * 14) + .55 * Math.exp(-Math.max(0, ph - .16) * 16) * (ph > .16 ? 1 : 0); };
const heartShape521 = (r, fill, sw = 6) => `<path d="M0 ${n2(r * .9)} C${n2(-r * 1.3)} ${n2(r * .05)} ${n2(-r * 1.05)} ${n2(-r * .95)} 0 ${n2(-r * .38)} C${n2(r * 1.05)} ${n2(-r * .95)} ${n2(r * 1.3)} ${n2(r * .05)} 0 ${n2(r * .9)}Z" fill="${fill}" stroke="${INK521}" stroke-width="${sw}" stroke-linejoin="round"/>`;

/* ================================================================ the pupil (side view) ================================================================ */
// angles in degrees from straight down, positive = forward (+x); origin the feet; the pupil faces +x (o.dir -1 flips)
const PUPC521 = { skin: "#E3AE84", skinDk: "#C98F64", hair: "#2A1C14", shirt: "#FFFFFF", trim: "#2F6FD6", shorts: "#22315E", sock: "#FFFFFF", shoe: "#F4F6FA", sole: "#2B2147" };
function limb521(x0, y0, a1, l1, a2, l2) { const x1 = x0 + l1 * Math.sin(a1 * R521), y1 = y0 + l1 * Math.cos(a1 * R521); return [[x0, y0], [x1, y1], [x1 + l2 * Math.sin(a2 * R521), y1 + l2 * Math.cos(a2 * R521)]]; }
function pupPose521(mode, ph) { const s = Math.sin(ph), c = Math.cos(ph);
  if (mode === "walk") return { lean: 3, L: [22 * s, 22 * s - (6 + 30 * Math.max(0, c))], Rl: [-22 * s, -22 * s - (6 + 30 * Math.max(0, -c))], A: [-24 * s, -24 * s + 24], Ra: [24 * s, 24 * s + 24] };
  if (mode === "climb") return { lean: 16, L: [20 + 30 * s, 20 + 30 * s - (12 + 40 * Math.max(0, c))], Rl: [20 - 30 * s, 20 - 30 * s - (12 + 40 * Math.max(0, -c))], A: [-30 * s + 6, -30 * s + 50], Ra: [30 * s + 6, 30 * s + 50] };
  if (mode === "march") { const u = Math.max(0, s), v = Math.max(0, -s); return { lean: 0, L: [72 * u, 72 * u - 80 * u], Rl: [72 * v, 72 * v - 80 * v], A: [-46 * s, -46 * s + 70], Ra: [46 * s, 46 * s + 70] }; }
  if (mode === "sit") return { lean: 0, sit: 1, L: [88, 4], Rl: [92, 8], A: [30, 80], Ra: [26, 76] };
  return { lean: 0, L: [3, 3], Rl: [-3, -3], A: [6, 14], Ra: [-4, 6] }; }
function pupil521(t, mode = "walk", o = {}) { const C = { ...PUPC521, ...(o.col || {}) }, k = o.k || 1, ph = t * (o.speed || (mode === "march" ? 6 : mode === "climb" ? 5 : 6.5)) + (o.ph || 0), Q = pupPose521(mode, ph), dir = o.dir || 1;
  const th = 64, sh = 62, ua = 48, fa = 44, lean = Q.lean;
  let hip = [0, Q.sit ? -66 : -128]; const L1 = limb521(hip[0], hip[1], Q.L[0], th, Q.L[1], sh), L2 = limb521(hip[0], hip[1], Q.Rl[0], th, Q.Rl[1], sh);
  let bob = 0; if (!Q.sit) bob = -Math.max(L1[2][1], L2[2][1]) - 8;   // the lower foot on the ground
  const tx = (p) => [p[0], p[1] + bob], S = [hip[0] + 84 * Math.sin(lean * R521), hip[1] - 84 * Math.cos(lean * R521)], Hd = [S[0] + 36 * Math.sin(lean * R521) + 6, S[1] - 40];
  const A1 = limb521(S[0], S[1], Q.A[0] + lean * .3, ua, Q.A[1] + lean * .3, fa), A2 = limb521(S[0], S[1], Q.Ra[0] + lean * .3, ua, Q.Ra[1] + lean * .3, fa);
  const seg = (P, w, col) => `<path d="${pl521(P.map(tx))}" stroke="${INK521}" stroke-width="${w + 7}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl521(P.map(tx))}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const leg = (P, sk) => { const [h, kn, f] = P.map(tx), sock = [lerp(kn[0], f[0], .72), lerp(kn[1], f[1], .72)], a = Math.atan2(f[1] - kn[1], f[0] - kn[0]) - Math.PI / 2;
    return seg(P, 22, sk) + `<path d="M${n2(sock[0])} ${n2(sock[1])} L${n2(f[0])} ${n2(f[1])}" stroke="${C.sock}" stroke-width="22" stroke-linecap="round"/>`
      + `<g transform="translate(${n2(f[0])} ${n2(f[1])}) rotate(${n2(a / R521 * .6)})"><path d="M-14 -10 Q-16 8 -10 12 H30 Q38 10 34 0 Q28 -8 14 -12Z" fill="${C.shoe}" stroke="${INK521}" stroke-width="5" stroke-linejoin="round"/><path d="M-12 10 H32" stroke="${C.sole}" stroke-width="5" stroke-linecap="round"/><path d="M4 -8 L12 2 M12 -10 L20 0" stroke="${C.trim}" stroke-width="3"/></g>`
      + `<path d="M${n2(h[0])} ${n2(h[1])} L${n2(lerp(h[0], kn[0], .42))} ${n2(lerp(h[1], kn[1], .42))}" stroke="${INK521}" stroke-width="40" stroke-linecap="round"/><path d="M${n2(h[0])} ${n2(h[1])} L${n2(lerp(h[0], kn[0], .42))} ${n2(lerp(h[1], kn[1], .42))}" stroke="${C.shorts}" stroke-width="33" stroke-linecap="round"/>`; };
  const arm = (P, sk) => { const [s0, el] = P.map(tx); return seg(P, 18, sk) + `<circle cx="${n2(tx(P[2])[0])}" cy="${n2(tx(P[2])[1])}" r="11" fill="${sk}" stroke="${INK521}" stroke-width="4"/>`
      + `<path d="M${n2(s0[0])} ${n2(s0[1])} L${n2(lerp(s0[0], el[0], .45))} ${n2(lerp(s0[1], el[1], .45))}" stroke="${INK521}" stroke-width="31" stroke-linecap="round"/><path d="M${n2(s0[0])} ${n2(s0[1])} L${n2(lerp(s0[0], el[0], .45))} ${n2(lerp(s0[1], el[1], .45))}" stroke="${C.shirt}" stroke-width="25" stroke-linecap="round"/>`; };
  const [hx, hy] = tx(hip), [sx, sy] = tx(S), [qx, qy] = tx(Hd);
  window._PUP521 = { chest: [lerp(hx, sx, .62) + 6, lerp(hy, sy, .62)], hip: [hx, hy], knee: tx(L1[1]), foot: tx(L1[2]), dir };
  let s = `<ellipse cx="10" cy="2" rx="${Q.sit ? 60 : 46}" ry="8" fill="${INK521}" opacity=".18"/>`;
  if (o.chair) s += `<path d="M-44 ${n2(hip[1] + bob + 18)} H48 M-36 ${n2(hip[1] + bob + 18)} V0 M40 ${n2(hip[1] + bob + 18)} V0 M-44 ${n2(hip[1] + bob + 18)} L-52 ${n2(hip[1] + bob - 80)}" stroke="#7E8B96" stroke-width="10" stroke-linecap="round"/><rect x="-52" y="${n2(hip[1] + bob + 6)}" width="104" height="18" rx="6" fill="#4F8FD6" stroke="${INK521}" stroke-width="4"/>`;
  s += leg(L2, C.skinDk) + arm(A2, C.skinDk);
  s += `<path d="M${n2(hx)} ${n2(hy + 6)} L${n2(sx)} ${n2(sy)}" stroke="${INK521}" stroke-width="66" stroke-linecap="round"/><path d="M${n2(hx)} ${n2(hy + 6)} L${n2(sx)} ${n2(sy)}" stroke="${C.shirt}" stroke-width="58" stroke-linecap="round"/>`
    + `<path d="M${n2(hx - 30)} ${n2(hy - 4)} L${n2(hx + 30)} ${n2(hy - 4)}" stroke="${C.trim}" stroke-width="6" stroke-linecap="round" opacity=".8"/>`
    + `<path d="M${n2(hx)} ${n2(hy + 4)} L${n2(hx + 4)} ${n2(hy + 26)}" stroke="${INK521}" stroke-width="44" stroke-linecap="round"/><path d="M${n2(hx)} ${n2(hy + 4)} L${n2(hx + 4)} ${n2(hy + 26)}" stroke="${C.shorts}" stroke-width="37" stroke-linecap="round"/>`;
  s += leg(L1, C.skin) + arm(A1, C.skin);
  s += `<path d="M${n2(sx + 2)} ${n2(sy - 6)} L${n2(qx - 4)} ${n2(qy + 20)}" stroke="${C.skin}" stroke-width="20" stroke-linecap="round"/>`
    + `<circle cx="${n2(qx)}" cy="${n2(qy)}" r="35" fill="${C.skin}" stroke="${INK521}" stroke-width="5"/>`
    + `<path d="M${n2(qx - 36)} ${n2(qy + 4)} Q${n2(qx - 40)} ${n2(qy - 40)} ${n2(qx + 2)} ${n2(qy - 38)} Q${n2(qx + 34)} ${n2(qy - 36)} ${n2(qx + 32)} ${n2(qy - 12)} Q${n2(qx + 8)} ${n2(qy - 22)} ${n2(qx - 6)} ${n2(qy - 6)} Q${n2(qx - 14)} ${n2(qy + 14)} ${n2(qx - 26)} ${n2(qy + 22)}Z" fill="${C.hair}"/>`
    + `<circle cx="${n2(qx - 8)}" cy="${n2(qy + 4)}" r="8" fill="${C.skinDk}"/><ellipse cx="${n2(qx + 18)}" cy="${n2(qy - 2)}" rx="4.5" ry="6" fill="${INK521}"/>`
    + `<path d="M${n2(qx + 14)} ${n2(qy + 16)} Q${n2(qx + 22)} ${n2(qy + 22)} ${n2(qx + 30)} ${n2(qy + 14)}" stroke="${INK521}" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="${n2(qx + 10)}" cy="${n2(qy + 12)}" r="6" fill="#F4A0A0" opacity=".6"/>`;
  return `<g transform="scale(${n2(k * dir)} ${n2(k)})">${s}</g>`; }
// where the pupil's chest and hips are (side view, standing / walking, k 1): for the see-through overlays
const PUPAT521 = { chest: [10, -186], hip: [0, -128], knee: [14, -66] };

/* ================================================================ the pupil (front view) ================================================================ */
function pupilF521(t, mode = "stand", o = {}) { const C = { ...PUPC521, ...(o.col || {}) }, k = o.k || 1, f = o.rate || 1.4;
  let arm = 12, legA = 4, jy = 0, br = 0;
  if (mode === "jack") { const u = .5 - .5 * Math.cos(2 * Math.PI * f * t + (o.ph || 0)); arm = lerp(14, 160, u); legA = lerp(3, 20, u); jy = -26 * Math.abs(Math.sin(2 * Math.PI * f * t + (o.ph || 0))); }
  if (mode === "breathe") br = .5 - .5 * Math.cos(2 * Math.PI * (o.bps || .35) * t);
  const hipY = -118 + jy, shY = -208 + jy, ex = 1 + .06 * br;
  const limb = (x0, y0, a, l, w, col, foot) => { const x1 = x0 + l * Math.sin(a * R521), y1 = y0 + l * Math.cos(a * R521);
    return `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${INK521}" stroke-width="${w + 7}" stroke-linecap="round"/><path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`
      + (foot ? `<path d="M${n2(lerp(x0, x1, .72))} ${n2(lerp(y0, y1, .72))} L${n2(x1)} ${n2(y1)}" stroke="${C.sock}" stroke-width="${w}" stroke-linecap="round"/><ellipse cx="${n2(x1 + Math.sign(x1) * 6)}" cy="${n2(y1 + 4)}" rx="22" ry="12" fill="${C.shoe}" stroke="${INK521}" stroke-width="5"/>`
        : `<circle cx="${n2(x1)}" cy="${n2(y1)}" r="12" fill="${col}" stroke="${INK521}" stroke-width="4"/>`); };
  let s = `<ellipse cx="0" cy="4" rx="${n2(60 + 30 * legA / 20)}" ry="9" fill="${INK521}" opacity="${n2(.18 * (1 + jy / 60))}"/>`;
  s += limb(-20, hipY, -legA, 112, 24, C.skin, 1) + limb(20, hipY, legA, 112, 24, C.skin, 1);
  s += `<path d="M-48 ${n2(hipY - 22)} H48 L52 ${n2(hipY + 22)} H6 L0 ${n2(hipY + 6)} L-6 ${n2(hipY + 22)} H-52Z" fill="${C.shorts}" stroke="${INK521}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M${n2(-48 * ex)} ${n2(shY)} Q0 ${n2(shY - 14)} ${n2(48 * ex)} ${n2(shY)} L${n2(46 * ex)} ${n2(hipY - 14)} H${n2(-46 * ex)}Z" fill="${C.shirt}" stroke="${INK521}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M-16 ${n2(shY - 6)} Q0 ${n2(shY + 10)} 16 ${n2(shY - 6)}" stroke="${C.trim}" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + limb(-44 * ex, shY + 8, -arm, 92, 20, C.skin) + limb(44 * ex, shY + 8, arm, 92, 20, C.skin)
    + [-1, 1].map((d) => { const a = d * arm * R521, x1 = d * 44 * ex + 30 * Math.sin(a), y1 = shY + 8 + 30 * Math.cos(a); return `<path d="M${n2(d * 44 * ex)} ${n2(shY + 8)} L${n2(x1)} ${n2(y1)}" stroke="${INK521}" stroke-width="31" stroke-linecap="round"/><path d="M${n2(d * 44 * ex)} ${n2(shY + 8)} L${n2(x1)} ${n2(y1)}" stroke="${C.shirt}" stroke-width="25" stroke-linecap="round"/>`; }).join("");
  const hy = shY - 46;
  s += `<rect x="-11" y="${n2(shY - 22)}" width="22" height="24" fill="${C.skin}"/><circle cx="0" cy="${n2(hy)}" r="38" fill="${C.skin}" stroke="${INK521}" stroke-width="5"/>`
    + `<path d="M-39 ${n2(hy + 2)} Q-42 ${n2(hy - 44)} 0 ${n2(hy - 42)} Q42 ${n2(hy - 44)} 39 ${n2(hy + 2)} Q30 ${n2(hy - 22)} 8 ${n2(hy - 24)} Q-20 ${n2(hy - 26)} -39 ${n2(hy + 2)}Z" fill="${C.hair}"/>`
    + `<ellipse cx="-13" cy="${n2(hy + 2)}" rx="4.5" ry="6" fill="${INK521}"/><ellipse cx="13" cy="${n2(hy + 2)}" rx="4.5" ry="6" fill="${INK521}"/>`
    + `<path d="M-9 ${n2(hy + 16)} Q0 ${n2(hy + 24)} 9 ${n2(hy + 16)}" stroke="${INK521}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    + `<circle cx="-22" cy="${n2(hy + 14)}" r="6" fill="#F4A0A0" opacity=".6"/><circle cx="22" cy="${n2(hy + 14)}" r="6" fill="#F4A0A0" opacity=".6"/>`;
  return `<g transform="scale(${n2(k)})">${s}</g>`; }
const PUPF521 = { chest: [0, -180], heart: [12, -178], head: [0, -254] };

/* ================================================================ the hill park ================================================================ */
// the hill: flat ground at the left (y 940), a steep climb from x 560 to x 1500, a flat top (y 360) to the right
const HILL521 = [[-200, 940], [560, 940], [700, 900], [900, 760], [1100, 600], [1300, 450], [1480, 372], [1620, 352], [2130, 346]];
const hillY521 = (x) => { const P = HILL521; for (let i = 0; i < P.length - 1; i++) if (x <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (x - P[i][0]) / (P[i + 1][0] - P[i][0])); return P[P.length - 1][1]; };
const BENCH521 = { foot: [360, 948], top: [1830, 352] };
function bench521(w = 300) { return `<rect x="${-w / 2}" y="-92" width="${w}" height="20" rx="7" fill="#B9773E" stroke="${INK521}" stroke-width="5"/><rect x="${-w / 2}" y="-62" width="${w}" height="20" rx="7" fill="#B9773E" stroke="${INK521}" stroke-width="5"/>`
  + `<path d="M${-w / 2 + 26} -40 V60 M${w / 2 - 26} -40 V60 M${-w / 2 + 40} -92 V-10 M${w / 2 - 40} -92 V-10" stroke="#4A5A6A" stroke-width="12" stroke-linecap="round"/>`
  + `<rect x="${-w / 2 - 8}" y="-14" width="${w + 16}" height="26" rx="8" fill="#D08A4C" stroke="${INK521}" stroke-width="5"/>`; }
const roundTree521 = (x, y, k, ph = 0) => { const t = window._T || 0, sw = 3 * Math.sin(t * .9 + ph); return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${k})"><ellipse cx="0" cy="4" rx="70" ry="12" fill="${INK521}" opacity=".18"/><path d="M-12 0 L-8 -120 H8 L12 0Z" fill="#7A5A40" stroke="#4E3424" stroke-width="5"/>`
  + `<circle cx="${n2(sw)}" cy="-170" r="80" fill="#3E8A34"/><circle cx="${n2(-46 + sw)}" cy="-130" r="54" fill="#357A2E"/><circle cx="${n2(50 + sw)}" cy="-130" r="56" fill="#4A9A3C"/><circle cx="${n2(-20 + sw)}" cy="-206" r="40" fill="#5FAE48"/></g>`; };
BG.hill521 = () => { const t = window._T || 0; let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e521Sky)"/>`;
  for (const [x, y, k] of [[260, 110, 1], [900, 60, .7], [1500, 150, .9]]) s += `<g transform="translate(${n2(x + 10 * Math.sin(t * .1 + x))} ${y}) scale(${k})" opacity=".92"><ellipse rx="120" ry="40" fill="#fff"/><ellipse cx="-70" cy="10" rx="70" ry="32" fill="#fff"/><ellipse cx="80" cy="12" rx="80" ry="30" fill="#fff"/><ellipse cx="10" cy="-26" rx="70" ry="38" fill="#fff"/></g>`;
  // HDB blocks far off at the left (plain; no names), behind the flat ground
  for (const [x, w, h, c] of [[-180, 260, 380, "#F3E1C0"], [110, 240, 300, "#DCE8F4"], [380, 280, 420, "#F6D7CF"]]) { const y0 = 820 - h;
    s += `<rect x="${x}" y="${y0}" width="${w}" height="${h}" fill="${c}" stroke="#B8B0A0" stroke-width="4"/><rect x="${x - 6}" y="${y0 - 14}" width="${w + 12}" height="16" fill="#C9775A"/>`;
    for (let r = 0; r < Math.floor((h - 40) / 46); r++) s += `<rect x="${x + 14}" y="${y0 + 24 + r * 46}" width="${w - 28}" height="8" fill="#9AA6B8" opacity=".55"/>` + [...Array(Math.floor((w - 30) / 44))].map((_, j) => `<rect x="${x + 22 + j * 44}" y="${y0 + 36 + r * 46}" width="24" height="18" rx="3" fill="#8FB8D6"/>`).join(""); }
  s += [...Array(7)].map((_, i) => { const x = -160 + i * 120; return `<ellipse cx="${x}" cy="830" rx="${n2(90 + 30 * hash(i, 521))}" ry="${n2(50 + 20 * hash(i, 522))}" fill="${i % 2 ? "#4E9A48" : "#5FAE52"}"/>`; }).join("");
  // the hill (a big green mass) and the flat ground in front
  s += `<path d="${pl521(HILL521)} L2130 1200 L-200 1200Z" fill="url(#e521Hill)" stroke="#3E7E30" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<path d="M-200 1000 H2130 V1200 H-200Z" fill="url(#e521Grass)" opacity="0"/>`;
  // trees on the top and on the slope
  s += roundTree521(1640, 352, 1.15, 1) + roundTree521(2040, 346, 1.3, 2) + roundTree521(1360, hillY521(1360) + 30, .8, 3) + roundTree521(1060, hillY521(1060) + 40, .7, 4);
  // the hill path: a paved band up the slope (steps marked), the flat path at the foot and at the top; a green rail on the slope
  const top = HILL521.map(([x, y]) => [x, y + 26]), bot = HILL521.map(([x, y]) => [x, y + 86]);
  s += `<path d="${pl521(top)} ${pl521(bot.slice().reverse()).replace("M", "L")}Z" fill="url(#e521Path)" stroke="#8A4A30" stroke-width="5" stroke-linejoin="round"/>`;
  for (let x = 600; x < 1500; x += 34) { const y = hillY521(x); s += `<path d="M${x} ${n2(y + 28)} L${x + 6} ${n2(y + 84)}" stroke="#FFF4E6" stroke-width="4" opacity=".7"/>`; }
  s += `<path d="${pl521(HILL521.slice(1, 7).map(([x, y]) => [x, y - 30]))}" stroke="#2F7A4A" stroke-width="7" fill="none"/>` + [600, 760, 920, 1080, 1240, 1400].map((x) => `<path d="M${x} ${n2(hillY521(x) - 30)} V${n2(hillY521(x) + 26)}" stroke="#2F7A4A" stroke-width="7"/>`).join("");
  // grass tufts on the slope and the flat
  for (let i = 0; i < 46; i++) { const x = -180 + i * 50, y = hillY521(x) + 110 + 300 * hash(i, 531); s += `<path d="M${x} ${n2(y)} l8 -22 l8 22 M${x + 10} ${n2(y)} l10 -16" stroke="#3E8A30" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  // a lamp post at the foot, the two benches
  s += `<path d="M120 ${n2(970)} V680 q0 -26 30 -26 h24" stroke="#4A5A6A" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="178" cy="652" rx="22" ry="10" fill="#FFF2B0" stroke="#4A5A6A" stroke-width="5"/>`;
  s += TF(BENCH521.foot[0], BENCH521.foot[1], 1, bench521(300)) + TF(BENCH521.top[0], BENCH521.top[1], 1, bench521(300));
  return s; };

/* ================================================================ Momo's pulse (held in her sitting painting) ================================================================ */
// her crossed arms: the top paw rests on her other wrist at about (488, 372) in the painting's pixels; a red pulse ring swells there on each
// beat, and a small red heart beats just above her arm (o.bpm)
const PULSE521 = [500, 384];
function heldPulse521(o = {}) { return (name, t) => { if (!/^momo_sit_/.test(name)) return ""; const bpm = o.bpm || 70, b = beatR521(t, bpm), ph = (t * bpm / 60) % 1, [x, y] = PULSE521;
  return `<circle cx="${x}" cy="${y}" r="${n2(14 + 70 * ph)}" fill="none" stroke="#E8304A" stroke-width="${n2(9 * (1 - ph))}" opacity="${n2(.85 * (1 - ph))}"/>`
    + TF(x + 92, y - 70, 1 + .25 * b, heartShape521(24, "#E8304A", 5)) + `<circle cx="${x}" cy="${y}" r="${n2(10 + 6 * b)}" fill="#FF5A6E" opacity="${n2(.4 + .5 * b)}"/>`; }; }

/* ================================================================ the heartbeat icon, the stopwatch ================================================================ */
function hbIcon521(t, o = {}) { const bpm = o.bpm || 75, w = o.w || 420, b = beatR521(t, bpm), per = 60 / bpm, px = 150 * per * (o.sx || 1); let line = "";
  for (let x = 0; x <= w; x += 6) { const tt = t - (w - x) / 150 / (o.sx || 1), ph = ((tt % per) + per) % per / per; const y = ph < .08 ? -70 * Math.sin(ph / .08 * Math.PI) : ph < .14 ? 30 * Math.sin((ph - .08) / .06 * Math.PI) : 0; line += (x ? "L" : "M") + n2(x - w / 2 + 70) + " " + n2(y); }
  return `<g filter="url(#dropS)"><rect x="${-w / 2 - 110}" y="-90" width="${w + 160}" height="180" rx="40" fill="#FFF8EA"/></g><path d="${line}" stroke="#E8304A" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
    + TF(-w / 2 - 30, 0, 1 + .22 * b, heartShape521(50, "#E8304A", 6) + `<path d="M-22 -18 Q-26 -34 -12 -38" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`); }
function stopwatch521(t, secs, o = {}) { const r = o.r || 110, a = secs / 60 * 360, z = Math.floor(secs);
  return `<g filter="url(#dropS)"><rect x="-22" y="${-r - 40}" width="44" height="34" rx="8" fill="#5A6470"/><circle r="${r}" fill="#FFFFFF" stroke="${INK521}" stroke-width="10"/></g>`
    + [...Array(12)].map((_, i) => `<path d="M0 ${-r + 14} V${-r + (i % 3 ? 26 : 36)}" stroke="${INK521}" stroke-width="${i % 3 ? 4 : 7}" transform="rotate(${i * 30})"/>`).join("")
    + `<path d="M0 0 L0 ${-r + 30} A${r - 30} ${r - 30} 0 ${a > 180 ? 1 : 0} 1 ${n2((r - 30) * Math.sin(a * R521))} ${n2(-(r - 30) * Math.cos(a * R521))}Z" fill="#FFB13B" opacity=".45"/>`
    + `<path d="M0 0 L${n2((r - 22) * Math.sin(a * R521))} ${n2(-(r - 22) * Math.cos(a * R521))}" stroke="#E8304A" stroke-width="8" stroke-linecap="round"/><circle r="10" fill="${INK521}"/>`
    + T(0, r + 62, `${z} s`, 50, INK521); }

/* ================================================================ the wrist and the pulse count ================================================================ */
// EP20's wrist (palm up) with two fingers of the other hand laid on the inside of the wrist; the pulse rings under the fingertips
function fingers521(t) { const sk = "#E9B48C", d = (x0, y0, x1, y1, w) => `<path d="M${x0} ${y0} L${x1} ${y1}" stroke="${INK521}" stroke-width="${w + 9}" stroke-linecap="round"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="${sk}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<path d="M260 -520 Q300 -330 180 -220 L120 -170" stroke="${INK521}" stroke-width="149" stroke-linecap="round" fill="none"/><path d="M260 -520 Q300 -330 180 -220 L120 -170" stroke="${sk}" stroke-width="140" stroke-linecap="round" fill="none"/>`
    + d(140, -190, 30, -24, 54) + d(70, -200, -50, -36, 52) + d(180, -150, 170, -60, 46) + `<path d="M8 -40 q8 -14 24 -10 M-70 -50 q8 -14 24 -10" stroke="#C98F64" stroke-width="5" fill="none"/>`; }
function wristCount521(t, o = {}) { const bpm = o.bpm || 80, ph = (t * bpm / 60) % 1;
  return TF(0, 0, 1, wrist520(t, { lit: .5 })) + `<circle cx="-10" cy="6" r="${n2(24 + 90 * ph)}" fill="none" stroke="#E8304A" stroke-width="${n2(10 * (1 - ph))}" opacity="${n2(.9 * (1 - ph))}"/>` + fingers521(t); }

/* ================================================================ the chest (front, close) ================================================================ */
function chest521(t, o = {}) { const bps = o.bps || .35, br = .5 - .5 * Math.cos(2 * Math.PI * bps * t), inhale = Math.sin(2 * Math.PI * bps * t) > 0; let s = TF(0, 470, 2.3, pupilF521(t, "breathe", { bps }));
  // a soft puff of breath out of the nose and mouth on each breath out
  const u = ((t * bps) % 1); if (u > .55) { const v = (u - .55) / .45; s += OP(1 - v, `<g transform="translate(${n2(120 + 160 * v)} ${n2(-150 + 20 * v)}) scale(${n2(.6 + .8 * v)})"><ellipse rx="44" ry="26" fill="#fff" stroke="#9FC6E8" stroke-width="5"/><ellipse cx="-30" cy="10" rx="30" ry="18" fill="#fff"/></g>`); }
  // the chest rising: up / down arrows at the side (plain chevrons)
  s += OP(.9, `<path d="M-250 ${n2(80 - 30 * br)} l30 -30 l30 30" stroke="${inhale ? "#2F6FD6" : "#9AA6B8"}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
  return s; }
// a breath counter (a card): BREATHS and a tally that counts up
function breathCount521(t, t0, o = {}) { const n = Math.max(0, Math.floor((t - t0) * (o.bps || .35) + .45)); return `<g filter="url(#dropS)"><rect x="-170" y="-90" width="340" height="180" rx="30" fill="#FFF8EA"/></g>` + T(0, -30, "BREATHS", 38, "#2F6FD6", { ls: 3 }) + T(0, 62, String(n), 84, INK521); }

/* ================================================================ the screen of three pupils ================================================================ */
const ACT521 = ["SITTING", "MARCHING", "JUMPING"];
function actPupil521(t, i, k = 1) { return i === 0 ? pupil521(t, "sit", { k, chair: true }) : i === 1 ? pupil521(t, "march", { k }) : pupilF521(t, "jack", { k, rate: 1.5 }); }
function screen521(t, o = {}) { const w = 1100, h = 520; let s = `<path d="M-40 ${h / 2} L-90 ${h / 2 + 220} M40 ${h / 2} L90 ${h / 2 + 220}" stroke="#4A5A6A" stroke-width="16" stroke-linecap="round"/>`
    + `<g filter="url(#drop)"><rect x="${-w / 2 - 24}" y="${-h / 2 - 24}" width="${w + 48}" height="${h + 48}" rx="30" fill="#2B2F3A"/></g><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="#DFF1FF"/>`;
  [0, 1, 2].forEach((i) => { const x = -w / 2 + w / 6 + i * w / 3; s += `<rect x="${n2(x - w / 6 + 10)}" y="${-h / 2 + 10}" width="${n2(w / 3 - 20)}" height="${h - 20}" rx="10" fill="${["#FFF4E0", "#E8F8EC", "#FDEDEF"][i]}"/>` + TF(x, h / 2 - 90, .95, actPupil521(t, i)) + T(x, h / 2 - 34, ACT521[i], 40, INK521, { ls: 2 }); });
  return s; }

/* ================================================================ the bar charts ================================================================ */
const HR521 = [75, 105, 140], BRT521 = [20, 30, 45];
function chart521(t, o = {}) { const hr = o.kind !== "br", vals = hr ? HR521 : BRT521, max = hr ? 150 : 50, w = o.w || 640, h = o.h || 460, col = hr ? "#E8304A" : "#2F6FD6", dk = hr ? "#8E1428" : "#173E86", u = o.u || [1, 1, 1];
  let s = `<g filter="url(#dropS)"><rect x="-70" y="${-h - 150}" width="${w + 110}" height="${h + 250}" rx="30" fill="#FFFFFF"/></g>`
    + T(w / 2 - 20, -h - 92, hr ? "HEART RATE" : "BREATHING RATE", 46, dk, { ls: 2 }) + T(w / 2 - 20, -h - 40, hr ? "(beats a minute)" : "(breaths a minute)", 38, INK521, { w: 600 });
  for (let v = 0; v <= max; v += hr ? 50 : 10) { const y = -v / max * h; s += `<path d="M0 ${n2(y)} H${w}" stroke="#D7DCE6" stroke-width="3"/>` + T(-14, y + 12, String(v), 34, "#5A5470", { a: "end", w: 600 }); }
  s += `<path d="M0 ${-h - 10} V0 H${w + 10}" stroke="${INK521}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  const bw = w / 3 * .56;
  vals.forEach((v, i) => { const cx = w / 6 + i * w / 3, k = clamp(u[i]), bh = v / max * h * eo(k), hl = o.hl === i;
    const ga = hl ? .35 + .3 * (.5 + .5 * Math.sin(t * 5)) : (o.hl === -1 && k > .9 ? .4 * Math.max(0, Math.sin(t * 2.4 - i * 1.1)) : 0);   /* fix 12 Dec: the bar in focus pulses; all shown: a glow runs along the bars */
    s += (ga > .02 ? `<rect x="${n2(cx - bw / 2 - 12)}" y="${n2(-bh - 12)}" width="${n2(bw + 24)}" height="${n2(bh + 12)}" rx="16" fill="${P.sun}" opacity="${n2(ga)}"/>` : "")
      + `<rect x="${n2(cx - bw / 2)}" y="${n2(-bh)}" width="${n2(bw)}" height="${n2(bh)}" rx="10" fill="${col}" stroke="${dk}" stroke-width="5" opacity="${k > 0 ? 1 : 0}"/>`
      + (k > .6 ? T(cx, -bh - 18, String(v), 50, dk) : "") + T(cx, 50, ACT521[i], 36, INK521, { w: 600 }); });
  // fix 12 Dec (audit): no trend line drawn over the categorical bars; a short step-up arrow in each gap between bars, and GOES UP
  if (o.trend) { const top = (i) => -vals[i] / max * h, bw2 = w / 3 * .28;
    [0, 1].forEach((i) => { const u = clamp(o.trend * 2 - i), x0 = w / 6 + i * w / 3 + bw2 + 10, x1 = w / 6 + (i + 1) * w / 3 - bw2 - 10, y0 = top(i) - 10, y1 = top(i + 1) + 30, a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
      if (u > 0) s += redTrace(`M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}`, u, 9) + (u > .95 ? `<g transform="translate(${n2(x1)} ${n2(y1)}) rotate(${n2(a)})"><path d="M-22 -16 L4 0 L-22 16" stroke="${TRACE_RED}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>` : ""); });
    if (o.trend > .95) s += TF(w / 6 + 20, -h + 50, 1 + .04 * Math.sin(t * 4), tpill(0, 0, "GOES UP", 30, TRACE_RED, "#fff", { w: 700 })); }
  return s; }
// the trace round one bar (the bar just said), in chart units
const barTrace521 = (o, i) => { const hr = o.kind !== "br", vals = hr ? HR521 : BRT521, max = hr ? 150 : 50, w = o.w || 640, h = o.h || 460, cx = w / 6 + i * w / 3, bw = w / 3 * .56, bh = vals[i] / max * h;
  return `M${n2(cx - bw / 2 - 18)} 8 V${n2(-bh - 76)} H${n2(cx + bw / 2 + 18)} V8Z`; };

/* ================================================================ the flat path and the steep hill (side on) ================================================================ */
// screen units: a flat path at the left, a steep hill path at the right; the pupil walks the flat (x 120..700), then climbs
const SLOPE521 = [[-40, 860], [760, 860], [1500, 330], [1980, 330]];
const slopeY521 = (x) => x <= 760 ? 860 : x >= 1500 ? 330 : lerp(860, 330, (x - 760) / 740);
function slope521(t, o = {}) { let s = `<rect width="1920" height="1080" fill="${o.sky || "#D6EEFF"}"/>` + `<path d="${pl521(SLOPE521)} L1980 1100 L-40 1100Z" fill="#7CC25A" stroke="#3E7E30" stroke-width="6"/>`
    + `<path d="${pl521(SLOPE521.map(([x, y]) => [x, y + 4]))}" stroke="#C97A56" stroke-width="40" fill="none" stroke-linejoin="round"/><path d="${pl521(SLOPE521.map(([x, y]) => [x, y + 4]))}" stroke="#E6A27E" stroke-width="26" fill="none" stroke-linejoin="round"/>`;
  for (let i = 0; i < 18; i++) { const x = 60 + i * 105, y = slopeY521(x) + 80 + 120 * hash(i, 541); s += `<path d="M${x} ${n2(y)} l8 -20 l8 20" stroke="#3E8A30" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  return s; }
// where the walker is at time u (0..1 of the walk): flat until .42, then up the slope
const walkAt521 = (u) => { const x = u < .42 ? lerp(140, 740, u / .42) : lerp(760, 1420, (u - .42) / .58); return [x, slopeY521(x)]; };

/* ================================================================ the pupil on the hill, see-through ================================================================ */
// the pupil climbing (side view, k), the body faintly see-through: the heart (maroon) glowing in the chest on each fast beat and red drops
// running from it down to the working leg muscles (glowing)
function climbSee521(t, o = {}) { const k = o.k || 2.4, bpm = o.bpm || 130, b = beatR521(t, bpm); let s = pupil521(t, "climb", { k, speed: 3 });
  const A = window._PUP521, H = [(A.chest[0] + 10) * k, (A.chest[1] + 8) * k],   /* fix 12 Dec (audit): the heart forward in the chest (he faces right) */ Lg = [lerp(A.hip[0], A.knee[0], .55) * k, lerp(A.hip[1], A.knee[1], .55) * k];
  s += `<ellipse cx="${n2(H[0])}" cy="${n2(H[1] + 10 * k)}" rx="${n2(30 * k)}" ry="${n2(40 * k)}" fill="#FFFFFF" opacity=".55"/>`;
  s += `<circle cx="${n2(Lg[0])}" cy="${n2(Lg[1])}" r="${n2(70 * k / 2.4)}" fill="url(#e521Glow)" opacity="${n2(.55 + .35 * Math.sin(t * 6))}"/>`;
  const path = [H, [H[0] - 4 * k, H[1] + 34 * k], [lerp(H[0], Lg[0], .5), A.hip[1] * k], Lg];
  // fix 12 Dec (audit): the way back: a darker tube from the leg muscle back up to the heart, darker drops climbing it (a closed loop)
  const back = [[Lg[0] - 7 * k, Lg[1]], [lerp(H[0], Lg[0], .5) - 13 * k, A.hip[1] * k], [H[0] - 17 * k, H[1] + 30 * k], [H[0] - 8 * k, H[1] + 4 * k]];
  s += `<path d="${pl521(back)}" stroke="#4E0E1C" stroke-width="${n2(9 * k / 2.4 + 6)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><path d="${pl521(back)}" stroke="#8E1428" stroke-width="${n2(9 * k / 2.4)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (let i = 0; i < 3; i++) { const [x, y] = along515(back, (i / 3 + t * (o.flow || 1.2) * .8) % 1); s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(8 * k / 2.4)}" fill="#A8233A" stroke="#4E0E1C" stroke-width="3"/>`; }
  s += `<path d="${pl521(path)}" stroke="#8E1428" stroke-width="${n2(9 * k / 2.4 + 6)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><path d="${pl521(path)}" stroke="#E8304A" stroke-width="${n2(9 * k / 2.4)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (let i = 0; i < 4; i++) { const [x, y] = along515(path, (i / 4 + t * (o.flow || 1.2)) % 1); s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(9 * k / 2.4)}" fill="#FF4A5E" stroke="#8E1428" stroke-width="3"/>`; }
  s += TF(H[0], H[1], (k / 2.4) * .26 * (1 + .12 * b), heart519(t, 1, { still: true })) + glowAt521(H[0], H[1], 60 * k / 2.4, .4 + .5 * b);
  return s; }
const glowAt521 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e521Glow)" opacity="${n2(a)}"/>` : "";

/* ================================================================ the team: three systems round a pupil ================================================================ */
const TEAMP521 = [[-560, 40], [0, -300], [560, 40]], TEAMK521 = ["dig", "resp", "circ"], TEAMN521 = ["DIGESTIVE", "RESPIRATORY", "CIRCULATORY"], TEAMC521 = ["#0A8F6A", "#1F7FB0", "#B5162E"];
function team521(t, o = {}) { const lit = o.lit === undefined ? -1 : o.lit, all = o.all || 0; let s = "";
  // plain lines from each panel to the pupil (no arrowheads)
  s += TEAMP521.map(([x, y]) => `<path d="M${x} ${y} L0 130" stroke="${INK521}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`).join("");
  s += glowAt521(0, 150, 260, all * (.5 + .3 * Math.sin(t * 4))) + TF(0, 330, 1.05, pupilF521(t, "jack", { rate: 1.3 }));
  TEAMP521.forEach(([x, y], i) => { const on = lit === i || all > .5, dim = lit >= 0 && !on && all < .5, cid = id521("tm"), r = 150;
    s += OP(dim ? .45 : 1, (on ? glowAt521(x, y, r * 1.5, .55 + .25 * Math.sin(t * 5)) : "") + `<g filter="url(#dropS)"><circle cx="${x}" cy="${y}" r="${r}" fill="#FFFDF6" stroke="${TEAMC521[i]}" stroke-width="${on ? 12 : 8}"/></g>`
      + `<clipPath id="${cid}"><circle cx="${x}" cy="${y}" r="${r - 8}"/></clipPath><g clip-path="url(#${cid})">${TF(x, y + (i === 0 ? 10 : 0), i === 0 ? 1.0 : i === 1 ? .62 : .7, sysIcon(t * (i === 2 ? 1.6 : i === 1 ? 1.5 : 1), 1, TEAMK521[i]))}</g>`
      + (o.names ? TF(x, y + r + 44, 1, tpill(0, 0, TEAMN521[i], 34, "#fff", TEAMC521[i], { w: 700 })) : "")); });
  if (o.sm) { const k = clamp(o.sm); s += [[-340, 300, "skel", "SKELETAL"], [340, 300, "musc", "MUSCULAR"]].map(([x, y, kind, nm]) => TF(x, y, spring(t, o.smt || 0, .45) * k, `<g filter="url(#dropS)"><circle r="95" fill="#FFFDF6" stroke="#8C7A55" stroke-width="7"/></g><clipPath id="sm521${kind}"><circle r="88"/></clipPath><g clip-path="url(#sm521${kind})">${TF(0, 0, kind === "skel" ? .54 : .62, sysIcon(t, 1, kind))}</g>` + TF(0, 132, 1, tpill(0, 0, nm, 32, "#fff", "#6A5A35", { w: 700 })))).join(""); }
  return s; }
// a panel's centre on screen for a team drawn at (x0, y0) scale k
const teamAt521 = (i, x0, y0, k) => [x0 + TEAMP521[i][0] * k, y0 + TEAMP521[i][1] * k];

/* ================================================================ the card pictures ================================================================ */
// a heart with its heartbeat line; 1 THE SAME (= sign, the same line), 2 HIGHER (an up arrow, a faster line), 3 LOWER (a down arrow, a slower
// line); 0 the ring's: the heart and a "?"
function cardPic521(t, n) { const bgc = ["#F4EEFF", "#FFF4E6", "#FDEDEF", "#E6F2FF"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  const bpm = [80, 80, 140, 55][n];
  s += TF(-110, 30, 1.25 + .2 * beatR521(t, bpm), heartShape521(60, "#C2183A", 7) + `<path d="M-26 -26 Q-30 -44 -12 -48" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7"/>`);
  const arrow = (up) => `<path d="M0 ${up ? 90 : -90} V${up ? -60 : 60}" stroke="${INK521}" stroke-width="34" stroke-linecap="round"/><path d="M0 ${up ? 90 : -90} V${up ? -60 : 60}" stroke="${up ? "#E8304A" : "#2F6FD6"}" stroke-width="22" stroke-linecap="round"/><path d="M-62 ${up ? -40 : 40} L0 ${up ? -112 : 112} L62 ${up ? -40 : 40}Z" fill="${up ? "#E8304A" : "#2F6FD6"}" stroke="${INK521}" stroke-width="7" stroke-linejoin="round"/>`;
  if (n === 0) s += TF(130, 20, 1, `<circle r="80" fill="${P.sun}" stroke="${INK521}" stroke-width="8"/>` + T(0, 34, "?", 104, INK521));
  if (n === 1) s += TF(130, 20, 1, `<rect x="-80" y="-50" width="160" height="32" rx="12" fill="#5A5470" stroke="${INK521}" stroke-width="6"/><rect x="-80" y="18" width="160" height="32" rx="12" fill="#5A5470" stroke="${INK521}" stroke-width="6"/>`);
  if (n === 2) s += TF(130, 20, 1.05, arrow(true));
  if (n === 3) s += TF(130, 20, 1.05, arrow(false));
  return s; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 3 ("The heart beats faster to pump more air to the muscles."): "air" struck through in red, the
// green rewrite under it ("The heart beats faster to pump more blood to the muscles.", two rows); lines 1 and 2 correct
const NTS521 = 46, NX521 = -650;
function easelB521(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK521, z = NTS521) => `<text x="${n2(x)}" y="${y}" font-family="${FAM521}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX521, y1 + 62, "The more vigorous an activity,") + row(NX521, y1 + 120, "the higher the breathing rate.");
  const y2 = y1 + 164;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150) + num(2, y2 + 44) + row(NX521, y2 + 60, "The respiratory system takes in oxygen") + row(NX521, y2 + 118, "and gives out carbon dioxide.");
  const y3 = y2 + 164, p0 = "more ", w0 = "air", X = (str) => NX521 + tw(str, NTS521, 700, FAM521), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150 + g) + num(3, y3 + 44) + row(NX521, y3 + 60, "The heart beats faster to pump")
    + row(NX521, y3 + 118, p0) + row(xa, y3 + 118, w0, st > .5 ? "#8E86A8" : INK521) + row(xb, y3 + 118, " to the muscles.");
  if (st > .02) s += `<path d="M${n2(xa - 8)} ${y3 + 102} H${n2(xa - 8 + (xb - xa + 16) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "The heart beats faster to pump more", f2 = "blood to the muscles.", fz = 42, w = tw(f1, fz, 700, FAM521), cid = id521("bfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX521 - 40}" y="${y3 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX521 - 40}" y="${y3 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX521 + 4} ${y3 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX521 + 40}" y="${y3 + 184}" font-family="${FAM521}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX521 + 40}" y="${y3 + 242}" font-family="${FAM521}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  // the doodles (right column): 1 three bars rising; 2 a pair of lungs; 3 a heart pushing a cloud labelled AIR to a leg before the fix, a red
  // drop labelled BLOOD after it (cross-faded)
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 120})">` + [0, 1, 2].map((i) => `<rect x="${-60 + i * 44}" y="${-30 - i * 30}" width="32" height="${30 + i * 30}" rx="5" fill="#2F6FD6" stroke="${INK521}" stroke-width="4"/>`).join("") + `<path d="M-70 4 H80" stroke="${INK521}" stroke-width="5"/></g>`;
  s += `<g transform="translate(${bx} ${y2 + 60})">${TF(0, 0, .26, `<g transform="translate(0 650)">${bdLungs(t, {})}</g>`)}</g>`;
  const leg = `<path d="M70 -50 Q80 0 74 46 H104 Q110 0 104 -50Z" fill="#E9B48C" stroke="${INK521}" stroke-width="4"/><path d="M72 42 H112 Q130 44 130 58 H72Z" fill="#F4F6FA" stroke="${INK521}" stroke-width="4" stroke-linejoin="round"/>`;
  s += `<g transform="translate(${bx - 40} ${y3 + 90}) scale(1.45)">` + TF(-74, 0, .9, heartShape521(26, "#B5162E", 4)) + leg
    + OP(1 - sw, `<g transform="translate(4 -8)"><ellipse rx="34" ry="20" fill="#E8F4FF" stroke="#7FA8CC" stroke-width="4"/><ellipse cx="-22" cy="8" rx="18" ry="12" fill="#E8F4FF" stroke="#7FA8CC" stroke-width="3"/></g>` + T(4, -36, "AIR", 24, "#4A6A8A"))
    + OP(sw, `<g transform="translate(6 -6) rotate(180)">${drop519(t, 22, {})}</g>` + T(6, -36, "BLOOD", 22, "#B5162E")) + `</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK521}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ the thumbnail's subject ================================================================ */
// a running shoe (side view, toe to the right) standing on a school running track (lanes, white lines), origin the sole's middle
function shoe521(k = 1) { return `<g transform="scale(${k})"><ellipse cx="0" cy="10" rx="240" ry="26" fill="${INK521}" opacity=".25"/>`
  + `<path d="M-230 0 Q-240 -40 -220 -70 L-200 -150 Q-190 -180 -150 -176 L-60 -170 Q-20 -168 10 -130 L60 -100 Q170 -80 220 -50 Q250 -30 240 0Z" fill="#2F6FD6" stroke="${INK521}" stroke-width="12" stroke-linejoin="round"/>`
  + `<path d="M-236 -6 H244 Q250 20 220 28 H-210 Q-240 24 -236 -6Z" fill="#FFFFFF" stroke="${INK521}" stroke-width="10" stroke-linejoin="round"/>`
  + `<path d="M-190 -150 Q-150 -120 -60 -150" stroke="#FFFFFF" stroke-width="16" fill="none" stroke-linecap="round"/>`
  + [0, 1, 2, 3].map((i) => `<path d="M${-40 + i * 34} ${-150 + i * 14} L${-10 + i * 34} ${-118 + i * 12}" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>`).join("")
  + `<path d="M-120 -60 Q0 -10 160 -46" stroke="#FFD34D" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-120 -60 Q0 -10 160 -46" stroke="${INK521}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/></g>`; }
function track521(w = 1400) { return `<path d="M${-w / 2} -120 H${w / 2} L${w / 2 + 200} 200 H${-w / 2 - 200}Z" fill="url(#e521Track)"/>`
  + [-1, 0, 1, 2].map((i) => { const y = -120 + (i + 1) * 64; return `<path d="M${n2(-w / 2 - 200 * (y + 120) / 320)} ${y} H${n2(w / 2 + 200 * (y + 120) / 320)}" stroke="#FFFFFF" stroke-width="8" opacity=".9"/>`; }).join(""); }
