// e7art.js: TheOneApp, ADVENTURE S1 EP7 "Whiteout on Kinabalu" (the 2D build): THE PEOPLE (code STAND-INS: every frame with one carries
// the corner tag, advbase.js siTag), the pill and weather helpers, GLITCH's screen things. The people engine is EP6's e6art.js (joined
// two-bone arms with real hands, side-view lying heads) plus: the Gadget Seller (face always in shadow), headlamps, a cut temple, the
// strapped ankle, the poncho and the coat hem.
P.guide = "#F2C36B"; P.ayu = "#F59BB2"; P.siti = "#C7B8F5"; P.lee = "#9DB4E8"; P.climber = "#A9D58B"; P.fog = "#C9D94A"; P.glitch = P.glitch || "#9FE9D8";
const BLOOD = "#B3202A", MUD = "#6B5642", MUD2 = "#8A7358", MUDD = "#4A3B2C";
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const SI = (name) => { (window._SI = window._SI || {})[name] = 1; };
// a thick limb: ink under, colour over (two points and a bend)
const limb = (a, b, w, col, bend = 0) => { const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * bend, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend, d = `M${n2(a[0])} ${n2(a[1])} Q${n2(mx)} ${n2(my)} ${n2(b[0])} ${n2(b[1])}`;
  return `<path d="${d}" stroke="${INK4}" stroke-width="${w + 9}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
// a crepe bandage wound round an ankle and under the foot (0, 0 = the ankle): overlapping turns, a figure of eight, the loose end pinned
const bandageP = () => `<path d="M-23 -36 Q0 -42 23 -36 Q27 -14 25 2 Q34 8 34 20 Q4 28 -26 20 Q-28 6 -25 -4 Q-27 -22 -23 -36 Z" fill="#E9DCC0" ${OL(4)}/>`
  + `<path d="M-23 -28 Q0 -22 24 -31 M-25 -18 Q0 -12 25 -21 M-25 -8 Q0 -2 25 -11 M-24 0 Q4 10 30 20 M24 -2 Q2 10 -25 17 M-10 23 Q4 14 14 4" stroke="#A8946C" stroke-width="3.4" fill="none" stroke-linecap="round"/>`
  + `<path d="M-23 -33 Q0 -27 23 -35 M-24 -13 Q0 -7 24 -16" stroke="#FBF3DF" stroke-width="3" fill="none"/><path d="M8 -24 h13 M9 -20 h11" stroke="#8A949C" stroke-width="3" stroke-linecap="round"/>`;
// a stand-in's head, centred on (0, 0) (about 100 wide, 120 tall), with its face box for the checks
function head6(t, o = {}) { const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), hc = o.hair || "#2A2430", ph = o.ph || 0;
  const m = o.who ? mouthOf(o.who, t) : 0, talk = o.who && speaking(o.who, t) && speaking(o.who, t).who === o.who, bl = ((t + ph * 1.3 + 1.1) % 3.7) < .13 || o.shut;
  let h = "";
  if (o.seller) { // Dr Shortcut undercover: a wide hat, the whole face in black shadow; no features, ever
    h += `<ellipse cx="0" cy="-4" rx="52" ry="54" fill="#0C0F13" ${OL(5)}/><path d="M-44 6 Q0 62 44 6 Q30 44 0 48 Q-30 44 -44 6 Z" fill="#141A20"/>`
      + `<path d="M-132 -22 Q-70 -52 0 -52 Q70 -52 132 -22 Q70 -2 0 -6 Q-70 -2 -132 -22 Z" fill="#4A4232" ${OL(6)}/><path d="M-58 -44 Q-54 -104 0 -106 Q54 -104 58 -44 Q0 -58 -58 -44 Z" fill="#564C39" ${OL(6)}/><path d="M-57 -52 Q0 -66 57 -52" stroke="#2A251B" stroke-width="12" fill="none"/>`; }
  else if (o.hood) { // the Fog Man: hood, goggles, respirator: no face at all
    h += `<path d="M-66 14 Q-78 -70 0 -84 Q78 -70 66 14 Q40 44 0 46 Q-40 44 -66 14 Z" fill="#26332B" ${OL(6)}/><path d="M-46 4 Q-52 -54 0 -62 Q52 -54 46 4 Q28 30 0 32 Q-28 30 -46 4 Z" fill="#141A17"/>`
      + `<rect x="-42" y="-38" width="84" height="34" rx="16" fill="#1F2B33" ${OL(5)}/><rect x="-36" y="-33" width="32" height="24" rx="10" fill="#3D5563"/><rect x="4" y="-33" width="32" height="24" rx="10" fill="#3D5563"/><path d="M-30 -27 l10 -3 M10 -27 l10 -3" stroke="#BFE6FF" stroke-width="4" stroke-linecap="round" opacity=".8"/>`
      + `<path d="M-24 0 H24 L18 30 H-18 Z" fill="#8A949C" ${OL(5)}/><circle cx="-34" cy="16" r="14" fill="#5A636B" ${OL(4)}/><circle cx="34" cy="16" r="14" fill="#5A636B" ${OL(4)}/>` + (talk ? `<path d="M-8 ${14 - m * 2} H8 M-8 ${20 + m * 2} H8" stroke="${INK4}" stroke-width="3"/>` : `<path d="M-8 14 H8 M-8 20 H8" stroke="${INK4}" stroke-width="3"/>`); }
  else { const ey = -18, mood = o.mood || "calm", old = o.old;
    const hairBack = o.hairS === "long" ? `<path d="M-56 -30 Q-68 26 -52 60 L-30 54 Q-44 34 -40 6 L40 6 Q44 34 30 54 L52 60 Q68 26 56 -30 Z" fill="${hc}" ${OL(5)}/>` : o.hairS === "bun" ? `<circle cx="0" cy="-74" r="24" fill="${hc}" ${OL(5)}/>` : o.hairS === "tail" ? `<path d="M40 -40 Q84 -30 70 30 Q58 10 46 -10 Z" fill="${hc}" ${OL(5)}/>` : "";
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
    if (o.woman && !bl && mood !== "pain") h += `<path d="M-25 ${ey - 5} l-8 -5 M25 ${ey - 5} l8 -5" stroke="${INK4}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (talk && m > 0) h += `<ellipse cx="0" cy="${my}" rx="${n2(9 + Math.min(m, 2) * 1.6)}" ry="${n2(2 + Math.min(m, 2) * 2.4)}" fill="#6B2B30" ${OL(3)}/>` + (o.gums ? `<path d="M-8 ${my - 2} h16" stroke="${BLOOD}" stroke-width="4"/>` : "");
    else if (o.grin) h += `<path d="M-16 ${my - 4} Q0 ${my + 12} 16 ${my - 4} Z" fill="#fff" ${OL(4)}/>` + (o.gums ? `<path d="M-13 ${my - 3} H13" stroke="${BLOOD}" stroke-width="5"/>` : "");
    else if (o.smile) h += `<path d="M-15 ${my - 2} Q0 ${my + 9} 15 ${my - 2}" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    else h += `<path d="M-13 ${my} Q0 ${my + (mood === "calm" ? 3 : mood === "stern" ? 0 : -5)} 13 ${my}" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.beard) h += `<path d="M-47 2 Q-46 36 0 46 Q46 36 47 2 Q34 26 14 28 Q0 22 -14 28 Q-34 26 -47 2 Z" fill="${hc}" opacity=".6"/><path d="M-15 17 Q0 9 15 17" stroke="${hc}" stroke-width="6" fill="none" stroke-linecap="round"/>`;   // QA round 1: a man (stubble and a moustache)
    if (o.nose) { const k = clamp(o.nose); h += `<path d="M3 6 Q9 ${6 + 10 * k} 6 ${6 + 24 * k}" stroke="${INK4}" stroke-width="11" fill="none" stroke-linecap="round" opacity=".55"/><path d="M3 6 Q9 ${6 + 10 * k} 6 ${6 + 24 * k}" stroke="${BLOOD}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
    if (o.lipBlood) h += `<path d="M12 ${my} q5 6 4 ${14 * clamp(o.lipBlood)}" stroke="${BLOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.tube) h += `<path d="M-50 -2 Q-20 10 -4 6 M50 -2 Q20 10 4 6" stroke="#BFE6FF" stroke-width="4" fill="none"/><path d="M-4 6 v6 M4 6 v6" stroke="#BFE6FF" stroke-width="4"/>`;
    if (o.bandage) h += `<path d="M-52 -40 Q0 -56 52 -40 L52 -24 Q0 -40 -52 -24 Z" fill="#F4F1EA" ${OL(4)}/><path d="M-40 -42 l8 18 M-10 -47 l4 18 M24 -46 l-2 18" stroke="#C9C3B5" stroke-width="3"/><ellipse cx="${o.bandage === 2 ? -26 : 28}" cy="-36" rx="10" ry="7" fill="${BLOOD}" opacity=".8"/>`;
    if (o.helmet) h += `<path d="M-58 -34 Q-56 -92 0 -92 Q56 -92 58 -34 Z" fill="#F2F4F7" ${OL(6)}/><rect x="-68" y="-40" width="136" height="14" rx="7" fill="#F2F4F7" ${OL(5)}/><rect x="-8" y="-90" width="16" height="52" rx="6" fill="#D5DAE0"/>`;
    if (o.capm) h += `<path d="M-54 -40 Q-52 -80 0 -80 Q52 -80 54 -40 Z" fill="${o.capm}" ${OL(5)}/><path d="M-54 -40 H70 Q72 -30 54 -30 H-54 Z" fill="${o.capm}" ${OL(5)}/>`;
    if (o.blueLip) h += `<ellipse cx="0" cy="${my + 1}" rx="17" ry="8" fill="#7E8AAE" opacity=".85"/><path d="M-12 ${my + 1} H12" stroke="#3A4266" stroke-width="3"/>`;
    if (o.temple) h += `<path d="M26 -46 l20 12" stroke="${BLOOD}" stroke-width="7" stroke-linecap="round"/><path d="M42 -36 q5 10 2 22" stroke="${BLOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.beanie) h += `<path d="M-55 -32 Q-58 -90 0 -90 Q58 -90 55 -32 Q0 -52 -55 -32 Z" fill="${o.beanie}" ${OL(5)}/><path d="M-55 -34 Q0 -56 55 -34" stroke="#000" stroke-opacity=".25" stroke-width="10" fill="none"/>`;
    if (o.lamp !== undefined) h += `<path d="M-54 -40 Q0 -58 54 -40" stroke="#1F2228" stroke-width="11" fill="none"/><rect x="-18" y="-66" width="36" height="26" rx="8" fill="#3A3F45" ${OL(4)}/><circle cx="0" cy="-53" r="8" fill="${o.lamp ? "#FFF3B0" : "#4A5058"}"/>` + (o.lamp ? `<circle cx="0" cy="-53" r="26" fill="#FFF3B0" opacity=".28" filter="url(#b4)"/>` : "");
    if (o.mask) h += `<path d="M-40 2 Q0 -8 40 2 L34 34 Q0 46 -34 34 Z" fill="#DCEAF2" ${OL(4)}/><path d="M-40 6 L-50 -6 M40 6 L50 -6" stroke="#fff" stroke-width="3"/>`; }
  return `<g data-qaface="${o.name || "the climbers"}">${h}<rect data-face="${o.who || o.fid || "evacuee"}" x="-50" y="-66" width="100" height="108" fill="none" stroke="none"/></g>`; }
/* ================================================================ THE PEOPLE (stand-ins) ================================================================
   person(t, o): feet at (0, 0), about 440 tall, facing the camera (o.flip mirrors). o.name = the stand-in's name for the corner tag.
   o.who = the speaker id (mouth on the voice). o.pose stand / kneel / sit. o.aL, o.aR = the hands' targets. o.mood calm / worry / stern /
   pain / ill. Extras: o.bandage (head), o.helmet, o.hood (the Fog Man: hood, goggles and respirator, no face), o.vest (hi-vis), o.band
   (the Medic's armband), o.lanyard, o.nose (a line of blood, 0..1), o.gums, o.flush, o.grey (skin gone grey), o.tube (oxygen). */
function person(t, o = {}) { SI(o.name || "the climbers");
  const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), sh = o.shirt || "#5B7C99", pa = o.pants || "#3B4658", hc = o.hair || "#2A2430", ph = o.ph || 0;
  const pose = o.pose || "stand", bob = o.still ? 0 : 1.6 * Math.sin(t * 1.7 + ph), hipY = pose === "kneel" ? -128 : pose === "bedsit" ? -141 : pose === "sit" ? -150 : -212, shY = hipY - 150 + bob + (o.slump ? 14 : 0), hy = shY - 56, lean = o.lean || 0;
  const m = o.who ? mouthOf(o.who, t) : 0, talk = o.who && speaking(o.who, t) && speaking(o.who, t).who === o.who, bl = ((t + ph * 1.3 + 1.1) % 3.7) < .13 || o.shut;
  let s = `<ellipse cx="0" cy="2" rx="${pose === "stand" ? 92 : 120}" ry="14" fill="#120E1C" opacity=".28"/>`;
  // the pelvis: one block of trousers under the shirt hem that every thigh starts from (QA round 3: the body reads as one body)
  s += `<ellipse cx="${n2(lean * .5)}" cy="${hipY + 8}" rx="${pose === "stand" ? 46 : 54}" ry="26" fill="${pa}" ${OL(5)}/>`;
  // legs
  if (o.noLegs) s = "";
  else if (pose === "stand" && o.walk) { const w = Math.sin(t * 8 * o.walk + ph), fx = 34 * w, l1 = 12 * Math.max(0, Math.cos(t * 8 * o.walk + ph)), l2 = 12 * Math.max(0, -Math.cos(t * 8 * o.walk + ph));   // a simple walk: the feet swing and lift in turn
    s += limb([-22, hipY], [-22 + fx, -12 - l1], 40, pa) + `<path d="M${n2(-50 + fx)} ${n2(-l1)} q0 -22 30 -22 h14 v22 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>` + limb([22, hipY], [22 - fx, -12 - l2], 40, pa) + `<path d="M${n2(6 - fx)} ${n2(-l2)} v-22 h14 q30 0 30 22 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`; }
  else if (pose === "stand" && o.foot) s += limb([-26, hipY], [-30, -12], 40, pa) + limb([26, hipY], [66, hipY + 104 - o.foot * .4], 40, pa) + limb([66, hipY + 104 - o.foot * .4], [44, -12 - o.foot], 38, pa) + `<path d="M-58 0 q0 -22 30 -22 h14 v22 Z M28 ${-o.foot} v-22 h14 q30 0 30 22 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`;
  else if (pose === "stand") s += limb([-26, hipY], [-30, -12], 40, pa) + limb([26, hipY], [30, -12], 40, pa) + `<path d="M-58 0 q0 -22 30 -22 h14 v22 Z M14 0 v-22 h14 q30 0 30 22 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`;
  else if (pose === "kneel") { const leg = (pts, w) => { const d = "M" + pts.map((q) => `${n2(q[0])} ${n2(q[1])}`).join(" L"); return `<path d="${d}" stroke="${INK4}" stroke-width="${w + 9}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${pa}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };   /* QA round 5: each leg is ONE joined path from the hip (no seam, no loose block); the back leg's knee on the floor, the front foot flat */
    s += leg([[-22, hipY + 4], [-44, -24], [-122, -20]], 40) + `<path d="M-130 -2 h-6 q-8 0 -8 -14 v-14 h14 Z" fill="${o.shoe || "#2A2430"}" ${OL(4)}/>` + leg([[22, hipY + 4], [92, -96], [90, -16]], 40) + `<path d="M64 0 v-20 h18 q30 0 30 20 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`; }
  else if (pose === "bedsit") s += limb([-22, hipY], [124, hipY + 4], 44, pa) + limb([24, hipY], [150, hipY + 12], 44, pa) + limb([124, hipY + 4], [128, -14], 38, pa) + limb([150, hipY + 12], [160, -14], 38, pa) + `<path d="M104 0 v-20 h16 q28 0 28 20 Z M138 0 v-20 h16 q28 0 28 20 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`;
  else s += limb([-26, hipY], [70, hipY + 6], 42, pa) + limb([26, hipY], [112, hipY + 12], 42, pa) + limb([70, hipY + 6], [74, -12], 38, pa) + limb([112, hipY + 12], [118, -12], 38, pa) + `<path d="M56 0 v-20 h16 q28 0 28 20 Z M100 0 v-20 h16 q28 0 28 20 Z" fill="${o.shoe || "#2A2430"}" ${OL(5)}/>`;
  /* QA round 6 (18 Dec, the teacher's clue): o.labcoat = the long hem of a WHITE LAB COAT hangs below the dark disguise coat, down to mid-shin
     (two white front panels with a dark outline, a split down the middle, a button, a pocket; the dark hoodie hem ends well above it), swaying a little. */
  if (o.labcoat && pose === "stand") { const sw = 7 * Math.sin(t * 1.9 + ph) + (o.walk ? 9 * Math.sin(t * 8 * o.walk + ph) : 0), sw2 = 6 * Math.sin(t * 2.3 + ph + 1.4), y0 = hipY - 16, hemY = -54, dk = o.dkcoat || "#26332B", W = "#F7F8F4";
    s += `<path d="M${-60 + lean * .5} ${y0} L${-5 + lean * .5} ${y0} L${-3 + sw * .5} ${hemY - 6} L${-8 + sw} ${hemY + 4} L${-74 + sw2} ${hemY + 8} Q${-66} ${hipY + 60} ${-60 + lean * .5} ${y0} Z" fill="${W}" ${OL(5)}/>`
      + `<path d="M${60 + lean * .5} ${y0} L${5 + lean * .5} ${y0} L${3 + sw * .5} ${hemY - 12} L${10 + sw} ${hemY - 2} L${76 + sw2} ${hemY + 2} Q${68} ${hipY + 60} ${60 + lean * .5} ${y0} Z" fill="${W}" ${OL(5)}/>`
      + `<rect x="${-52 + lean * .4}" y="${hipY + 92}" width="34" height="30" rx="4" fill="none" stroke="#B9BDB4" stroke-width="4"/><circle cx="${-14 + lean * .4}" cy="${hipY + 74}" r="6" fill="#DDE0D8" ${OL(3)}/>`
      + `<path d="M${-66 + lean * .5} ${hipY + 4} Q${lean * .5} ${hipY + 70} ${66 + lean * .5} ${hipY + 4} L${60 + lean * .5} ${hipY + 56} Q${lean * .5} ${hipY + 84} ${-60 + lean * .5} ${hipY + 56} Z" fill="${dk}" ${OL(5)}/>`; }
  if (o.strap) { const [ax, ay] = o.foot ? [44, -34 - o.foot] : pose === "stand" ? [30, -34] : pose === "kneel" ? [90, -36] : [118, -34], sw = o.strap > 1 ? 1.35 : 1;
    s += `<g transform="translate(${ax} ${ay}) scale(${sw} 1)">` + bandageP() + `</g>`; }
  const sL = [-50 + lean, shY + 22], sR = [50 + lean, shY + 22]; let hL = o.aL || [-66 + lean, hipY + 26], hR = o.aR || [66 + lean, hipY + 26]; const slv = o.sleeve === "long" ? sh : sk, hand = o.glove || sk;
  /* QA round 5 (18 Dec): joined arms. Every arm is two bones from the SHOULDER (upper arm 86, forearm 84): a hand target out of reach is
     clamped to the reach, the elbow bends down and out, and the hand is a hand (palm, thumb, fingers; o.pointR / o.pointL: the index finger out),
     so no arm is a straight tube with a ball on its end. The hand's real position is returned (held things sit in it). */
  const L1 = 86 * (o.armK || 1), L2 = 84 * (o.armK || 1), ik = (S, Hn, sgn) => { let dx = Hn[0] - S[0], dy = Hn[1] - S[1], d = Math.hypot(dx, dy) || 1; const mx = L1 + L2 - 2, mn = 40; if (d > mx) { if (window.__clamp) window.__clamp(d - mx); dx *= mx / d; dy *= mx / d; d = mx; } if (d < mn) { dx *= mn / d; dy *= mn / d; d = mn; }
    const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a)), ux = dx / d, uy = dy / d, bx = S[0] + ux * a, by = S[1] + uy * a;
    const c1 = [bx - uy * hh, by + ux * hh], c2 = [bx + uy * hh, by - ux * hh], sc = (c) => c[1] * .6 + sgn * c[0] * .5; return { E: sc(c1) >= sc(c2) ? c1 : c2, H: [S[0] + dx, S[1] + dy] }; };
  const handP = (E, H, col, point) => { const ang = Math.atan2(H[1] - E[1], H[0] - E[0]) * 180 / Math.PI, up = Math.cos(ang * Math.PI / 180) >= 0 ? -1 : 1, o4 = `stroke="${INK4}" stroke-width="3.5" stroke-linejoin="round"`;
    let g = (o.labcoat ? `<rect x="-34" y="-19" width="22" height="38" rx="6" fill="#F7F8F4" ${o4}/>` : "") + `<ellipse cx="9" cy="0" rx="16" ry="13" fill="${col}" ${o4}/>`;
    g += point ? `<path d="M18 -5 L52 -4" stroke="${INK4}" stroke-width="15" stroke-linecap="round"/><path d="M18 -5 L52 -4" stroke="${col}" stroke-width="9" stroke-linecap="round"/><ellipse cx="22" cy="6" rx="8" ry="6" fill="${col}" ${o4}/><ellipse cx="14" cy="${up * 11}" rx="9" ry="5" fill="${col}" ${o4} transform="rotate(${up * -30} 14 ${up * 11})"/>`
      : `<ellipse cx="25" cy="-7" rx="8" ry="5.5" fill="${col}" ${o4}/><ellipse cx="27" cy="0" rx="8" ry="5.5" fill="${col}" ${o4}/><ellipse cx="25" cy="7" rx="7.5" ry="5.5" fill="${col}" ${o4}/><ellipse cx="9" cy="${up * 12}" rx="10" ry="5.5" fill="${col}" ${o4} transform="rotate(${up * -28} 9 ${up * 12})"/>`;
    g += `<ellipse cx="6" cy="0" rx="12" ry="10" fill="${col}"/>`;
    return `<g transform="translate(${n2(H[0])} ${n2(H[1])}) rotate(${n2(ang)})">${g}</g>`; };
  const A = (S, Hn, sgn, pt) => { const r = ik(S, Hn, sgn); return { H: r.H, svg: limb(S, r.E, 30, sh, 0) + limb(r.E, r.H, 26, slv, 0) + handP(r.E, r.H, hand, pt) }; };
  const none = o.noArms ? (h) => ({ H: h, svg: "" }) : null; const aLr = none ? none(hL) : A(sL, hL, -1, o.pointL), aRr = none ? none(hR) : A(sR, hR, 1, o.pointR); hL = aLr.H; hR = aRr.H;
  // far arm, torso, near arm
  s += aLr.svg;
  const hx = lean * 1.25 + (talk ? .8 * Math.sin(t * 8) : 0), tilt = (o.tilt || 0) + (talk ? 1.2 * Math.sin(t * 5.3) : 0);
  s += `<rect x="${n2(hx - 15)}" y="${n2(shY - 30)}" width="30" height="46" rx="10" fill="${o.hood ? "#26332B" : sk}" ${OL(5)}/>`;   // the neck goes in before the shirt, so the collar covers its lower end
  s += `<path d="M${-62 + lean} ${shY + 24} Q${-64 + lean} ${shY - 6} ${-30 + lean} ${shY - 12} Q${lean} ${shY - 2} ${30 + lean} ${shY - 12} Q${64 + lean} ${shY - 6} ${62 + lean} ${shY + 24} L50 ${hipY + 14} Q0 ${hipY + 30} -50 ${hipY + 14} Z" fill="${sh}" ${OL(6)}/>`;
  s += `<circle cx="${n2(sL[0])}" cy="${n2(sL[1] - 4)}" r="19" fill="${sh}"/><circle cx="${n2(sR[0])}" cy="${n2(sR[1] - 4)}" r="19" fill="${sh}"/>`;   // round shoulder caps: the sleeves start inside the shirt
  if (o.scrubs) s += `<path d="M${-18 + lean} ${shY - 6} L${lean} ${shY + 30} L${18 + lean} ${shY - 6}" fill="${sk}" ${OL(5)}/><rect x="${-40 + lean * .5}" y="${hipY - 40}" width="34" height="30" rx="5" fill="none" stroke="${INK4}" stroke-width="4" opacity=".5"/>`;
  if (o.print) for (let i = 0; i < 9; i++) s += `<circle cx="${n2(-38 + 76 * rnd(i, 3) + lean * .6)}" cy="${n2(shY + 26 + 104 * rnd(i, 5))}" r="6" fill="${o.print}" opacity=".85"/>`;
  if (o.vest) s += `<path d="M${-58 + lean} ${shY + 10} Q${lean} ${shY - 14} ${58 + lean} ${shY + 10} L50 ${hipY + 8} L-50 ${hipY + 8} Z" fill="#D9F03C" ${OL(6)}/><path d="M${-52 + lean * .7} ${shY + 62} H${52 + lean * .7} M${-50 + lean * .4} ${shY + 104} H${50 + lean * .4}" stroke="#C9D3DC" stroke-width="14"/><path d="M${lean} ${shY - 6} V${hipY + 8}" stroke="${INK4}" stroke-width="4"/>`;
  if (o.labcoat) s += `<path d="M${-34 + lean} ${shY - 8} L${-10 + lean} ${shY + 4} L${-26 + lean} ${shY + 30} L${-52 + lean} ${shY + 8} Z M${34 + lean} ${shY - 8} L${10 + lean} ${shY + 4} L${26 + lean} ${shY + 30} L${52 + lean} ${shY + 8} Z" fill="#F7F8F4" ${OL(4)}/>`;   // the white collar of the lab coat peeks out at the neck
  if (o.lanyard) s += `<path d="M${-20 + lean} ${shY} L${lean} ${shY + 70} L${20 + lean} ${shY}" stroke="#C2410C" stroke-width="5" fill="none"/><rect x="${-16 + lean}" y="${shY + 66}" width="32" height="42" rx="5" fill="#fff" ${OL(4)}/>`;
  if (o.harness) s += `<path d="M${-44 + lean} ${shY + 6} L${30} ${hipY + 10} M${44 + lean} ${shY + 6} L${-30} ${hipY + 10} M-48 ${hipY + 2} H48" stroke="#E0812A" stroke-width="10" fill="none"/>`;
  if (o.hem) s += `<path d="M-50 ${hipY + 96} L50 ${hipY + 96} L58 ${hipY + 172} L4 ${hipY + 168} L0 ${hipY + 120} L-6 ${hipY + 170} L-60 ${hipY + 166} Z" fill="#FBFCF8" ${OL(5)}/>`;   // the white lab-coat hem below the poncho (only in the frames the script says)
  if (o.poncho) s += `<path d="M${-36 + lean} ${shY - 14} Q${lean} ${shY + 8} ${36 + lean} ${shY - 14} Q${70 + lean} ${shY - 4} ${82 + lean * .7} ${shY + 70} L${104 + lean * .3} ${hipY + 108} Q${60} ${hipY + 90} ${30} ${hipY + 116} Q0 ${hipY + 92} ${-34} ${hipY + 118} Q${-66} ${hipY + 92} ${-104 + lean * .3} ${hipY + 108} L${-82 + lean * .7} ${shY + 70} Q${-70 + lean} ${shY - 4} ${-36 + lean} ${shY - 14} Z" fill="${o.poncho}" ${OL(6)}/><path d="M${-50 + lean * .6} ${shY + 50} L${-70} ${hipY + 80} M${44 + lean * .6} ${shY + 56} L${62} ${hipY + 84}" stroke="#000" stroke-opacity=".25" stroke-width="6" fill="none"/>`;
  s += aRr.svg + (o.band ? `<g transform="translate(${n2(sR[0] + 6)} ${n2(sR[1] + 34)})"><rect x="-20" y="-16" width="40" height="32" rx="5" fill="#2E9C62" ${OL(4)}/><path d="M0 -9 V9 M-9 0 H9" stroke="#fff" stroke-width="6"/></g>` : "");
  if (o.heldR) s += `<g transform="translate(${n2(hR[0])} ${n2(hR[1])})">${o.heldR}</g>`; if (o.heldL) s += `<g transform="translate(${n2(hL[0])} ${n2(hL[1])})">${o.heldL}</g>`;
  // neck, head
  const h = head6(t, o);
  s += `<g transform="translate(${n2(hx)} ${n2(hy)}) rotate(${n2(tilt)})">${h}</g>`;
  return `<g transform="scale(${o.flip ? -1 : 1} 1)">${s}</g>`; }
// the cast (each a plain code stand-in)
const PPL = {
  guide: { name: "Guide Joanis", who: "guide", skin: "#B98058", hair: "#1F1B26", hairS: "long", woman: 1, shirt: "#B5452E", pants: "#2E3440", sleeve: "long", glove: "#3A3F45", beanie: "#27406B", lamp: 1, mood: "stern", harness: 1, shoe: "#4A3628", armK: .9 },
  ayu: { name: "Ayu", who: "ayu", skin: "#C98F68", hair: "#1F1B26", hairS: "tail", shirt: "#D8527A", pants: "#34394A", sleeve: "long", lamp: 1, armK: .85, shoe: "#4A3628" },
  siti: { name: "Siti", who: "siti", skin: "#D9A679", hair: "#2A2430", hairS: "long", shirt: "#7A6AB8", pants: "#3B4658", sleeve: "long", glove: "#59616B", beanie: "#5B4A8C", mood: "ill", armK: .82 },
  lee: { name: "Mr Lee", who: "lee", skin: "#E6BE98", hair: "#4A464E", hairS: "short", shirt: "#3F6E9E", pants: "#2F3A33", sleeve: "long", glove: "#3A3F45", lamp: 1, mood: "worry", armK: .85 },
  climber: { name: "a climber", who: "climber", skin: "#E2B48C", hair: "#2A2430", hairS: "short", shirt: "#5F8C4A", pants: "#4A4038", sleeve: "long", glove: "#3A3F45", lamp: 1, mood: "worry", beard: 1, armK: .85 },
  fog: { name: "the Gadget Seller", who: "fog", seller: 1, poncho: "#4F6252", shirt: "#3E4E42", pants: "#22272B", sleeve: "long", glove: "#26292E", shoe: "#15181A", armK: .9 },
  ranger: { name: "the rangers", skin: "#B07A55", hair: "#1F1B26", hairS: "short", shirt: "#4E6B3A", pants: "#33402A", sleeve: "long", capm: "#3C5230", armK: .85 },
};
const cast6 = (t, who, x, y, h, o = {}) => TF(x, y, h / 440, person(t, { ...PPL[who], ...o }));
// an evacuee by number (clothes, skin and hair from the number), o as person()
function evac(t, i, x, y, h, o = {}) { const SK = ["#E2B48C", "#C98F68", "#8F5F45", "#EBC9A6", "#B07A55"], SHc = ["#6C7F8F", "#8F6C6C", "#6F8C6A", "#8C7F5A", "#5F6C8F", "#7A6A86", "#9A8F84"], HS = ["short", "long", "bun", "tail", "short", "bald"];
  return TF(x, y, h / 440, person(t, { name: "the climbers", skin: SK[i % 5], shirt: SHc[(i * 3 + 1) % 7], pants: ["#3B4658", "#4A4038", "#2F3A33"][i % 3], hair: ["#2A2430", "#3A2A20", "#1F1B26", "#6E6A70"][(i * 5 + 2) % 4], hairS: HS[(i * 7 + 1) % 6], ph: i * 1.7, mood: "worry", fid: "evac" + i, lamp: 1, sleeve: "long", glove: "#3A3F45", ...o })); }
/* ---------------- someone lying on their back, seen from the side (QA round 5, 18 Dec 2026) ----------------
   The teacher: "The lying down body looks really weird. why not use a side view head, facing the ceiling with eyes closed." The head is a true
   PROFILE head lying on the pillow, the face up (the standard right-facing profile turned 90 degrees): forehead, nose, lips and chin in profile, one
   closed eye (a curved lash line), an ear, the hair at the back of the head on the pillow; a bandage wraps round the profile head with a little red
   spot. The neck runs straight into the shoulder (one shirt shape); the blanket's top edge is tucked under the chin and the body is one smooth
   shape under it (a slow small breath). o.arm: an arm lies outside the blanket along the body; o.armUp: the arm stretched up (the Officer on the
   roof). L.who speaking: the eyes open (still in profile, still facing the ceiling) and the mouth opens. o.by = the lying surface (-84 the camp bed). */
function lyingFig(t, L, o = {}) { const by = o.by === undefined ? -84 : o.by, sk = L.grey ? "#B9AFA4" : (L.skin || "#E2B48C"), hc = L.hair || "#2A2430", sh = L.shirt || "#C9C3B5", br = 1 + .03 * Math.sin(t * 1.4 + (L.ph || 0)), ph = L.ph || 0;
  SI(L.name || "the climbers"); const talk = L.who && speaking(L.who, t) && speaking(L.who, t).who === L.who, m = L.who ? mouthOf(L.who, t) : 0, open = talk || L.open, cid = "lyC" + Math.round(by + 200) + Math.round(ph * 10);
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
  if (o.armUp) { const S1 = [hx + 100, by - 34], E1 = [hx + 114, by - 96], H1 = [hx + 124, by - 150]; s += limb(S1, E1, 19, sh, 0) + limb(E1, H1, 16, sh, 0) + `<circle cx="${H1[0]}" cy="${H1[1]}" r="13" fill="${sk}" ${OL(5)}/>`; }
  // an arm lying outside the blanket, from the shoulder along the body (a hand at its end)
  if (o.arm) { const S0 = [hx + 118, by - 58], E0 = [hx + 176, by - 56], H0 = [hx + 232, by - 52]; s += limb(S0, E0, 26, sh, 0) + limb(E0, H0, 22, sk, 0) + `<ellipse cx="${H0[0] + 8}" cy="${H0[1]}" rx="14" ry="10" fill="${sk}" ${OL(4)}/>`; }
  return s; }
// QA round 2: every box is sized from the text's measured width INCLUDING its letter-spacing (twl), plus padding
const twl = (s, z, ls = 1, w = 700) => tw(s, z, w, "Fredoka", ls);
const dayPill = (t, txt, sick) => DHUD(`<g data-lab="1" transform="translate(1884 44)"><rect x="${n2(-twl(txt, 30) - (sick ? twl(sick, 30) + 92 : 48))}" y="-26" width="${n2(twl(txt, 30) + (sick ? twl(sick, 30) + 92 : 48))}" height="52" rx="12" fill="#12161F" stroke="#F0E6D2" stroke-width="3" opacity=".92"/>${sick ? T(-22, 11, sick, 30, "#FF6B5E", { a: "end", ls: 1 }) + T(-twl(sick, 30) - 44, 11, "·", 30, "#C9D3DC", { a: "end" }) : ""}${T(sick ? -twl(sick, 30) - 64 : -22, 11, txt, 30, "#FFB52E", { a: "end", ls: 1 })}</g>`);
const wordCard6 = (t, t0, lines, o = {}) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(o.x || 960, o.y || 540, spring(t, t0, .45) * (o.k || 1), (() => { const z = o.size || 76, w = Math.max(...lines.map((l) => tw(l, z, 700))) + 150, h = lines.length * z * 1.25 + 90; return `<g filter="url(#drop)"><rect x="${n2(-w / 2)}" y="${n2(-h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="26" fill="#12161F" stroke="#F0E6D2" stroke-width="7"/></g>` + lines.map((l, i) => T(0, -h / 2 + 45 + z * .82 + i * z * 1.25, l, z, i === lines.length - 1 && lines.length > 1 ? (o.c2 || "#FFB52E") : "#F0E6D2", { ls: 2 })).join(""); })())}</g>`;
// drawn in GLITCH's own picture space (g3's o.held: 500 x 600, the screen at 144..356 x 218..370): the small UPGRADE 2 icon (mode 1 lit,
// 2 pulsing, 3 CANNOT CANCEL), the crack, the bolt
const gIcon = (t, mode = 1) => `<g transform="translate(330 352) G3NOFLIP"><rect x="-22" y="-14" width="44" height="28" rx="6" fill="${mode === 2 ? (Math.sin(t * 8) > 0 ? "#FF6B5E" : "#FFD23A") : "#FFD23A"}" stroke="#203047" stroke-width="3"/><text x="0" y="7" font-family="Fredoka" font-weight="700" font-size="17" text-anchor="middle" fill="#203047">UP2</text></g>`;
const gCrack = () => `<path d="M160 236 L214 276 L200 306 L262 330 L250 362 M214 276 L250 262 M262 330 L310 318" stroke="#0B1A1F" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M160 236 L214 276 L200 306 L262 330 L250 362 M214 276 L250 262 M262 330 L310 318" stroke="#E8FFF9" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`;
const gBolt = () => `<path d="M204 218 H296 A60 60 0 0 1 356 278 V310 A60 60 0 0 1 296 370 H204 A60 60 0 0 1 144 310 V278 A60 60 0 0 1 204 218 Z" fill="#14363F"/><g transform="translate(250 294) scale(.82)">${bolt()}</g>`;
// rain (slanted streaks), a lightning wash (one soft flash at t0, never a strobe), night
const rainFX = (t, n = 70, op = .5) => { let s = ""; for (let i = 0; i < n; i++) { const sp = 1500 + 700 * rnd(i, 1), x = rnd(i, 2) * 2300 - 200, y = ((rnd(i, 3) * 1300 + t * sp) % 1300) - 110; s += `<path d="M${n2(x - (y + 110) * .18)} ${n2(y)} l-14 76" stroke="#DCEAF2" stroke-width="${i % 5 ? 2.5 : 4}" opacity="${n2(op * (.4 + .6 * rnd(i, 4)))}" stroke-linecap="round"/>`; } return s; };
const flashFX = (t, t0, op = .5) => { const u = t - t0; return u < 0 || u > .9 ? "" : `<rect width="1920" height="1080" fill="#E8F1FF" opacity="${n2(op * Math.exp(-u * 5) * (u < .06 ? u / .06 : 1))}"/>`; };
const nightFX = (op = .5, col = "#0B1024") => `<rect width="1920" height="1080" fill="${col}" opacity="${op}"/>`;
const blueLight = (t, op = .22) => `<rect width="1920" height="1080" fill="#2F6BFF" opacity="${n2(op * (.5 + .5 * Math.sin(t * 5)))}"/>`;
// a soft torch beam on a dark frame: everything outside the beam (cx, cy, r) is dark
const torchFX = (cx, cy, r, op = .88) => `<defs><radialGradient id="tch${Math.round(cx)}" gradientUnits="userSpaceOnUse" cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}"><stop offset="0" stop-color="#05070D" stop-opacity="0"/><stop offset=".62" stop-color="#05070D" stop-opacity=".1"/><stop offset="1" stop-color="#05070D" stop-opacity="${op}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#tch${Math.round(cx)})"/>`;
// the small print (a safety line): a box at the bottom right, wrapped to two or three lines
const smallPrint6 = (txt) => { const L = wrap(txt, 27, 900, 600), w = Math.max(...L.map((l) => tw(l, 27, 600))) + 44, h = L.length * 34 + 22; return DHUD(`<g data-lab="1" transform="translate(${n2(1890 - w)} ${n2(1062 - h)})"><rect width="${n2(w)}" height="${h}" rx="14" fill="#FFF8EA" stroke="${INK4}" stroke-width="3" opacity=".95"/>${L.map((l, i) => T(22, 36 + i * 34, l, 27, INK4, { a: "start", w: 600 })).join("")}</g>`); };
