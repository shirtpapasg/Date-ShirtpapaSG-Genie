// p5e20art.js: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump | Does a Tree Need a Heart? | P5 EP20" (3 Dec 2026):
// the code art of the episode (no new paintings). Loaded after p5e19art.js; reuses EP19's body outline, heart, drop, riders and blood vessel
// (body519, heart519, drop519, riders519, vesselCut519, rideTube519) and EP15's blue and orange tubes (stemCut515, tubeLong515, wdrop515, fdot515).
// Every top-level name ends in 520 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   BG.park520        a park connector by day (world -192..2112 x -108..1188): the sky, HDB blocks far off, the path (a park connector) with a
//                     green rail and lamp posts, small joggers running along it (code art, background, never speaking), the grass, and the
//                     tall TEMBUSU (TREE520: rough fissured bark, a dense dark-green crown, a root flare) in front; the buddies stand ON the grass
//   tembusu520        the tall tembusu (origin the trunk's foot; o.H its height); o.see the cut-away trunk: a blue water-carrying tube from the
//                     roots up the trunk to the top leaves (o.water: blue drops rising), an orange food-carrying tube (o.food: dots going down);
//                     o.roots the pale roots in a soil cut-away. NEVER a pump, a heart or a beating part in the plant.
//   jogger520         a small background jogger (side view, origin the feet): arms and legs swing; never speaks
//   steth520 / heldSteth520   Pip's TOY STETHOSCOPE: a prop held in his SITTING (talking) painting (P4 EP20's held prop; never worn as an item):
//                     the ear tips at his ears, the tubes round his cheeks, the chestpiece in his right paw, pressed where o.cp says (the trunk
//                     in the cold open; his own chest, then the trunk, in the payoff)
//   sapling520        a potted sapling on the stage (the ZOOM IN! wide); TWIG520 the twig the dive goes onto
//   twigCut520        the twig cut across: the bark and EP15's ring of tube bundles (blue water-carrying, orange food-carrying: SEPARATE TUBES)
//   wrist520          a neutral forearm and hand (EP19's skin): one blood vessel under the skin of the wrist, lit (o.lit)
//   bvCross520        one blood vessel cut across: the wall and the red blood with its riders (the gases are WORDS, never dots)
//   branch520         the ride: blood vessels branching on, the blood flowing on into each branch (screen units)
//   miniMap520        the ride's small map (a body outline, the heart glowing; o.loop lights the way round)
//   cardPic520        the card pictures: 1 BOTH, 2 NEITHER, 3 ONLY THE HUMAN (a tree and a person, each with a PUMP or NO PUMP tag), 0 the ring's
//   easelM520         Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "A plant's tubes are blood vessels, like
//                     ours." (o.strike: red through "blood vessels, like ours"; o.fix: the green rewrite "A plant's tubes are water-carrying tubes
//                     and food-carrying tubes.")
// THE SCIENCE IN THE PICTURES (P5 vocabulary): plants and humans both transport substances such as food and water to all parts; a plant has
// SEPARATE water-carrying tubes (blue: water and mineral salts, from the roots UP to all parts) and food-carrying tubes (orange: food from the
// leaves to all parts) and NO pump; in humans the heart (maroon, in the chest) pumps the blood through the blood vessels, and the blood carries
// digested food, water, oxygen and carbon dioxide together; blood is always red. Never xylem, phloem, artery, vein, capillary; how water
// rises in a tall tree is never shown or said (SYL p. 56).
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e520Sky", [[0, "#7FC6F0"], [.62, "#C6E8FA"], [1, "#EEF9FF"]]) + lg("e520Grass", [[0, "#97D06A"], [1, "#5AA640"]])
  + lg("e520Bark", [[0, "#4A3122"], [.35, "#7A5A40"], [.6, "#8E6C50"], [1, "#4E3424"]], 1, 0) + lg("e520Path", [[0, "#D58A6A"], [1, "#B8664A"]])
  + lg("e520Pot", [[0, "#E0855A"], [1, "#B85C36"]]) + lg("e520Twig", [[0, "#8E6A44"], [.5, "#A88458"], [1, "#6E4E30"]], 0, 1)
  + rg("e520Chest", [[0, "#FFFFFF"], [.6, "#E3EAF0"], [1, "#A9B6C2"]], .4, .35, .7))(window.XDEFSE4C);
const INK520 = INK519, FAM520 = "Atkinson Hyperlegible";
const WATC520 = WAT515.fl, FOODC520 = FOOD515.fl;
let _i520 = 0; const id520 = (p) => p + "520_" + (++_i520);
const pl520 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");

/* ================================================================ the tembusu ================================================================ */
// origin = the trunk's foot (the ground line); H = its height to the crown top (about 1150 world px in the park: three storeys and more)
const crownBlobs520 = (() => { const L = []; for (let i = 0; i < 34; i++) { const a = hash(i, 201) * Math.PI * 2, r = Math.sqrt(hash(i, 202)); L.push([Math.cos(a) * r, Math.sin(a) * r * .62, .16 + .1 * hash(i, 203), i % 3]); } return L; })();
function tembusu520(t, o = {}) { const H = o.H || 1150, sw = 5 * Math.sin(t * .9 + (o.ph || 0)), fy = -H * .58, cy = -H * .8, cw = H * .5, ch = H * .3; let s = "";
  s += `<ellipse cx="0" cy="6" rx="${n2(H * .2)}" ry="${n2(H * .025)}" fill="${INK520}" opacity=".2"/>`;
  // the roots in a soil cut-away (o.roots): the soil band below the ground line, pale roots spreading
  if (o.roots) s += `<path d="M${n2(-H * .3)} 0 H${n2(H * .3)} V${n2(H * .2)} H${n2(-H * .3)}Z" fill="#8A5A36" stroke="#5E3A20" stroke-width="6"/>` + TF(0, 6, H / 900, roots515({ pale: true }));
  // the limbs (behind the crown's front layer): four main limbs from the fork
  const limbs = [[-H * .2, cy - ch * .1], [-H * .06, cy - ch * .7], [H * .1, cy - ch * .6], [H * .24, cy + ch * .05]];
  s += limbs.map(([x, y], i) => `<path d="M${n2(i < 2 ? -18 : 18)} ${n2(fy)} Q${n2(x * .4)} ${n2((fy + y) / 2 + 30)} ${n2(x + sw)} ${n2(y)}" stroke="#4E3424" stroke-width="${n2(H * .036)}" fill="none" stroke-linecap="round"/><path d="M${n2(i < 2 ? -18 : 18)} ${n2(fy)} Q${n2(x * .4)} ${n2((fy + y) / 2 + 30)} ${n2(x + sw)} ${n2(y)}" stroke="#7A5A40" stroke-width="${n2(H * .022)}" fill="none" stroke-linecap="round"/>`).join("");
  // the crown: a dense dark-green crown (back layer, then the front clusters, then highlights), swaying a little
  s += crownBlobs520.map(([x, y, r, k]) => k === 0 ? `<circle cx="${n2(x * cw + sw * .6)}" cy="${n2(cy + y * ch * 1.3)}" r="${n2(r * H * 1.05)}" fill="#2D6628"/>` : "").join("");
  // the trunk (behind the front crown clusters, in front of the back ones): a root flare, rough fissured bark, tapering to the fork
  const tw0 = H * .07, tw1 = H * .035, trunk = `M${n2(-tw0 * 1.6)} 0 Q${n2(-tw0)} ${n2(-H * .04)} ${n2(-tw0)} ${n2(-H * .12)} L${n2(-tw1)} ${n2(fy)} L${n2(tw1)} ${n2(fy)} L${n2(tw0)} ${n2(-H * .12)} Q${n2(tw0)} ${n2(-H * .04)} ${n2(tw0 * 1.6)} 0Z`;
  s += `<path d="${trunk}" fill="url(#e520Bark)" stroke="#3A2416" stroke-width="${n2(Math.max(4, H * .006))}" stroke-linejoin="round"/>`;
  if (!o.see) for (let i = 0; i < 9; i++) { const u = (i + .5) / 9 - .5, x0 = u * tw0 * 1.7, x1 = u * tw1 * 1.7; let d = `M${n2(x0)} ${n2(-H * .02)}`; for (let k = 1; k <= 8; k++) { const f = k / 8; d += ` L${n2(lerp(x0, x1, f) + (hash(i * 9 + k, 211) - .5) * H * .012)} ${n2(lerp(-H * .02, fy + 10, f))}`; }
    s += `<path d="${d}" stroke="#2E1C10" stroke-width="${n2(Math.max(3, H * .005))}" fill="none" stroke-linejoin="round" opacity=".7"/>`; }
  if (!o.see) s += [[.3, -.15], [-.35, -.32], [.1, -.45]].map(([u, v]) => `<ellipse cx="${n2(u * tw0)}" cy="${n2(v * H)}" rx="${n2(H * .012)}" ry="${n2(H * .02)}" fill="#3A2416" opacity=".6"/>`).join("");
  // the cut-away (o.see): a pale window in the trunk with the two tubes: blue up from the roots to the top leaves, orange from the leaves down
  if (o.see) { const wP = [[8, o.roots ? H * .12 : -4], [8, -H * .3], [6, fy], [H * .02 + sw * .5, cy - ch * .2], [-H * .1 + sw * .5, cy - ch * .75]], fP = [[-H * .1 + sw * .5, cy + ch * .3], [-8, fy], [-8, -H * .3], [-8, o.roots ? H * .1 : -4]];
    s += `<path d="M${n2(-tw0 * .55)} ${n2(-H * .03)} L${n2(-tw1 * .6)} ${n2(fy + 10)} L${n2(tw1 * .6)} ${n2(fy + 10)} L${n2(tw0 * .55)} ${n2(-H * .03)}Z" fill="#F1E6D2" stroke="#3A2416" stroke-width="4" opacity=".95"/>`
      + `<path d="${pl520(wP)}" stroke="${WAT515.dk}" stroke-width="${n2(H * .014 + 6)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${pl520(wP)}" stroke="#9CCBFF" stroke-width="${n2(H * .014)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="${pl520(fP)}" stroke="${FOOD515.dk}" stroke-width="${n2(H * .012 + 6)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(o.foodA === undefined ? 1 : o.foodA)}"/><path d="${pl520(fP)}" stroke="#FFC27A" stroke-width="${n2(H * .012)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(o.foodA === undefined ? 1 : o.foodA)}"/>`;
    if (o.water) for (let i = 0; i < 9; i++) { const [x, y] = along515(wP, (i / 9 + t * .16) % 1); s += OP(o.water, wdrop515(x, y, H * .011 + 4)); }
    if (o.food) for (let i = 0; i < 7; i++) { const [x, y] = along515(fP, (i / 7 + t * .14) % 1); s += OP(o.food, fdot515(x, y, H * .009 + 3)); } }
  // the front crown clusters and highlights (dense, a little layered), leaving the cut-away tubes' tops visible through a lighter gap
  s += crownBlobs520.map(([x, y, r, k]) => k === 0 ? "" : `<circle cx="${n2(x * cw * .92 + sw)}" cy="${n2(cy + y * ch * 1.2)}" r="${n2(r * H * .9)}" fill="${k === 1 ? "#3E8A34" : "#357A2E"}" opacity="${o.see ? .82 : 1}"/>`).join("");
  s += crownBlobs520.map(([x, y, r], i) => i % 4 ? "" : `<circle cx="${n2(x * cw * .85 + sw * 1.3 - r * H * .2)}" cy="${n2(cy + y * ch - r * H * .3)}" r="${n2(r * H * .45)}" fill="#5FAE48" opacity="${o.see ? .7 : .9}"/>`).join("");
  if (o.see && o.water) { const tip = [-H * .1 + sw * .5, cy - ch * .75]; s += glow519(tip[0], tip[1], H * .09, .8 * o.water) + [0, 1, 2].map((i) => wdrop515(tip[0] + (i - 1) * H * .04, tip[1] - H * .02 + 8 * Math.sin(t * 3 + i), H * .011 + 4)).join(""); }
  return s; }
const TREE520 = { x: 1320, y: 1000, H: 1250 };   // the tembusu in the park (world); its trunk at the ground is about 175 wide

/* ================================================================ the park connector ================================================================ */
const pathY520 = (x) => 690 - x * .035;
// a small jogger (side view; origin the feet; about 150 tall at k 1); dir 1 runs right; ph the stride phase
function jogger520(t, k = 1, o = {}) { const ph = t * 9 + (o.ph || 0), a = Math.sin(ph), b = Math.cos(ph), skin = o.skin || "#E0A878", shirt = o.shirt || "#3A86FF", shorts = o.shorts || "#2B2147", d = o.dir || 1;
  const leg = (s1, c) => { const th = s1 * 34, kn = 18 + 30 * Math.max(0, -s1), x1 = 22 * Math.sin(th * Math.PI / 180), y1 = -70 + 22 * (1 - Math.cos(th * Math.PI / 180)), x2 = x1 - 30 * Math.sin((kn - th) * Math.PI / 180) * .9, y2 = y1 + 34;
    return `<path d="M0 -70 L${n2(x1)} ${n2(y1 + 34)} L${n2(x2)} ${n2(Math.min(0, y2 + 34))}" stroke="${c}" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const arm = (s1, c) => `<path d="M2 -122 L${n2(-16 * s1)} -96 L${n2(-16 * s1 + 18)} ${n2(-86 - 10 * Math.abs(s1))}" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return `<g transform="scale(${n2(k * d)} ${n2(k)}) translate(0 ${n2(-4 * Math.abs(b))})"><ellipse cx="0" cy="${n2(4 * Math.abs(b))}" rx="32" ry="6" fill="${INK520}" opacity=".18"/>`
    + leg(-a, "#C98E64") + arm(a, "#C98E64") + `<path d="M-4 -70 L6 -128" stroke="${shirt}" stroke-width="30" stroke-linecap="round"/><path d="M-12 -82 h26 v14 h-26z" fill="${shorts}"/>` + leg(a, skin) + arm(-a, skin)
    + `<circle cx="12" cy="-146" r="15" fill="${skin}"/><path d="M-2 -150 Q4 -166 22 -160 Q14 -156 10 -150Z" fill="#2E2018"/></g>`; }
const JOG520 = [[0, 1, "#3A86FF", 1.0, 0], [.37, -1, "#EF476F", .92, 1.7], [.66, 1, "#06A77D", .96, 3.1]];
function joggers520(t, o = {}) { return JOG520.map(([off, d, c, k, ph]) => { const span = 2600, u = ((off + d * t * .035) % 1 + 1) % 1, x = -300 + u * span; if (o.skipX && x > o.skipX[0] && x < o.skipX[1]) return "";
  return TF(x, pathY520(x) + 22, .78 * k, jogger520(t, 1, { dir: d, shirt: c, ph })); }).join(""); }
BG.park520 = () => { const t = window._T || 0; let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e520Sky)"/>`;
  for (const [x, y, k] of [[150, 90, 1], [820, 40, .75], [1720, 120, 1.05]]) s += `<g transform="translate(${n2(x + 8 * Math.sin(t * .1 + x))} ${y}) scale(${k})" opacity=".92"><ellipse rx="120" ry="40" fill="#fff"/><ellipse cx="-70" cy="10" rx="70" ry="32" fill="#fff"/><ellipse cx="80" cy="12" rx="80" ry="30" fill="#fff"/><ellipse cx="10" cy="-26" rx="70" ry="38" fill="#fff"/></g>`;
  // HDB blocks far off (plain; no names): pastel slabs, rows of windows and corridors
  for (const [x, w, h, c] of [[-180, 300, 360, "#F3E1C0"], [170, 260, 300, "#DCE8F4"], [480, 320, 390, "#F6D7CF"], [860, 250, 280, "#E3F0DA"], [1650, 330, 340, "#EADCF2"]]) {
    const y0 = 590 - h; s += `<rect x="${x}" y="${y0}" width="${w}" height="${h}" fill="${c}" stroke="#B8B0A0" stroke-width="4"/><rect x="${x - 6}" y="${y0 - 14}" width="${w + 12}" height="16" fill="#C9775A"/>`;
    for (let r = 0; r < Math.floor((h - 40) / 46); r++) s += `<rect x="${x + 14}" y="${y0 + 24 + r * 46}" width="${w - 28}" height="8" fill="#9AA6B8" opacity=".55"/>` + [...Array(Math.floor((w - 30) / 44))].map((_, j) => `<rect x="${x + 22 + j * 44}" y="${y0 + 36 + r * 46}" width="24" height="18" rx="3" fill="#8FB8D6"/>`).join(""); }
  // the far tree line, the grass
  s += [...Array(14)].map((_, i) => { const x = -160 + i * 170; return `<ellipse cx="${x}" cy="590" rx="${n2(100 + 30 * hash(i, 221))}" ry="${n2(60 + 20 * hash(i, 222))}" fill="${i % 2 ? "#4E9A48" : "#5FAE52"}"/>`; }).join("");
  s += `<rect x="-200" y="600" width="2330" height="610" fill="url(#e520Grass)"/>`;
  // the park connector: a red-brown path with white edges, a green rail behind it, two lamp posts
  const P0 = pathY520(-200), P1 = pathY520(2130);
  s += `<path d="M-200 ${n2(P0 - 36)} L2130 ${n2(P1 - 36)} L2130 ${n2(P1 + 36)} L-200 ${n2(P0 + 36)}Z" fill="url(#e520Path)"/><path d="M-200 ${n2(P0 - 36)} L2130 ${n2(P1 - 36)} M-200 ${n2(P0 + 36)} L2130 ${n2(P1 + 36)}" stroke="#FFF4E6" stroke-width="5"/>`;
  s += `<path d="M-200 ${n2(P0 - 76)} L2130 ${n2(P1 - 76)} M-200 ${n2(P0 - 58)} L2130 ${n2(P1 - 58)}" stroke="#2F7A4A" stroke-width="6"/>` + [...Array(20)].map((_, i) => { const x = -180 + i * 120; return `<path d="M${x} ${n2(pathY520(x) - 80)} V${n2(pathY520(x) - 42)}" stroke="#2F7A4A" stroke-width="6"/>`; }).join("");
  for (const x of [240, 1900]) { const y = pathY520(x) - 44; s += `<path d="M${x} ${n2(y)} V${n2(y - 250)} q0 -26 30 -26 h24" stroke="#4A5A6A" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="${x + 58}" cy="${n2(y - 270)}" rx="22" ry="10" fill="#FFF2B0" stroke="#4A5A6A" stroke-width="5"/>`; }
  if (window.JOGON520) s += joggers520(t);   // the joggers only where a shot asks for them (never behind a head)
  // grass tufts and the tembusu
  for (let i = 0; i < 40; i++) { const x = -180 + i * 58, y = 780 + 380 * hash(i, 231); s += `<path d="M${x} ${n2(y)} l8 -24 l8 24 M${x + 10} ${n2(y)} l10 -18" stroke="#4A9036" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  s += TF(TREE520.x, TREE520.y, 1, tembusu520(t, { H: TREE520.H }));
  return s; };

/* ================================================================ Pip's toy stethoscope ================================================================ */
// in the pixels of Pip's SITTING painting (900 x 672): the ear tips at the bases of his ears, the tubes round his cheeks to a joint on his
// chest fur, one tube on through his right paw (635, 430) to the chestpiece at o.cp (default: out beyond the paw, pressed on the trunk)
const STETH520 = { earL: [430, 214], earR: [612, 184], J: [566, 392], paw: [640, 432] };
function steth520(o = {}) { const { earL, earR, J, paw } = STETH520, cp = o.cp || [740, 430], tube = "#1E8FD0", tubeDk = "#0F5C8A";
  const T2 = (d, w) => `<path d="${d}" stroke="${tubeDk}" stroke-width="${w + 7}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${tube}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const via = o.onChest ? [cp[0] + 40, cp[1] - 40] : paw;
  let s = T2(`M${earL[0]} ${earL[1]} C368 250 360 360 ${J[0]} ${J[1]}`, 12) + T2(`M${earR[0]} ${earR[1]} C706 226 700 350 ${J[0]} ${J[1]}`, 12)
    + T2(`M${J[0]} ${J[1]} Q${n2(via[0] - 20)} ${n2(via[1] - 30)} ${n2(via[0])} ${n2(via[1])} T${n2(cp[0])} ${n2(cp[1])}`, 15);
  s += [earL, earR].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#2B2147"/><circle cx="${x - 3}" cy="${y - 3}" r="4" fill="#fff" opacity=".5"/>`).join("");
  // the chestpiece: a big shiny disc seen side-on to what it touches (the flat face toward o.face: -1 left, 1 right)
  const f = o.face || 1;
  s += `<g transform="translate(${n2(cp[0])} ${n2(cp[1])})"><rect x="${f > 0 ? -28 : 8}" y="-9" width="20" height="18" rx="5" fill="${tubeDk}"/><ellipse cx="${n2(f * 14)}" cy="0" rx="18" ry="40" fill="url(#e520Chest)" stroke="${INK520}" stroke-width="6"/><ellipse cx="${n2(f * 24)}" cy="0" rx="7" ry="34" fill="#E8495B" stroke="${INK520}" stroke-width="4"/></g>`;
  return s; }
function heldSteth520(o = {}) { return (name, t) => { if (!/^pip_sit_/.test(name)) return ""; const cp = typeof o.cp === "function" ? o.cp(t) : o.cp; const on = typeof o.onChest === "function" ? o.onChest(t) : o.onChest;
  return steth520({ cp, onChest: on, face: on ? -1 : 1 }); }; }
// the toy stethoscope alone (for the thumbnail: pressed to a trunk), origin the chestpiece; k scale
function stethAlone520(k = 1) { return `<g transform="scale(${k})"><path d="M0 0 C-140 10 -220 -120 -200 -260 M-200 -260 C-240 -330 -300 -330 -330 -300 M-200 -260 C-170 -340 -110 -350 -80 -320" stroke="#0F5C8A" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M0 0 C-140 10 -220 -120 -200 -260 M-200 -260 C-240 -330 -300 -330 -330 -300 M-200 -260 C-170 -340 -110 -350 -80 -320" stroke="#1E8FD0" stroke-width="16" fill="none" stroke-linecap="round"/>`
  + `<circle cx="-330" cy="-300" r="16" fill="#2B2147"/><circle cx="-80" cy="-320" r="16" fill="#2B2147"/><rect x="-36" y="-12" width="30" height="24" rx="6" fill="#0F5C8A"/><ellipse cx="14" cy="0" rx="24" ry="58" fill="url(#e520Chest)" stroke="${INK520}" stroke-width="7"/><ellipse cx="28" cy="0" rx="9" ry="50" fill="#E8495B" stroke="${INK520}" stroke-width="5"/></g>`; }

/* ================================================================ the potted sapling ================================================================ */
// origin = the pot's base middle; about 470 tall. A young woody plant: a clay pot, soil, a thin brown stem, side twigs with oval leaves
const TWIG520 = [96, -330];   // the twig the ZOOM IN! dives onto (its cut end)
function sapling520(t, o = {}) { const sw = 3 * Math.sin(t * 1.1); let s = `<ellipse cx="0" cy="4" rx="140" ry="14" fill="${INK520}" opacity=".2"/>`
    + `<path d="M-110 -150 L-86 0 H86 L110 -150Z" fill="url(#e520Pot)" stroke="#8A3E1E" stroke-width="6" stroke-linejoin="round"/><rect x="-126" y="-176" width="252" height="34" rx="10" fill="#E0855A" stroke="#8A3E1E" stroke-width="6"/><ellipse cx="0" cy="-176" rx="112" ry="12" fill="#6B4226"/>`;
  s += `<path d="M0 -176 C-6 -260 6 -360 ${n2(sw)} -460" stroke="#7A5634" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  const tw = [[-4, -270, -110, -320], [2, -330, TWIG520[0], TWIG520[1] - 30], [-2, -390, -90, -430], [sw, -455, 70, -490]];
  s += tw.map(([x0, y0, x1, y1]) => `<path d="M${n2(x0)} ${y0} Q${n2((x0 + x1) / 2)} ${n2(y0 - 10)} ${n2(x1 + sw)} ${n2(y1)}" stroke="#7A5634" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("");
  s += tw.map(([x0, y0, x1, y1], i) => leaf515(x1 + sw, y1, x1 > 0 ? -20 : 200, .9) + leaf515((x0 + x1) / 2 + sw, (y0 + y1) / 2 - 6, x1 > 0 ? -70 : 250, .7)).join("") + leaf515(sw, -462, -100, .8);
  return s; }

/* ================================================================ the twig cut across ================================================================ */
// origin = the middle of the cut face; r its radius. The twig's bark body runs back up to the right; the cut face shows EP15's ring of
// bundles: each a blue water-carrying tube (inner) and an orange food-carrying tube (outer). o.hl "blue" / "orange" dims the other kind
function twigCut520(t, r = 300, o = {}) { const sw = 4 * Math.sin(t * 1.1); let s = "";
  s += `<path d="M${n2(-r * .2)} ${n2(-r * .98)} L${n2(r * 2.6)} ${n2(-r * 2.1 + sw)} L${n2(r * 3.0)} ${n2(-r * 1.05 + sw)} L${n2(r * .2)} ${n2(r * .98)}Z" fill="url(#e520Twig)" stroke="#4E3424" stroke-width="10" stroke-linejoin="round"/>`
    + [0, 1, 2, 3].map((i) => `<path d="M${n2(r * (.4 + i * .6))} ${n2(-r * (1.05 + i * .28))} q${n2(r * .1)} ${n2(r * .4)} 0 ${n2(r * .9)}" stroke="#5E4028" stroke-width="5" fill="none" opacity=".5"/>`).join("")
    + leaf515(r * 2.7, -r * 1.9 + sw, -40, r / 160) + leaf515(r * 2.4, -r * 1.75 + sw, 230, r / 190);
  s += `<circle r="${n2(r + 16)}" fill="#6E4E30" stroke="${INK520}" stroke-width="8"/>` + stemCut515(t, r, { hl: o.hl });
  return s; }

/* ================================================================ the wrist ================================================================ */
// origin = the wrist's middle; the forearm from the left, the hand to the right, palm up (neutral EP19 skin); one blood vessel under the
// skin along the inside of the wrist (red, lit by o.lit 0..1 with a glow; blood flowing along it: chevrons)
const WVES520 = [[-1020, 40], [-760, 30], [-420, 18], [-120, 6], [60, 0], [170, -14]];   /* fix 12 Dec: from off the screen at the left (the arm goes on) */
const WFING520 = [[[170, -14], [300, -110], [420, -142]], [[170, -14], [330, -60], [462, -54]], [[170, -14], [320, 8], [452, 20]], [[170, -14], [290, 70], [404, 112]]];   /* ... and on into every finger */
function wrist520(t, o = {}) { const L = clamp(o.lit || 0); let s = "";
  const arm = `M-1000 -150 L-80 -118 Q40 -128 110 -150 Q190 -180 270 -168 L420 -178 Q470 -176 470 -140 Q468 -112 420 -110 L330 -104 L470 -84 Q510 -76 506 -46 Q500 -18 460 -22 L330 -36 L460 0 Q500 10 494 40 Q486 68 448 60 L320 40 L420 80 Q456 96 446 124 Q434 150 400 140 L270 100 Q190 150 110 150 Q40 128 -80 118 L-1000 150Z`;
  s += `<path d="${arm}" fill="url(#e519Skin)" stroke="${INK520}" stroke-width="9" stroke-linejoin="round"/>`
    + `<path d="M-60 -60 Q-20 -40 30 -64 M-60 60 Q-20 40 30 64" stroke="#B9CCDA" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M150 -120 Q230 -80 230 -10" stroke="#B9CCDA" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  s += glow519(-200, 10, 260, .55 * L) + glow519(60, 0, 200, .5 * L);
  const d = pl520(WVES520);
  s += WFING520.map((F) => `<path d="${pl520(F)}" stroke="${RED519}" stroke-width="${n2(8 + 2 * L)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(.35 + .65 * L)}"/>`).join("");
  s += `<path d="${d}" stroke="${DRED519}" stroke-width="${n2(30 + 6 * L)}" fill="none" stroke-linecap="round" opacity="${n2(.35 + .65 * L)}"/><path d="${d}" stroke="${RED519}" stroke-width="${n2(18 + 6 * L)}" fill="none" stroke-linecap="round" opacity="${n2(.35 + .65 * L)}"/>`;
  if (L > .05) for (let i = 0; i < 8; i++) { const u = (i / 8 + t * .9) % 1, [x, y] = along515(WVES520, u), [x2, y2] = along515(WVES520, Math.min(1, u + .02)), a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI;
    s += OP(L, `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"><path d="M-6 -8 L4 0 L-6 8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`); }
  return s; }

/* ================================================================ one blood vessel cut across ================================================================ */
// origin = the middle; r the outside radius: the pink wall, the red blood inside with round blood cells; o.tags = word riders inside
function bvCross520(t, r = 200, o = {}) { const id = id520("bx"); let s = `<circle r="${r}" fill="url(#e519Wall)" stroke="${INK520}" stroke-width="8"/><clipPath id="${id}"><circle r="${n2(r * .78)}"/></clipPath><g clip-path="url(#${id})"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="url(#e519Blood)"/>`;
  for (let i = 0; i < 9; i++) { const a = hash(i, 241) * Math.PI * 2 + t * .4, rr = r * .55 * Math.sqrt(hash(i, 242)); s += `<ellipse cx="${n2(Math.cos(a) * rr)}" cy="${n2(Math.sin(a) * rr)}" rx="${n2(r * .13)}" ry="${n2(r * .085)}" fill="#F04A60" stroke="#A8152C" stroke-width="3"/>`; }
  s += `</g><circle r="${n2(r * .78)}" fill="none" stroke="#B5455F" stroke-width="6"/>`;
  if (o.tags) s += o.tags.map(([w, dy], i) => TF(0, dy, 1, tag519(w, o.tz || 26))).join("");
  return s; }

/* ================================================================ the ride: branching blood vessels ================================================================ */
// screen units: a dark ground, one blood vessel from the left splitting into three branches (up, on, down), the blood flowing on into each
const BR520 = [[[-60, 560], [500, 560], [760, 560]], [[760, 560], [1100, 420], [1500, 200], [2000, 80]], [[760, 560], [1200, 560], [2000, 560]], [[760, 560], [1100, 700], [1500, 920], [2000, 1040]]];
function branch520(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#3E0C1A"/><g opacity=".2">${[...Array(8)].map((_, i) => `<circle cx="${n2(120 + 250 * i)}" cy="${n2(540 + 400 * Math.sin(i * 2.1))}" r="${n2(90 + 60 * hash(i, 251))}" fill="#C2475A"/>`).join("")}</g>`;
  const w = [300, 200, 230, 200];
  s += BR520.map((p, i) => `<path d="${pl520(p)}" stroke="${INK520}" stroke-width="${w[i] + 24}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")
    + BR520.map((p, i) => `<path d="${pl520(p)}" stroke="#E07A8C" stroke-width="${w[i] + 8}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("")
    + BR520.map((p, i) => `<path d="${pl520(p)}" stroke="url(#e519Blood)" stroke-width="${w[i] - 30}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
  for (let b = 0; b < 4; b++) for (let i = 0; i < 6; i++) { const u = (i / 6 + t * (o.speed || .3)) % 1, [x, y] = along515(BR520[b], u); s += `<ellipse cx="${n2(x)}" cy="${n2(y + 40 * (hash(i + b * 7, 252) - .5))}" rx="34" ry="21" fill="#F04A60" stroke="#8E1428" stroke-width="5"/>`; }
  for (let b = 0; b < 4; b++) for (let i = 0; i < 3; i++) { const u = (i / 3 + t * .6) % 1, [x, y] = along515(BR520[b], u), [x2, y2] = along515(BR520[b], Math.min(1, u + .03)); s += `<path d="M${n2(x)} ${n2(y - 30)} L${n2(x2)} ${n2(y2 - 30)}" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${n2(.45 * Math.sin(u * Math.PI))}"/>`; }
  return s; }

/* ================================================================ the ride's small map ================================================================ */
// origin = the panel's top left; 300 x 380: a body outline, the heart glowing on each beat; o.dot = where the riders are (0..1 round the
// loop: heart -> out to a hand -> back); o.loop lights the way out and back
function miniMap520(t, o = {}) { const k = .3, B = { x: 150, y: 350 }; let s = `<g filter="url(#drop)"><rect width="300" height="380" rx="26" fill="#FFF8EA"/></g><rect width="300" height="380" rx="26" fill="none" stroke="#B5455F" stroke-width="6"/>`;
  s += TF(B.x, B.y, k, body519(t, { dim: .55, lit: { heart: 1, vessels: o.loop || 0 }, flow: o.loop || 0 }));
  const [hx, hy] = [B.x + BODY519.heart[0] * k, B.y + BODY519.heart[1] * k];
  s += glow519(hx, hy, 50, .5 + .5 * beat519(t));
  if (o.dot !== undefined) { const LP = VLOOP519.armR, u = o.dot % 1, back = u > .5, [x, y] = back ? along515(LP.back, 2 * u - 1) : along515(LP.out, 2 * u);   /* fix 12 Dec: out by the bright vessel, back by the darker one (a closed loop) */ s += `<circle cx="${n2(B.x + x * k)}" cy="${n2(B.y + y * k)}" r="11" fill="${P.sun}" stroke="${INK520}" stroke-width="4"/>`; }
  return s + T(150, 40, "YOU ARE HERE", 26, "#7A1630", { ls: 1 }); }

/* ================================================================ the card pictures ================================================================ */
// a tree and a person side by side; each with a PUMP tag (gold) or a NO PUMP tag (grey) as the card says. 0: the lock-in ring (both with "?")
const treeIcon520 = (t) => TF(0, 0, .2, tembusu520(t, { H: 1150 }));
const personIcon520 = (t) => TF(0, 0, .2, body519(t, { lit: { heart: 1, vessels: 1 } }));
function cardPic520(t, n) { const bgc = ["#EAF6EA", "#FFF4E6", "#F2F2F2", "#FDEDEF"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  s += TF(-140, 120, 1.05, treeIcon520(t)) + TF(140, 120, 1.3, personIcon520(t));
  const tag = (x, yes) => TF(x, 200, 1, yes ? tpill(0, 0, "PUMP", 46, P.sun, INK520, { w: 700 }) : tpill(0, 0, "NO PUMP", 38, "#D9D9E3", "#5A5470", { w: 700 }));
  if (n === 0) return s + [-140, 140].map((x) => TF(x, 200, 1, `<circle r="48" fill="${P.sun}" stroke="${INK520}" stroke-width="7"/>` + T(0, 20, "?", 62, INK520))).join("");
  return s + tag(-140, n === 1) + tag(140, n === 1 || n === 3); }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("A plant's tubes are blood vessels, like ours."): "blood vessels, like ours" struck through in
// red, the green rewrite under it ("A plant's tubes are water-carrying tubes and food-carrying tubes.", two rows); lines 1 and 3 correct
const NTS520 = 46, NX520 = -650;
function easelM520(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK520, z = NTS520) => `<text x="${n2(x)}" y="${y}" font-family="${FAM520}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0;
  // fix 12 Dec (audit): o.ptr = a yellow pointer arrow bobbing beside the line being read (lit), so the board never sits still while it is read
  const ptr = (y) => `<g transform="translate(${n2(-790 + 14 * Math.sin(t * 7))} ${y})"><path d="M-70 -20 H-10 V-40 L30 0 L-10 40 V20 H-70Z" fill="${P.sun}" stroke="${INK520}" stroke-width="6" stroke-linejoin="round"/></g>`;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (correct): two rows
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX520, y1 + 62, "Plants and humans both transport") + row(NX520, y1 + 120, "food and water.");
  // line 2 (the mistake): one row; "blood vessels, like ours" struck through; the green rewrite under it (two rows)
  const y2 = y1 + 164, p0 = "A plant's tubes are ", w0 = "blood vessels, like ours.", X = (str) => NX520 + tw(str, NTS520, 700, FAM520), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 92 + g) + num(2, y2 + 44) + row(NX520, y2 + 60, p0) + row(xa, y2 + 60, w0, st > .5 ? "#8E86A8" : INK520);
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y2 + 44} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "A plant's tubes are water-carrying tubes", f2 = "and food-carrying tubes.", fz = 42, w = tw(f1, fz, 700, FAM520), cid = id520("mfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX520 - 40}" y="${y2 + 78}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX520 - 40}" y="${y2 + 136}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX520 + 4} ${y2 + 96} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX520 + 40}" y="${y2 + 126}" font-family="${FAM520}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX520 + 40}" y="${y2 + 184}" font-family="${FAM520}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  // line 3 (correct): two rows
  const y3 = y2 + 106 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX520, y3 + 60, "Blood carries digested food, water,") + row(NX520, y3 + 118, "oxygen and carbon dioxide.");
  // the doodles (right column): 1 a tree and a person, arrows out to every part; 2 a trunk with RED tubes before the fix, blue and orange
  // tubes after it (cross-faded); 3 a red drop of blood
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 110})">${TF(-50, 0, .1, tembusu520(t, { H: 1150 }))}${TF(50, 0, .1, body519(t, {}))}<path d="M-50 -60 l-30 -24 M-50 -60 l30 -24 M50 -60 l-30 -24 M50 -60 l30 -24" stroke="#1F8A4C" stroke-width="5" stroke-linecap="round"/></g>`;
  const trunkD = (inner) => `<path d="M-34 40 L-20 -50 H20 L34 40Z" fill="#A88458" stroke="#5E4028" stroke-width="5"/>${inner}`;
  s += `<g transform="translate(${bx} ${y2 + 50})">` + OP(1 - sw, trunkD(`<path d="M-8 34 V-44 M8 34 V-44" stroke="${RED519}" stroke-width="8" stroke-linecap="round"/>`))
    + OP(sw, trunkD(`<path d="M-8 34 V-44" stroke="${WAT515.ln}" stroke-width="8" stroke-linecap="round"/><path d="M8 34 V-44" stroke="${FOOD515.ln}" stroke-width="8" stroke-linecap="round"/>`)) + `</g>`;
  s += `<g transform="translate(${bx + 20} ${y3 + 60})">${drop519(t, 46, {})}</g>`;
  if (o.ptr) [y1 + 46, y2 + 44, y3 + 44].forEach((y, i) => { if (lit[i] > .5) s += ptr(y); });
  const Hh = 624 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK520}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }
