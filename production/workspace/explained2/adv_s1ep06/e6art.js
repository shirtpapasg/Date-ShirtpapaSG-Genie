// e6art.js: TheOneApp, ADVENTURE S1 EP6 "Seven Days to the Swarm" (the 2D build, 17 Dec 2026): THE PEOPLE (code STAND-INS: every frame
// with one carries the corner tag, advbase.js siTag), the props, the science pictures and the cards. The look is serious and tense
// (the teacher's 17 Dec rule: 16-year-olds; homes lost, people injured, lives at risk; some blood, never gory). No faces on the
// mosquitoes, the wrigglers or the fish. Every life-cycle loop has arrows and no numbers.
P.lim = "#D9C7A6"; P.medic = "#8FD6C9"; P.officer = "#9DB4E8"; P.mei = "#D7B3E6"; P.fog = "#C9D94A"; P.glitch = P.glitch || "#9FE9D8";
const BLOOD = "#B3202A", MUD = "#6B5642", MUD2 = "#8A7358", MUDD = "#4A3B2C";
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const SI = (name) => { (window._SI = window._SI || {})[name] = 1; };
// a thick limb: ink under, colour over (two points and a bend)
const limb = (a, b, w, col, bend = 0) => { const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * bend, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend, d = `M${n2(a[0])} ${n2(a[1])} Q${n2(mx)} ${n2(my)} ${n2(b[0])} ${n2(b[1])}`;
  return `<path d="${d}" stroke="${INK4}" stroke-width="${w + 9}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
// a stand-in's head, centred on (0, 0) (about 100 wide, 120 tall), with its face box for the checks
function head6(t, o = {}) { const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), hc = o.hair || "#2A2430", ph = o.ph || 0;
  const m = o.who ? mouthOf(o.who, t) : 0, talk = o.who && speaking(o.who, t) && speaking(o.who, t).who === o.who, bl = ((t + ph * 1.3 + 1.1) % 3.7) < .13 || o.shut;
  let h = "";
  if (o.hood) { // the Fog Man: hood, goggles, respirator: no face at all
    h += `<path d="M-66 14 Q-78 -70 0 -84 Q78 -70 66 14 Q40 44 0 46 Q-40 44 -66 14 Z" fill="#26332B" ${OL(6)}/><path d="M-46 4 Q-52 -54 0 -62 Q52 -54 46 4 Q28 30 0 32 Q-28 30 -46 4 Z" fill="#141A17"/>`
      + `<rect x="-42" y="-38" width="84" height="34" rx="16" fill="#1F2B33" ${OL(5)}/><rect x="-36" y="-33" width="32" height="24" rx="10" fill="#3D5563"/><rect x="4" y="-33" width="32" height="24" rx="10" fill="#3D5563"/><path d="M-30 -27 l10 -3 M10 -27 l10 -3" stroke="#BFE6FF" stroke-width="4" stroke-linecap="round" opacity=".8"/>`
      + `<path d="M-24 0 H24 L18 30 H-18 Z" fill="#8A949C" ${OL(5)}/><circle cx="-34" cy="16" r="14" fill="#5A636B" ${OL(4)}/><circle cx="34" cy="16" r="14" fill="#5A636B" ${OL(4)}/>` + (talk ? `<path d="M-8 ${14 - m * 2} H8 M-8 ${20 + m * 2} H8" stroke="${INK4}" stroke-width="3"/>` : `<path d="M-8 14 H8 M-8 20 H8" stroke="${INK4}" stroke-width="3"/>`); }
  else { const ey = -18, mood = o.mood || "calm", old = o.old;
    const hairBack = o.hairS === "long" ? `<path d="M-56 -30 Q-64 40 -44 62 L44 62 Q64 40 56 -30 Z" fill="${hc}" ${OL(5)}/>` : o.hairS === "bun" ? `<circle cx="0" cy="-74" r="24" fill="${hc}" ${OL(5)}/>` : o.hairS === "tail" ? `<path d="M40 -40 Q84 -30 70 30 Q58 10 46 -10 Z" fill="${hc}" ${OL(5)}/>` : "";
    h += hairBack + `<ellipse cx="-50" cy="-8" rx="9" ry="14" fill="${sk}" ${OL(4)}/><ellipse cx="50" cy="-8" rx="9" ry="14" fill="${sk}" ${OL(4)}/><path d="M-50 -14 Q-52 -66 0 -68 Q52 -66 50 -14 Q48 34 0 44 Q-48 34 -50 -14 Z" fill="${sk}" ${OL(6)}/>`;
    if (o.flush) h += `<ellipse cx="-28" cy="6" rx="15" ry="9" fill="#D9534F" opacity=".45"/><ellipse cx="28" cy="6" rx="15" ry="9" fill="#D9534F" opacity=".45"/>`;
    // hair
    if (o.hairS !== "bald") h += `<path d="M-52 -18 Q-58 -74 0 -76 Q58 -74 52 -18 Q${o.hairS === "short" || !o.hairS ? "30 -50 0 -48 Q-30 -50" : "34 -44 6 -50 Q-20 -40"} -52 -18 Z" fill="${hc}" ${OL(5)}/>`;
    else h += `<path d="M-48 -34 Q-40 -42 -30 -38 M48 -34 Q40 -42 30 -38" stroke="${hc}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    // brows, eyes
    const bi = mood === "worry" || mood === "pain" || mood === "ill" ? -5 : mood === "stern" ? 5 : 0;
    h += `<path d="M-30 ${ey - 14 - bi * .2} L-10 ${ey - 14 + bi} M30 ${ey - 14 - bi * .2} L10 ${ey - 14 + bi}" stroke="${old ? "#8C8C8C" : INK4}" stroke-width="5" stroke-linecap="round"/>`;
    if (bl || mood === "pain") h += `<path d="M-27 ${ey} q8 5 16 0 M11 ${ey} q8 5 16 0" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    else h += `<ellipse cx="${-19 + (o.look || 0)}" cy="${ey}" rx="6" ry="${mood === "ill" ? 5 : 8}" fill="${INK4}"/><ellipse cx="${19 + (o.look || 0)}" cy="${ey}" rx="6" ry="${mood === "ill" ? 5 : 8}" fill="${INK4}"/><circle cx="${-17 + (o.look || 0)}" cy="${ey - 3}" r="2" fill="#fff"/><circle cx="${21 + (o.look || 0)}" cy="${ey - 3}" r="2" fill="#fff"/>`;
    if (mood === "ill" || old) h += `<path d="M-30 ${ey + 13} q10 5 20 0 M10 ${ey + 13} q10 5 20 0" stroke="${INK4}" stroke-width="3" fill="none" opacity=".4"/>`;
    h += `<path d="M-3 -4 q-6 10 4 12" stroke="${INK4}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
    if (old) h += `<path d="M-22 12 q-6 8 -2 16 M22 12 q6 8 2 16" stroke="${INK4}" stroke-width="3" fill="none" opacity=".45"/>`;
    // mouth
    const my = 24;
    if (talk && m > 0) h += `<ellipse cx="0" cy="${my}" rx="${n2(9 + Math.min(m, 2) * 1.6)}" ry="${n2(2 + Math.min(m, 2) * 2.4)}" fill="#6B2B30" ${OL(3)}/>` + (o.gums ? `<path d="M-8 ${my - 2} h16" stroke="${BLOOD}" stroke-width="4"/>` : "");
    else if (o.grin) h += `<path d="M-16 ${my - 4} Q0 ${my + 12} 16 ${my - 4} Z" fill="#fff" ${OL(4)}/>` + (o.gums ? `<path d="M-13 ${my - 3} H13" stroke="${BLOOD}" stroke-width="5"/>` : "");
    else h += `<path d="M-13 ${my} Q0 ${my + (mood === "calm" ? 3 : mood === "stern" ? 0 : -5)} 13 ${my}" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.beard) h += `<path d="M-47 2 Q-46 36 0 46 Q46 36 47 2 Q34 26 14 28 Q0 22 -14 28 Q-34 26 -47 2 Z" fill="${hc}" opacity=".6"/><path d="M-15 17 Q0 9 15 17" stroke="${hc}" stroke-width="6" fill="none" stroke-linecap="round"/>`;   // QA round 1: a man (stubble and a moustache)
    if (o.nose) { const k = clamp(o.nose); h += `<path d="M3 6 Q9 ${6 + 10 * k} 6 ${6 + 24 * k}" stroke="${INK4}" stroke-width="11" fill="none" stroke-linecap="round" opacity=".55"/><path d="M3 6 Q9 ${6 + 10 * k} 6 ${6 + 24 * k}" stroke="${BLOOD}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
    if (o.lipBlood) h += `<path d="M12 ${my} q5 6 4 ${14 * clamp(o.lipBlood)}" stroke="${BLOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.tube) h += `<path d="M-50 -2 Q-20 10 -4 6 M50 -2 Q20 10 4 6" stroke="#BFE6FF" stroke-width="4" fill="none"/><path d="M-4 6 v6 M4 6 v6" stroke="#BFE6FF" stroke-width="4"/>`;
    if (o.bandage) h += `<path d="M-52 -40 Q0 -56 52 -40 L52 -24 Q0 -40 -52 -24 Z" fill="#F4F1EA" ${OL(4)}/><path d="M-40 -42 l8 18 M-10 -47 l4 18 M24 -46 l-2 18" stroke="#C9C3B5" stroke-width="3"/><ellipse cx="${o.bandage === 2 ? -26 : 28}" cy="-36" rx="10" ry="7" fill="${BLOOD}" opacity=".8"/>`;
    if (o.helmet) h += `<path d="M-58 -34 Q-56 -92 0 -92 Q56 -92 58 -34 Z" fill="#F2F4F7" ${OL(6)}/><rect x="-68" y="-40" width="136" height="14" rx="7" fill="#F2F4F7" ${OL(5)}/><rect x="-8" y="-90" width="16" height="52" rx="6" fill="#D5DAE0"/>`;
    if (o.capm) h += `<path d="M-54 -40 Q-52 -80 0 -80 Q52 -80 54 -40 Z" fill="${o.capm}" ${OL(5)}/><path d="M-54 -40 H70 Q72 -30 54 -30 H-54 Z" fill="${o.capm}" ${OL(5)}/>`;
    if (o.mask) h += `<path d="M-40 2 Q0 -8 40 2 L34 34 Q0 46 -34 34 Z" fill="#DCEAF2" ${OL(4)}/><path d="M-40 6 L-50 -6 M40 6 L50 -6" stroke="#fff" stroke-width="3"/>`; }
  return `<g data-qaface="${o.name || "the evacuees"}">${h}<rect data-face="${o.who || o.fid || "evacuee"}" x="-50" y="-66" width="100" height="108" fill="none" stroke="none"/></g>`; }
/* ================================================================ THE PEOPLE (stand-ins) ================================================================
   person(t, o): feet at (0, 0), about 440 tall, facing the camera (o.flip mirrors). o.name = the stand-in's name for the corner tag.
   o.who = the speaker id (mouth on the voice). o.pose stand / kneel / sit. o.aL, o.aR = the hands' targets. o.mood calm / worry / stern /
   pain / ill. Extras: o.bandage (head), o.helmet, o.hood (the Fog Man: hood, goggles and respirator, no face), o.vest (hi-vis), o.band
   (the Medic's armband), o.lanyard, o.nose (a line of blood, 0..1), o.gums, o.flush, o.grey (skin gone grey), o.tube (oxygen). */
function person(t, o = {}) { SI(o.name || "the evacuees");
  const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), sh = o.shirt || "#5B7C99", pa = o.pants || "#3B4658", hc = o.hair || "#2A2430", ph = o.ph || 0;
  const pose = o.pose || "stand", bob = o.still ? 0 : 1.6 * Math.sin(t * 1.7 + ph), hipY = pose === "kneel" ? -128 : pose === "bedsit" ? -141 : pose === "sit" ? -150 : -212, shY = hipY - 150 + bob + (o.slump ? 14 : 0), hy = shY - 56, lean = o.lean || 0;
  const m = o.who ? mouthOf(o.who, t) : 0, talk = o.who && speaking(o.who, t) && speaking(o.who, t).who === o.who, bl = ((t + ph * 1.3 + 1.1) % 3.7) < .13 || o.shut;
  let s = `<ellipse cx="0" cy="2" rx="${pose === "stand" ? 92 : 120}" ry="14" fill="#120E1C" opacity=".28"/>`;
  // the pelvis: one block of trousers under the shirt hem that every thigh starts from (QA round 3: the body reads as one body)
  s += `<ellipse cx="${n2(lean * .5)}" cy="${hipY + 8}" rx="${pose === "stand" ? 46 : 54}" ry="26" fill="${pa}" ${OL(5)}/>`;
  // legs
  if (pose === "stand" && o.walk) { const w = Math.sin(t * 8 * o.walk + ph), fx = 34 * w, l1 = 12 * Math.max(0, Math.cos(t * 8 * o.walk + ph)), l2 = 12 * Math.max(0, -Math.cos(t * 8 * o.walk + ph));   // a simple walk: the feet swing and lift in turn
    s += limb([-22, hipY], [-22 + fx, -12 - l1], 40, pa) + `<path d="M${n2(-50 + fx)} ${n2(-l1)} q0 -22 30 -22 h14 v22 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>` + limb([22, hipY], [22 - fx, -12 - l2], 40, pa) + `<path d="M${n2(6 - fx)} ${n2(-l2)} v-22 h14 q30 0 30 22 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`; }
  else if (pose === "stand") s += limb([-26, hipY], [-30, -12], 40, pa) + limb([26, hipY], [30, -12], 40, pa) + `<path d="M-58 0 q0 -22 30 -22 h14 v22 Z M14 0 v-22 h14 q30 0 30 22 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`;
  else if (pose === "kneel") { const leg = (pts, w) => { const d = "M" + pts.map((q) => `${n2(q[0])} ${n2(q[1])}`).join(" L"); return `<path d="${d}" stroke="${INK4}" stroke-width="${w + 9}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${pa}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };   /* QA round 5: each leg is ONE joined path from the hip (no seam, no loose block); the back leg's knee on the floor, the front foot flat */
    s += leg([[-22, hipY + 4], [-44, -24], [-122, -20]], 40) + `<path d="M-130 -2 h-6 q-8 0 -8 -14 v-14 h14 Z" fill="${o.shoe || "#2A2430"}" ${OL(4)}/>` + leg([[22, hipY + 4], [92, -96], [90, -16]], 40) + `<path d="M64 0 v-20 h18 q30 0 30 20 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`; }
  else if (pose === "bedsit") s += limb([-22, hipY], [124, hipY + 4], 44, pa) + limb([24, hipY], [150, hipY + 12], 44, pa) + limb([124, hipY + 4], [128, -14], 38, pa) + limb([150, hipY + 12], [160, -14], 38, pa) + `<path d="M104 0 v-20 h16 q28 0 28 20 Z M138 0 v-20 h16 q28 0 28 20 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`;
  else s += limb([-26, hipY], [70, hipY + 6], 42, pa) + limb([26, hipY], [112, hipY + 12], 42, pa) + limb([70, hipY + 6], [74, -12], 38, pa) + limb([112, hipY + 12], [118, -12], 38, pa) + `<path d="M56 0 v-20 h16 q28 0 28 20 Z M100 0 v-20 h16 q28 0 28 20 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`;
  const sL = [-50 + lean, shY + 22], sR = [50 + lean, shY + 22]; let hL = o.aL || [-66 + lean, hipY + 26], hR = o.aR || [66 + lean, hipY + 26]; const slv = o.sleeve === "long" ? sh : sk, hand = o.glove || sk;
  /* QA round 5 (18 Dec): joined arms. Every arm is two bones from the SHOULDER (upper arm 86, forearm 84): a hand target out of reach is
     clamped to the reach, the elbow bends down and out, and the hand is a hand (palm, thumb, fingers; o.pointR / o.pointL: the index finger out),
     so no arm is a straight tube with a ball on its end. The hand's real position is returned (held things sit in it). */
  const L1 = 86, L2 = 84, ik = (S, Hn, sgn) => { let dx = Hn[0] - S[0], dy = Hn[1] - S[1], d = Math.hypot(dx, dy) || 1; const mx = L1 + L2 - 2, mn = 40; if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; } if (d < mn) { dx *= mn / d; dy *= mn / d; d = mn; }
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a)), ux = dx / d, uy = dy / d, bx = S[0] + ux * a, by = S[1] + uy * a;
    const c1 = [bx - uy * hh, by + ux * hh], c2 = [bx + uy * hh, by - ux * hh], sc = (c) => c[1] * .6 + sgn * c[0] * .5; return { E: sc(c1) >= sc(c2) ? c1 : c2, H: [S[0] + dx, S[1] + dy] }; };
  const handP = (E, H, col, point) => { const ang = Math.atan2(H[1] - E[1], H[0] - E[0]) * 180 / Math.PI, up = Math.cos(ang * Math.PI / 180) >= 0 ? -1 : 1, o4 = `stroke="${INK4}" stroke-width="3.5" stroke-linejoin="round"`;
    let g = `<ellipse cx="9" cy="0" rx="16" ry="13" fill="${col}" ${o4}/>`;
    g += point ? `<path d="M18 -5 L52 -4" stroke="${INK4}" stroke-width="15" stroke-linecap="round"/><path d="M18 -5 L52 -4" stroke="${col}" stroke-width="9" stroke-linecap="round"/><ellipse cx="22" cy="6" rx="8" ry="6" fill="${col}" ${o4}/><ellipse cx="14" cy="${up * 11}" rx="9" ry="5" fill="${col}" ${o4} transform="rotate(${up * -30} 14 ${up * 11})"/>`
      : `<ellipse cx="25" cy="-7" rx="8" ry="5.5" fill="${col}" ${o4}/><ellipse cx="27" cy="0" rx="8" ry="5.5" fill="${col}" ${o4}/><ellipse cx="25" cy="7" rx="7.5" ry="5.5" fill="${col}" ${o4}/><ellipse cx="9" cy="${up * 12}" rx="10" ry="5.5" fill="${col}" ${o4} transform="rotate(${up * -28} 9 ${up * 12})"/>`;
    g += `<ellipse cx="6" cy="0" rx="12" ry="10" fill="${col}"/>`;
    return `<g transform="translate(${n2(H[0])} ${n2(H[1])}) rotate(${n2(ang)})">${g}</g>`; };
  const A = (S, Hn, sgn, pt) => { const r = ik(S, Hn, sgn); return { H: r.H, svg: limb(S, r.E, 30, sh, 0) + limb(r.E, r.H, 26, slv, 0) + handP(r.E, r.H, hand, pt) }; };
  const aLr = A(sL, hL, -1, o.pointL), aRr = A(sR, hR, 1, o.pointR); hL = aLr.H; hR = aRr.H;
  // far arm, torso, near arm
  s += aLr.svg;
  const hx = lean * 1.25 + (talk ? .8 * Math.sin(t * 8) : 0), tilt = (o.tilt || 0) + (talk ? 1.2 * Math.sin(t * 5.3) : 0);
  s += `<rect x="${n2(hx - 15)}" y="${n2(shY - 30)}" width="30" height="46" rx="10" fill="${o.hood ? "#26332B" : sk}" ${OL(5)}/>`;   // the neck goes in before the shirt, so the collar covers its lower end
  s += `<path d="M${-62 + lean} ${shY + 24} Q${-64 + lean} ${shY - 6} ${-30 + lean} ${shY - 12} Q${lean} ${shY - 2} ${30 + lean} ${shY - 12} Q${64 + lean} ${shY - 6} ${62 + lean} ${shY + 24} L50 ${hipY + 14} Q0 ${hipY + 30} -50 ${hipY + 14} Z" fill="${sh}" ${OL(6)}/>`;
  s += `<circle cx="${n2(sL[0])}" cy="${n2(sL[1] - 4)}" r="19" fill="${sh}"/><circle cx="${n2(sR[0])}" cy="${n2(sR[1] - 4)}" r="19" fill="${sh}"/>`;   // round shoulder caps: the sleeves start inside the shirt
  if (o.scrubs) s += `<path d="M${-18 + lean} ${shY - 6} L${lean} ${shY + 30} L${18 + lean} ${shY - 6}" fill="${sk}" ${OL(5)}/><rect x="${-40 + lean * .5}" y="${hipY - 40}" width="34" height="30" rx="5" fill="none" stroke="${INK4}" stroke-width="4" opacity=".5"/>`;
  if (o.print) for (let i = 0; i < 9; i++) s += `<circle cx="${n2(-38 + 76 * rnd(i, 3) + lean * .6)}" cy="${n2(shY + 26 + 104 * rnd(i, 5))}" r="6" fill="${o.print}" opacity=".85"/>`;
  if (o.vest) s += `<path d="M${-58 + lean} ${shY + 10} Q${lean} ${shY - 14} ${58 + lean} ${shY + 10} L50 ${hipY + 8} L-50 ${hipY + 8} Z" fill="#D9F03C" ${OL(6)}/><path d="M${-52 + lean * .7} ${shY + 62} H${52 + lean * .7} M${-50 + lean * .4} ${shY + 104} H${50 + lean * .4}" stroke="#C9D3DC" stroke-width="14"/><path d="M${lean} ${shY - 6} V${hipY + 8}" stroke="${INK4}" stroke-width="4"/>`;
  if (o.lanyard) s += `<path d="M${-20 + lean} ${shY} L${lean} ${shY + 70} L${20 + lean} ${shY}" stroke="#C2410C" stroke-width="5" fill="none"/><rect x="${-16 + lean}" y="${shY + 66}" width="32" height="42" rx="5" fill="#fff" ${OL(4)}/>`;
  if (o.harness) s += `<path d="M${-44 + lean} ${shY + 6} L${30} ${hipY + 10} M${44 + lean} ${shY + 6} L${-30} ${hipY + 10} M-48 ${hipY + 2} H48" stroke="#E0812A" stroke-width="10" fill="none"/>`;
  s += aRr.svg + (o.band ? `<g transform="translate(${n2(sR[0] + 6)} ${n2(sR[1] + 34)})"><rect x="-20" y="-16" width="40" height="32" rx="5" fill="#2E9C62" ${OL(4)}/><path d="M0 -9 V9 M-9 0 H9" stroke="#fff" stroke-width="6"/></g>` : "");
  if (o.heldR) s += `<g transform="translate(${n2(hR[0])} ${n2(hR[1])})">${o.heldR}</g>`; if (o.heldL) s += `<g transform="translate(${n2(hL[0])} ${n2(hL[1])})">${o.heldL}</g>`;
  // neck, head
  const h = head6(t, o);
  s += `<g transform="translate(${n2(hx)} ${n2(hy)}) rotate(${n2(tilt)})">${h}</g>`;
  return `<g transform="scale(${o.flip ? -1 : 1} 1)">${s}</g>`; }
// the cast (each a plain code stand-in)
const PPL = {
  lim: { name: "Uncle Lim", who: "lim", skin: "#D9A679", hair: "#B9BCC2", hairS: "short", shirt: "#E8E4DA", pants: "#6E7480", old: 1 },
  medic: { name: "the Medic", who: "medic", skin: "#C98F68", hair: "#1F1B26", hairS: "bun", shirt: "#2F8F86", pants: "#27766F", scrubs: 1, band: 1, glove: "#BFE3F2", sleeve: "long" },
  officer: { name: "the Officer", who: "officer", skin: "#B98058", hair: "#1F1B26", shirt: "#27406B", pants: "#1E2C47", helmet: 1, sleeve: "long", harness: 0 },
  mei: { name: "Auntie Mei", who: "mei", skin: "#E6BE98", hair: "#A9A6AE", hairS: "bun", shirt: "#7A5C8F", pants: "#4A4458", print: "#E9C46A", old: 1, bandage: 1 },
  fog: { name: "the Fog Man", who: "fog", hood: 1, vest: 1, shirt: "#26332B", pants: "#1E2622", sleeve: "long", glove: "#3A3F45", shoe: "#15181A" },
};
const cast6 = (t, who, x, y, h, o = {}) => TF(x, y, h / 440, person(t, { ...PPL[who], ...o }));
// an evacuee by number (clothes, skin and hair from the number), o as person()
function evac(t, i, x, y, h, o = {}) { const SK = ["#E2B48C", "#C98F68", "#8F5F45", "#EBC9A6", "#B07A55"], SHc = ["#6C7F8F", "#8F6C6C", "#6F8C6A", "#8C7F5A", "#5F6C8F", "#7A6A86", "#9A8F84"], HS = ["short", "long", "bun", "tail", "short", "bald"];
  return TF(x, y, h / 440, person(t, { name: "the evacuees", skin: SK[i % 5], shirt: SHc[(i * 3 + 1) % 7], pants: ["#3B4658", "#4A4038", "#2F3A33"][i % 3], hair: ["#2A2430", "#3A2A20", "#1F1B26", "#6E6A70"][(i * 5 + 2) % 4], hairS: HS[(i * 7 + 1) % 6], ph: i * 1.7, mood: "worry", fid: "evac" + i, ...o })); }
/* ---------------- someone lying on their back, seen from the side (QA round 5, 18 Dec 2026) ----------------
   The teacher: "The lying down body looks really weird. why not use a side view head, facing the ceiling with eyes closed." The head is a true
   PROFILE head lying on the pillow, the face up (the standard right-facing profile turned 90 degrees): forehead, nose, lips and chin in profile, one
   closed eye (a curved lash line), an ear, the hair at the back of the head on the pillow; a bandage wraps round the profile head with a little red
   spot. The neck runs straight into the shoulder (one shirt shape); the blanket's top edge is tucked under the chin and the body is one smooth
   shape under it (a slow small breath). o.arm: an arm lies outside the blanket along the body; o.armUp: the arm stretched up (the Officer on the
   roof). L.who speaking: the eyes open (still in profile, still facing the ceiling) and the mouth opens. o.by = the lying surface (-84 the camp bed). */
function lyingFig(t, L, o = {}) { const by = o.by === undefined ? -84 : o.by, sk = L.grey ? "#B9AFA4" : (L.skin || "#E2B48C"), hc = L.hair || "#2A2430", sh = L.shirt || "#C9C3B5", br = 1 + .03 * Math.sin(t * 1.4 + (L.ph || 0)), ph = L.ph || 0;
  SI(L.name || "the evacuees"); const talk = L.who && speaking(L.who, t) && speaking(L.who, t).who === L.who, m = L.who ? mouthOf(L.who, t) : 0, open = talk || L.open, cid = "lyC" + Math.round(by + 200) + Math.round(ph * 10);
  const hx = -148, hy = by - 72, S = .82;
  let s = "";
  if (o.pillow) s += `<rect x="-218" y="${by - 34}" width="130" height="36" rx="15" fill="#F4F1EA" ${OL(4)}/><path d="M-200 ${by - 20} Q-150 ${by - 12} -104 ${by - 20}" stroke="#C9C3B5" stroke-width="3" fill="none"/>`;
  // the neck and the shoulder: one shape from the jaw into the shirt, then the blanket tucked under the chin
  s += `<path d="M${hx + 40} ${hy - 14} Q${hx + 62} ${hy + 6} ${hx + 84} ${hy + 14} L${hx + 90} ${by} L${hx + 34} ${by} Q${hx + 36} ${hy + 30} ${hx + 20} ${hy + 30} Z" fill="${sk}" ${OL(5)}/>`;
  s += `<path d="M${hx + 50} ${by} Q${hx + 48} ${hy + 18} ${hx + 82} ${hy + 22} Q${hx + 130} ${hy + 18} ${hx + 156} ${by - 14} L${hx + 166} ${by} Z" fill="${sh}" ${OL(5)}/>`;
  s += `<path d="M${hx + 44} ${hy + 8} Q${hx + 62} ${hy + 24} ${hx + 84} ${hy + 22}" stroke="${INK4}" stroke-width="4" fill="none" opacity=".4"/>`;   // the collar
  // the head, in profile, face up (a right-facing profile turned 90 degrees)
  const skull = "M-34 44 Q-52 24 -50 -6 Q-50 -46 -12 -54 Q24 -58 38 -38 Q44 -30 42 -22 Q41 -16 41 -12 L62 2 Q64 8 50 10 Q49 15 52 18 Q53 22 48 24 Q51 27 48 31 Q50 40 44 46 Q38 54 22 54 Q2 52 -14 50 Z";
  s += `<g transform="translate(${hx} ${hy}) rotate(-80) scale(${S})">`;
  if (L.hairS === "long" || L.hairS === "bun") s += `<ellipse cx="-44" cy="8" rx="${L.hairS === "bun" ? 20 : 26}" ry="${L.hairS === "bun" ? 18 : 34}" fill="${hc}" ${OL(4)}/>`;
  s += `<path d="${skull}" fill="${sk}" ${OL(6)}/>`;
  if (L.flush) s += `<ellipse cx="28" cy="22" rx="12" ry="9" fill="#D9534F" opacity=".45"/>`;
  if (L.beard) s += `<path d="M44 22 Q52 36 44 48 Q38 54 22 54 Q2 52 -14 50 Q10 40 24 24 Z" fill="${hc}" opacity=".55"/><path d="M50 21 Q44 20 38 22" stroke="${hc}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (L.hairS !== "bald") s += `<path d="M-50 -6 Q-50 -46 -12 -54 Q24 -58 38 -38 Q30 -32 24 -38 Q0 -40 -14 -24 Q-28 -6 -28 18 Q-40 20 -50 -6 Z" fill="${hc}" ${OL(4)}/>`;
  s += `<ellipse cx="-6" cy="10" rx="8" ry="13" fill="#000" opacity=".14"/><path d="M-9 2 Q-14 10 -9 19" stroke="${INK4}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".4"/>`;   // the ear: a soft darker oval on the side of the head (a heavy outline read as a mouth)
  if (L.bandage) s += `<clipPath id="${cid}"><path d="${skull}"/></clipPath><g clip-path="url(#${cid})"><path d="M-54 -34 L46 -42 L48 -24 L-54 -16 Z" fill="#F4F1EA"/><path d="M-30 -32 l4 16 M-6 -36 l4 16 M20 -40 l3 15" stroke="#C9C3B5" stroke-width="3"/><ellipse cx="${L.bandage === 2 ? -24 : 14}" cy="-30" rx="9" ry="6" fill="${BLOOD}" opacity=".85"/></g><path d="M-52 -34 L40 -41 M-52 -16 L42 -23" stroke="${INK4}" stroke-width="4"/>`;
  s += `<path d="M18 -32 Q30 -38 41 -30" stroke="${L.hairS === "bald" ? "#8C8C8C" : hc}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (open) s += `<ellipse cx="30" cy="-12" rx="5.5" ry="7.5" fill="${INK4}"/><circle cx="31.5" cy="-15" r="2" fill="#fff"/>`;
  else s += `<path d="M18 -12 Q30 -1 41 -13" stroke="${INK4}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M22 -6 l-3 5 M30 -3 l0 6 M38 -7 l4 4" stroke="${INK4}" stroke-width="2.8" stroke-linecap="round"/>`;
  s += talk && m > 0 ? `<ellipse cx="46" cy="27" rx="${n2(3.5 + Math.min(m, 2) * 1.2)}" ry="${n2(3 + Math.min(m, 2) * 2.2)}" fill="#6B2B30" ${OL(2.5)}/>` : `<path d="M49 27 Q42 30 34 27" stroke="${INK4}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  if (L.lipBlood) s += `<path d="M48 29 q6 4 4 18" stroke="${BLOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  s += `</g>`;
  // the blanket: one smooth shape, its top edge tucked under the chin; a slow breath
  if (o.bc || o.bc === undefined && o.pillow) { const bc = o.bc || "#7C8FA3"; s += `<g transform="translate(0 ${by}) scale(1 ${n2(br)})"><path d="M-92 0 Q-96 -38 -76 -46 Q-30 -56 40 -50 Q120 -44 160 -38 Q204 -30 208 0 Z" fill="${bc}" ${OL(5)}/><path d="M-70 -24 Q20 -40 150 -22" stroke="${INK4}" stroke-width="3" fill="none" opacity=".3"/></g>`; }
  // no blanket (the Officer on the roof): the body is one smooth shape, the shoulder joined to the neck, the arm stretched straight up from the shoulder
  if (!o.pillow && o.bc === undefined) { s += `<path d="M${hx + 50} ${by} Q${hx + 52} ${by - 46} ${hx + 96} ${by - 50} L${hx + 330} ${by - 40} Q${hx + 380} ${by - 30} ${hx + 392} ${by} Z" fill="${sh}" ${OL(6)}/><path d="M${hx + 110} ${by - 4} L${hx + 360} ${by - 4}" stroke="#E0812A" stroke-width="12" opacity=".9"/><path d="M${hx + 300} ${by} Q${hx + 360} ${by - 34} ${hx + 470} ${by - 28} L${hx + 520} ${by} Z" fill="${L.pants || "#1E2C47"}" ${OL(6)}/>`; }
  if (o.armUp) { const S1 = [hx + 90, by - 40], E1 = [hx + 112, by - 120], H1 = [hx + 124, by - 196]; s += limb(S1, E1, 30, sh, 0) + limb(E1, H1, 26, sh, 0) + `<circle cx="${H1[0]}" cy="${H1[1]}" r="17" fill="${sk}" ${OL(5)}/>`; }
  // an arm lying outside the blanket, from the shoulder along the body (a hand at its end)
  if (o.arm) { const S0 = [hx + 118, by - 58], E0 = [hx + 176, by - 56], H0 = [hx + 232, by - 52]; s += limb(S0, E0, 26, sh, 0) + limb(E0, H0, 22, sk, 0) + `<ellipse cx="${H0[0] + 8}" cy="${H0[1]}" rx="14" ry="10" fill="${sk}" ${OL(4)}/>`; }
  return s; }
/* ---------------- the camp bed, and someone lying on it ---------------- */
// a camp bed seen from the side (its feet on y 0, 420 long): o.who lying on it (person options: only the head and a blanket shape), o.net
function campBed(t, o = {}) { const bc = o.blanket || "#7C8FA3"; let s = `<ellipse cx="0" cy="4" rx="230" ry="14" fill="#120E1C" opacity=".25"/><path d="M-200 -8 L-170 -66 M-150 -66 L-120 -8 M120 -8 L150 -66 M170 -66 L200 -8" stroke="#8C96A2" stroke-width="9" stroke-linecap="round"/><rect x="-214" y="-84" width="428" height="24" rx="8" fill="#55705A" ${OL(5)}/>`;
  if (o.lying) s += lyingFig(t, o.lying, { by: -84, bc, pillow: 1 });   /* QA round 5: a true side-view head facing the ceiling, one smooth body under the blanket */
  else if (o.lump) s += `<path d="M-180 -84 Q-150 -128 -60 -122 Q80 -124 190 -84 Z" fill="${bc}" ${OL(5)}/>`;
  else if (o.folded) s += `<rect x="-150" y="-112" width="120" height="30" rx="8" fill="${bc}" ${OL(4)}/><rect x="-140" y="-134" width="100" height="24" rx="8" fill="#9AA9B8" ${OL(4)}/>`;
  if (o.net) s += `<path d="M-232 -84 Q-220 -360 0 -372 Q220 -360 232 -84 Z" fill="#EAF4F7" opacity=".3" ${OL(3)}/><path d="M0 -372 V-470 M-120 -330 Q0 -300 120 -330 M-190 -220 Q0 -180 190 -220" stroke="#EAF4F7" stroke-width="3" fill="none" opacity=".7"/>`;
  return s; }
/* ---------------- flood and hunt props ---------------- */
const pail = (o = {}) => { const c = o.col || "#4F86C6"; return o.down ? `<path d="M-46 0 L-34 -70 H34 L46 0 Z" fill="${c}" ${OL(5)}/><rect x="-38" y="-78" width="76" height="12" rx="5" fill="${c}" ${OL(4)}/>` : `<path d="M-34 0 L-46 -70 H46 L34 0 Z" fill="${c}" ${OL(5)}/><ellipse cx="0" cy="-70" rx="46" ry="11" fill="${o.water === 0 ? "#2B3A4A" : "#7FA6B8"}" ${OL(4)}/><path d="M-46 -70 Q0 -130 46 -70" stroke="${INK4}" stroke-width="4" fill="none" opacity="${o.hop === undefined ? 1 : o.hop}"/>`; };
const tyre = (o = {}) => `<ellipse cx="0" cy="-22" rx="92" ry="30" fill="#22252B" ${OL(5)}/><ellipse cx="0" cy="-26" rx="52" ry="14" fill="${o.dry ? "#3A3F45" : "#6F8F9A"}" ${OL(4)}/>`;
const tarp = (t, o = {}) => { const sag = o.dry ? 6 : 46; return `<path d="M-170 0 V-150 M170 0 V-150" stroke="#6B4A2A" stroke-width="10" stroke-linecap="round"/><path d="M-184 -150 Q0 ${-150 + sag * 2} 184 -150 L170 -128 Q0 ${-128 + sag * 2} -170 -128 Z" fill="#3E78B8" ${OL(5)}/>` + (o.dry ? "" : `<ellipse cx="0" cy="${-150 + sag * .96}" rx="96" ry="12" fill="#8FB4C4" opacity=".9"/>`); };
const sofa = () => `<rect x="-150" y="-110" width="300" height="80" rx="20" fill="#6B5A52" ${OL(6)}/><rect x="-170" y="-80" width="60" height="80" rx="18" fill="#7A6860" ${OL(6)}/><rect x="110" y="-80" width="60" height="80" rx="18" fill="#7A6860" ${OL(6)}/><rect x="-116" y="-60" width="232" height="54" rx="12" fill="#857268" ${OL(5)}/><path d="M-150 -30 Q0 -10 150 -30" stroke="${MUDD}" stroke-width="10" opacity=".5" fill="none"/>`;
const rubbleHeap = (i = 0, k = 1) => { let s = ""; for (let j = 0; j < 9; j++) { const x = (rnd(j, i + 1) - .5) * 300 * k, y = -rnd(j, i + 2) * 70 * k, w = 50 + 70 * rnd(j, i + 3), r = (rnd(j, i + 4) - .5) * 50; s += `<rect x="${n2(x - w / 2)}" y="${n2(y - 30)}" width="${n2(w)}" height="${n2(26 + 30 * rnd(j, i + 5))}" rx="5" fill="${["#8C8A84", "#A39C8E", "#6F6A64", "#9A7B62"][j % 4]}" ${OL(4)} transform="rotate(${n2(r)} ${n2(x)} ${n2(y)})"/>`; } return s + `<path d="M${-170 * k} 0 Q0 ${-18 * k} ${170 * k} 0 Z" fill="${MUD}"/>`; };
// the cooking pot in the rubble, lying half tipped, rainwater in it, wrigglers jerking (o.dark: only shapes)
function cookPot(t, o = {}) { let s = `<ellipse cx="0" cy="6" rx="210" ry="22" fill="#120E1C" opacity=".35"/><path d="M-190 -150 Q-200 0 -120 0 H120 Q200 0 190 -150 Z" fill="#9AA3AD" ${OL(7)}/><path d="M-190 -150 Q-200 0 -120 0 H-60 Q-150 -20 -140 -150 Z" fill="#7B848E"/><ellipse cx="0" cy="-150" rx="190" ry="44" fill="#C7CED6" ${OL(7)}/><ellipse cx="0" cy="-146" rx="168" ry="34" fill="#5E7F86"/><path d="M-250 -130 h60 M190 -130 h60" stroke="${INK4}" stroke-width="16" stroke-linecap="round"/><path d="M-250 -130 h60 M190 -130 h60" stroke="#59616B" stroke-width="8" stroke-linecap="round"/>`;
  if (o.tipped) return TF(0, 0, 1, s.replace(`<ellipse cx="0" cy="-146" rx="168" ry="34" fill="#5E7F86"/>`, `<ellipse cx="0" cy="-146" rx="168" ry="34" fill="#3A4046"/>`), 0);
  s += `<ellipse cx="-50" cy="-152" rx="60" ry="8" fill="#fff" opacity=".18"/>`;
  for (let i = 0; i < (o.n || 9); i++) { const ph = t * (3 + rnd(i, 2) * 2) + i * 1.9, jx = (rnd(i, 7) - .5) * 250 + 14 * Math.sin(ph * 1.3), jy = -146 + (rnd(i, 9) - .5) * 40 + 5 * Math.sin(ph * 2.1), a = 40 * Math.sin(ph * 4);
    s += `<path d="M-9 0 Q0 ${n2(6 * Math.sin(ph * 6))} 9 0" stroke="#1A2226" stroke-width="4" fill="none" stroke-linecap="round" transform="translate(${n2(jx)} ${n2(jy)}) rotate(${n2(a)})"/>`; }
  if (o.ring) for (let i = 0; i < 2; i++) { const u = ((t * .5) + i * .5) % 1; s += `<ellipse cx="30" cy="-146" rx="${n2(20 + 110 * u)}" ry="${n2(4 + 22 * u)}" fill="none" stroke="#DCEFF2" stroke-width="3" opacity="${n2(.7 * (1 - u))}"/>`; }
  return s; }
// the Fog Man's truck ONE-PUFF PEST GONE (its cab to the right; the tarpaulin full of rainwater and open pails on its back)
function fogTruck(t, o = {}) { let s = `<ellipse cx="0" cy="6" rx="420" ry="26" fill="#120E1C" opacity=".35"/>`;
  s += `<rect x="-400" y="-150" width="520" height="110" rx="10" fill="#C9D94A" ${OL(7)}/><rect x="-400" y="-70" width="520" height="30" fill="#8A963A"/><rect x="-400" y="-150" width="520" height="110" rx="10" fill="none" ${OL(7)}/>`;
  s += `<path d="M120 -40 V-250 Q124 -280 160 -280 H290 Q330 -280 350 -230 L390 -150 Q400 -140 400 -110 V-40 Z" fill="#DDE8B0" ${OL(7)}/><path d="M180 -256 H286 Q306 -256 322 -220 L346 -160 H180 Z" fill="${o.night ? "#1F2B33" : "#3D5563"}" ${OL(5)}/>`;
  s += [-270, 270].map((x) => `<g transform="translate(${x} -30)"><circle r="56" fill="#22252B" ${OL(6)}/><circle r="22" fill="#8C96A2" ${OL(4)}/></g>`).join("");
  s += `<g data-lab="1">${T(-140, -84, "ONE-PUFF PEST GONE", 40, "#26332B", { ls: 1 })}</g>`;
  if (!o.notarp) { s += `<path d="M-380 -150 V-250 M-120 -150 V-250" stroke="#6B4A2A" stroke-width="9"/><path d="M-392 -250 Q-250 -170 -108 -250 L-116 -232 Q-250 -156 -384 -232 Z" fill="#3E78B8" ${OL(5)}/><ellipse cx="-250" cy="-208" rx="74" ry="9" fill="#8FB4C4"/>`;
    s += [-60, 10, 76].map((x, i) => TF(x, -150, .62, pail({ col: ["#D9534F", "#4F86C6", "#E0A12A"][i] }))).join(""); }
  if (o.notice) s += `<g transform="translate(262 -206) rotate(-3)"><rect x="-56" y="-34" width="112" height="68" fill="#fff" ${OL(4)}/><path d="M-40 -14 H40 M-40 2 H40 M-40 18 H16" stroke="${BLOOD}" stroke-width="6"/></g>`;
  return s; }
// white fog (drifting puffs) over a w x h box centred on (0, 0)
const fogCloud = (t, w = 900, h = 300, n = 12, op = .55) => { let s = ""; for (let i = 0; i < n; i++) { const x = (rnd(i, 1) - .5) * w + 40 * Math.sin(t * .5 + i), y = (rnd(i, 2) - .5) * h + 16 * Math.sin(t * .7 + i * 2), r = 90 + 110 * rnd(i, 3); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * 1.3)}" ry="${n2(r * .7)}" fill="#F2F4EE" opacity="${n2(op * (.5 + .5 * rnd(i, 4)))}"/>`; } return `<g filter="url(#b10)">${s}</g>`; };
const fogWand = (t, o = {}) => `<rect x="-10" y="-120" width="20" height="120" rx="8" fill="#3A3F45" ${OL(4)}/><rect x="-18" y="-150" width="36" height="40" rx="8" fill="#C9D94A" ${OL(4)}/><circle cx="0" cy="-60" r="6" fill="${o.on ? "#FF5A4A" : "#5A636B"}"/>` + (o.on ? TF(0, -190, .22, fogCloud(t, 400, 260, 6, .8)) : "");
const loudhailer = () => `<path d="M-10 -14 H30 L80 -44 V44 L30 14 H-10 Z" fill="#E8E4DA" ${OL(5)}/><rect x="-6" y="10" width="20" height="40" rx="6" fill="#3A3F45" ${OL(4)}/>`;
const envelope = () => `<g transform="rotate(-8)"><rect x="-70" y="-44" width="140" height="88" rx="6" fill="#F0E2BE" ${OL(5)}/><path d="M-70 -44 L0 8 L70 -44" stroke="${INK4}" stroke-width="5" fill="none"/><g data-lab="1">${T(0, 32, "RELIEF FUND", 19, "#7A2A1E", { ls: 1 })}</g></g>`;
// his notebook page (n ticks after GLITCH: EASY TO UPGRADE; o.up2 the new line)
function notebook(t, o = {}) { return `<g transform="rotate(-5)"><rect x="-330" y="-230" width="660" height="460" rx="14" fill="#2B2E3A" ${OL(8)}/><rect x="-310" y="-214" width="620" height="428" rx="6" fill="#F7F1DC"/>` + [-150, -90, -30, 30, 90, 150].map((y) => `<path d="M-290 ${y} H290" stroke="#B9C7D9" stroke-width="3"/>`).join("") + `<path d="M-250 -214 V214" stroke="#E08A8A" stroke-width="3"/>`
    + `<g data-lab="1">${T(-230, -98, "GLITCH:", 50, "#27304A", { a: "start" })}${T(-230, -36, "EASY TO UPGRADE " + "✓".repeat(o.ticks || 1), 50, "#27304A", { a: "start" })}`
    + (o.up2 !== undefined && t >= o.up2 ? OP(ramp(t, o.up2, .3), T(-230, 84, "UPGRADE 2", 58, BLOOD, { a: "start" }) + `<path d="M-230 100 H${-230 + 300 * clamp((t - o.up2) / .5)}" stroke="${BLOOD}" stroke-width="6"/>`) : "") + `</g>`
    + `<g transform="translate(250 -170) scale(.5)">${bolt()}</g></g>`; }
const bolt = (c = "#FFD23A") => `<path d="M10 -80 L-44 8 H-6 L-22 80 L46 -18 H6 Z" fill="${c}" ${OL(6)}/>`;
// the hi-vis vest on the truck seat, flapped open: the edge of a lightning-bolt badge
const vestSeat = (t) => `<rect x="-420" y="-40" width="840" height="300" rx="30" fill="#3A3F45" ${OL(8)}/><path d="M-260 -160 Q-200 -220 -60 -200 L-20 120 H-250 Z" fill="#D9F03C" ${OL(7)}/><path d="M-250 -40 H-30 M-246 40 H-24" stroke="#C9D3DC" stroke-width="26"/><path d="M-60 -200 Q40 -170 90 -60 L60 130 L-20 120 Z" fill="#B7CC2E" ${OL(7)}/><g transform="translate(120 -30)"><path d="M-90 -110 Q0 -130 90 -110 L84 90 Q0 120 -84 90 Z" fill="#1F2430" ${OL(7)}/><clipPath id="vsC"><rect x="-90" y="-130" width="96" height="260"/></clipPath><g clip-path="url(#vsC)"><circle cx="0" cy="-10" r="62" fill="#2B3350" ${OL(5)}/>${TF(0, -10, .62, bolt())}</g></g>`;
const ladderP = (hgt = 700) => { let s = `<path d="M-34 0 V${-hgt} M34 0 V${-hgt}" stroke="${INK4}" stroke-width="16" stroke-linecap="round"/><path d="M-34 0 V${-hgt} M34 0 V${-hgt}" stroke="#C9CED6" stroke-width="8" stroke-linecap="round"/>`; for (let y = -40; y > -hgt; y -= 62) s += `<path d="M-34 ${y} H34" stroke="${INK4}" stroke-width="12"/><path d="M-34 ${y} H34" stroke="#C9CED6" stroke-width="5"/>`; return s; };
const phoneP = (inner, k = 1) => `<rect x="-150" y="-270" width="300" height="540" rx="34" fill="#1B1E26" ${OL(8)}/><clipPath id="phC"><rect x="-132" y="-244" width="264" height="488" rx="16"/></clipPath><g clip-path="url(#phC)"><rect x="-132" y="-244" width="264" height="488" fill="#0E1420"/>${inner}</g><rect x="-132" y="-244" width="264" height="488" rx="16" fill="none" stroke="#3A4150" stroke-width="3"/>`;
// the photo through intensive-care glass: monitors, a drip, a small shape in the bed
const icuPhoto = (t) => `<rect x="-140" y="-250" width="280" height="500" fill="#16303A"/><rect x="-140" y="80" width="280" height="170" fill="#1F4250"/><rect x="-110" y="40" width="200" height="60" rx="10" fill="#DCE8EA"/><path d="M-96 40 Q-40 4 20 22 Q70 30 86 40 Z" fill="#9FC4CC"/><circle cx="-80" cy="26" r="16" fill="#B9AFA4"/><rect x="40" y="-160" width="84" height="60" rx="6" fill="#0B1A1F" stroke="#5FD3B4" stroke-width="3"/><path d="M48 -130 h14 l6 -16 l8 30 l6 -14 h30" stroke="#5FD3B4" stroke-width="3" fill="none" stroke-dasharray="${n2(20 + 60 * ((t * .8) % 1))} 200"/><path d="M-90 -170 V20" stroke="#C9D3DC" stroke-width="4"/><rect x="-104" y="-190" width="28" height="44" rx="6" fill="#BFE6FF" opacity=".8"/><path d="M-140 -250 L140 250" stroke="#fff" stroke-width="30" opacity=".06"/>`;
/* ---------------- the garden: the lime plant, the butterfly's four stages ---------------- */
const limeLeaf = (x, y, r, a, c = "#3F8F4A") => `<path d="M0 0 Q${r * .55} ${-r * .5} ${r} 0 Q${r * .55} ${r * .5} 0 0 Z" fill="${c}" stroke="${INK4}" stroke-width="3" transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"/>`;
function limePlant(t, o = {}) { const grey = o.grey || 0, c1 = grey ? "#7C8A76" : "#3F8F4A", c2 = grey ? "#8E9A88" : "#57A85A"; let s = `<path d="M-70 0 L-58 -90 H58 L70 0 Z" fill="#9A5A3A" ${OL(6)}/><rect x="-78" y="-106" width="156" height="24" rx="8" fill="#B36C45" ${OL(5)}/><path d="M0 -100 C-10 -200 14 -280 0 -380 M0 -230 C-50 -260 -80 -300 -100 -340 M0 -260 C50 -290 80 -320 104 -370" stroke="#5A4630" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  const sw = 2 * Math.sin(t * 1.2 + (o.ph || 0)); for (let i = 0; i < 22; i++) { const br = i % 3, u = rnd(i, 11), px = br === 0 ? 14 * Math.sin(u * 6) : br === 1 ? -100 * u : 104 * u, py = br === 0 ? -160 - 220 * u : br === 1 ? -230 - 110 * u : -260 - 110 * u; s += limeLeaf(px, py, 54 + 20 * rnd(i, 12), (i % 2 ? -30 : 210) + 60 * rnd(i, 13) + sw, i % 2 ? c1 : c2); }
  if (o.limes) s += `<circle cx="-60" cy="-250" r="18" fill="#9BC53D" ${OL(4)}/><circle cx="70" cy="-300" r="16" fill="#9BC53D" ${OL(4)}/>`;
  return s; }
// the caterpillar of the Lime Butterfly (green, a pale band): drawn along +x, length about 150
const caterpillar = (t, o = {}) => { let s = ""; for (let i = 0; i < 8; i++) { const y = (o.munch ? 3 : 2) * Math.sin(t * 5 - i * .7); s += `<ellipse cx="${n2(-66 + i * 19)}" cy="${n2(y)}" rx="14" ry="${i === 7 ? 15 : 17}" fill="${i === 3 ? "#EDE6C8" : "#6FB24A"}" ${OL(3)}/>`; } return s + `<circle cx="70" cy="-4" r="3" fill="${INK4}"/>` + [-50, -20, 10, 40].map((x) => `<path d="M${x} 14 v8" stroke="${INK4}" stroke-width="3"/>`).join(""); };
// QA round 1: the Lime Butterfly's pupa sits UPRIGHT against a stem, its tail on a silk pad and a silk girdle round its middle (it never
// hangs from a thread). u 0..1: the caterpillar, head up in its girdle; its skin splits and slides DOWN to the tail; a smooth green pupa
// in its place. o.empty: the split, empty case (Day 7). The stem runs from (-26, -6) down to (-22, 214).
function jHang(t, u = 0, o = {}) { const stem = `<path d="M-26 -6 Q-36 100 -22 214" stroke="${INK4}" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-26 -6 Q-36 100 -22 214" stroke="#7A8A4A" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  const girdle = `<path d="M-33 96 Q2 118 36 92" stroke="#F4F1EA" stroke-width="3.5" fill="none" stroke-linecap="round"/>`, pad = `<ellipse cx="-22" cy="190" rx="10" ry="6" fill="#F4F1EA" opacity=".9"/>`;
  let s = "";
  if (u < .35) { const k = u / .35; for (let i = 0; i < 8; i++) { const a = i / 7, x = lerp(-16, 30, Math.pow(a, .8)) - 6 * k * Math.sin(a * 3.1), y = lerp(184, 40, a); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="15" ry="14" fill="${i === 3 ? "#EDE6C8" : "#6FB24A"}" ${OL(3)}/>`; } s += `<circle cx="34" cy="34" r="3" fill="${INK4}"/>`; }
  else { const k = clamp((u - .35) / .65), e = o.empty;
    s += `<g transform="translate(-20 188) rotate(17) translate(-5 -184)"><path d="M0 26 C-34 40 -30 120 -6 170 C2 184 10 184 16 168 C34 116 30 44 0 26 Z" fill="${e ? "#B9C9A0" : "#7FBF5A"}" ${e ? `opacity=".78" ` : ""}${OL(e ? 3 : 4)}/><path d="M-9 30 l-5 -13 M9 30 l5 -13" stroke="${INK4}" stroke-width="4" stroke-linecap="round"/>`
      + (e ? `<path d="M-4 36 l8 26 l-10 28 l8 36" stroke="${INK4}" stroke-width="3" fill="none"/>` : `<path d="M-12 70 Q2 80 16 68 M-14 104 Q2 114 16 102" stroke="#4F8F3A" stroke-width="3" fill="none"/><path d="M-10 50 Q-22 90 -8 140" stroke="#CFE8A8" stroke-width="4" fill="none" opacity=".7"/>`)
      + (!e && k < 1 ? `<path d="M-30 ${n2(lerp(40, 150, k))} Q0 ${n2(lerp(20, 140, k))} 30 ${n2(lerp(40, 150, k))} L${n2(lerp(26, 12, k))} ${n2(lerp(150, 182, k))} Q0 ${n2(lerp(170, 190, k))} ${n2(lerp(-26, -8, k))} ${n2(lerp(150, 182, k))} Z" fill="#6FB24A" opacity="${n2(1 - k * .4)}" ${OL(3)}/>` : !e ? `<path d="M-6 178 q8 10 18 2" stroke="#5A6B3A" stroke-width="6" fill="none" stroke-linecap="round"/>` : "") + `</g>`; }
  return stem + pad + s + girdle; }
// the Lime Butterfly (black and yellow); open 0 (crumpled, folded) .. 1; flap adds a beat
function limeFly(t, open = 1, o = {}) { const fl = o.flap ? .25 + .75 * Math.abs(Math.sin(t * (o.flap === true ? 9 : o.flap))) : 1, sx = Math.max(.12, open * fl), wing = (sgn) => `<g transform="scale(${n2(sgn * sx)} ${n2(.55 + .45 * open)})"><path d="M4 -6 C40 -90 130 -100 150 -40 C156 -10 120 10 80 12 C120 30 110 80 70 84 C40 86 14 50 4 10 Z" fill="#1E1B22" ${OL(4)}/><path d="M30 -50 l34 -18 l8 16 l-34 16 Z M80 -52 l30 -4 l4 18 l-30 4 Z M36 -10 l44 -8 l2 14 l-44 8 Z M40 30 l28 6 l-4 16 l-26 -6 Z" fill="#F2D54B"/><circle cx="78" cy="62" r="8" fill="#D9534F"/></g>`;
  return wing(-1) + wing(1) + `<ellipse cx="0" cy="4" rx="9" ry="44" fill="#1E1B22" ${OL(3)}/><path d="M-3 -38 q-14 -24 -22 -30 M3 -38 q14 -24 22 -30" stroke="${INK4}" stroke-width="3" fill="none"/>`; }
const deadFly = (i) => `<g transform="rotate(${n2(160 + 40 * rnd(i, 3))}) scale(.5 -.4)">${limeFly(0, .7)}</g><path d="M-8 -6 v-16 M0 -8 v-18 M8 -6 v-16" stroke="${INK4}" stroke-width="2"/>`;
const deadBee = () => `<ellipse cx="0" cy="0" rx="20" ry="13" fill="#E0A12A" ${OL(3)}/><path d="M-6 -12 V12 M6 -12 V12" stroke="${INK4}" stroke-width="5"/><ellipse cx="-10" cy="-14" rx="12" ry="7" fill="#EAF4F7" opacity=".7" ${OL(2)}/><path d="M-10 -10 v-14 M0 -12 v-16 M10 -10 v-14" stroke="${INK4}" stroke-width="2"/>`;
/* ---------------- the mosquito's four stages (no faces) ---------------- */
// a wriggler (larva) hanging head-down from the surface: its breathing tube at (0, 0), the body down to about 150 * k
function wrigglerP(t, ph = 0, o = {}) { const a = 16 * Math.sin(t * (o.fast ? 9 : 4.5) + ph), b = 22 * Math.sin(t * (o.fast ? 11 : 5.5) + ph * 2); let s = `<path d="M0 0 L${n2(4 + a * .1)} 26" stroke="#3A3026" stroke-width="7" stroke-linecap="round"/>`;
  for (let i = 0; i < 8; i++) { const u = i / 7, x = a * Math.sin(u * 3 + t * 5 + ph) * u + b * u * u * .5, y = 26 + u * 110; s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${i === 6 ? 17 : i === 7 ? 13 : 10 + u * 3}" ry="9" fill="${i === 7 ? "#2B2420" : "#6B5A44"}" stroke="${INK4}" stroke-width="2.5"/>`; if (i < 6) s += `<path d="M${n2(x - 16)} ${n2(y)} h-9 M${n2(x + 16)} ${n2(y)} h9" stroke="#3A3026" stroke-width="1.6"/>`; }
  return s; }
// a pupa (a comma): a big round head end and a curled tail, two small breathing horns on top
const pupaP = (t, ph = 0) => { const w = 14 * Math.sin(t * 6 + ph); return `<g transform="rotate(${n2(w)})"><path d="M0 -40 C46 -40 56 16 20 34 C10 40 8 60 ${n2(-10 + w * .4)} 74 C-22 84 -34 70 -26 58 C-14 48 -22 36 -30 20 C-48 -14 -30 -40 0 -40 Z" fill="#5A4A38" ${OL(3.5)}/><path d="M-6 -40 l-6 -16 M10 -40 l6 -16" stroke="#2B2420" stroke-width="5" stroke-linecap="round"/><ellipse cx="6" cy="-8" rx="20" ry="16" fill="#75624A"/></g>`; };
// an adult mosquito from the side, standing (legs down to y 0, the body about 150 up); wings beat with o.buzz
function mosquitoP(t, o = {}) { const bz = o.buzz ? Math.sin(t * 70) : 0;
  let s = [[-70, -90, -110, 0], [-30, -90, -50, 0], [10, -92, 30, 0], [40, -96, 100, 0], [-50, -100, -150, -30], [20, -104, 150, -40]].map(([a, b, c, d]) => `<path d="M${a} -150 L${(a + c) / 2 - 10} ${b - 80} L${c} ${d}" stroke="#2B2420" stroke-width="4" fill="none" stroke-linejoin="round"/>`).join("");
  s += `<g transform="translate(-10 -190) rotate(${n2(-22 + bz * 14)})"><ellipse cx="-60" cy="0" rx="100" ry="24" fill="#DCEAF2" opacity=".55" stroke="${INK4}" stroke-width="2.5"/></g>`;
  s += `<path d="M-150 -120 Q-60 -176 10 -160 Q-40 -130 -150 -120 Z" fill="#3A3026" ${OL(3.5)}/>` + [-110, -84, -58, -32].map((x) => `<path d="M${x} -128 l10 -22" stroke="#EDE6C8" stroke-width="4"/>`).join("")
    + `<ellipse cx="30" cy="-164" rx="40" ry="30" fill="#2B2420" ${OL(3.5)}/><path d="M14 -176 q14 -8 30 0" stroke="#EDE6C8" stroke-width="4" fill="none"/><circle cx="84" cy="-170" r="20" fill="#2B2420" ${OL(3.5)}/><path d="M100 -164 L176 -120" stroke="#2B2420" stroke-width="5" stroke-linecap="round"/><path d="M96 -184 q30 -30 60 -24 M98 -180 q34 -18 56 -6" stroke="#2B2420" stroke-width="2.5" fill="none"/>`;
  return s; }
const eggsRow = (n = 14, seed = 1) => { let s = ""; for (let i = 0; i < n; i++) s += `<ellipse cx="${n2(i * 13 + 4 * rnd(i, seed))}" cy="${n2(6 * rnd(i, seed + 1))}" rx="4.5" ry="10" fill="#1A1614" transform="rotate(${n2(-20 + 40 * rnd(i, seed + 2))} ${i * 13} 0)"/>`; return s; };
// a guppy (no face beyond an eye dot): faces +x, about 300 long; the tail flashes orange
function guppyP(t, ph = 0, o = {}) { const w = Math.sin(t * 7 + ph); return `<path d="M-120 0 Q${n2(-200 + 10 * w)} ${n2(-80 + 30 * w)} ${n2(-250 + 20 * w)} ${n2(-50 + 40 * w)} Q${n2(-210 + 10 * w)} 0 ${n2(-250 + 20 * w)} ${n2(60 + 40 * w)} Q${n2(-190 + 10 * w)} ${n2(70 + 20 * w)} -120 0 Z" fill="#F08A2E" ${OL(4)}/><path d="M-200 -20 l-30 ${n2(-10 + 20 * w)} M-200 10 l-34 ${n2(14 + 20 * w)}" stroke="#2B2147" stroke-width="3" opacity=".5"/>`
    + `<path d="M150 0 Q90 -62 -20 -46 Q-100 -34 -130 0 Q-100 34 -20 46 Q90 62 150 0 Z" fill="${o.col || "#9FB8B0"}" ${OL(4)}/><path d="M-20 -46 Q10 -90 60 -52 Z" fill="#E6B03A" ${OL(3)}/><path d="M60 20 q-30 30 -50 10" stroke="${INK4}" stroke-width="3" fill="#C9D8D2"/><circle cx="108" cy="-10" r="10" fill="#fff" ${OL(3)}/><circle cx="110" cy="-10" r="5" fill="${INK4}"/><path d="M150 0 q-16 ${o.gulp ? 14 : 4} -30 0" stroke="${INK4}" stroke-width="3" fill="none"/>`; }
const snailShell = (k = 1) => `<path d="M-120 0 Q-130 -150 0 -160 Q130 -150 124 -20 Q120 0 90 0 Z" fill="#A9825A" ${OL(6)}/><path d="M0 -40 q-50 -10 -40 -60 q20 -50 70 -30 q40 24 20 70 q-30 44 -90 20" stroke="#6B4A2A" stroke-width="8" fill="none"/>`;
/* ---------------- the life-cycle loops (arrows, no numbers) ---------------- */
function cycleLoop(t, t0, kind, o = {}) { const R = 250, N = ["EGG", "LARVA", "PUPA", "ADULT"], sub = kind === "butterfly" ? ["", "(CATERPILLAR)", "", ""] : ["", "(WRIGGLER)", "", ""], marks = o.marks || [t0, t0, t0, t0];
  const pic = (i) => kind === "butterfly" ? [`<g transform="translate(0 10)">${limeLeaf(-50, 20, 110, -10)}<circle cx="6" cy="6" r="11" fill="#F4E9A8" ${OL(3)}/></g>`, TF(0, 0, .95, caterpillar(t)), TF(0, -80, .9, jHang(t, 1)), TF(0, 0, .62, limeFly(t, 1))][i]
    : [`<path d="M-80 24 H80" stroke="#7FA6B8" stroke-width="6"/>${TF(-40, 6, 1.2, eggsRow(7, 3))}`, TF(0, -70, .9, `<path d="M-70 0 H70" stroke="#7FA6B8" stroke-width="6"/>` + wrigglerP(t, 1)), TF(0, 0, .95, `<path d="M-70 -62 H70" stroke="#7FA6B8" stroke-width="6"/>` + pupaP(t, 2)), TF(0, 70, .5, mosquitoP(t))][i];
  let s = "";
  for (let i = 0; i < 4; i++) { const a0 = -90 + i * 90 + 30, a1 = -90 + (i + 1) * 90 - 30, p = (a) => [R * Math.cos(a * Math.PI / 180), R * Math.sin(a * Math.PI / 180)], A = p(a0), B = p(a1), red = o.red !== undefined && i === 3 && t >= o.red, col = red ? "#E1251B" : "#F0E6D2", k = clamp((t - (marks[i] || t0) - .1) / .4);
    if (k > 0) { const B2 = p(lerp(a0, a1, k)), tip = p(lerp(a0, a1, k) + 1); s += `<path d="M${n2(A[0])} ${n2(A[1])} A${R} ${R} 0 0 1 ${n2(B2[0])} ${n2(B2[1])}" stroke="${INK4}" stroke-width="${red ? 26 : 20}" fill="none" stroke-linecap="round"/><path d="M${n2(A[0])} ${n2(A[1])} A${R} ${R} 0 0 1 ${n2(B2[0])} ${n2(B2[1])}" stroke="${col}" stroke-width="${red ? 16 : 10}" fill="none" stroke-linecap="round"/>`
        + (k >= 1 ? `<path d="M0 -26 L30 0 L0 26 Z" fill="${col}" ${OL(5)} transform="translate(${n2(B[0])} ${n2(B[1])}) rotate(${a1 + 90})"/>` : ""); } }
  for (let i = 0; i < 4; i++) { const a = (-90 + i * 90) * Math.PI / 180, x = R * Math.cos(a), y = R * Math.sin(a), k = spring(t, (marks[i] || t0) - .15, .4); if (k <= 0) continue;
    s += TF(x, y, k, `<circle r="108" fill="#FFF8EA" ${OL(8)}/><clipPath id="cl${kind}${i}"><circle r="100"/></clipPath><g clip-path="url(#cl${kind}${i})">${pic(i)}</g>`) + `<g data-lab="1">${TF(x + (i === 1 ? 150 : i === 3 ? -150 : 0), y + (i === 0 ? -138 : i === 2 ? 158 : (i === 1 ? -84 : -84)), k, tpill(0, 0, N[i], 40, INK4, "#fff", { w: 700 }) + (sub[i] ? TF(0, 54, 1, tpill(0, 0, sub[i], 28, "#FFF8EA", INK4, { w: 600 })) : ""))}</g>`; }
  return s; }
/* ---------------- cards: the day clock, a word card, the small clock pill ---------------- */
// the day clock: DAY n · n DAYS LEFT · n SICK (ticks: the counters flip in at t0)
function dayCard6(t, t0, day, left, sick, o = {}) { const k = spring(t, t0, .45), fl = (i) => clamp((t - t0 - .25 - i * .22) / .18);
  const cell = (x, w, big, small, col, i) => `<g transform="translate(${x} 0) scale(1 ${n2(Math.max(.05, fl(i)))})"><rect x="${-w / 2}" y="-130" width="${w}" height="260" rx="22" fill="#12161F" ${OL(8)}/><path d="M${-w / 2} 0 H${w / 2}" stroke="#000" stroke-width="5"/><g data-lab="1">${T(0, 28, big, 128, col, { ls: 2 })}${T(0, 104, small, 34, "#C9D3DC", { ls: 3 })}</g></g>`;
  return TF(960, 520, k, (o.head ? `<g data-lab="1">${T(0, -230, o.head, 60, "#F0E6D2", { ls: 6 })}</g>` : "") + cell(left || sick ? -520 : 0, left || sick ? 440 : 560, day, o.time || "AFTER THE FLOODS", "#F0E6D2", 0) + (left ? cell(0, 520, left, +left === 1 ? "DAY LEFT" : "DAYS LEFT", "#FFB52E", 1) : "") + (sick ? cell(520, 440, sick, "SICK", "#FF6B5E", 2) : "")); }
// QA round 2: every box is sized from the text's measured width INCLUDING its letter-spacing (twl), plus padding
const twl = (s, z, ls = 1, w = 700) => tw(s, z, w, "Fredoka", ls);
const dayPill = (t, txt, sick) => DHUD(`<g data-lab="1" transform="translate(1884 44)"><rect x="${n2(-twl(txt, 30) - (sick ? twl(sick, 30) + 92 : 48))}" y="-26" width="${n2(twl(txt, 30) + (sick ? twl(sick, 30) + 92 : 48))}" height="52" rx="12" fill="#12161F" stroke="#F0E6D2" stroke-width="3" opacity=".92"/>${sick ? T(-22, 11, sick, 30, "#FF6B5E", { a: "end", ls: 1 }) + T(-twl(sick, 30) - 44, 11, "·", 30, "#C9D3DC", { a: "end" }) : ""}${T(sick ? -twl(sick, 30) - 64 : -22, 11, txt, 30, "#FFB52E", { a: "end", ls: 1 })}</g>`);
const wordCard6 = (t, t0, lines, o = {}) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(o.x || 960, o.y || 540, spring(t, t0, .45) * (o.k || 1), (() => { const z = o.size || 76, w = Math.max(...lines.map((l) => tw(l, z, 700))) + 150, h = lines.length * z * 1.25 + 90; return `<g filter="url(#drop)"><rect x="${n2(-w / 2)}" y="${n2(-h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="26" fill="#12161F" stroke="#F0E6D2" stroke-width="7"/></g>` + lines.map((l, i) => T(0, -h / 2 + 45 + z * .82 + i * z * 1.25, l, z, i === lines.length - 1 && lines.length > 1 ? (o.c2 || "#FFB52E") : "#F0E6D2", { ls: 2 })).join(""); })())}</g>`;
// Pip's map of the centre: red dots (n of them from the list) and ticks (o.ticks of them), a fish by the pond (o.fish)
function mapP(t, o = {}) { const D = [[-250, -120], [-120, -170], [40, -150], [190, -110], [260, 10], [200, 130], [60, 170], [-100, 160], [-240, 90], [-300, -10], [-30, -60], [110, 40], [-170, 0], [150, -30], [0, 110]], nd = o.dots === undefined ? 15 : o.dots, nt = o.ticks || 0;
  let s = `<g transform="rotate(-3)"><rect x="-390" y="-270" width="780" height="540" rx="10" fill="#EFE6CC" ${OL(8)}/><path d="M-390 -90 H390 M-130 -270 V270 M130 -270 V270" stroke="#D9CDA8" stroke-width="3"/><rect x="-130" y="-70" width="250" height="150" rx="8" fill="#C9B88A" ${OL(5)}/><g data-lab="1">${T(-5, 14, "HALL", 40, "#5A4630", { ls: 3 })}</g><rect x="150" y="-240" width="200" height="110" rx="8" fill="#B9D0A0" ${OL(4)}/><ellipse cx="-280" cy="200" rx="84" ry="46" fill="#8FB4C4" ${OL(4)}/><path d="M-390 250 Q-200 180 20 240 Q200 280 390 220" stroke="#8FB4C4" stroke-width="16" fill="none" opacity=".7"/>`;
  for (let i = 0; i < 15; i++) { const [x, y] = D[i], on = i < nd ? spring(t, (o.t0 || -9) + i * .09, .3) : 0, tk = i < nt; if (on > 0 && !tk) s += `<circle cx="${x}" cy="${y}" r="${n2(15 * on)}" fill="#E1251B" ${OL(4)}/>`; if (tk) s += `<g transform="translate(${x} ${y})"><circle r="17" fill="#fff" ${OL(4)}/><path d="M-9 0 L-2 8 L10 -8" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  if (o.fish !== undefined && t >= o.fish) s += TF(-280, 200, .22 * spring(t, o.fish, .4), guppyP(0));
  if (o.count) s += `<g data-lab="1"><rect x="150" y="130" width="220" height="110" rx="12" fill="#12161F" ${OL(5)}/>${T(260, 206, o.count, 72, "#FFB52E")}</g>`;
  return s + `</g>`; }
// the broken door Pip chalks on: lines of text (chalk)
const doorBoard = (t, t0, lines, o = {}) => `<g transform="rotate(${o.rot === undefined ? -2 : o.rot})"><rect x="-470" y="-300" width="940" height="600" rx="8" fill="#4B3A2E" ${OL(9)}/><rect x="-430" y="-260" width="860" height="520" rx="6" fill="#3A2C22" stroke="#2A2018" stroke-width="5"/><path d="M-470 -300 l90 60 l-40 80 l70 40 M470 300 l-110 -50 l30 -70" stroke="#2A2018" stroke-width="7" fill="none"/><circle cx="396" cy="20" r="20" fill="#B9A15A" ${OL(5)}/><g data-lab="1">`
  + lines.map((l, i) => { const ti = Array.isArray(t0) ? t0[i] : t0 + i * .5; return t < ti ? "" : OP(ramp(t, ti, .25), T(0, -((lines.length - 1) * (o.gap || 92)) / 2 + i * (o.gap || 92) + 24, l, o.size || 70, i % 2 && o.alt ? "#FFD98A" : "#F3EFE2", { ls: 3, x: `stroke="#F3EFE2" stroke-width="1" opacity=".95"` })); }).join("") + `</g></g>`;
/* ---------------- GLITCH's screen things, the injuries on the buddies ---------------- */
// drawn in GLITCH's own picture space (g3's o.held: 500 x 600, the screen at 144..356 x 218..370): the small UPGRADE 2 icon (mode 1 lit,
// 2 pulsing, 3 CANNOT CANCEL), the crack, the bolt
const gIcon = (t, mode = 1) => `<g transform="translate(330 352) G3NOFLIP"><rect x="-22" y="-14" width="44" height="28" rx="6" fill="${mode === 2 ? (Math.sin(t * 8) > 0 ? "#FF6B5E" : "#FFD23A") : "#FFD23A"}" stroke="#203047" stroke-width="3"/><text x="0" y="7" font-family="Fredoka" font-weight="700" font-size="17" text-anchor="middle" fill="#203047">UP2</text></g>`;
const gCrack = () => `<path d="M160 236 L214 276 L200 306 L262 330 L250 362 M214 276 L250 262 M262 330 L310 318" stroke="#0B1A1F" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M160 236 L214 276 L200 306 L262 330 L250 362 M214 276 L250 262 M262 330 L310 318" stroke="#E8FFF9" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`;
const gBolt = () => `<path d="M204 218 H296 A60 60 0 0 1 356 278 V310 A60 60 0 0 1 296 370 H204 A60 60 0 0 1 144 310 V278 A60 60 0 0 1 204 218 Z" fill="#14363F"/><g transform="translate(250 294) scale(.82)">${bolt()}</g>`;
// GLITCH's whole screen as a full-frame close-up (text lines, an optional bolt, the crack)
function gScreenBig(t, lines, o = {}) { const fl = o.bolt ? 1 : 0;
  return `<rect width="1920" height="1080" fill="#0B1A1F"/><rect x="150" y="110" width="1620" height="860" rx="150" fill="#14363F" stroke="#F6FAFC" stroke-width="34"/><rect x="150" y="110" width="1620" height="860" rx="150" fill="none" stroke="#203047" stroke-width="10"/>`
    + [...Array(14)].map((_, i) => `<path d="M190 ${170 + i * 58} H1730" stroke="#1F5560" stroke-width="3" opacity=".6"/>`).join("")
    + (fl ? TF(960, 540, 4.2, bolt()) : `<g data-lab="1">` + lines.map((L, i) => { const [txt, col, size, ti, strike] = L; if (ti !== undefined && t < ti) return ""; const y = 540 - (lines.length - 1) * (o.gap || 110) / 2 + i * (o.gap || 110) + 24, w = tw(txt, size || 64, 700); return T(960, y, txt, size || 64, col || "#B8FFF0", { ls: 2 }) + (strike !== undefined && t >= strike ? `<path d="M${n2(960 - w / 2 - 20)} ${y - 22} H${n2(960 - w / 2 - 20 + (w + 40) * clamp((t - strike) / .35))}" stroke="#FF6B5E" stroke-width="10" stroke-linecap="round"/>` : ""); }).join("") + `</g>`)
    + (o.crack ? `<path d="M330 150 L620 420 L540 560 L930 700 L860 930 M620 420 L860 340 M930 700 L1260 640" stroke="#0B1A1F" stroke-width="20" fill="none" stroke-linejoin="round"/><path d="M330 150 L620 420 L540 560 L930 700 L860 930 M620 420 L860 340 M930 700 L1260 640" stroke="#E8FFF9" stroke-width="6" fill="none" stroke-linejoin="round"/>` : ""); }
// rain (slanted streaks), a lightning wash (one soft flash at t0, never a strobe), night
const rainFX = (t, n = 70, op = .5) => { let s = ""; for (let i = 0; i < n; i++) { const sp = 1500 + 700 * rnd(i, 1), x = rnd(i, 2) * 2300 - 200, y = ((rnd(i, 3) * 1300 + t * sp) % 1300) - 110; s += `<path d="M${n2(x - (y + 110) * .18)} ${n2(y)} l-14 76" stroke="#DCEAF2" stroke-width="${i % 5 ? 2.5 : 4}" opacity="${n2(op * (.4 + .6 * rnd(i, 4)))}" stroke-linecap="round"/>`; } return s; };
const flashFX = (t, t0, op = .5) => { const u = t - t0; return u < 0 || u > .9 ? "" : `<rect width="1920" height="1080" fill="#E8F1FF" opacity="${n2(op * Math.exp(-u * 5) * (u < .06 ? u / .06 : 1))}"/>`; };
const nightFX = (op = .5, col = "#0B1024") => `<rect width="1920" height="1080" fill="${col}" opacity="${op}"/>`;
const blueLight = (t, op = .22) => `<rect width="1920" height="1080" fill="#2F6BFF" opacity="${n2(op * (.5 + .5 * Math.sin(t * 5)))}"/>`;
// a soft torch beam on a dark frame: everything outside the beam (cx, cy, r) is dark
const torchFX = (cx, cy, r, op = .88) => `<defs><radialGradient id="tch${Math.round(cx)}" gradientUnits="userSpaceOnUse" cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}"><stop offset="0" stop-color="#05070D" stop-opacity="0"/><stop offset=".62" stop-color="#05070D" stop-opacity=".1"/><stop offset="1" stop-color="#05070D" stop-opacity="${op}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#tch${Math.round(cx)})"/>`;
// the small print (a safety line): a box at the bottom right, wrapped to two or three lines
const smallPrint6 = (txt) => { const L = wrap(txt, 27, 900, 600), w = Math.max(...L.map((l) => tw(l, 27, 600))) + 44, h = L.length * 34 + 22; return DHUD(`<g data-lab="1" transform="translate(${n2(1890 - w)} ${n2(1062 - h)})"><rect width="${n2(w)}" height="${h}" rx="14" fill="#FFF8EA" stroke="${INK4}" stroke-width="3" opacity=".95"/>${L.map((l, i) => T(22, 36 + i * 34, l, 27, INK4, { a: "start", w: 600 })).join("")}</g>`); };
