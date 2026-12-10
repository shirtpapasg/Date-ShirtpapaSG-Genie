// p6e01art.js: P6 EP1 Explained "Energy for Life: Life Processes, Sugar, Calories | Why Does a Mould Need Food? | P6 EP1" (10 Dec 2026):
// the code art of the episode (no new paintings). Loaded after p5e21art.js; reuses P5 EP6's classroom (BG.class56, WIN56), P4 EP2's potted
// plant and leaf ride (potPlant02, rideLeaf02, dropBack02, dropFront02), P5 EP5's seedling (seedling55), trail.js's hen, chick and cat, the
// canteen stall (BG.stall) and P5 EP19's ride streaks (streaks518).
// Every top-level name ends in 601 (P5 EP5 and EP19's lesson: a new name can clash with an older art file).
//   BG.corner601      the classroom by day with the class SCIENCE CORNER: P5 EP6's classroom (the sunny window and its sill counter, the
//                     SCIENCE whiteboard), a bookshelf where the fridge stood, a SCIENCE CORNER banner over the window. The props (the
//                     hamster cage, the mould dish, the plant) are drawn on the sill counter by the shots (world y SILL601)
//   hamster601        a golden pet hamster, side view facing right, origin the feet: modes run (legs flicking), eat (a pellet in its paws,
//                     nibbling), sit
//   wheel601          a hamster wheel on its stand (o.spin: the turn), the hamster running at its foot (o.run)
//   cage601           the hamster's cage, origin the tray's front middle: the wheel, a food bowl with pellets, a water bottle; o.mode run
//                     (in the wheel) or eat (at the bowl); o.pellet = the time a pellet drops into the bowl (PLOP!)
//   dish601           a covered Petri dish seen at three quarters on a table, origin the base's front middle: a bread piece with a small
//                     blue-green mould patch; o.lid 1 on, 0 set down beside it (Pip lifts and puts back the bread with tongs: the mould
//                     itself is never touched, and the lid goes back on); o.fresh: the fresh bread piece in the dish; o.label (1 g / 4 g)
//   dishTop601        the same dish seen from the top, big: the bread (o.grams 1 or 4: the 4 g piece is twice as wide), the fuzzy mould
//                     patch (o.r its radius in px), its threads (o.threads 0..1), a new spot (o.spot 0..1), a red trace (o.trace)
//   heldTongs601      Pip's tongs: in the pixels of his SITTING (talking) painting, from his paw; o.bread(t) true: a bread piece in the tips.
//                     Never worn: drawn only on pip_sit_* (his talking painting), so his mouth moves
//   lifeChip601       a round chip: MOVING (the hamster in its wheel), GROWING (a seedling), REPRODUCING (a hen and her chicks)
//   dayClock601       a 4-DAY time-lapse dial (a sun and a moon round it, DAY 1..4)
//   leafIn601         inside a leaf (P4 EP2's leaf cells): o.light the light pouring in, o.water the water stream, o.co2 carbon dioxide
//                     drifting in through a tiny opening, o.sugar golden sugar pieces forming, o.flow the sugar streaming away
//   sugar601          a golden sugar piece (a rounded cube with a shine)
//   budPanel601       a new bud and a flower on a stem (where the sugar goes)
//   nasi601           a plate of nasi lemak (rice on a banana leaf, sambal, egg, cucumber, ikan bilis and peanuts)
//   label601          a plain snack label (no brand): NUTRITION INFORMATION, the ENERGY row in calories (o.cal), o.lit lights it
//   easelM601         Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "When I am asleep, I need no
//                     energy at all." (o.strike: red through "no energy at all"; o.fix: the green rewrite "Even when I am asleep, I need
//                     energy."); line 3 moves down under the fix
//   cardPic601        the card pictures: 1 BOTH THE SAME, 2 THE 4 g DISH, 3 THE 1 g DISH (both dishes on day 1, the same small patch:
//                     nothing gives the answer away), 0 the ring's ("?")
//   thumbDish601      the thumbnail's subject: the covered dish, its mould patch on the bread, a big question mark
// THE SCIENCE IN THE PICTURES (P6 words): living things need energy to carry out life processes (moving, growing, reproducing); the mould
// never moves, yet it grows and spreads over its bread (the reproducing is shown as the patch spreading to a new spot: spores are never
// named, FLAG 1); plants make sugar by photosynthesis (light, water, carbon dioxide: shown as light, a stream and a soft drift through a
// tiny opening, never as particles or molecules), animals get energy from the food they eat; the energy in food is measured in calories.
// The bench's numbers (1.1A): after four days about 1.1 cm2 with 1 g of bread, about 4.4 cm2 with 4 g. The mould stays in its covered
// dish; nobody touches or sniffs it.
let _i601 = 0; const id601 = (p) => p + "601_" + (++_i601);
const INK601 = "#2B2147", FAM601 = "Atkinson Hyperlegible", SILL601 = 784;
const MLD601 = { a: "#2F7F74", b: "#5FB3A0", c: "#BFE8DA", d: "#1E5A52" };
const BRD601 = { crust: "#B9783A", crumb: "#F3D49A", mid: "#E2AE62", dark: "#8A5226" };
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e601Wood", [[0, "#C58A50"], [1, "#9A6232"]]) + lg("e601Tray", [[0, "#4FB8C9"], [1, "#2E8A9A"]]) + lg("e601Glass", [[0, "#F4FBFF"], [1, "#CFE6F2"]])
  + `<radialGradient id="e601Mould" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="${MLD601.d}"/><stop offset=".55" stop-color="${MLD601.a}"/><stop offset=".85" stop-color="${MLD601.b}"/><stop offset="1" stop-color="${MLD601.c}"/></radialGradient>`
  + `<radialGradient id="e601Sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6C8"/><stop offset=".6" stop-color="#FFD84A"/><stop offset="1" stop-color="#FFB81A"/></radialGradient>`
  + lg("e601Water", [[0, "#8FD3FF"], [1, "#3A9AE0"]]) + lg("e601Sugar", [[0, "#FFF2B0"], [1, "#F2B622"]]))(window.XDEFSE4C);

/* ================================================================ the science corner (BG.corner601) ================================================================ */
// P5 EP6's classroom, the fridge covered by a bookshelf, a SCIENCE CORNER banner over the window
function bookshelf601() { let s = `<rect x="-30" y="200" width="520" height="800" rx="10" fill="url(#e601Wood)" stroke="#6E4422" stroke-width="8"/>`;
  for (let r = 0; r < 4; r++) { const y = 230 + r * 190; s += `<rect x="-6" y="${y}" width="472" height="160" fill="#7A4E2A"/>`;
    let x = 8; for (let k = 0; k < 9 && x < 440; k++) { const w = 30 + 22 * hash(r * 9 + k, 3), h = 100 + 50 * hash(r * 9 + k, 5), c = ["#D7263D", "#2F6FD6", "#F2B622", "#2FA65A", "#8B5CF6", "#E8742A"][(r * 3 + k) % 6];
      s += `<rect x="${n2(x)}" y="${n2(y + 160 - h)}" width="${n2(w)}" height="${n2(h)}" rx="4" fill="${c}" stroke="${INK601}" stroke-width="3"/><rect x="${n2(x + 5)}" y="${n2(y + 172 - h)}" width="${n2(w - 10)}" height="8" fill="#fff" opacity=".55"/>`; x += w + 4; }
    s += `<rect x="-16" y="${y + 160}" width="492" height="22" fill="#B27A44" stroke="#6E4422" stroke-width="4"/>`; }
  return s; }
BG.corner601 = () => BG.class56() + bookshelf601()
  + `<g filter="url(#dropS)"><path d="M1170 40 H1730 L1700 92 L1730 144 H1170 L1200 92Z" fill="${P.sun}" stroke="${INK601}" stroke-width="7" stroke-linejoin="round"/></g>` + T(1450, 114, "SCIENCE CORNER", 58, INK601, { ls: 3 });

/* ================================================================ the hamster, its wheel and its cage ================================================================ */
function hamster601(t, mode = "sit", o = {}) { const run = mode === "run", eat = mode === "eat", ph = t * 16, bob = run ? 4 * Math.abs(Math.sin(ph)) : eat ? 1.5 * Math.sin(t * 14) : 1.5 * Math.sin(t * 2.6);
  const leg = (x, a) => `<ellipse cx="${n2(x + (run ? 12 * Math.sin(ph + a) : 0))}" cy="-6" rx="14" ry="8" fill="#F2B6B0" stroke="${INK601}" stroke-width="3"/>`;
  let s = (o.shadow === false ? "" : `<ellipse cx="0" cy="2" rx="62" ry="9" fill="${INK601}" opacity=".18"/>`) + leg(-34, 0) + leg(30, Math.PI);
  s += `<g transform="translate(0 ${n2(-bob)})">`
    + `<path d="M-70 -30 Q-74 -88 -12 -94 Q50 -98 66 -50 Q72 -12 40 -8 H-52 Q-70 -10 -70 -30Z" fill="#E8A55A" stroke="${INK601}" stroke-width="5"/>`
    + `<path d="M-36 -11 Q2 -40 50 -16 Q52 -9 40 -9 H-36Z" fill="#FFF3E0"/><path d="M-70 -46 Q-84 -50 -80 -38" stroke="${INK601}" stroke-width="5" fill="#E8A55A"/>`
    + `<circle cx="42" cy="-64" r="34" fill="#E8A55A" stroke="${INK601}" stroke-width="5"/><ellipse cx="58" cy="-50" rx="20" ry="16" fill="#FFF3E0"/>`
    + `<ellipse cx="22" cy="-96" rx="13" ry="15" fill="#F2B6B0" stroke="${INK601}" stroke-width="4"/>`
    + `<circle cx="56" cy="-72" r="6.5" fill="${INK601}"/><circle cx="58" cy="-74" r="2.2" fill="#fff"/><ellipse cx="78" cy="-58" rx="7" ry="5.5" fill="#E8798A" stroke="${INK601}" stroke-width="2.5"/>`
    + `<path d="M74 -52 l26 -6 M74 -50 l26 4" stroke="${INK601}" stroke-width="2" opacity=".6"/>`
    + (eat ? `<ellipse cx="76" cy="-38" rx="12" ry="9" fill="#9A6232" stroke="${INK601}" stroke-width="3"/><ellipse cx="64" cy="-32" rx="9" ry="7" fill="#F2B6B0" stroke="${INK601}" stroke-width="3"/><ellipse cx="86" cy="-32" rx="9" ry="7" fill="#F2B6B0" stroke="${INK601}" stroke-width="3"/>` : "")
    + `</g>`;
  return s; }
function wheel601(t, R = 110, o = {}) { const a = (o.spin === undefined ? t * 5 : o.spin); let sp = "";
  for (let i = 0; i < 12; i++) { const an = a + i * Math.PI / 6; sp += `<path d="M0 0 L${n2((R - 8) * Math.cos(an))} ${n2((R - 8) * Math.sin(an))}" stroke="#9AA6B4" stroke-width="4"/>`; }
  return `<path d="M-50 ${R + 30} L0 0 L50 ${R + 30}" stroke="#7E8A98" stroke-width="12" fill="none" stroke-linecap="round"/>`
    + `<circle r="${R}" fill="#EAF2F8" fill-opacity=".35" stroke="#5A6A7C" stroke-width="10"/>${sp}<circle r="${R - 14}" fill="none" stroke="#9AA6B4" stroke-width="5" stroke-dasharray="6 10"/><circle r="12" fill="#5A6A7C"/>`
    + (o.run ? TF(0, R - 8, .78, hamster601(t, "run", { shadow: false })) : ""); }
function cage601(t, o = {}) { const mode = o.mode || "run", W = 230; let s = `<ellipse cx="0" cy="6" rx="250" ry="16" fill="${INK601}" opacity=".2"/>`;
  s += `<rect x="${-W}" y="-62" width="${2 * W}" height="62" rx="16" fill="url(#e601Tray)" stroke="${INK601}" stroke-width="6"/>`;
  // the bedding, the back bars
  s += `<rect x="${-W + 10}" y="-74" width="${2 * W - 20}" height="18" rx="8" fill="#F2DFA8"/>` + [...Array(18)].map((_, i) => `<path d="M${n2(-W + 20 + i * 25)} ${n2(-66 + 6 * hash(i, 4))} l14 ${n2(-6 + 12 * hash(i, 6))}" stroke="#D6B46A" stroke-width="4" stroke-linecap="round"/>`).join("");
  // the wheel (left) and the bowl (right) inside; the bottle on the right bars
  s += TF(-95, -186, 1, wheel601(t, 104, { run: mode === "run", spin: mode === "run" ? t * 7 : .3 + .2 * Math.sin(t) }));
  const bowl = `<path d="M-52 -30 Q-48 0 0 0 Q48 0 52 -30Z" fill="#E8742A" stroke="${INK601}" stroke-width="5"/><ellipse cx="0" cy="-30" rx="52" ry="12" fill="#FFB27A" stroke="${INK601}" stroke-width="4"/>`
    + [[-22, -34], [-4, -38], [16, -33], [30, -37], [6, -30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" fill="#9A6232" stroke="${INK601}" stroke-width="2.5"/>`).join("");
  s += TF(120, -66, 1, bowl + (o.bowlTrace ? redTrace("M-62 -32 Q-58 10 0 10 Q58 10 62 -32 Q30 -52 0 -52 Q-30 -52 -62 -32Z", o.bowlTrace, 8) : ""));
  if (o.pellet !== undefined && t >= o.pellet - .4) { const u = clamp((t - o.pellet + .4) / .4); if (u < 1) s += `<ellipse cx="128" cy="${n2(lerp(-300, -104, u * u))}" rx="11" ry="8" fill="#9A6232" stroke="${INK601}" stroke-width="2.5"/>`; }
  if (mode === "eat") s += TF(70, -70, .95, hamster601(t, "eat"));
  s += `<g transform="translate(${W - 34} -210)"><rect x="-16" y="-60" width="32" height="110" rx="14" fill="#BFE6FF" stroke="${INK601}" stroke-width="5"/><rect x="-16" y="-10" width="32" height="60" rx="10" fill="#7FC8F0"/><path d="M0 50 L-14 92" stroke="#7E8A98" stroke-width="8" stroke-linecap="round"/></g>`;
  // the front bars and the roof
  let bars = ""; for (let x = -W + 6; x <= W - 6; x += 26) bars += `<path d="M${x} -64 V-330" stroke="#6A7686" stroke-width="4"/>`;
  s += `<g opacity=".78">${bars}</g><path d="M${-W} -64 V-330 Q${-W} -372 ${-W + 42} -372 H${W - 42} Q${W} -372 ${W} -330 V-64" fill="none" stroke="#5A6A7C" stroke-width="9"/><path d="M${-W} -200 H${W}" stroke="#6A7686" stroke-width="4" opacity=".5"/>`;
  return s; }

/* ================================================================ the mould dish ================================================================ */
// a fuzzy patch outline (for the patch itself and its red trace)
function patchPath601(r, seed = 1, sx = 1, sy = 1) { let d = ""; const N = 60; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, k = 1 + .09 * Math.sin(a * 4 + seed) + .05 * Math.sin(a * 7 + seed * 2);
  d += (i ? "L" : "M") + n2(Math.cos(a) * r * k * sx) + " " + n2(Math.sin(a) * r * k * sy); } return d + "Z"; }
function patch601(r, seed = 1, sx = 1, sy = 1, t = 0) { if (r < 2) return ""; let hairs = "";
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + seed, k = 1 + .09 * Math.sin(a * 4 + seed); hairs += `<path d="M${n2(Math.cos(a) * r * .8 * sx)} ${n2(Math.sin(a) * r * .8 * sy)} L${n2(Math.cos(a) * r * (k + .09) * sx)} ${n2(Math.sin(a) * r * (k + .09) * sy)}" stroke="${MLD601.c}" stroke-width="${n2(Math.max(1.5, r * .035))}" stroke-linecap="round" opacity=".9"/>`; }
  return hairs + `<path d="${patchPath601(r, seed, sx, sy)}" fill="url(#e601Mould)" stroke="${MLD601.d}" stroke-width="${n2(Math.max(1.5, r * .03))}"/>`
    + [...Array(7)].map((_, i) => `<circle cx="${n2((hash(i, seed + 3) - .5) * r * 1.1 * sx)}" cy="${n2((hash(i, seed + 5) - .5) * r * 1.1 * sy)}" r="${n2(r * (.06 + .05 * hash(i, seed + 7)))}" fill="${MLD601.c}" opacity=".75"/>`).join(""); }
const breadTop601 = (w, h, seed = 1) => `<rect x="${n2(-w / 2)}" y="${n2(-h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="${n2(Math.min(w, h) * .14)}" fill="${BRD601.crumb}" stroke="${BRD601.crust}" stroke-width="${n2(Math.max(4, w * .06))}"/>`
  + [...Array(10)].map((_, i) => `<ellipse cx="${n2((hash(i, seed) - .5) * w * .7)}" cy="${n2((hash(i, seed + 2) - .5) * h * .7)}" rx="${n2(w * .025 + 2)}" ry="${n2(h * .018 + 1.5)}" fill="${BRD601.mid}" opacity=".7"/>`).join("");
// a bread cube seen at three quarters (in the dish, in the tongs)
const breadCube601 = (w = 70, h = 46, d = 22) => `<path d="M${-w / 2} 0 V${-h} L${-w / 2 + d} ${-h - d * .7} H${w / 2 + d} V${-d * .7} L${w / 2} 0Z" fill="${BRD601.crust}" stroke="${INK601}" stroke-width="4" stroke-linejoin="round"/>`
  + `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="6" fill="${BRD601.crumb}" stroke="${INK601}" stroke-width="4"/><path d="M${-w / 2} ${-h} L${-w / 2 + d} ${-h - d * .7} H${w / 2 + d} L${w / 2} ${-h}Z" fill="${BRD601.mid}" stroke="${INK601}" stroke-width="4" stroke-linejoin="round"/>`
  + [[-.2, -.5], [.15, -.3], [.25, -.7], [-.3, -.25]].map(([a, b]) => `<ellipse cx="${n2(a * w)}" cy="${n2(b * h)}" rx="4" ry="3" fill="${BRD601.mid}"/>`).join("");
// the dish at three quarters: base rim ellipse rx R, ry R*.28; o.lid 1 on, 0 beside it; o.patch the patch radius; o.fresh a fresh bread cube in it
function dish601(t, o = {}) { const R = o.R || 130, ry = R * .28, lid = o.lid === undefined ? 1 : clamp(o.lid), wall = 24; let s = `<ellipse cx="0" cy="4" rx="${R + 16}" ry="${ry * .6}" fill="${INK601}" opacity=".18"/>`;
  s += `<path d="M${-R} ${-wall} V0 A${R} ${ry} 0 0 0 ${R} 0 V${-wall}" fill="url(#e601Glass)" stroke="#7FA8C4" stroke-width="4"/><ellipse cx="0" cy="${-wall}" rx="${R}" ry="${ry}" fill="#EAF6FC" stroke="#7FA8C4" stroke-width="4"/>`;
  // the old bread with its mould (left), the fresh piece (right)
  s += `<g transform="translate(${n2(-R * .28)} ${n2(-wall - 2)}) scale(1 .42)">${breadTop601(R * .78, R * .62, 3)}${patch601(o.patch === undefined ? R * .22 : o.patch, 2, 1, 1, t)}</g>`;
  if (o.fresh) s += TF(R * .42, -wall + 12, R / 130 * .8, breadCube601());
  // the lid: on the dish (lid 1), or set down beside it, tilted on its edge (lid 0)
  const lx = lerp(R * 2.1, 0, lid), ly = lerp(0, -wall - 10, lid) - 70 * Math.sin(Math.PI * lid) * (lid < 1 ? 1 : 0), rot = lerp(-14, 0, lid);
  s += `<g transform="translate(${n2(lx)} ${n2(ly)}) rotate(${n2(rot)})"><path d="M${-R - 6} ${-wall + 4} V-${wall + 12} A${R + 6} ${ry + 2} 0 0 1 ${R + 6} ${-wall - 12} V${-wall + 4}" fill="#E6F4FB" fill-opacity=".45" stroke="#6E98B6" stroke-width="5"/>`
    + `<ellipse cx="0" cy="${-wall - 12}" rx="${R + 6}" ry="${ry + 2}" fill="#F4FBFF" fill-opacity=".35" stroke="#6E98B6" stroke-width="5"/><path d="M${-R * .6} ${-wall - 20} Q${-R * .2} ${-wall - 30} ${R * .2} ${-wall - 24}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
  if (o.label) s += TF(0, 46, 1, tpill(0, 0, o.label, 34, "#fff", INK601, { w: 700 }));
  return s; }
// the dish from the top, big (radius R): the bread (o.grams 1 or 4), the patch (o.r), o.threads, o.spot, o.trace, the lid's glint
function dishTop601(t, o = {}) { const R = o.R || 300, g = o.grams || 1, bw = g >= 4 ? 340 : 170, br = o.r === undefined ? 40 : o.r, cx = g >= 4 ? -14 : 0, cy = g >= 4 ? -10 : 0;
  let s = `<circle r="${R + 22}" fill="#CFE6F2" stroke="#6E98B6" stroke-width="8"/><circle r="${R}" fill="#F4FBFF" stroke="#9CC0D8" stroke-width="5"/>`;
  s += TF(0, 0, 1, breadTop601(bw, bw * .86, g)) + TF(cx, cy, 1, patch601(br, 2, 1, 1, t));
  if (o.threads > 0) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + .3, L = br * (.35 + .5 * clamp(o.threads * 1.4 - i * .05)); s += `<path d="M${n2(cx + Math.cos(a) * br * .95)} ${n2(cy + Math.sin(a) * br * .95)} q${n2(Math.cos(a + .5) * L * .5)} ${n2(Math.sin(a + .5) * L * .5)} ${n2(Math.cos(a) * L)} ${n2(Math.sin(a) * L)}" stroke="${MLD601.a}" stroke-width="4" fill="none" stroke-linecap="round" opacity="${n2(clamp(o.threads * 2))}"/>`; }
  if (o.spot > 0) { const sx = g >= 4 ? 110 : 50, sy = g >= 4 ? 96 : 44; s += TF(sx, sy, 1, patch601(Math.max(3, (g >= 4 ? 34 : 18) * clamp(o.spot)), 7, 1, 1, t)); }
  if (o.trace > 0) s += `<g data-lab="1">${TF(cx, cy, 1, redTrace(patchPath601(br * 1.2, 2), o.trace, 9))}</g>`;
  if (o.lid !== false) s += `<circle r="${R + 10}" fill="none" stroke="#fff" stroke-width="6" opacity=".6"/><path d="M${n2(-R * .7)} ${n2(-R * .45)} A${R * .85} ${R * .85} 0 0 1 ${n2(-R * .2)} ${n2(-R * .8)}" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" opacity=".55"/>`;
  return s; }
// Pip's tongs (his painting's own pixels: the paw at about 628, 440; the tips at about 935, 520)
const TIP601 = [945, 528];
function tongs601(bread) { return `<path d="M600 418 L940 512 M600 450 L940 532" stroke="${INK601}" stroke-width="16" stroke-linecap="round"/><path d="M600 418 L940 512 M600 450 L940 532" stroke="#C9D2DC" stroke-width="9" stroke-linecap="round"/>`
  + `<path d="M592 410 Q570 434 592 458" stroke="${INK601}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M592 410 Q570 434 592 458" stroke="#C9D2DC" stroke-width="9" fill="none" stroke-linecap="round"/>`
  + (bread ? TF(TIP601[0] + 18, TIP601[1] + 34, 1.05, breadCube601()) : "")
  + `<ellipse cx="628" cy="444" rx="26" ry="20" fill="#B9BDCB" stroke="${INK601}" stroke-width="4"/><path d="M612 440 q6 8 14 2 M628 444 q6 8 14 2" stroke="${INK601}" stroke-width="3" fill="none"/>`; }
function heldTongs601(o = {}) { return (name, t) => /^pip_sit_/.test(name) ? tongs601(o.bread ? o.bread(t) : true) : ""; }

/* ================================================================ the life-process chips, the clock ================================================================ */
function lifeChip601(t, kind, o = {}) { const col = { move: "#E8742A", grow: "#2FA65A", rep: "#8B5CF6" }[kind], lit = o.lit === undefined ? 1 : o.lit, R = 170;
  let pic = "";
  if (kind === "move") pic = TF(0, -20, .9, wheel601(t, 104, { run: true, spin: t * 7 }));
  if (kind === "grow") pic = TF(0, 110, 1.6, seedling55(.55 + .45 * clamp(o.g === undefined ? 1 : o.g), { t })) ;
  if (kind === "rep") pic = TF(-30, 70, .9, hen({ bob: Math.sin(t * 3) })) + TF(80, 96, 1.1, chick({})) + TF(120, 104, .95, chick({}));
  const cid = id601("lc");
  return `<g filter="url(#drop)"><circle r="${R}" fill="#FFFDF6"/></g><clipPath id="${cid}"><circle r="${R - 8}"/></clipPath><g clip-path="url(#${cid})">${pic}</g>`
    + `<circle r="${R}" fill="none" stroke="${col}" stroke-width="${n2(10 + 6 * lit)}"/>` + (lit < .99 ? `<circle r="${R}" fill="#FFFDF6" opacity="${n2(.55 * (1 - lit))}"/>` : "")
    + (o.label ? TF(0, R + 44, 1, tpill(0, 0, o.label, 40, col, "#fff", { w: 700 })) : ""); }
function dayClock601(t, u, o = {}) { const day = Math.min(4, 1 + Math.floor(u * 4 + 1e-6)), a = u * 4 * Math.PI * 2 - Math.PI / 2, R = 120;
  return `<g filter="url(#drop)"><circle r="${R + 20}" fill="#FFFDF6" stroke="${INK601}" stroke-width="7"/></g>` + `<path d="M0 ${-R} A${R} ${R} 0 0 1 0 ${R}" fill="#FFF0B8"/><path d="M0 ${R} A${R} ${R} 0 0 1 0 ${-R}" fill="#2A3570" opacity=".85"/>`
    + `<circle cx="${R * .55}" cy="0" r="26" fill="url(#e601Sun)"/><path d="M${-R * .58} -22 a24 24 0 1 0 22 30 a18 18 0 1 1 -22 -30z" fill="#FFF6DA"/>`
    + `<path d="M0 0 L${n2(Math.cos(a) * R * .9)} ${n2(Math.sin(a) * R * .9)}" stroke="${INK601}" stroke-width="10" stroke-linecap="round"/><circle r="14" fill="${INK601}"/>`
    + TF(0, R + 66, 1, tpill(0, 0, `DAY ${day}`, 44, P.sun, INK601, { w: 700 })); }

/* ================================================================ inside the leaf ================================================================ */
function sugar601(s = 1, glow = 0) { return `<g transform="scale(${n2(s)})">` + (glow > .01 ? `<circle r="56" fill="#FFF3A0" opacity="${n2(.5 * glow)}"/>` : "")
  + `<path d="M-26 -14 L0 -28 L26 -14 V16 L0 30 L-26 16Z" fill="url(#e601Sugar)" stroke="#8A5A00" stroke-width="4" stroke-linejoin="round"/><path d="M-26 -14 L0 0 L26 -14 M0 0 V30" stroke="#8A5A00" stroke-width="3" fill="none" opacity=".6"/><path d="M-16 -14 L0 -22" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>`; }
// the water stream (a wide blue channel along a vein), moving: waves and light glints run along it
const STREAM601 = "M-60 980 C380 900 620 760 980 700 S1600 560 1990 470";
function leafIn601(t, o = {}) { let s = rideLeaf02(t, {}) + `<rect width="1920" height="1080" fill="#1E5A22" opacity=".12"/>`;
  const L = clamp(o.light || 0), W = clamp(o.water || 0), C = clamp(o.co2 || 0), S = clamp(o.sugar || 0), F = clamp(o.flow || 0);
  if (L > 0) s += [...Array(5)].map((_, i) => `<path d="M${120 + i * 260} -40 L${n2(420 + i * 260 + 40 * Math.sin(t * .8 + i))} 1120 L${n2(560 + i * 260 + 40 * Math.sin(t * .8 + i))} 1120 L${200 + i * 260} -40Z" fill="#FFF6B0" opacity="${n2(.3 * L * (.8 + .2 * Math.sin(t * 2 + i)))}"/>`).join("");
  if (W > 0) { const cid = id601("ws"); s += `<clipPath id="${cid}"><rect x="-80" y="0" width="${n2(W * 2100)}" height="1080"/></clipPath><g clip-path="url(#${cid})"><path d="${STREAM601}" stroke="#1E6AA8" stroke-width="150" fill="none" stroke-linecap="round" opacity=".9"/><path d="${STREAM601}" stroke="url(#e601Water)" stroke-width="128" fill="none" stroke-linecap="round"/>`
    + `<path d="${STREAM601}" stroke="#E8F8FF" stroke-width="8" fill="none" stroke-dasharray="60 140" stroke-dashoffset="${n2(-t * 420)}" stroke-linecap="round" opacity=".85"/><path d="${STREAM601}" stroke="#BFE8FF" stroke-width="5" fill="none" stroke-dasharray="30 90" stroke-dashoffset="${n2(-t * 300 - 40)}" transform="translate(0 34)" stroke-linecap="round" opacity=".8"/></g>`; }
  if (C > 0) { s += `<path d="M1360 1090 Q1420 1030 1480 1090" fill="#2E6A28" stroke="#1E4A1A" stroke-width="8"/>`;   /* a tiny opening at the leaf's underside */
    for (let i = 0; i < 4; i++) { const u = ((t * .22 + i * .25) % 1), x = 1420 + 160 * Math.sin(u * 3 + i) * u, y = 1060 - 620 * u, a = C * Math.sin(Math.PI * u);
      s += `<g opacity="${n2(a * .85)}" transform="translate(${n2(x)} ${n2(y)}) scale(${n2(.7 + .5 * u)})"><path d="M-60 10 Q-66 -26 -30 -30 Q-20 -58 12 -50 Q44 -62 56 -30 Q82 -18 66 10Z" fill="#E6ECF2" stroke="#8C9AAC" stroke-width="5"/></g>`; } }
  if (S > 0) for (let i = 0; i < 5; i++) { const k = clamp(S * 1.6 - i * .15); if (k <= 0) continue; const x = 760 + 90 * Math.cos(i * 1.26 + 1), y = 470 + 70 * Math.sin(i * 1.26 + 1); s += TF(x, y + 6 * Math.sin(t * 3 + i), spring(k, 0, .01) * k, sugar601(1.2, 1)); }
  if (F > 0) for (let i = 0; i < 9; i++) { const u = ((t * .25 + i / 9) % 1), x = lerp(260, 1700, u), y = 640 - 260 * Math.sin(u * Math.PI * .9) + 40 * Math.sin(t * 2 + i), a = F * Math.min(1, Math.sin(Math.PI * u) * 3);
    s += OP(a, TF(x, y, 1, sugar601(.95, .6))); }
  return s; }
function budPanel601(t) { const sw = 3 * Math.sin(t * 1.6);
  return `<rect x="-260" y="-260" width="520" height="520" fill="#E8F6FF"/><path d="M-40 260 Q-30 80 ${n2(10 + sw)} -40" stroke="#3E8A2E" stroke-width="22" fill="none" stroke-linecap="round"/>`
    + `<path d="M-30 120 Q-140 60 -160 140 Q-90 170 -30 120Z" fill="#5FB84A" stroke="#2E6A20" stroke-width="6"/><path d="M-12 40 Q100 -20 140 50 Q60 90 -12 40Z" fill="#5FB84A" stroke="#2E6A20" stroke-width="6"/>`
    + TF(10 + sw, -60, 1, [...Array(5)].map((_, i) => `<ellipse cx="0" cy="-46" rx="30" ry="48" fill="#FF8FB8" stroke="#B83A6A" stroke-width="5" transform="rotate(${i * 72})"/>`).join("") + `<circle r="28" fill="#FFD34D" stroke="#B8860B" stroke-width="5"/>`)
    + `<g transform="translate(150 140)"><path d="M0 120 Q-6 40 0 0" stroke="#3E8A2E" stroke-width="12" fill="none"/><path d="M0 4 Q-30 -40 0 -76 Q30 -40 0 4Z" fill="#8ED86A" stroke="#2E6A20" stroke-width="5"/></g>`; }

/* ================================================================ the canteen and the snack labels ================================================================ */
function nasi601(t) { let s = `<ellipse cx="0" cy="20" rx="330" ry="90" fill="${INK601}" opacity=".2"/><ellipse cx="0" cy="0" rx="320" ry="110" fill="#FFFFFF" stroke="#9AA6B4" stroke-width="7"/><ellipse cx="0" cy="-4" rx="250" ry="80" fill="#F2F5F8"/>`;
  s += `<path d="M-230 -10 Q-120 -110 60 -70 Q200 -40 230 10 Q60 70 -150 50Z" fill="#3E9A35" stroke="#1E5A1A" stroke-width="5"/>`;   /* the banana leaf */
  s += `<path d="M-150 -6 Q-140 -120 -40 -128 Q60 -124 70 -10 Q-40 20 -150 -6Z" fill="#FFFDF6" stroke="#C9C2B0" stroke-width="5"/>` + [...Array(14)].map((_, i) => `<ellipse cx="${n2(-120 + hash(i, 5) * 170)}" cy="${n2(-100 + hash(i, 7) * 80)}" rx="6" ry="3" fill="#E6E0CE" transform="rotate(${n2(hash(i, 9) * 180)} ${n2(-120 + hash(i, 5) * 170)} ${n2(-100 + hash(i, 7) * 80)})"/>`).join("");
  s += `<path d="M80 -30 Q120 -80 180 -50 Q210 -10 150 10 Q90 14 80 -30Z" fill="#C2271E" stroke="#7A120C" stroke-width="5"/>` + [...Array(6)].map((_, i) => `<circle cx="${n2(110 + hash(i, 3) * 70)}" cy="${n2(-50 + hash(i, 4) * 40)}" r="4" fill="#E8742A"/>`).join("");
  s += `<g transform="translate(-60 30)"><ellipse rx="62" ry="38" fill="#fff" stroke="${INK601}" stroke-width="4"/><circle cx="4" cy="-2" r="22" fill="#F7B21A" stroke="#C47A10" stroke-width="3"/></g>`;
  s += [0, 1, 2].map((i) => `<g transform="translate(${-250 + i * 40} ${20 + i * 6}) rotate(${-20 + i * 10})"><ellipse rx="34" ry="20" fill="#9CD46A" stroke="#3E7A28" stroke-width="4"/><ellipse rx="22" ry="12" fill="#E8F6D0"/></g>`).join("");
  s += [...Array(10)].map((_, i) => `<ellipse cx="${n2(60 + hash(i, 11) * 120)}" cy="${n2(30 + hash(i, 13) * 30)}" rx="${i % 2 ? 9 : 14}" ry="${i % 2 ? 7 : 4}" fill="${i % 2 ? "#C99A5A" : "#D9A46A"}" stroke="#7A5226" stroke-width="2"/>`).join("");
  return s; }
function label601(t, o = {}) { const lit = clamp(o.lit || 0), W = 500, rows = [["Per serving", ""], ["Energy", `${o.cal} calories`], ["Protein", o.p || "3 g"], ["Fat", o.f || "5 g"], ["Carbohydrate", o.c || "20 g"]];
  let s = `<g filter="url(#drop)"><rect x="${-W / 2}" y="-300" width="${W}" height="600" rx="16" fill="#fff" stroke="${INK601}" stroke-width="8"/></g>`
    + T(0, -250, o.name || "SNACK", 46, INK601, { ls: 2 }) + `<path d="M${-W / 2 + 24} -220 H${W / 2 - 24}" stroke="${INK601}" stroke-width="10"/>` + T(0, -176, "NUTRITION INFORMATION", 30, INK601, { w: 700 })
    + `<path d="M${-W / 2 + 24} -150 H${W / 2 - 24}" stroke="${INK601}" stroke-width="5"/>`;
  rows.forEach(([a, b], i) => { const y = -98 + i * 80;
    if (i === 1 && lit > 0) s += `<rect x="${-W / 2 + 14}" y="${y - 44}" width="${W - 28}" height="72" rx="12" fill="${P.sun}" opacity="${n2(.85 * lit)}"/>`;
    s += `<text x="${-W / 2 + 30}" y="${y + 6}" font-family="${FAM601}" font-weight="700" font-size="${i === 1 ? 40 : 34}" fill="${INK601}">${esc(a)}</text><text x="${W / 2 - 30}" y="${y + 6}" text-anchor="end" font-family="${FAM601}" font-weight="700" font-size="${i === 1 ? 40 : 34}" fill="${INK601}">${esc(b)}</text>`
      + (i < rows.length - 1 ? `<path d="M${-W / 2 + 24} ${y + 34} H${W / 2 - 24}" stroke="#B8B2C8" stroke-width="3"/>` : ""); });
  return s; }
const LABROW601 = (cal) => { const W = 496, y = -18; return `M${-W / 2 + 10} ${y - 48} H${W / 2 - 10} V${y + 32} H${-W / 2 + 10}Z`; };

/* ================================================================ Momo's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("When I am asleep, I need no energy at all."): "no energy at all" struck through in red, the
// green rewrite under it ("Even when I am asleep, I need energy."); lines 1 and 3 correct; line 3 moves down under the fix
const NTS601 = 46, NX601 = -650;
function easelM601(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK601, z = NTS601) => `<text x="${n2(x)}" y="${y}" font-family="${FAM601}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = 120 * eo(clamp(fx * 3)), band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX601, y1 + 62, "Living things need energy for") + row(NX601, y1 + 120, "their life processes.");
  const y2 = y1 + 164, p0 = "I need ", w0 = "no energy at all", X = (str) => NX601 + tw(str, NTS601, 700, FAM601), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX601, y2 + 60, "When I am asleep,")
    + row(NX601, y2 + 118, p0) + row(xa, y2 + 118, w0, st > .5 ? "#8E86A8" : INK601) + row(xb, y2 + 118, ".");
  if (st > .02) s += `<path d="M${n2(xa - 8)} ${y2 + 102} H${n2(xa - 8 + (xb - xa + 16) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "Even when I am asleep,", f2 = "I need energy.", fz = 42, w = tw(f1, fz, 700, FAM601), cid = id601("mfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX601 - 40}" y="${y2 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX601 - 40}" y="${y2 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX601 + 4} ${y2 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX601 + 40}" y="${y2 + 184}" font-family="${FAM601}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX601 + 40}" y="${y2 + 242}" font-family="${FAM601}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  const y3 = y2 + 164 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX601, y3 + 60, "Plants make sugar by") + row(NX601, y3 + 118, "photosynthesis.");
  // the doodles (right column): 1 a hamster on its wheel; 2 a cat asleep on a cushion (Zzz); 3 a leaf in the sun
  const bx = 560;
  s += TF(bx, y1 + 100, .58, wheel601(t, 104, { run: true, spin: t * 7 }));
  s += `<g transform="translate(${bx} ${y2 + 118})"><ellipse cx="0" cy="0" rx="110" ry="26" fill="#C2410C" opacity=".8"/>${TF(0, -10, .55, cat({}))}${T(96, -60, "z", 30, "#5A5470")}${T(118, -88, "z", 24, "#5A5470")}</g>`;
  s += `<g transform="translate(${bx} ${y3 + 70})"><circle cx="70" cy="-30" r="26" fill="url(#e601Sun)"/><path d="M-70 30 Q-30 -40 40 -20 Q20 40 -70 30Z" fill="#5FB84A" stroke="#2E6A20" stroke-width="5"/><path d="M-70 30 Q-10 0 30 -16" stroke="#2E6A20" stroke-width="4" fill="none"/></g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK601}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ the card pictures, the thumbnail ================================================================ */
// box x -300..300, y -300..300; both dishes are shown on DAY 1 with the same small patch (nothing gives the answer away)
function cardPic601(t, n) { const bgc = ["#EAF6F2", "#F4EEFF", "#FFF4E6", "#E6F2FF"][n]; let s = `<rect x="-360" y="-300" width="720" height="600" fill="${bgc}"/>`;
  const one = (x, y, g, k) => TF(x, y, k, dishTop601(t, { grams: g, r: g >= 4 ? 40 : 40, R: 300 })) + TF(x, y + 300 * k + 44, 1, tpill(0, 0, g >= 4 ? "4 g" : "1 g", 40, "#fff", INK601, { w: 700 }));
  if (n === 0) s += one(-170, -30, 1, .42) + one(170, -30, 4, .42) + TF(0, -40, 1, `<circle r="70" fill="${P.sun}" stroke="${INK601}" stroke-width="8"/>` + T(0, 32, "?", 96, INK601));
  if (n === 1) s += one(-180, -40, 1, .42) + one(180, -40, 4, .42) + TF(0, -40, 1, `<rect x="-46" y="-34" width="92" height="22" rx="9" fill="#5A5470" stroke="${INK601}" stroke-width="5"/><rect x="-46" y="12" width="92" height="22" rx="9" fill="#5A5470" stroke="${INK601}" stroke-width="5"/>`);
  if (n === 2) s += one(0, -50, 4, .7);
  if (n === 3) s += one(0, -50, 1, .7);
  return s; }
function thumbDish601(t) { return TF(0, 0, 1, dishTop601(t, { grams: 4, r: 96, R: 300, threads: 1 })) + TF(250, -230, 1, `<circle r="92" fill="${P.sun}" stroke="${INK601}" stroke-width="10"/>` + T(0, 44, "?", 130, INK601)); }
