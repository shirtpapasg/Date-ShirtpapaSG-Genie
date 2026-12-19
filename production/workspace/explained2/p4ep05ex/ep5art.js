// ep5art.js: P4 EP5 Explained "Human Body Systems" (29 Nov 2026): the code art of the episode (no new paintings). Loaded after ep4art.js.
//   bodyE5: the SEE-THROUGH CHILD (a plain outline diagram, never a buddy: no mouth, no voice) with the five systems that light up one by
//           one: lungs (respiratory), heart + blood paths (circulatory), skeleton, muscles, the food tube (digestive). Organs pink, red or
//           dark red, bones off-white, muscles salmon, never purple. The heart in the chest a little to the body's left (the viewer's
//           right), between the two lungs; the stomach below the ribs on the body's left; the food tube one connected path.
//   armE5: the big side-view arm (bones, one muscle on the front, the arm bends); meterE5: the BREATHING / HEARTBEAT meters;
//   the ride sets (heartRoom, flowSet with the lungs / the intestines / a leg muscle, legMuscle), dropE5 (a drop of blood with riders and
//   cargo: oxygen bubbles, digested-food crumbs), loopE5 (the five systems linked by one loop), benchE5, sysIcon (small card pictures).
const INK5 = "#2B2147";
window.XDEFSE4B = ((prev) => () => (prev ? prev() : "")
  + `<radialGradient id="bdLung" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#FFC2CE"/><stop offset=".6" stop-color="#F28BA0"/><stop offset="1" stop-color="#D9637E"/></radialGradient>`
  + `<radialGradient id="bdHeart" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FF6B6B"/><stop offset=".6" stop-color="#D7263D"/><stop offset="1" stop-color="#9E1328"/></radialGradient>`
  + `<radialGradient id="bdSkin" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#F2FAFF"/><stop offset="1" stop-color="#CFE8FA"/></radialGradient>`
  + `<radialGradient id="bdBlood" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#C2283F"/><stop offset=".7" stop-color="#8E1428"/><stop offset="1" stop-color="#5E0B1A"/></radialGradient>`
  + `<linearGradient id="bdMus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F49A8A"/><stop offset="1" stop-color="#D9604F"/></linearGradient>`
  + `<filter id="bdGlow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9"/></filter>`
  + `<filter id="mblurE5" x="-60%" y="-10%" width="220%" height="120%"><feGaussianBlur stdDeviation="34 1.5"/></filter>`
  + `<filter id="b22" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>`)(window.XDEFSE4B);

/* ---------------------------------------------------------------- the see-through child ---------------------------------------------------------------- */
// local units: origin = between the feet on the ground; the child about 970 tall (head top about -968). sit: the front view of a child
// sitting on a bench (the thighs come towards us, short; the seat at about y -372).
const BD = { headY: -872, headR: 96, sh: -760, hip: -380, shX: 150 };
// the arm: shoulder -> elbow -> wrist -> hand centre; side -1 = the body's right (the viewer's left), +1 = the body's left (the viewer's right)
function bdArm(side, o = {}) { const s = side, sit = !!o.sit, bend = side > 0 ? (o.bendL || 0) : (o.bendR || 0);
  const S = [s * 152, -742], E = sit ? [s * 182, -572] : [s * 190, -574];
  let ang = sit ? 118 : 84; ang = lerp(ang, -40, eio(bend)); const a = (s > 0 ? ang : 180 - ang) * Math.PI / 180, L = 168;   // forearm angle (0 = pointing out)
  const Wr = [E[0] + L * Math.cos(a), E[1] + L * Math.sin(a)], Hd = [E[0] + (L + 34) * Math.cos(a), E[1] + (L + 34) * Math.sin(a)];
  return { S, E, W: Wr, H: Hd, a }; }
function bdLeg(side, o = {}) { const s = side; if (o.sit) return { Hp: [s * 62, -392], K: [s * 80, -330], A: [s * 84, -118], F: [s * 96, -96] };
  return { Hp: [s * 64, -392], K: [s * 70, -200], A: [s * 72, -46], F: [s * 88, -18] }; }
const pl = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
const TORSO_D = "M-150 -742 Q-160 -760 -60 -770 L60 -770 Q160 -760 150 -742 Q138 -620 122 -520 Q116 -470 128 -420 Q130 -386 70 -372 L-70 -372 Q-130 -386 -128 -420 Q-116 -470 -122 -520 Q-138 -620 -150 -742Z";
// the silhouette: every part stroked wide in ink, then again in the skin colour (one merged outline)
function bdSilhouette(o) { const A = [bdArm(-1, o), bdArm(1, o)], Lg = [bdLeg(-1, o), bdLeg(1, o)], hx = o.headX || 0;
  const parts = (pad, col, fill) => {
    let s = `<path d="${TORSO_D}" fill="${fill}" stroke="${col}" stroke-width="${pad * 2}" stroke-linejoin="round"/>`;
    s += `<rect x="-38" y="-800" width="76" height="60" fill="${fill}" stroke="${col}" stroke-width="${pad * 2}"/>`;
    for (const a of A) s += `<path d="${pl([a.S, a.E])}" stroke="${col}" stroke-width="${70 + pad * 2}" stroke-linecap="round" fill="none"/><path d="${pl([a.E, a.W])}" stroke="${col}" stroke-width="${58 + pad * 2}" stroke-linecap="round" fill="none"/><circle cx="${n2(a.H[0])}" cy="${n2(a.H[1])}" r="${32 + pad}" fill="${col}"/>`;
    for (const l of Lg) s += `<path d="${pl([l.Hp, l.K])}" stroke="${col}" stroke-width="${(o.sit ? 112 : 98) + pad * 2}" stroke-linecap="round" fill="none"/><path d="${pl([l.K, l.A])}" stroke="${col}" stroke-width="${74 + pad * 2}" stroke-linecap="round" fill="none"/><ellipse cx="${n2(l.F[0])}" cy="${n2(l.F[1])}" rx="${52 + pad}" ry="${24 + pad}" fill="${col}"/>`;
    s += `<circle cx="${hx}" cy="${BD.headY}" r="${BD.headR + pad}" fill="${col}"/>`;
    return s; };
  return `<g>${parts(7, INK5, INK5)}</g><g>${parts(0, "url(#bdSkin)", "url(#bdSkin)")}</g>`; }
// the face of the diagram child: two plain eyes only (no mouth: a diagram, not a character); blink 0..1; look -1..1
const bdEyes = (o) => { const hx = (o.headX || 0) + 16 * (o.look || 0), b = clamp(o.blink || 0), ry = lerp(14, 2, b);
  return [-34, 34].map((dx) => b > .8 ? `<path d="M${n2(hx + dx - 14)} ${BD.headY - 10} q14 8 28 0" stroke="${INK5}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${n2(hx + dx)}" cy="${BD.headY - 10}" rx="10" ry="${n2(ry * .9)}" fill="${INK5}"/>`).join("")
  + `<path d="M${n2(hx - 16)} ${BD.headY + 40} q16 ${o.open ? 16 : 9} 32 0" stroke="${INK5}" stroke-width="5" fill="${o.open ? "#7A2E3A" : "none"}" stroke-linecap="round"/>`; };
// ---- the systems (each returns its own layer)
const LUNG_R = "M-22 -742 Q-70 -760 -112 -712 Q-140 -660 -138 -600 Q-136 -566 -110 -560 Q-60 -556 -26 -572 Q-16 -640 -22 -742Z";   // the body's right lung (viewer's left)
const LUNG_L = "M22 -742 Q70 -760 112 -712 Q138 -660 136 -604 Q134 -568 110 -562 Q86 -560 76 -572 Q62 -600 40 -596 Q24 -606 22 -640 Q20 -690 22 -742Z";   // the left lung, with the notch for the heart
const HEART_D = "M8 -656 Q20 -684 50 -676 Q80 -668 84 -640 Q88 -606 58 -582 Q40 -566 30 -556 Q18 -572 8 -594 Q-4 -626 8 -656Z";
function bdLungs(t, o = {}) { const br = 1 + .025 * Math.sin(t * 2 * Math.PI / (o.breath || 3.2));
  const inner = [LUNG_R, LUNG_L].map((d) => `<path d="${d}" fill="url(#bdLung)" stroke="#B5455F" stroke-width="5" stroke-linejoin="round"/>`).join("")
    + [[-80, -690], [-100, -640], [-64, -610], [-110, -600], [78, -690], [100, -640], [92, -600]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#FFD9E1" opacity=".75"/>`).join("");
  return `<g transform="translate(0 -650) scale(${n2(br)}) translate(0 650)">${inner}</g>`; }
function bdHeart(t, o = {}) { const per = o.beat || .9, ph = (t % per) / per, sq = 1 - .07 * Math.exp(-ph * 9) - .04 * Math.exp(-Math.max(0, ph - .18) * 9) * (ph > .18 ? 1 : 0);
  return `<g transform="translate(46 -620) scale(${n2(sq)}) translate(-46 620)"><path d="M30 -668 Q28 -700 40 -708 M54 -672 Q58 -704 74 -706" stroke="#8E1428" stroke-width="12" stroke-linecap="round" fill="none"/><path d="${HEART_D}" fill="url(#bdHeart)" stroke="#7A0F22" stroke-width="5" stroke-linejoin="round"/><path d="M40 -660 Q34 -620 44 -590" stroke="#F2707F" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/></g>`; }
// blood paths (no names: P4 shows only that the heart pumps blood to all parts of the body and back); flow 0..1 = moving pulses
function bdBlood(t, o = {}) { const A = [bdArm(-1, o), bdArm(1, o)], Lg = [bdLeg(-1, o), bdLeg(1, o)], hx = o.headX || 0, H0 = [40, -640];
  const paths = [pl([H0, [30, -720], [10, -800], [hx, -880]]), ...A.map((a) => pl([H0, [a.S[0] * .7, -720], a.S, a.E, a.W, a.H])), ...Lg.map((l) => pl([H0, [l.Hp[0] * .4, -520], [l.Hp[0], -420], l.Hp, l.K, l.A, l.F]))];
  let s = paths.map((d) => `<path d="${d}" stroke="#C81E35" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`).join("");
  if (o.flow) s += paths.map((d, i) => `<path d="${d}" stroke="#FFD0D6" stroke-width="7" fill="none" stroke-linecap="round" pathLength="100" stroke-dasharray="4 14" stroke-dashoffset="${n2(-(t * 30 + i * 3) % 18)}" opacity="${n2(o.flow)}"/>`).join("");
  return s; }
// the skeleton (simple, no bone names: P4 is an overview)
function bdSkeleton(t, o = {}) { const A = [bdArm(-1, o), bdArm(1, o)], Lg = [bdLeg(-1, o), bdLeg(1, o)], hx = o.headX || 0, B = "#F6F0DE", E = "#8C7A55";
  const bone = (p, q, w) => `<path d="${pl([p, q])}" stroke="${E}" stroke-width="${w + 7}" stroke-linecap="round"/><path d="${pl([p, q])}" stroke="${B}" stroke-width="${w}" stroke-linecap="round"/>`;
  let s = `<ellipse cx="${hx}" cy="${BD.headY - 14}" rx="70" ry="74" fill="${B}" stroke="${E}" stroke-width="5"/><path d="M${hx - 44} ${BD.headY + 30} Q${hx} ${BD.headY + 78} ${hx + 44} ${BD.headY + 30}" fill="${B}" stroke="${E}" stroke-width="5"/>`
    ;
  for (let i = 0; i < 15; i++) { const y = -800 + i * 27; s += `<rect x="-13" y="${y}" width="26" height="20" rx="7" fill="${B}" stroke="${E}" stroke-width="4"/>`; }
  for (let i = 0; i < 6; i++) { const y = -742 + i * 28, w = 92 + 22 * Math.sin(Math.min(i, 4) / 4 * Math.PI * .6);
    for (const sg of [-1, 1]) s += `<path d="M${sg * 14} ${y} Q${sg * w} ${y - 14} ${sg * (w + 16)} ${y + 30} Q${sg * (w + 6)} ${y + 50} ${sg * (w - 30)} ${y + 48}" stroke="${E}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M${sg * 14} ${y} Q${sg * w} ${y - 14} ${sg * (w + 16)} ${y + 30} Q${sg * (w + 6)} ${y + 50} ${sg * (w - 30)} ${y + 48}" stroke="${B}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
  s += `<rect x="-11" y="-748" width="22" height="130" rx="9" fill="${B}" stroke="${E}" stroke-width="4"/>`;
  for (const sg of [-1, 1]) s += bone([sg * 16, -756], [sg * 134, -748], 12);
  s += `<path d="M-104 -430 Q-96 -470 -34 -440 Q0 -418 34 -440 Q96 -470 104 -430 Q100 -390 64 -386 Q30 -376 0 -392 Q-30 -376 -64 -386 Q-100 -390 -104 -430Z" fill="${B}" stroke="${E}" stroke-width="5"/>`;
  for (const a of A) { const u = [a.W[0] - a.E[0], a.W[1] - a.E[1]], L = Math.hypot(...u), nx = -u[1] / L * 9, ny = u[0] / L * 9;
    s += bone(a.S, a.E, 20) + bone([a.E[0] + nx, a.E[1] + ny], [a.W[0] + nx, a.W[1] + ny], 11) + bone([a.E[0] - nx, a.E[1] - ny], [a.W[0] - nx, a.W[1] - ny], 11);
    for (const k of [-1, 0, 1]) { const an = a.a + k * .35; s += bone([a.H[0] - 14 * Math.cos(a.a), a.H[1] - 14 * Math.sin(a.a)], [a.H[0] + 26 * Math.cos(an), a.H[1] + 26 * Math.sin(an)], 6); } }
  for (const l of Lg) { s += bone(l.Hp, l.K, 24) + `<circle cx="${n2(l.K[0])}" cy="${n2(l.K[1])}" r="15" fill="${B}" stroke="${E}" stroke-width="4"/>` + bone([l.K[0] - 9, l.K[1] + 16], [l.A[0] - 9, l.A[1]], 13) + bone([l.K[0] + 11, l.K[1] + 16], [l.A[0] + 11, l.A[1]], 9) + bone(l.A, [l.F[0] + 22 * Math.sign(l.F[0]), l.F[1] + 4], 12); }
  return s; }
// the muscles (no names): shoulders, upper arms, forearms, thighs, lower legs, the neck; squeeze 0..1 makes the bending arm's muscle bulge
function bdMuscles(t, o = {}) { const A = [bdArm(-1, o), bdArm(1, o)], Lg = [bdLeg(-1, o), bdLeg(1, o)];
  const mus = (p, q, w, bul = 0) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]), an = Math.atan2(q[1] - p[1], q[0] - p[0]) * 180 / Math.PI, ww = w * (1 + .45 * bul), ll = L * (1 - .12 * bul);
    return `<g transform="translate(${n2(mx)} ${n2(my)}) rotate(${n2(an)})"><ellipse rx="${n2(ll / 2)}" ry="${n2(ww / 2)}" fill="url(#bdMus)" stroke="#A8402F" stroke-width="4"/>${[-.25, 0, .25].map((f) => `<path d="M${n2(-ll * .38)} ${n2(f * ww)} Q0 ${n2(f * ww * 1.3)} ${n2(ll * .38)} ${n2(f * ww)}" stroke="#FFC3B8" stroke-width="3" fill="none" opacity=".8"/>`).join("")}</g>`; };
  let s = "";
  for (const sg of [-1, 1]) s += mus([sg * 30, -790], [sg * 120, -752], 26);
  A.forEach((a, i) => { const bend = i ? (o.bendL || 0) : (o.bendR || 0), lerpP = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)];
    s += mus(lerpP(a.S, a.E, -.05), lerpP(a.S, a.E, .2), 58) + mus(lerpP(a.S, a.E, .18), lerpP(a.S, a.E, .95), 44, bend) + mus(lerpP(a.E, a.W, .08), lerpP(a.E, a.W, .85), 38); });
  for (const l of Lg) { const lp = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; s += mus(lp(l.Hp, l.K, .05), lp(l.Hp, l.K, .92), o.sit ? 70 : 64) + mus(lp(l.K, l.A, .1), lp(l.K, l.A, .7), 46); }
  return s; }
// the food tube: mouth -> the tube down the chest -> the stomach (the body's left, under the ribs) -> the coiled small intestine -> the
// large intestine round it -> the end. One connected path (FOOD_D is the whole path, for the red trace).
const FOOD_D = "M0 -826 L-4 -790 L-6 -700 L-4 -610 Q0 -582 30 -582 Q78 -588 104 -562 Q116 -530 92 -508 Q60 -490 30 -500 Q4 -506 -6 -496 L-60 -490 Q-96 -486 -96 -456 L-96 -414 Q-94 -396 -62 -398 L-12 -400 L0 -388";
function bdDigestive(t, o = {}) { let s = `<path d="M0 -826 L-4 -790 L-6 -700 L-4 -606" stroke="#C9603E" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M0 -826 L-4 -790 L-6 -700 L-4 -606" stroke="#F4A07A" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-6 -612 Q-4 -582 30 -584 Q80 -592 110 -562 Q124 -524 94 -502 Q60 -484 28 -496 Q8 -502 -2 -494 Q-8 -540 -6 -612Z" fill="#F28B6E" stroke="#B5523A" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-96 -500 Q-102 -470 -98 -410 Q-96 -396 -60 -398 L-10 -400" stroke="#B5523A" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-96 -500 Q-102 -470 -98 -410 Q-96 -396 -60 -398 L-10 -400" stroke="#E8936A" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M86 -500 L86 -418 Q84 -398 50 -400 L10 -400" stroke="#B5523A" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M86 -500 L86 -418 Q84 -398 50 -400 L10 -400" stroke="#E8936A" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-96 -500 Q-60 -512 -20 -506 Q40 -506 86 -500" stroke="#B5523A" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M-96 -500 Q-60 -512 -20 -506 Q40 -506 86 -500" stroke="#E8936A" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  const coil = "M-50 -480 Q-70 -470 -52 -458 Q-20 -456 0 -470 Q30 -482 52 -468 Q66 -452 40 -446 Q10 -444 -16 -446 Q-56 -446 -58 -430 Q-56 -414 -24 -418 Q10 -424 40 -420 Q60 -418 58 -432";
  s += `<path d="${coil}" stroke="#B5523A" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${coil}" stroke="#F7B58C" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += `<path d="M0 -400 L0 -388" stroke="#B5523A" stroke-width="18" stroke-linecap="round"/>`;
  if (o.food) { const u = (t * .35) % 1; const pts = [[0, -820], [-5, -700], [-4, -612], [60, -560], [40, -500], [-40, -470], [40, -440], [-96, -450], [-30, -400]]; const k = u * (pts.length - 1), i = Math.floor(k), f = k - i, p = pts[i], q = pts[Math.min(i + 1, pts.length - 1)];
    s += `<circle cx="${n2(lerp(p[0], q[0], f))}" cy="${n2(lerp(p[1], q[1], f))}" r="11" fill="#FFD24A" stroke="#B5523A" stroke-width="3" opacity="${n2(o.food)}"/>`; }
  return s; }
// the whole child. o.lit = {resp, circ, skel, musc, dig} (0..1); o.base = the unlit opacity of a system (default .3; 0 hides it);
// o.sit, o.bendR / o.bendL (0..1), o.blink, o.look, o.headX, o.flow (the blood pulses), o.food (a crumb moving down the food tube)
const SYS = ["resp", "circ", "skel", "musc", "dig"];
function bodyE5(t, o = {}) { const L = o.lit || {}, base = o.base === undefined ? .3 : o.base, op = (k) => clamp(base + (1 - base) * (L[k] || 0)), gl = (k) => L[k] || 0;
  const lay = { dig: bdDigestive(t, o), resp: bdLungs(t, o), circ: bdBlood(t, o) + bdHeart(t, o), skel: bdSkeleton(t, o), musc: bdMuscles(t, o) };
  const glowC = { resp: "#FFE36E", circ: "#FFE36E", skel: "#FFF7C2", musc: "#FFE36E", dig: "#FFE36E" };
  let s = bdSilhouette(o);
  for (const k of ["dig", "resp", "circ", "skel", "musc"]) { if (op(k) < .01) continue;
    if (gl(k) > .02) s += `<g filter="url(#bdGlow)" opacity="${n2(.85 * gl(k))}"><g style="mix-blend-mode:normal">${lay[k].replace(/fill="url\(#[a-zA-Z]+\)"/g, `fill="${glowC[k]}"`).replace(/stroke="#[0-9A-Fa-f]{6}"/g, `stroke="${glowC[k]}"`)}</g></g>`;
    s += OP(op(k), lay[k]); }
  s += bdEyes(o);
  return s; }
// local points for labels and traces
const BDP = { lungs: [-80, -650], heart: [46, -622], ribs: [-118, -640], skull: [0, -930], armMus: [-172, -660], thigh: [-66, -300], stomach: [70, -540], gut: [0, -450], mouth: [0, -826] };
// outlines for the red traces (local units)
const LUNGS_TRACE = "M-22 -748 Q-74 -770 -120 -716 Q-150 -660 -146 -596 Q-140 -552 -100 -550 L100 -552 Q142 -560 144 -604 Q146 -664 120 -716 Q74 -770 22 -748";
const HEART_TRACE = "M4 -662 Q18 -696 52 -688 Q94 -676 94 -636 Q94 -598 58 -572 Q38 -556 28 -544 Q10 -566 0 -592 Q-12 -628 4 -662Z";
const SKEL_TRACE = `M0 -968 Q-90 -960 -78 -870 Q-74 -800 -16 -790 L-140 -760 L-200 -560 L-214 -400 M140 -760 L200 -560 L214 -400 M-16 -790 L-16 -420 M-104 -430 L-70 -200 L-72 -30 M104 -430 L70 -200 L72 -30`;

/* ---------------------------------------------------------------- the big arm (side by side) ---------------------------------------------------------------- */
// side view; local origin = the shoulder; the upper arm hangs down 400, the forearm goes out to the right; bend 0..1 lifts the forearm
function armGeo(bend) { const S = [0, 0], E = [0, 400], a = lerp(-8, -78, eio(bend)) * Math.PI / 180, L = 360, W = [E[0] + L * Math.cos(a), E[1] + L * Math.sin(a)], Hd = [E[0] + (L + 70) * Math.cos(a), E[1] + (L + 70) * Math.sin(a)]; return { S, E, W, H: Hd, a }; }
function armE5(t, bend = 0, o = {}) { const g = armGeo(bend), B = "#F6F0DE", E = "#8C7A55", base = o.base === undefined ? 1 : o.base;
  const skin = (pad, col) => `<path d="${pl([[0, -40], g.S, g.E])}" stroke="${col}" stroke-width="${150 + pad * 2}" stroke-linecap="round" fill="none"/><path d="${pl([g.E, g.W])}" stroke="${col}" stroke-width="${116 + pad * 2}" stroke-linecap="round" fill="none"/><g transform="translate(${n2(g.H[0])} ${n2(g.H[1])}) rotate(${n2(g.a * 180 / Math.PI)})"><ellipse rx="${70 + pad}" ry="${54 + pad}" fill="${col}"/></g>`;
  const chest = (pad, col) => `<path d="M30 -40 Q-60 -90 -170 -70 L-260 -60 L-260 640 L-120 640 Q-90 300 -60 120 Z" fill="${col}" stroke="${col}" stroke-width="${pad * 2}" stroke-linejoin="round"/>`;
  let s = (o.chest === false ? "" : chest(8, INK5)) + skin(8, INK5) + (o.chest === false ? "" : chest(0, "#DCEFFC")) + skin(0, "#DCEFFC");
  const bone = (p, q, w) => `<path d="${pl([p, q])}" stroke="${E}" stroke-width="${w + 9}" stroke-linecap="round"/><path d="${pl([p, q])}" stroke="${B}" stroke-width="${w}" stroke-linecap="round"/>`;
  const u = [Math.cos(g.a), Math.sin(g.a)], nx = -u[1] * 16, ny = u[0] * 16;
  let bones = bone([0, 10], [0, 384], 40) + `<circle cx="0" cy="8" r="34" fill="${B}" stroke="${E}" stroke-width="5"/><ellipse cx="0" cy="392" rx="34" ry="24" fill="${B}" stroke="${E}" stroke-width="5"/>`
    + bone([g.E[0] + nx + 18 * u[0], g.E[1] + ny + 18 * u[1]], [g.W[0] + nx, g.W[1] + ny], 22) + bone([g.E[0] - nx + 18 * u[0], g.E[1] - ny + 18 * u[1]], [g.W[0] - nx, g.W[1] - ny], 18);
  for (const k of [-1, 0, 1]) { const an = g.a + k * .25; bones += bone([g.W[0] + 20 * u[0], g.W[1] + 20 * u[1]], [g.W[0] + 80 * Math.cos(an), g.W[1] + 80 * Math.sin(an)], 10); }
  // the muscle on the front of the upper arm: from near the shoulder to just past the elbow on the forearm; shorter and fatter as it pulls
  const m0 = [42, 40], m1 = [g.E[0] + 70 * u[0] - 6 * u[1], g.E[1] + 70 * u[1] + 6 * u[0] - 22], mx = (m0[0] + m1[0]) / 2, my = (m0[1] + m1[1]) / 2, ml = Math.hypot(m1[0] - m0[0], m1[1] - m0[1]), ma = Math.atan2(m1[1] - m0[1], m1[0] - m0[0]) * 180 / Math.PI, mw = lerp(58, 104, eio(bend));
  const muscle = `<g transform="translate(${n2(mx)} ${n2(my)}) rotate(${n2(ma)})"><path d="M${n2(-ml / 2)} 0 Q${n2(-ml * .2)} ${n2(-mw)} ${n2(ml * .1)} ${n2(-mw * .55)} Q${n2(ml * .36)} ${n2(-mw * .2)} ${n2(ml / 2)} 0 Q${n2(ml * .2)} ${n2(mw * .45)} ${n2(-ml * .1)} ${n2(mw * .45)} Q${n2(-ml * .36)} ${n2(mw * .3)} ${n2(-ml / 2)} 0Z" fill="url(#bdMus)" stroke="#A8402F" stroke-width="5"/>${[-.2, 0, .2].map((f) => `<path d="M${n2(-ml * .36)} ${n2(f * mw - mw * .1)} Q0 ${n2(f * mw * 1.3 - mw * .18)} ${n2(ml * .36)} ${n2(f * mw - mw * .08)}" stroke="#FFC3B8" stroke-width="4" fill="none" opacity=".8"/>`).join("")}</g>`;
  s += OP(o.boneOp === undefined ? base : o.boneOp, bones) + OP(o.musOp === undefined ? base : o.musOp, muscle);
  return s; }
// trace paths (local units of armE5)
const armBoneTrace = (bend) => { const g = armGeo(bend); return pl([[0, -24], [0, 400], [g.W[0], g.W[1]]]); };
const armMusTrace = (bend) => { const g = armGeo(bend), u = [Math.cos(g.a), Math.sin(g.a)]; return pl([[40, 34], [64 + 40 * eio(bend), 220], [g.E[0] + 70 * u[0] + 20, g.E[1] + 70 * u[1] - 10]]); };

/* ---------------------------------------------------------------- the meters ---------------------------------------------------------------- */
// a round meter: label on top, a small picture (lungs breathing or the heart beating at the meter's rate), the needle from slow to fast
function meterE5(t, label, kind, level, o = {}) { const R = 190, a0 = 200, a1 = 340, wob = .02 * Math.sin(t * 7 + label.length), lv = clamp(level + wob), an = lerp(a0, a1, lv) * Math.PI / 180;
  let s = `<g filter="url(#drop)"><rect x="-260" y="-310" width="520" height="560" rx="40" fill="#FFFDF6" stroke="${INK5}" stroke-width="8"/></g>` + T(0, -236, label, 52, INK5, { ls: 2 });
  const arc = (b0, b1, col) => { const p0 = [R * Math.cos(b0 * Math.PI / 180), R * Math.sin(b0 * Math.PI / 180) + 60], p1 = [R * Math.cos(b1 * Math.PI / 180), R * Math.sin(b1 * Math.PI / 180) + 60]; return `<path d="M${n2(p0[0])} ${n2(p0[1])} A${R} ${R} 0 0 1 ${n2(p1[0])} ${n2(p1[1])}" stroke="${col}" stroke-width="34" fill="none"/>`; };
  s += arc(a0, 247, "#7CCB5A") + arc(247, 294, "#FFC93A") + arc(294, a1, "#FF7A4A");
  s += T(-150, 140, "slow", 38, INK5) + T(150, 140, "fast", 38, INK5);
  const rate = lerp(.6, 2.6, lv), ph = (t * rate) % 1;
  const pic = kind === "heart" ? TF(0, 20, (1 - .12 * Math.exp(-ph * 8)) * 1.25, `<g transform="translate(-46 620)"><path d="${HEART_D}" fill="url(#bdHeart)" stroke="#7A0F22" stroke-width="5"/></g>`)
    : TF(0, 26, (1 + .08 * Math.sin(ph * Math.PI * 2)) * .95, `<g transform="translate(0 650)"><path d="${LUNG_R}" fill="url(#bdLung)" stroke="#B5455F" stroke-width="5"/><path d="${LUNG_L}" fill="url(#bdLung)" stroke="#B5455F" stroke-width="5"/></g>`);
  s += pic;
  s += `<path d="M0 60 L${n2(R * .86 * Math.cos(an))} ${n2(60 + R * .86 * Math.sin(an))}" stroke="${INK5}" stroke-width="14" stroke-linecap="round"/><circle cx="0" cy="60" r="20" fill="${INK5}"/>`;
  if (o.trace) s += redTrace(`M0 60 L${n2(R * .9 * Math.cos(an))} ${n2(60 + R * .9 * Math.sin(an))}`, o.trace, 10);
  return s; }

/* ---------------------------------------------------------------- the ride ---------------------------------------------------------------- */
// a drop of blood: a clear red bubble-car, the riders inside facing the way it goes; cargo = { ox: n, food: n, co2: n } (riding at its floor)
function dropE5(t, x, y, r, cast = ["momo", "basil", "pip"], dir = 1, o = {}) { const id = "de" + Math.round(x) + Math.round(y) + cast.join("").length;
  const xs = cast.length === 1 ? [0] : cast.length === 2 ? [-.4, .4] : [-.6, 0, .6], h = r * (cast.length === 1 ? 1.25 : cast.length === 2 ? .9 : .74);
  let inn = ""; cast.forEach((w, i) => { inn += stageCast(w, x + xs[i] * r, y + r * .62, h * (w === "basil" ? 1.06 : 1), t, { flip: dir < 0, poses: o.poses && o.poses[w] ? o.poses[w] : [[0, "sit"]], look: (o.look || 3) * dir, shadow: false, achieved: true, eyes: o.eyes && o.eyes[w] ? o.eyes[w](t) : undefined }); });
  const cg = o.cargo || {}; let cargo = "";
  for (let i = 0; i < (cg.ox || 0); i++) cargo += oxBubble(x + r * (-.5 + i * .17), y + r * .8 + 6 * Math.sin(t * 3 + i), r / 150);
  for (let i = 0; i < (cg.food || 0); i++) cargo += foodCrumb(x + r * (.2 + i * .17), y + r * .8 + 5 * Math.sin(t * 3.4 + i), r / 150);
  for (let i = 0; i < (cg.co2 || 0); i++) cargo += co2Bubble(x + r * (-.42 + i * .28), y + r * .8 + 6 * Math.sin(t * 3.2 + i), r / 150);   // v2: carbon dioxide (waste) riding back
  return `<ellipse cx="${n2(x)}" cy="${n2(y + r * .98)}" rx="${n2(r * .8)}" ry="${n2(r * .12)}" fill="#3A0610" opacity=".25" filter="url(#b4)"/>`
    + `<clipPath id="${id}"><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}"/></clipPath><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#FFE3E7" opacity=".6"/><g clip-path="url(#${id})">${inn}${cargo}</g>`
    + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#FF8A9A" opacity=".14" stroke="#B3122E" stroke-width="${n2(Math.max(4, r * .04))}"/><path d="M${n2(x - r * .62)} ${n2(y - r * .45)} A${n2(r * .78)} ${n2(r * .78)} 0 0 1 ${n2(x - r * .05)} ${n2(y - r * .78)}" stroke="#fff" stroke-width="${n2(r * .07)}" fill="none" opacity=".75" stroke-linecap="round"/>`; }
const oxBubble = (x, y, k = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><circle r="22" fill="#BFE9FF" stroke="#2F7FC0" stroke-width="4"/><ellipse cx="-7" cy="-8" rx="6" ry="4" fill="#fff"/></g>`;
// v2 (30 Nov 2026): carbon dioxide, the waste the drop carries away: the grey-lilac puff of ZOOM IN!'s CARBON DIOXIDE: OUT (#B9B4C6 / #6E6890)
const co2Bubble = (x, y, k = 1, op = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})" opacity="${n2(op)}"><circle r="24" fill="#B9B4C6" stroke="#6E6890" stroke-width="4"/><ellipse cx="-8" cy="-9" rx="6" ry="4" fill="#fff" opacity=".8"/></g>`;
const foodCrumb = (x, y, k = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><path d="M-18 -4 Q-14 -20 4 -18 Q22 -14 18 4 Q12 20 -6 16 Q-22 12 -18 -4Z" fill="#FFC94A" stroke="#B5762A" stroke-width="4"/><circle cx="-4" cy="-4" r="4" fill="#FFF1B8"/></g>`;
// the blood stream: deep red, soft walls, red cells drifting past (they move left: the drop goes right); o.view = what lies beyond the wall
function flowSet(t, o = {}) { const sp = o.speed === undefined ? 260 : o.speed;
  let s = `<rect width="1920" height="1080" fill="url(#bdBlood)"/>`;
  if (o.view === "lungs") s += `<g opacity=".95">${TF(1180, 360, 1.15, `<g transform="scale(2.6) translate(0 650)">${bdLungs(t, {})}</g>`)}</g>` + [...Array(10)].map((_, i) => `<circle cx="${n2(700 + hash(i, 2) * 1100)}" cy="${n2(120 + hash(i, 4) * 360)}" r="${n2(10 + 8 * hash(i, 6))}" fill="#FFD9E1" opacity=".6"/>`).join("");
  if (o.view === "gut") { const c = "M-300 0 Q-150 -120 0 0 Q150 120 300 0 Q450 -120 600 0 Q750 120 900 0 Q1050 -120 1200 0 Q1350 120 1500 0 Q1650 -120 1800 0 Q1950 120 2100 0 Q2250 -120 2400 0";
    for (const [y, k] of [[200, 1], [420, .9]]) s += `<g transform="translate(${n2(-((t * 40) % 600))} ${y}) scale(1 ${k})"><path d="${c}" stroke="#B5523A" stroke-width="120" fill="none" stroke-linecap="round"/><path d="${c}" stroke="#F7B58C" stroke-width="96" fill="none" stroke-linecap="round"/><path d="${c}" stroke="#FFD6B8" stroke-width="20" fill="none" opacity=".5"/></g>`; }
  if (o.view === "muscle") { s += `<rect width="1920" height="620" fill="url(#bdMus)"/>`; for (let i = 0; i < 16; i++) { const y = 20 + i * 38; s += `<path d="M-40 ${y} Q960 ${y + 40 * Math.sin(i)} 1960 ${y}" stroke="${i % 2 ? "#C95443" : "#FFB3A6"}" stroke-width="${i % 2 ? 8 : 5}" fill="none" opacity=".8"/>`; } }
  // the soft walls of the stream: a band of red over the lower part, with the beyond above it (top wall faint so the view shows)
  s += `<path d="M0 640 Q480 600 960 640 Q1440 680 1920 640 V1080 H0Z" fill="#A3192F"/><path d="M0 640 Q480 600 960 640 Q1440 680 1920 640" stroke="#E2475E" stroke-width="10" fill="none"/>`;
  s += `<path d="M0 ${o.view ? 40 : 230} Q480 ${o.view ? 70 : 270} 960 ${o.view ? 40 : 230} Q1440 ${o.view ? 10 : 190} 1920 ${o.view ? 40 : 230}" stroke="#E2475E" stroke-width="10" fill="none" opacity=".7"/>`;
  for (let i = 0; i < 22; i++) { const x = ((hash(i, 3) * 2400 - t * sp * (.7 + .6 * hash(i, 9))) % 2400 + 2400) % 2400 - 240, y = 690 + hash(i, 5) * 360, r = 30 + 18 * hash(i, 7), rot = (t * 40 + i * 50) % 360;
    s += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)})"><ellipse rx="${n2(r)}" ry="${n2(r * .62)}" fill="#D9243C" stroke="#7A0F22" stroke-width="4"/><ellipse rx="${n2(r * .45)}" ry="${n2(r * .26)}" fill="#A3192F"/></g>`; }
  return s; }
// the heart, from inside the chest: the big heart squeezes (THUMP!) and the stream leaves it to the right
function heartRoom(t, o = {}) { const per = .85, ph = (t % per) / per, sq = 1 - .08 * Math.exp(-ph * 8);
  let s = `<rect width="1920" height="1080" fill="url(#bdBlood)"/>` + `<g transform="translate(470 600) scale(${n2(5.6 * sq)}) translate(-46 632)"><path d="M30 -668 Q28 -700 40 -708 M54 -672 Q58 -704 74 -706" stroke="#8E1428" stroke-width="12" stroke-linecap="round" fill="none"/><path d="${HEART_D}" fill="url(#bdHeart)" stroke="#5E0B1A" stroke-width="3" stroke-linejoin="round"/><path d="M40 -660 Q34 -620 44 -590" stroke="#F2707F" stroke-width="4" fill="none" opacity=".6" stroke-linecap="round"/></g>`;
  s += `<path d="M820 520 Q1300 470 1960 520 L1960 760 Q1300 720 820 700Z" fill="#7A0F22" opacity=".55"/>`;
  for (let i = 0; i < 10; i++) { const u = ((t * .9 + hash(i, 2)) % 1), x = lerp(880, 2000, u), y = lerp(610, 640, hash(i, 5)) + 40 * (hash(i, 7) - .5); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="26" ry="16" fill="#D9243C" stroke="#7A0F22" stroke-width="3"/>`; }
  return s; }
// a station sign (high contrast): the part's name and one plain line
const signE5 = (t, t0, x, y, title, line) => LAB(TF(x, y, spring(t, t0, .45), `<rect x="-8" y="30" width="16" height="110" fill="#5A3A1E"/><g filter="url(#drop)"><rect x="-320" y="-80" width="640" height="${line ? 150 : 110}" rx="22" fill="#1B5E3A" stroke="#fff" stroke-width="7"/></g>`
  + T(0, -14, title, 56, "#fff", { ls: 3 }) + (line ? T(0, 46, line, 32, "#D9F7C8", { w: 600 }) : "")));

/* ---------------------------------------------------------------- small pictures ---------------------------------------------------------------- */
// the five systems as small icons (the loop, the cards): k = scale; each about 240 wide at k = 1
function sysIcon(t, k, kind) { if (kind === "resp") return TF(0, 0, k, `<g transform="scale(1.1) translate(0 650)">${bdLungs(t, {})}</g>`);
  if (kind === "circ") return TF(0, 0, k, `<g transform="scale(2.6) translate(-46 622)">${bdHeart(t, {})}</g>`);
  if (kind === "skel") return TF(0, 0, k, `<g transform="translate(0 30) scale(.27) translate(0 470)">${bdSkeleton(t, {})}</g>`);
  if (kind === "musc") return TF(0, 0, k, `<g transform="translate(-53 -80) scale(.42)">${armE5(t, .45 + .2 * Math.sin(t * 2), { chest: false })}</g>`);
  return TF(0, 0, k, `<g transform="translate(0 0) scale(.5) translate(0 607)">${bdDigestive(t, {})}</g>`); }
// the five systems linked by one glowing loop (POP!)
const LOOP_K = ["resp", "circ", "skel", "musc", "dig"], LOOP_N = ["RESPIRATORY", "CIRCULATORY", "SKELETAL", "MUSCULAR", "DIGESTIVE"];
function loopE5(t, t0) { const C = [960, 585], R = 300, pts = LOOP_K.map((_, i) => { const a = (-90 + i * 72) * Math.PI / 180; return [C[0] + R * 1.25 * Math.cos(a), C[1] + R * Math.sin(a)]; });
  let ring = ""; for (let i = 0; i <= 100; i++) { const a = (-90 + i * 3.6) * Math.PI / 180; ring += (i ? "L" : "M") + n2(C[0] + R * 1.25 * Math.cos(a)) + " " + n2(C[1] + R * Math.sin(a)); }
  const u = clamp((t - t0) / 1.4);
  let s = `<path d="${ring}" stroke="#FFE36E" stroke-width="34" fill="none" opacity=".35" filter="url(#bdGlow)"/>` + redTrace(ring, u, 14);
  for (let j = 0; j < 4; j++) { const a = ((t * 60 + j * 90) % 360 - 90) * Math.PI / 180; if (u >= 1) s += `<circle cx="${n2(C[0] + R * 1.25 * Math.cos(a))}" cy="${n2(C[1] + R * Math.sin(a))}" r="16" fill="#fff" stroke="#E1251B" stroke-width="5"/>`; }
  pts.forEach(([x, y], i) => { const k = spring(t, t0 + .15 * i, .45); if (k < .02) return; s += TF(x, y, k, `<g filter="url(#dropS)"><circle r="124" fill="#FFFDF6" stroke="${INK5}" stroke-width="7"/></g><clipPath id="lpC${i}"><circle r="118"/></clipPath>` + `<g clip-path="url(#lpC${i})">` + sysIcon(t, LOOP_K[i] === "dig" ? .95 : LOOP_K[i] === "musc" ? .9 : .72, LOOP_K[i]) + `</g>`) + LAB(TF(x, y + (i === 0 ? -170 : 168), k, tpill(0, 0, LOOP_N[i], 40, "#fff", INK5, { w: 700 }))); });
  return s; }
// a void deck bench (world units: the seat's front centre at the origin; about 700 wide)
const benchE5 = (w = 700) => `<rect x="${-w / 2}" y="-150" width="${w}" height="26" rx="8" fill="#B9773E" stroke="${INK5}" stroke-width="6"/><rect x="${-w / 2}" y="-112" width="${w}" height="26" rx="8" fill="#B9773E" stroke="${INK5}" stroke-width="6"/>`
  + `<rect x="${-w / 2 + 40}" y="-20" width="22" height="200" fill="#7E8B96" stroke="${INK5}" stroke-width="5"/><rect x="${w / 2 - 62}" y="-20" width="22" height="200" fill="#7E8B96" stroke="${INK5}" stroke-width="5"/><rect x="${-w / 2 - 10}" y="-26" width="${w + 20}" height="34" rx="10" fill="#D08A4C" stroke="${INK5}" stroke-width="6"/>`;
// a smooth line through points (Catmull-Rom as cubic Beziers), for the drop's path round the body
const smoothD = (P) => { let d = `M${n2(P[0][0])} ${n2(P[0][1])}`; for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
  d += ` C${n2(p1[0] + (p2[0] - p0[0]) / 6)} ${n2(p1[1] + (p2[1] - p0[1]) / 6)} ${n2(p2[0] - (p3[0] - p1[0]) / 6)} ${n2(p2[1] - (p3[1] - p1[1]) / 6)} ${n2(p2[0])} ${n2(p2[1])}`; } return d; };
