// e2art.js: TheOneApp, ADVENTURE S1 EP2 "The Nature Trail Mix-Up" (2 Dec 2026): every new prop and science picture, in code (as every
// set prop in the series): Basil's flower pot and the watering can's sprinkle, the trail signs (wrong ones carry their orange ? from the
// first frame), the NATURE TRAIL DAY banner, the trail map (two boxes / four boxes), the four crates, the SAME / DIFFERENT board, the
// grasshopper and its leafy plant, the red-leaf plant, the hibiscus, the rain tree, the pond, the mushroom log (fresh, dried in the sun,
// with new mushrooms), the earthworm, the ride worlds (inside the log: soft wood and white threads; the soil under it; the scoop of soil
// down to bacteria size), bacteria as rods, spheres and spirals only (no faces, no legs), the microscope and its views, the spore print,
// the damp wall with the moss and Uncle Lim's bucket, four kopi cups, Pip's Nature Notebook, the printer, Grandpa Chinchilla awake.
// Science: P3-definitions 2.1, 2.3, 2.4, 2.5, 2.9, 2.25, 2.26, 2.30, 2.30a, 2.33.
const Q_ = (t, x, y, k = .6) => wrongQ(t, x, y, k);
/* ---------------- the trail ---------------- */
const trailBanner = () => `<path d="M-460 -60 Q0 -10 460 -60" stroke="#6B4A2A" stroke-width="6" fill="none"/><rect x="-420" y="-70" width="840" height="130" rx="18" fill="#FFF8EA" ${OL(7)}/><rect x="-420" y="-70" width="840" height="44" rx="18" fill="#43BF6C"/><rect x="-420" y="-40" width="840" height="14" fill="#43BF6C"/><rect x="-420" y="-70" width="840" height="130" rx="18" fill="none" ${OL(7)}/>`
  + T(0, 38, "NATURE TRAIL DAY", 60, INK4, { ls: 3 }) + [[-380, 0], [380, 0]].map(([x]) => `<circle cx="${x}" cy="-48" r="9" fill="#FFC83A" ${OL(3)}/>`).join("");
// a little staked trail sign (txt, colour); o.q: a wrong sign (its orange ? from the first frame); o.w width
const trailSign = (t, txt, col = "#2FA84F", o = {}) => { const w = o.w || Math.max(220, tw(txt, 40, 700) + 60), qk = o.qk || .55;
  return shadowE(40, 6) + `<rect x="-9" y="-170" width="18" height="170" fill="#8A6A4A" ${OL(5)}/><g transform="rotate(${o.rot || -3} 0 -170)"><rect x="${-w / 2}" y="-236" width="${w}" height="86" rx="14" fill="${col}" ${OL(6)}/>${T(0, -178, txt, Math.min(40, 40 * (w - 40) / tw(txt, 40, 700)), "#fff", { ls: 1 })}</g>`
    + (o.q ? qBadge(t, -9, w / 2 + 8, -246, qk * (t >= (o.qt || 1e9) ? 1.7 : 1)) : ""); };
// an arrow sign on a post (the trail round the block)
const arrowSign = (txt, dir = 1) => shadowE(40, 6) + `<rect x="-9" y="-200" width="18" height="200" fill="#8A6A4A" ${OL(5)}/><g transform="scale(${dir} 1)"><path d="M-130 -250 H90 L140 -215 L90 -180 H-130 Z" fill="#FFC83A" ${OL(6)}/></g>${T(-10 * dir, -203, txt, 32, INK4, { ls: 1 })}`;
// the trail map board: two boxes (GLITCH's GREEN THINGS / OTHER THINGS, each with its ?) or the four groups; o.torn (the BACTERIA box torn off)
function trailMap(t, o = {}) { let s = shadowE(170, 10) + `<rect x="-14" y="-200" width="28" height="200" fill="#8A6A4A" ${OL(5)}/><rect x="-250" y="-520" width="500" height="340" rx="20" fill="#FFF8EA" ${OL(8)}/>` + T(0, -470, "TRAIL MAP", 40, INK4, { ls: 3 })
    + `<path d="M-200 -300 Q-120 -440 0 -360 T200 -330" stroke="#C9A06A" stroke-width="12" fill="none" stroke-dasharray="20 14"/>`;
  if (o.four) { const B = [["PLANTS", "#2FA84F"], ["ANIMALS", "#E36A12"], ["FUNGI", "#B0703A"], ["BACTERIA", "#5B3FD9"]];
    B.forEach(([L, c], i) => { if (i === 3 && o.torn) { s += `<path d="M${-230 + i * 115} -268 l100 0 l-10 70 l-90 -10 Z" fill="#E9DCC6" stroke="#C9B48A" stroke-width="3" stroke-dasharray="8 6"/>`; return; }
      s += `<rect x="${-232 + i * 116}" y="-270" width="104" height="70" rx="10" fill="${c}" ${OL(4)}/>` + T(-180 + i * 116, -228, L, Math.min(22, 22 * 96 / tw(L, 22, 700)), "#fff"); }); }
  else { s += `<rect x="-220" y="-280" width="200" height="80" rx="12" fill="#43BF6C" ${OL(5)}/>${T(-120, -230, "GREEN THINGS", 26, "#fff")}<rect x="20" y="-280" width="200" height="80" rx="12" fill="#9AA0A8" ${OL(5)}/>${T(120, -230, "OTHER THINGS", 26, "#fff")}`
    + (o.q ? qBadge(t, -9, 0, -310, .45) : ""); }
  return s; }
/* ---------------- the living things of the trail ---------------- */
// the green grasshopper (a head, a body, legs: six; long back legs), o.hop 0..1 a hop arc, o.flip
function grasshopper(t, o = {}) { const k = o.k || 1, sw = Math.sin(t * 6) * 3;
  const legs = `<path d="M-20 -20 L-60 -70 L-90 0" stroke="#3E8E2E" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M10 -18 L0 0 M30 -18 L36 0" stroke="#3E8E2E" stroke-width="7" stroke-linecap="round"/><path d="M-30 -20 L-70 -80 L-110 -4" stroke="#2E6E22" stroke-width="11" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  return `<g transform="scale(${o.flip ? -k : k} ${k})">` + legs + `<ellipse cx="0" cy="-34" rx="70" ry="24" fill="#6CC04A" ${OL(5)}/><path d="M-60 -40 Q-10 -64 50 -44" stroke="#4A9A32" stroke-width="5" fill="none"/>`
    + `<ellipse cx="66" cy="-44" rx="26" ry="22" fill="#7AD058" ${OL(5)}/><circle cx="76" cy="-50" r="7" fill="${INK4}"/><circle cx="78" cy="-52" r="2.5" fill="#fff"/>`
    + `<path d="M78 -62 Q110 -${110 + sw} 140 -${96 + sw}" stroke="#3E8E2E" stroke-width="4" fill="none"/><path d="M70 -64 Q96 -${118 - sw} 120 -${118 - sw}" stroke="#3E8E2E" stroke-width="4" fill="none"/></g>`; }
// a leafy green plant (the grasshopper's) in the soil: leaves, stem; o.roots shows the roots in a cut-away pot
function leafyPlant(t, o = {}) { const sw = Math.sin(t * 1.3) * 2; let s = shadowE(120, 10);
  if (o.roots) s += `<rect x="-150" y="0" width="300" height="200" rx="16" fill="#8A5E3E" ${OL(6)}/>` + [[-60, 150], [0, 180], [60, 150], [-100, 110], [100, 110]].map(([x, y]) => `<path d="M0 6 Q${x * .5} ${y * .5} ${x} ${y}" stroke="#F1E2C2" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("");
  s += `<g transform="rotate(${n2(sw)})"><path d="M0 0 C -6 -80 6 -160 0 -240" stroke="${LEAFD}" stroke-width="12" fill="none"/>`;
  [[-1, -70, 1], [1, -110, 1.1], [-1, -150, 1.15], [1, -190, 1], [-1, -225, .8]].forEach(([d, y, kk]) => { s += `<path d="M0 ${y} C ${d * 40 * kk} ${y - 40 * kk} ${d * 120 * kk} ${y - 40 * kk} ${d * 150 * kk} ${y - 10}  C ${d * 110 * kk} ${y + 14} ${d * 50 * kk} ${y + 14} 0 ${y} Z" fill="${o.col || LEAFG}" stroke="${o.colD || LEAFD}" stroke-width="5"/><path d="M0 ${y} Q${d * 70 * kk} ${y - 22} ${d * 140 * kk} ${y - 10}" stroke="${o.colD || LEAFD}" stroke-width="3" fill="none"/>`; });
  return s + `</g>`; }
// the red-leaf plant (still a plant!): a pot, a stem, deep red leaves
const redLeafPlant = (t) => potT(170, 120, "#C9683A") + `<g transform="translate(0 -120)">${leafyPlant(t, { col: "#C8343A", colD: "#7A1C22" })}</g>`;
// the hibiscus: a leafy shrub with big red flowers (o.k)
function hibiscus(t, o = {}) { const sw = Math.sin(t * 1.1) * 1.5; let s = shadowE(170, 12) + `<g transform="rotate(${n2(sw)})"><path d="M0 0 V-160 M0 -120 L-60 -210 M0 -140 L70 -230" stroke="#6B4A2A" stroke-width="14" stroke-linecap="round"/>`;
  [[-110, -230, 90], [-20, -290, 110], [100, -250, 95], [-130, -150, 70], [120, -160, 75], [10, -200, 90]].forEach(([x, y, r]) => { s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .78}" fill="#3F9E4A" ${OL(5)}/>`; });
  [[-100, -260], [60, -300], [120, -200], [-40, -180]].forEach(([x, y], i) => { s += TF(x, y, .9 + .1 * i % 2, [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-24" rx="20" ry="28" fill="#E5363A" stroke="#9A1C22" stroke-width="3" transform="rotate(${a})"/>`).join("") + `<circle r="9" fill="#FFD23F"/><path d="M0 0 L14 -40" stroke="#FFD23F" stroke-width="4"/>`); });
  return s + `</g>`; }
// the rain tree (a trunk and a wide umbrella canopy); o.k
const rainTree = (t) => { const sw = Math.sin(t * .8) * 1.2; return shadowE(320, 18) + `<path d="M-40 0 Q-30 -200 -60 -360 L60 -360 Q30 -200 40 0 Z" fill="#7A5534" ${OL(7)}/><path d="M-20 -300 L-170 -420 M20 -300 L190 -430" stroke="#7A5534" stroke-width="30" stroke-linecap="round"/>`
  + `<g transform="rotate(${n2(sw)} 0 -400)">${[[-300, -440, 170], [-120, -520, 200], [100, -530, 210], [300, -450, 170], [0, -430, 220]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .55}" fill="#4FAE52" ${OL(6)}/>`).join("")}</g>`; };
// the pond (an oval of water with a lily pad and ripples)
const pondP = (t) => `<ellipse cx="0" cy="0" rx="300" ry="80" fill="#3A8DFF" ${OL(7)}/><ellipse cx="0" cy="-6" rx="270" ry="64" fill="#6FB6FF"/>` + [0, 1].map((i) => `<ellipse cx="${-80 + i * 150}" cy="${-4 + i * 8}" rx="${n2(30 + 20 * ((t * .6 + i / 2) % 1))}" ry="${n2(8 + 5 * ((t * .6 + i / 2) % 1))}" fill="none" stroke="#fff" stroke-width="3" opacity="${n2(1 - ((t * .6 + i / 2) % 1))}"/>`).join("") + `<path d="M100 -10 a40 16 0 1 0 1 0 Z" fill="#3F9E4A" stroke="#2E6E22" stroke-width="3"/>`;
// the mushroom log: o.dry (drooping, dried caps in the sun), o.extra (new little mushrooms: after a week in the dark), o.k
function logP(t, o = {}) { const d = o.dry || 0, ex = o.extra || 0; let s = shadowE(200, 14) + `<rect x="-200" y="-90" width="400" height="90" rx="40" fill="#8A5E3E" ${OL(7)}/><ellipse cx="200" cy="-45" rx="24" ry="44" fill="#C9A06A" ${OL(6)}/><ellipse cx="200" cy="-45" rx="12" ry="24" fill="none" stroke="#8A6A3A" stroke-width="3"/><path d="M-170 -60 H120 M-150 -30 H60" stroke="#6E4A30" stroke-width="5" stroke-linecap="round"/>`;
  const mush = (x, h, r, col) => `<g transform="translate(${x} -86) rotate(${n2(d * 18 * (x > 0 ? 1 : -1))})"><rect x="-10" y="${-h}" width="20" height="${h}" fill="#F4E7D2" ${OL(4)}/><path d="M${-r} ${-h + 8} Q0 ${-h - r * 1.3 + d * r * .9} ${r} ${-h + 8} Z" fill="${col}" ${OL(5)}/></g>`;
  const col = d > .5 ? "#A9865E" : "#C8702E";
  s += mush(-110, 60 - 16 * d, 50, col) + mush(-30, 82 - 24 * d, 62, col) + mush(70, 54 - 14 * d, 44, col);
  if (ex > 0) [[130, .5], [-160, .7], [20, .6]].forEach(([x, kk], i) => { const u = clamp(ex * 3 - i); if (u > 0) s += TF(x, 0, kk * eo(u), mush(0, 50, 36, "#D9823B")); });
  if (d > .5) for (let i = 0; i < 4; i++) { const u = (t * .5 + i / 4) % 1; s += `<path d="M${-120 + i * 70} ${-170 - 80 * u} q10 -14 0 -28 q-10 -14 0 -28" stroke="#FFB060" stroke-width="5" fill="none" opacity="${n2(.6 * (1 - u))}"/>`; }
  return s; }
// the earthworm (a pink segmented worm), length L, wiggling; o.peek: only the front end out of the soil
function earthworm(t, o = {}) { const L = o.L || 300, n = 14, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([-L / 2 + L * u, Math.sin(u * 6 + t * 5) * 14 * (o.amp || 1)]); }
  const d = "M" + pts.map((p) => p.map(n2).join(" ")).join(" L"); const hx = pts[n][0], hy = pts[n][1];
  return `<path d="${d}" stroke="${INK4}" stroke-width="${(o.w || 44) + 10}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="#E98A9A" stroke-width="${o.w || 44}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    + pts.filter((_, i) => i % 2 === 1 && i < n).map(([x, y]) => `<path d="M${n2(x)} ${n2(y - (o.w || 44) / 2 + 4)} V${n2(y + (o.w || 44) / 2 - 4)}" stroke="#C9657A" stroke-width="4"/>`).join("")
    + `<rect x="${n2(pts[Math.round(n * .7)][0] - 18)}" y="${n2(pts[Math.round(n * .7)][1] - (o.w || 44) / 2)}" width="36" height="${o.w || 44}" rx="10" fill="#D9707F"/>`
    + `<circle cx="${n2(hx + 6)}" cy="${n2(hy - 6)}" r="${n2((o.w || 44) * .12)}" fill="#fff" opacity=".5"/>`; }
// Basil's flower pot: the back half (behind him) and the front half with the soil rim (in front of his legs)
const bigPotBack = () => `<ellipse cx="0" cy="-260" rx="260" ry="46" fill="#7A3E22" ${OL(7)}/>`;
const bigPotFront = () => shadowE(230, 16) + `<path d="M-260 -260 L260 -260 L210 0 L-210 0 Z" fill="#D9784A" ${OL(8)}/><rect x="-280" y="-290" width="560" height="70" rx="20" fill="#E58A5C" ${OL(7)}/><path d="M-200 -170 H200" stroke="#C0653A" stroke-width="8" stroke-linecap="round"/>`;
// the sign on a string round Basil's chest: PLANT · WATER DAILY with its orange ? (the review note) and later ✗
const chestSign = (t, o = {}) => `<path d="M-120 -150 L0 -260 L120 -150" stroke="#6B4A2A" stroke-width="5" fill="none"/><g transform="rotate(${n2(3 * Math.sin(t * 2))})"><rect x="-170" y="-150" width="340" height="150" rx="16" fill="#FFF8EA" ${OL(7)}/>${T(0, -88, "PLANT", 56, "#2FA84F", { ls: 3 })}${T(0, -34, "WATER DAILY", 38, INK4, { ls: 1 })}</g>` + qBadge(t, -9, 175, -150, (o.qk || .6));
// the watering can held up high, tilted, its sprinkle of drops falling (o.pour 0..1)
function sprinkle(t, o = {}) { let s = TF(0, 0, 1, canP(t, -38, 1)); for (let i = 0; i < 14; i++) { const u = ((t * 1.6) + i / 14) % 1; s += `<path d="M${n2(-170 - (i % 5) * 16 + 30 * u)} ${n2(-40 + 420 * u)} q-6 14 0 22 q6 -8 0 -22 Z" fill="#6FB6FF" stroke="#2B6FD0" stroke-width="2" opacity="${n2(1 - u * .6)}"/>`; } return s; }
// Pip's fat Nature Notebook (drawings poking out); o.open: the flipping pages (FLAP FLAP!)
function notebook(t, o = {}) { let s = `<g transform="rotate(-6)">`;
  for (let i = 0; i < 5; i++) s += `<rect x="${-150 + i * 18}" y="${-230 - i * 14}" width="120" height="90" rx="6" fill="#fff" ${OL(3)} transform="rotate(${-20 + i * 11} ${-90 + i * 18} ${-190 - i * 14})"/><circle cx="${-90 + i * 18}" cy="${-190 - i * 14}" r="14" fill="${["#43BF6C", "#FF9838", "#C8702E", "#3A8DFF", "#E5363A"][i]}" transform="rotate(${-20 + i * 11} ${-90 + i * 18} ${-190 - i * 14})"/>`;
  s += `<rect x="-170" y="-200" width="340" height="230" rx="18" fill="#3F7E4A" ${OL(7)}/><rect x="-150" y="-180" width="300" height="190" rx="10" fill="#4F9A5A"/>${T(0, -110, "NATURE", 40, "#FFF8EA", { ls: 3 })}${T(0, -60, "NOTEBOOK", 34, "#FFF8EA", { ls: 2 })}<path d="M-140 -10 H140" stroke="#FFF8EA" stroke-width="4" opacity=".5"/>`;
  return s + `</g>`; }
// the notebook page with Grandpa Chinchilla's sketch and a big ?
const grandpaSketch = (t) => `<rect x="-300" y="-220" width="600" height="440" rx="10" fill="#FFFBEF" ${OL(8)}/>` + [...Array(8)].map((_, i) => `<path d="M-270 ${-160 + i * 50} H270" stroke="#BFD9F2" stroke-width="3"/>`).join("") + `<path d="M-250 -220 V220" stroke="#F2A6A6" stroke-width="4"/>`
  + TF(-40, 190, .62, grandpaBust(t, { sketch: 1 })) + T(-40, -170, "GRANDPA", 34, "#5B6B8A", { ls: 2 }) + BIGT(190, 40, "?", 190, "#FF8A1F", { sw: .1 });
// Grandpa Chinchilla, awake (a bust: an older grey chinchilla, white eyebrows, little glasses, a cardigan); o.wave a paw
function grandpaBust(t, o = {}) { const br = 1 + .02 * Math.sin(t * 1.8), wv = o.wave ? 18 * Math.sin(t * 9) : 0;
  return `<g transform="scale(1 ${n2(br)})"><path d="M-170 0 Q-170 -200 0 -210 Q170 -200 170 0 Z" fill="#7F9DBF" ${OL(7)}/><path d="M-40 -205 L0 -60 L40 -205" fill="#E9EBEF" ${OL(5)}/>`
    + `<circle cx="-110" cy="-430" r="66" fill="#A9AFB9" ${OL(7)}/><circle cx="-110" cy="-430" r="38" fill="#E8B9C2"/><circle cx="110" cy="-430" r="66" fill="#A9AFB9" ${OL(7)}/><circle cx="110" cy="-430" r="38" fill="#E8B9C2"/>`
    + `<ellipse cx="0" cy="-330" rx="130" ry="112" fill="#B2B8C2" ${OL(7)}/><circle cx="-46" cy="-345" r="16" fill="${INK4}"/><circle cx="46" cy="-345" r="16" fill="${INK4}"/><circle cx="-40" cy="-351" r="5" fill="#fff"/><circle cx="52" cy="-351" r="5" fill="#fff"/>`
    + `<g fill="none" stroke="#6B4A2A" stroke-width="6"><circle cx="-46" cy="-345" r="30"/><circle cx="46" cy="-345" r="30"/><path d="M-16 -345 h32"/></g>`
    + `<path d="M-84 -392 q22 -18 46 -6 M38 -398 q22 -12 46 6" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-298" rx="14" ry="10" fill="#D98A9A"/><path d="M-20 -276 q20 16 40 0" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + `<path d="M-24 -292 L-110 -306 M-24 -286 L-110 -280 M24 -292 L110 -306 M24 -286 L110 -280" stroke="#fff" stroke-width="3"/>`
    + (o.wave ? `<g transform="rotate(${n2(-30 + wv)} 150 -120)"><rect x="140" y="-300" width="60" height="190" rx="30" fill="#7F9DBF" ${OL(6)}/><ellipse cx="170" cy="-310" rx="40" ry="34" fill="#A9AFB9" ${OL(5)}/></g>` : "") + (o.thumb ? `<g transform="translate(170 -230)"><ellipse rx="44" ry="38" fill="#A9AFB9" ${OL(5)}/><rect x="-12" y="-80" width="26" height="56" rx="13" fill="#A9AFB9" ${OL(5)}/></g>` : "") + `</g>`; }
/* ---------------- sorting: the four crates, the board, the picture cards ---------------- */
const CRATE = { PLANTS: ["#2FA84F", "plant"], ANIMALS: ["#E36A12", "cat"], FUNGI: ["#B0703A", "mushroom"], BACTERIA: ["#5B3FD9", "bacteria"] };
// a wooden crate with its label; o.q: the ? in the label's icon spot (until the group is met: o.icon from t), o.open lid, o.fill (cards in it)
function crateP(t, name, o = {}) { const [c, ic] = CRATE[name]; let s = shadowE(170, 12) + `<path d="M-170 -220 L170 -220 L156 0 L-156 0 Z" fill="#D7A86E" ${OL(7)}/>` + [-150, -80, -10].map((y) => `<path d="M-162 ${y} H162" stroke="#B9854A" stroke-width="10"/>`).join("");
  if (o.fill) s += o.fill.slice(0, 4).map((k, i) => TF(-90 + i * 60, -230, .34, `<g transform="rotate(${-10 + i * 7})">${picCardE2(k)}</g>`)).join("");
  s += `<rect x="-140" y="-190" width="280" height="96" rx="14" fill="${c}" ${OL(6)}/>` + T(26, -126, name, Math.min(40, 40 * 190 / tw(name, 40, 700)), "#fff", { ls: 1 })
    + `<circle cx="-104" cy="-142" r="34" fill="#fff" ${OL(4)}/>`;
  const icT = o.icon === undefined ? -9 : o.icon;
  if (t >= icT) s += TF(-104, -142, .3 * (icT > -9 ? spring(t, icT, .4) : 1), `<g transform="translate(0 -20)">${ICONE2[ic]()}</g>`);
  else s += T(-104, -126, "?", 50, "#FF8A1F", { x: `stroke="${INK4}" stroke-width="4" paint-order="stroke"` });
  return s; }
// more picture icons (the trail's living things) and the picture card
const ICONE2 = { ...ICON,
  hibiscus: () => `<g transform="translate(0 80) scale(.42)">${hibiscus(0)}</g>`,
  tree: () => `<g transform="translate(0 84) scale(.22)">${rainTree(0)}</g>`,
  grass: () => `<g transform="translate(0 50)">${[...Array(9)].map((_, i) => `<path d="M${-60 + i * 15} 0 Q${-64 + i * 15} -60 ${-50 + i * 15 + (i % 2 ? 14 : -8)} -${90 + (i % 3) * 16}" stroke="#3F9E4A" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("")}</g>`,
  grasshopper: () => `<g transform="translate(-20 40) scale(.9)">${grasshopper(0)}</g>`,
  bird: () => `<g transform="translate(0 30)"><ellipse cx="0" cy="-30" rx="60" ry="42" fill="#3A8DFF" ${OL(5)}/><circle cx="46" cy="-62" r="30" fill="#3A8DFF" ${OL(5)}/><circle cx="54" cy="-68" r="6" fill="${INK4}"/><path d="M74 -62 L100 -56 L74 -50 Z" fill="#FFC83A" ${OL(3)}/><path d="M-20 -40 Q-60 -90 -90 -50 Q-50 -40 -20 -20 Z" fill="#2B6FD0" ${OL(4)}/><path d="M-10 12 V26 M14 12 V26" stroke="#FF9838" stroke-width="5"/></g>`,
  worm: () => `<g transform="translate(0 -10) scale(.55)">${earthworm(0, { L: 260 })}</g>`,
  bacteria: () => `<g transform="translate(0 -20)">${bactRod(0, -40, 20, .3)}${bactSphere(-40, 30)}${bactSpiral(40, 30, .7)}</g>`,
  moss: () => `<g transform="translate(0 30)">${mossPatch(0, 1, .5)}</g>`,
  micro: () => `<g transform="translate(0 -10)"><circle r="70" fill="#E8F6F2" ${OL(5)}/>${bactRod(-20, -10, 0, .7)}${bactSpiral(20, 30, .5)}</g>`,
};
const NAMEE2 = { ...ICONNAME, hibiscus: "HIBISCUS", tree: "RAIN TREE", grass: "GRASS", grasshopper: "GRASSHOPPER", bird: "BIRD", worm: "EARTHWORM", bacteria: "BACTERIA", moss: "MOSS", micro: "MICROSCOPE PHOTO" };
const picCardE2 = (k) => `<rect x="-120" y="-150" width="240" height="300" rx="22" fill="#fff" ${OL(7)}/><g transform="translate(0 -30)">${ICONE2[k]()}</g><rect x="-100" y="80" width="200" height="54" rx="12" fill="#F3EEE2"/>${T(0, 120, NAMEE2[k], Math.min(40, 40 * 190 / tw(NAMEE2[k], 40, 700)), INK4)}`;
// the SAME / DIFFERENT board: two columns; rows appear at their times [[col, text, t0], ...]
function sameDiff(t, rows, o = {}) { let s = `<rect x="-640" y="-380" width="1280" height="760" rx="30" fill="#FFF8EA" ${OL(10)} filter="url(#drop)"/><rect x="-640" y="-380" width="640" height="110" rx="30" fill="#2FA84F"/><rect x="0" y="-380" width="640" height="110" rx="30" fill="#E36A12"/><rect x="-640" y="-300" width="1280" height="30" fill="#FFF8EA"/><path d="M0 -380 V380" stroke="${INK4}" stroke-width="8"/><rect x="-640" y="-380" width="1280" height="760" rx="30" fill="none" ${OL(10)}/>`
    + T(-320, -305, "SAME", 62, "#fff", { ls: 4 }) + T(320, -305, "DIFFERENT", 62, "#fff", { ls: 4 });
  const n = [0, 0]; for (const [col, txt, t0, ic] of rows) { const i = col === "S" ? 0 : 1, y = -190 + n[i]++ * 108; if (t < t0 - .02) continue;
    const fs = Math.min(42, 42 * 520 / tw(txt, 42, 700)); s += TF(i ? 320 : -320, y, spring(t, t0, .35), `<rect x="-290" y="-44" width="580" height="88" rx="16" fill="#fff" ${OL(5)}/>` + T(ic ? 24 : 0, 15, txt, fs, INK4) + (ic ? TF(-250, 0, .5, ic) : "")); }
  return s; }
// the checklist of EP1's six (the SAME column for plants and animals)
const checkSix = (t, t0) => [["NEED", "WATER"], ["NEED", "FOOD"], ["NEED", "AIR"], ["GROW", ""], ["RESPOND", ""], ["REPRODUCE", ""]].map(([a, b], i) => t < t0 + i * .25 ? "" : TF(-420 + (i % 3) * 420, -90 + Math.floor(i / 3) * 190, spring(t, t0 + i * .25, .35), `<rect x="-190" y="-70" width="380" height="140" rx="22" fill="#fff" ${OL(6)}/>${tickA1(-140, 0, .9)}${T(30, b ? -6 : 16, a, 44, P.leafDeep)}${b ? T(30, 44, b, 44, INK4) : ""}`)).join("");
/* ---------------- Uncle Lim's four kopi cups ---------------- */
// on the stone table: four cups the same; o.chip (cup 3 has a tiny chip on the rim), o.lift (which cup is raised), o.glass (seen through his reading glasses)
function kopiRow(t, o = {}) { let s = ""; for (let i = 0; i < 4; i++) { const x = -270 + i * 180, up = o.lift === i ? -60 : 0;
    s += TF(x, up, 2.1, kopiCup()) + (o.chip && i === 2 ? `<path d="M${x + 22} ${up - 118} l16 0 l-6 14 Z" fill="#E9DCC6" ${OL(3)}/>` : "")
      + [0, 1].map((j) => `<path d="M${x - 14 + j * 24} ${up - 130} q-10 -18 0 -34 q10 -16 0 -32" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity="${n2(.4 + .3 * Math.sin(t * 3 + i + j))}"/>`).join(""); }
  return s; }
const stoneTable = () => shadowE(260, 16) + `<rect x="-40" y="-180" width="80" height="180" fill="#B9B4AC" ${OL(7)}/><ellipse cx="0" cy="-190" rx="300" ry="56" fill="#CFCAC2" ${OL(8)}/><ellipse cx="0" cy="-200" rx="290" ry="46" fill="#DDD8D0"/>`;
const readingGlasses = () => `<g fill="none" stroke="#6B4A2A" stroke-width="18"><circle cx="-260" cy="0" r="230"/><circle cx="260" cy="0" r="230"/><path d="M-30 0 q30 -30 60 0"/></g>`;
/* ---------------- the ride worlds ---------------- */
// MOVE 1: inside the log, under the mushroom: soft brown wood, white threads everywhere, the stalk going up overhead; o.crumble 0..1 the
// floor gives way (crumbs falling round the threads); o.dark
function logWorld(t, o = {}) { const cr = o.crumble || 0; let s = `<defs><linearGradient id="lwG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E4A2E"/><stop offset=".6" stop-color="#A77A4E"/><stop offset="1" stop-color="#8A6038"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#lwG)"/>`;
  for (let i = 0; i < 9; i++) s += `<path d="M0 ${80 + i * 120} Q480 ${40 + i * 120 + 30 * Math.sin(i)} 960 ${90 + i * 120} T1920 ${70 + i * 120}" stroke="#7A5232" stroke-width="10" fill="none" opacity=".5"/>`;
  // the mushroom's stalk coming down from the cap above (light at the very top)
  s += `<rect x="860" y="-20" width="200" height="300" fill="#F4E7D2" ${OL(8)}/><path d="M880 280 Q960 330 1040 280" fill="#F4E7D2" ${OL(6)}/><rect x="0" y="0" width="1920" height="40" fill="#FFE9B0" opacity=".35"/>`;
  // white threads (hyphae) spreading through the wood, joined to the stalk's base
  for (let i = 0; i < 16; i++) { const a = -Math.PI * .95 + i * Math.PI * .12, L = 900 + 300 * Math.sin(i * 1.7), w = Math.sin(t * 1.5 + i) * 20;
    s += `<path d="M960 300 Q${n2(960 + Math.cos(a) * L * .4 + w)} ${n2(300 + Math.abs(Math.sin(a)) * 200 + 260)} ${n2(960 + Math.cos(a) * L)} ${n2(300 + Math.abs(Math.sin(a)) * L * .5 + 280)}" stroke="#FFFDF6" stroke-width="${7 - (i % 3)}" fill="none" stroke-linecap="round" opacity=".92"/>`; }
  // the floor (soft wood) at y 880; crumbling: chunks drop away
  s += `<path d="M0 880 Q480 860 960 885 T1920 870 V1080 H0 Z" fill="#B88A5A" ${OL(6)}/>`;
  for (let i = 0; i < 18; i++) { const x = 60 + i * 105, f = clamp(cr * 1.6 - (i % 5) * .12); if (f <= 0) { s += `<rect x="${x}" y="${900 + (i % 3) * 40}" width="40" height="26" rx="8" fill="#9A6E44" opacity=".7"/>`; continue; }
    s += `<rect x="${x}" y="${n2(900 + (i % 3) * 40 + 400 * f * f)}" width="40" height="26" rx="8" fill="#9A6E44" transform="rotate(${n2(f * 90 * (i % 2 ? 1 : -1))} ${x + 20} ${900 + (i % 3) * 40})"/>`; }
  if (cr > 0) { // 3 Dec 2026 (the teacher: make the crumble clearly visible): cracks, falling slabs, dust
    s += `<path d="M0 960 Q960 1000 1920 950 V1080 H0 Z" fill="#2A1A0E" opacity="${n2(clamp(cr * 3))}"/>`;
    for (let i = 0; i < 7; i++) { const x0 = 80 + i * 270, g = clamp(cr * 4 - i * .25); if (g <= 0) continue;
      s += `<path d="M${x0} 884 l${n2(30 * g)} ${n2(25 * g)} l${n2(-20 * g)} ${n2(28 * g)} l${n2(36 * g)} ${n2(30 * g)}" stroke="#4A2E1A" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
    for (let i = 0; i < 12; i++) { const x = 20 + i * 160, d = (i * .37) % 1 * .45, f = clamp((cr * 1.4 - d) / .8); if (f <= 0) { s += `<path d="M${x} 960 h150 l-10 120 h-130 Z" fill="#A87A4A" ${OL(5)}/>`; continue; }
      const y = 960 + 520 * f * f, r = (i % 2 ? 1 : -1) * 70 * f;
      s += `<g transform="translate(${x + 75} ${n2(y + 60)}) rotate(${n2(r)})"><path d="M-75 -60 h150 l-10 120 h-130 Z" fill="#A87A4A" ${OL(5)}/><path d="M-50 -20 h60 M-30 20 h70" stroke="#7A5232" stroke-width="6"/></g>`;
      if (f < 1) for (let k = 0; k < 3; k++) s += `<circle cx="${n2(x + 30 + k * 45)}" cy="${n2(930 - 70 * f - k * 16)}" r="${n2(34 + 110 * f)}" fill="#F2DFC0" opacity="${n2(.75 * (1 - f * .8))}"/>`; } }
  for (let i = 0; i < 24; i++) { const x = (i * 83 + 40) % 1920, y = ((t * 30 + i * 47) % 1080); s += `<circle cx="${x}" cy="${n2(y)}" r="${3 + i % 3}" fill="#F6E2C0" opacity=".35"/>`; }
  return s + (o.dark ? `<rect width="1920" height="1080" fill="#1A1006" opacity="${o.dark}"/>` : ""); }
// under the log: the soil, a soft pile of dead leaves, the earthworm's tunnel; o.worm 0..1 (the giant earthworm slides past like a train)
function soilUnder(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#5A3A22"/>` + [...Array(60)].map((_, i) => `<ellipse cx="${(i * 197) % 1920}" cy="${(i * 113) % 1080}" rx="${10 + i % 14}" ry="${7 + i % 9}" fill="${["#6E4A2E", "#4A2E1A", "#7A5638"][i % 3]}" opacity=".8"/>`).join("")
    + `<rect x="0" y="0" width="1920" height="140" fill="#8A5E3E" ${OL(6)}/>` + T(960, 90, "", 10, "#fff");
  if (o.low) s += `<path d="M-50 420 Q480 360 960 420 T1970 420 V900 Q1440 930 960 905 T-50 900 Z" fill="#3E2614"/><path d="M-50 900 Q480 885 960 905 T1970 900 V1090 H-50 Z" fill="#6E4A2E" ${OL(5)}/>`;   // a taller tunnel with a floor
  else s += `<path d="M-50 520 Q480 440 960 520 T1970 520 V760 Q1440 840 960 760 T-50 760 Z" fill="#3E2614"/>`;   // the tunnel
  for (let i = 0; i < 16; i++) { const x = 300 + (i % 8) * 170, y = 960 - Math.floor(i / 8) * 40; s += `<path d="M${x} ${y} q60 -50 120 0 q-60 40 -120 0 Z" fill="${["#B5682E", "#C88A3A", "#8A5A2A", "#D9A24A"][i % 4]}" ${OL(4)} transform="rotate(${(i * 23) % 50 - 25} ${x + 60} ${y})"/>`; }
  if (o.worm !== undefined) { const x = lerp(2600, -900, o.worm); s += TF(x, o.low ? 600 : 640, 1, earthworm(t, { L: 1500, w: 190, amp: 1.2 })); }
  return s; }
// MOVE 2: the scoop of soil, down to bacteria size: soil grains like boulders, a pale root, white threads, the trickle, the pool
function soilWorld(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#3E2A18"/>`;
  const G = [[160, 180, 210], [620, 90, 180], [1180, 150, 230], [1700, 220, 200], [380, 620, 190], [900, 560, 160], [1480, 640, 220], [120, 980, 200], [760, 1000, 230], [1300, 1060, 210], [1860, 900, 190]];
  for (const [x, y, r] of G) s += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .78}" fill="#8A6A48" ${OL(7)}/><ellipse cx="${x - r * .3}" cy="${y - r * .3}" rx="${r * .3}" ry="${r * .18}" fill="#B5946A" opacity=".6"/>`;
  if (o.root !== false) s += `<path d="M1040 -20 C 1000 200 1110 340 1050 560 S 980 900 1020 1100" stroke="#F1E2C2" stroke-width="46" fill="none" ${""} stroke-linecap="round"/><path d="M1040 -20 C 1000 200 1110 340 1050 560 S 980 900 1020 1100" stroke="${INK4}" stroke-width="56" fill="none" opacity=".25"/>` + [[1060, 300, 1200, 380], [1040, 620, 880, 700]].map(([a, b, c, d]) => `<path d="M${a} ${b} Q${(a + c) / 2} ${b - 30} ${c} ${d}" stroke="#F1E2C2" stroke-width="16" fill="none" stroke-linecap="round"/>`).join("");
  if (o.threads !== false) for (let i = 0; i < 7; i++) s += `<path d="M${-40 + i * 60} ${300 + i * 90} Q${400 + 30 * Math.sin(t + i)} ${360 + i * 60} ${760 + i * 30} ${420 + i * 70}" stroke="#FFFDF6" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`;
  if (o.water) { const w = o.water; s += `<path d="M${n2(1500 - 600 * w)} -20 Q${1400 - 300 * w} 300 ${n2(1300 - 200 * w)} ${n2(-20 + 1100 * Math.min(1, w * 1.3))}" stroke="#6FB6FF" stroke-width="${n2(40 + 120 * w)}" fill="none" stroke-linecap="round" opacity=".8"/>`; }
  return s; }
// the pool among the grains: water everywhere, bacteria drifting: rods, spheres, spirals (no faces, no legs)
const bactRod = (x, y, rot = 0, k = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${k})"><rect x="-70" y="-24" width="140" height="48" rx="24" fill="#9FD88A" ${OL(5)}/><rect x="-50" y="-12" width="70" height="10" rx="5" fill="#fff" opacity=".4"/></g>`;
const bactSphere = (x, y, k = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${k})"><circle r="30" fill="#F2B6D0" ${OL(5)}/><circle cx="-9" cy="-9" r="8" fill="#fff" opacity=".45"/></g>`;
const bactSpiral = (x, y, k = 1, ph = 0) => { let d = ""; for (let i = 0; i <= 40; i++) { const u = i / 40; d += (i ? " L" : "M") + n2(-90 + 180 * u) + " " + n2(22 * Math.sin(u * Math.PI * 4 + ph)); } return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${k})"><path d="${d}" stroke="${INK4}" stroke-width="26" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#FFC46B" stroke-width="16" fill="none" stroke-linecap="round"/></g>`; };
function bactPool(t, o = {}) { let s = `<defs><radialGradient id="bpG" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#BFE6FF"/><stop offset="1" stop-color="#4A9AD8"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#bpG)"/>`
    + [[0, 0, 260], [1920, 0, 300], [0, 1080, 280], [1920, 1080, 260], [960, -60, 200]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .8}" fill="#8A6A48" ${OL(7)}/>`).join("");
  const B = o.items || [["r", 300, 300], ["s", 520, 220], ["p", 1500, 260], ["r", 1650, 520], ["s", 260, 640], ["p", 420, 860], ["s", 1300, 860], ["r", 1700, 880], ["s", 1180, 180], ["p", 760, 940]];
  B.forEach(([k, x, y], i) => { const dx = 30 * Math.sin(t * .7 + i * 1.3), dy = 20 * Math.cos(t * .6 + i), r = 20 * Math.sin(t * .5 + i);
    s += k === "r" ? bactRod(x + dx, y + dy, r, o.k || 1) : k === "s" ? bactSphere(x + dx, y + dy, o.k || 1) : bactSpiral(x + dx, y + dy, o.k || 1, t * 3 + i); });
  for (let i = 0; i < 14; i++) { const u = (t * .2 + i / 14) % 1; s += `<circle cx="${(i * 137) % 1920}" cy="${n2(1080 - 1100 * u)}" r="${4 + i % 4}" fill="#fff" opacity="${n2(.5 * (1 - u))}"/>`; }
  return s; }
// a cut-away of the scoop: the root, the earthworm's tunnel, the white threads, the bacteria, each with its crate's colour tag
function scoopCut(t, t0s) { let s = `<path d="M-520 -120 Q0 -220 520 -120 L460 300 Q0 380 -460 300 Z" fill="#6E4A2E" ${OL(9)}/>` + [...Array(30)].map((_, i) => `<circle cx="${-420 + (i * 97) % 840}" cy="${-80 + (i * 61) % 340}" r="${6 + i % 8}" fill="#8A6A48"/>`).join("")
    + `<path d="M-200 -180 C -220 -40 -160 80 -200 280" stroke="#F1E2C2" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M80 40 Q200 0 360 60" stroke="#3E2614" stroke-width="40" stroke-linecap="round" fill="none"/>` + TF(250, 50, .25, earthworm(t, { L: 400 }))
    + `<path d="M-60 -60 Q20 -10 -20 100 M-60 -60 Q-120 40 -60 150" stroke="#FFFDF6" stroke-width="5" fill="none"/>` + `<circle cx="160" cy="220" r="46" fill="#BFE6FF" ${OL(4)}/>` + bactRod(150, 210, 20, .25) + bactSpiral(170, 235, .2);
  const tags = [["PLANTS", -400, 40], ["ANIMALS", 300, -150], ["FUNGI", -60, 260], ["BACTERIA", 330, 330]];
  tags.forEach(([n, x, y], i) => { if (t >= t0s[i] - .02) s += TF(x, y, spring(t, t0s[i], .4), tpill(0, 0, n, 34, CRATE[n][0], "#fff", { w: 700 })); });
  return s; }
/* ---------------- the microscope, its views, the scoop, the spore print ---------------- */
const microscopeP = () => shadowE(160, 12) + `<rect x="-150" y="-40" width="300" height="40" rx="12" fill="#3A4A5A" ${OL(6)}/><path d="M40 -40 Q120 -200 40 -360" stroke="#3A4A5A" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M40 -40 Q120 -200 40 -360" stroke="${INK4}" stroke-width="56" fill="none" opacity=".25"/>`
  + `<rect x="-110" y="-170" width="180" height="24" rx="6" fill="#6B7C8C" ${OL(5)}/><rect x="-70" y="-176" width="70" height="12" rx="4" fill="#DDEAF5" ${OL(3)}/>`
  + `<g transform="rotate(-22 -20 -360)"><rect x="-60" y="-470" width="80" height="230" rx="16" fill="#E8EEF4" ${OL(6)}/><rect x="-46" y="-520" width="52" height="60" rx="10" fill="#3A4A5A" ${OL(5)}/><rect x="-44" y="-250" width="48" height="50" rx="8" fill="#3A4A5A" ${OL(5)}/></g>` + `<circle cx="110" cy="-200" r="26" fill="#6B7C8C" ${OL(5)}/>`;
// the view down the microscope (a bright circle): "bact" rods and spirals, or "moss" tiny leaves on thin stems
function microView(t, kind, o = {}) { let s = `<defs><clipPath id="mvC"><circle r="420"/></clipPath></defs><circle r="450" fill="#1A1A22"/><g clip-path="url(#mvC)"><rect x="-420" y="-420" width="840" height="840" fill="${kind === "moss" ? "#F4FFE8" : "#F2F7FF"}"/>`;
  if (kind === "moss") for (let i = 0; i < 7; i++) { const x = -330 + i * 110; s += `<path d="M${x} 420 C ${x - 10} 200 ${x + 20} 0 ${x} -${180 + (i % 3) * 60}" stroke="#5E8A2E" stroke-width="10" fill="none"/>`; for (let j = 0; j < 9; j++) { const y = 360 - j * 60 - (i % 3) * 10; s += `<ellipse cx="${x + (j % 2 ? 26 : -26)}" cy="${y}" rx="30" ry="12" fill="#6CC04A" stroke="#3E7E2A" stroke-width="3" transform="rotate(${j % 2 ? -30 : 30} ${x + (j % 2 ? 26 : -26)} ${y})"/>`; } }
  else [["r", -200, -150], ["p", 120, -200], ["r", 200, 120], ["p", -150, 200], ["r", -40, 20], ["s", 260, -40], ["s", -280, 60]].forEach(([k, x, y], i) => { const dx = 16 * Math.sin(t * .8 + i), dy = 12 * Math.cos(t * .7 + i); s += k === "r" ? bactRod(x + dx, y + dy, 30 * i, .8) : k === "s" ? bactSphere(x + dx, y + dy, .8) : bactSpiral(x + dx, y + dy, .7, t * 3 + i); });
  return s + `</g><circle r="420" fill="none" stroke="#000" stroke-width="40" opacity=".5"/>`; }
const scoopP = () => `<path d="M-160 -40 Q0 -110 160 -40 L130 40 Q0 80 -130 40 Z" fill="#B9C1CB" ${OL(6)}/><path d="M-140 -40 Q0 -120 140 -40 Q0 -80 -140 -40 Z" fill="#6E4A2E"/>` + [...Array(10)].map((_, i) => `<circle cx="${-110 + i * 24}" cy="${-56 - (i % 3) * 10}" r="${8 + i % 4}" fill="#8A6A48" ${OL(2)}/>`).join("") + `<rect x="150" y="-30" width="160" height="30" rx="14" fill="#8C96A2" ${OL(5)}/>`;
const magnifierP = () => `<circle cx="0" cy="-60" r="70" fill="#DFF3FF" opacity=".7" ${OL(8)}/><rect x="40" y="-10" width="36" height="120" rx="16" fill="#6B4A2A" ${OL(6)} transform="rotate(-40 58 50)"/>`;
const rulerP = () => `<rect x="-200" y="-30" width="400" height="60" rx="8" fill="#FFD86A" ${OL(5)}/>` + [...Array(21)].map((_, i) => `<path d="M${-190 + i * 19} -30 V${i % 5 ? -14 : 0}" stroke="${INK4}" stroke-width="3"/>`).join("");
// the spore print: a mushroom cap lifted off white paper, a ring of fine brown dust, NEXT MORNING
const sporePrint = (t, u = 1) => `<rect x="-360" y="-260" width="720" height="520" rx="10" fill="#fff" ${OL(8)}/>` + [...Array(48)].map((_, i) => { const a = i / 48 * Math.PI * 2; return `<path d="M0 0 L${n2(Math.cos(a) * 190)} ${n2(Math.sin(a) * 150)}" stroke="#8A5A2A" stroke-width="7" opacity="${n2(.65 * u)}"/>`; }).join("") + `<circle r="40" fill="#fff"/><ellipse rx="196" ry="156" fill="none" stroke="#8A5A2A" stroke-width="10" opacity="${n2(.4 * u)}"/>`;
const mushCapTop = () => `<path d="M-210 20 Q0 -260 210 20 Z" fill="#C8702E" ${OL(7)}/><circle cx="-60" cy="-80" r="20" fill="#F7D9B6"/><circle cx="50" cy="-110" r="14" fill="#F7D9B6"/>`;
// the bean seedling and the mushroom log side by side in a dark cupboard (the Think!), the door closing (u 0..1)
const cupboard = (t, u, inner) => `<rect x="-420" y="-340" width="840" height="560" rx="16" fill="#6E4A30" ${OL(8)}/><rect x="-390" y="-310" width="780" height="500" fill="#2A1C12"/>` + inner + `<rect x="${n2(-390 + 780 * (1 - u) * 0 )}" y="-310" width="${n2(390 * u)}" height="500" fill="#8A5E3E" ${OL(5)}/><rect x="${n2(390 - 390 * u)}" y="-310" width="${n2(390 * u)}" height="500" fill="#8A5E3E" ${OL(5)}/>`;
/* ---------------- the damp wall: the green fuzz (moss), Uncle Lim's bucket ---------------- */
function mossPatch(t, g = 1, k = 1) { let s = ""; for (let i = 0; i < 40; i++) { const x = ((i * 53) % 360) - 180, y = ((i * 37) % 140) - 70; s += `<circle cx="${x * k}" cy="${y * k}" r="${(16 + i % 9) * k}" fill="${g > .5 ? ["#5FAE3A", "#4E9A30", "#7AC04E"][i % 3] : ["#D8D08A", "#CFC57A", "#E2DA9A"][i % 3]}"/>`; } return s; }
function dampWall(t, o = {}) { let s = `<rect x="-560" y="-700" width="1120" height="700" fill="#D9D3C4" ${OL(8)}/>` + [...Array(6)].map((_, i) => `<path d="M-560 ${-600 + i * 110} H560" stroke="#C8C0AE" stroke-width="4"/>`).join("")
    + `<path d="M-300 -700 Q-260 -500 -320 -300 M200 -700 Q240 -560 180 -380" stroke="#B8B0A0" stroke-width="10" fill="none" opacity=".6"/>`;
  s += TF(0, -230, 1.3, mossPatch(t, 1));
  // the pale square where the bucket stood all week
  if (o.lifted) s += TF(150, -150, 1, `<rect x="-90" y="-70" width="180" height="140" fill="#F0E8B0" opacity=".95"/>` + TF(0, 0, .5, mossPatch(t, 0)));
  else s += TF(150, -40, 1, `<path d="M-110 0 L110 0 L90 -200 L-90 -200 Z" fill="#3A8DFF" ${OL(7)}/><path d="M-120 0 H120" stroke="${INK4}" stroke-width="10"/><path d="M-80 -190 Q0 -260 80 -190" stroke="#B9C1CB" stroke-width="10" fill="none"/>`);
  return s; }
const bucketP = () => `<path d="M-110 -200 L110 -200 L90 0 L-90 0 Z" fill="#3A8DFF" ${OL(7)}/><ellipse cx="0" cy="-200" rx="110" ry="22" fill="#2B6FD0" ${OL(6)}/><path d="M-100 -190 Q0 -320 100 -190" stroke="#B9C1CB" stroke-width="10" fill="none"/>`;
/* ---------------- the printer (the blooper) and the maps ---------------- */
function printerP(t, o = {}) { let s = shadowE(260, 14) + `<rect x="-260" y="-260" width="520" height="260" rx="30" fill="#E8EEF4" ${OL(8)}/><rect x="-200" y="-300" width="400" height="60" rx="12" fill="#C9D6E3" ${OL(6)}/><rect x="-220" y="-120" width="440" height="30" rx="10" fill="#3A4A5A"/><circle cx="200" cy="-200" r="22" fill="${o.on ? "#43BF6C" : "#9AA0A8"}" ${OL(4)}/>`;
  return s; }
const mapBasil = (t, k = 1) => `<rect x="-160" y="-110" width="320" height="220" rx="10" fill="#FFF8EA" ${OL(6)}/>` + T(0, -70, "TRAIL MAP", 28, INK4, { ls: 2 }) + TF(0, 30, .62, faceChip("basil"));
/* ---------------- the sink: Pip washing his paws (the germs he cannot see) ---------------- */
const sinkInset = (t) => `<rect x="-300" y="80" width="600" height="120" fill="#DDEAF5"/><path d="M-220 80 Q0 160 220 80 Z" fill="#B9C9D8" ${OL(6)}/><path d="M120 -40 Q120 -110 40 -110 L0 -110" stroke="#9AA6B2" stroke-width="22" fill="none" stroke-linecap="round"/>`
  + [0, 1, 2, 3, 4].map((i) => { const u = (t * 1.2 + i / 5) % 1; return `<path d="M0 ${-100 + 180 * u}" stroke="#6FB6FF" stroke-width="10"/><circle cx="${n2(-60 + 30 * i + 10 * Math.sin(t * 4 + i))}" cy="${n2(20 - 120 * u)}" r="${12 + i * 3}" fill="#fff" opacity="${n2(.85 - .7 * u)}" ${OL(2)}/>`; }).join("")
  + `<g transform="translate(-20 30) rotate(${n2(8 * Math.sin(t * 10))})"><ellipse cx="-40" cy="0" rx="70" ry="50" fill="#C9CED6" ${OL(6)}/><ellipse cx="40" cy="0" rx="70" ry="50" fill="#B9BFC9" ${OL(6)}/></g>`;
/* ---------------- the crowd at the trail start ---------------- */
function crowdP(t) { let s = ""; const C = ["#7F9DBF", "#E58A5C", "#43BF6C", "#C8702E", "#5B3FD9", "#FF8FB1", "#3A8DFF", "#D9A24A"];
  for (let i = 0; i < 12; i++) { const x = -900 + i * 165, h = 260 + (i * 37) % 80, b = 6 * Math.sin(t * 3 + i); s += `<g transform="translate(${x} ${n2(b)})"><rect x="-55" y="${-h}" width="110" height="${h}" rx="50" fill="${C[i % 8]}" ${OL(6)}/><circle cx="0" cy="${-h - 46}" r="56" fill="${["#F2D2B0", "#C99A6A", "#E8B98A", "#B07850"][i % 4]}" ${OL(6)}/></g>`; }
  return s; }
