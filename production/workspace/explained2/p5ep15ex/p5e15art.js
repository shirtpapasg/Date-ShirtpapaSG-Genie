// p5e15art.js: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes | Why Does a Ringed Branch Grow Bigger Fruit? | P5 EP15" (3 Dec 2026):
// the code art of the episode (no new paintings). Loaded after p5e14art.js; it reuses EP14's magnifying glass (lens514), knife and ASK AN
// ADULT badge (knife514), EP12's sun (sunDisc512) and EP5's park by the void deck (BG.park55). Every prop and place is code art; the buddies
// are the teacher's plain paintings (noitems.js). Every name ends in 515 (EP5's lesson: a new name can clash with an older art file).
//   FOOD515 / WAT515  the colour code (bench 3.3): orange = food-carrying tubes and food, blue = water-carrying tubes and water
//   youngTree515      a young tree (origin the trunk's foot on the ground; o.h the trunk's height): o.ring (a thin ring of bark removed near
//                     the foot: the pale wood shows), o.bow (Momo's party ribbon just above the ring, 0..1 tied), o.guard (a plastic tree
//                     guard round the foot, 0..1 slid down), o.roots (the roots in a soil cut-away; o.pale: paler, never withered), o.see
//                     (the two tube paths drawn inside: orange from the leaves down, blue from the roots up; a ring breaks the orange
//                     only), o.food / o.water (dots moving in their real directions: food from the leaves to all parts, stopping above a
//                     ring; water up from the roots, past a thin ring), o.fruits [[x, y, w]], o.flowers [[x, y]], o.q (a "?" on the roots)
//   starfruit515      a hanging starfruit (origin the top of its stalk; w its width)
//   branch515         a woody starfruit branch standing up (origin its foot; o.len): leaves at the top, two starfruits hanging above the ring
//                     (o.fw their width), o.ring (a thin ring of bark removed), o.deep (a deep cut), o.droop (0..1: the leaves above a deep
//                     cut droop and curl, still green), o.food / o.water (dots), o.pile (food dots piling up just above the ring)
//   ringClose515      the ring close, cut away along the branch (origin the ring's middle): bark, orange food-carrying tubes and blue
//                     water-carrying tubes; at the ring the bark and the orange tubes are gone, the blue run on; o.deep: everything cut
//   stemCut515        a stem cut across (origin its middle, radius r): small bundles, each with blue and orange tubes; o.hl "blue" or
//                     "orange" lights one kind (the other dimmed); positions never named
//   rootCut515 / leafCut515   a root and a leaf cut across, each with both colours (bench 3.3: the same two kinds, three places)
//   tubeLong515       one tube seen along its length (screen units): "water" (blue, drops and mineral-salt specks moving UP) or "food"
//                     (orange, food dots moving DOWN)
//   ribbonBow515, treeGuard515, gloves515, ruler515, clock515: the cold open's ribbon, the payoff's tree guard, an adult's gloved
//                     hands (never a face; no tool near a buddy), the ruler on the fruits, the THIRTY DAYS LATER card
//   rideLeaf515 / rideFood515 / rideFork515: the ride's grounds (screen units): inside a sunlit leaf; inside an orange food-carrying tube
//                     rushing DOWN, a blue water-carrying tube beside it carrying water UP (o.roots: the roots below); the tube branching
//                     into a starfruit and a flower
//   cardPic515        the three card pictures (1 EXTRA FOOD, 2 LACK FOOD, 3 NO WATER AT ONCE) and 0 the lock-in ring's picture
//   easelB515         Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 3: "Food and water travel in the same
//                     tubes." (o.strike: red through "the same tubes"; o.fix: the green rewrite "Food and water travel in separate tubes.")
// THE SCIENCE IN THE PICTURES (P5 vocabulary): leaves make food; food-carrying tubes carry it from the leaves to ALL parts (down to the
// roots, up to the fruits and flowers); water-carrying tubes carry water and mineral salts UP from the roots; the two are separate tubes, in
// the roots, the stem and the leaves. A thin ring of bark removes the food-carrying tubes there, not the water-carrying tubes: the food from
// the leaves above collects above the ring and goes into the fruits there (bigger fruit); the roots below lack food (drawn paler, never
// withered); water still flows up. A deep cut removes the water-carrying tubes too: the leaves above wilt (droop and curl, still green).
// Never xylem, phloem or photosynthesis; positions of the tubes never named; no particles, no molecules.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e515Bark", [[0, "#7A4A2A"], [.45, "#A8744A"], [1, "#6E4226"]], 1, 0) + lg("e515Wood", [[0, "#F0DDB0"], [.5, "#FBEFD2"], [1, "#E6CE9A"]], 1, 0)
  + lg("e515Star", [[0, "#FFF08A"], [.55, "#F2D33C"], [1, "#D8AE1E"]], 1, 0) + lg("e515StarG", [[0, "#E8F59A"], [.6, "#C9DE5C"], [1, "#9DBE36"]], 1, 0)
  + lg("e515Soil", [[0, "#7A5434"], [1, "#4A311C"]]) + lg("e515Leaf", [[0, "#7ED957"], [1, "#3E9A35"]]) + lg("e515Guard", [[0, "#B8F09A", .8], [.5, "#E6FFD8", .55], [1, "#9AD86A", .8]], 1, 0)
  + lg("e515Ribbon", [[0, "#FF7AA8"], [1, "#E8336E"]]) + rg("e515Glow", [[0, "#FFF6B0", .9], [1, "#FFF6B0", 0]]))(window.XDEFSE4C);
const INK515 = "#2B2147", FAM515 = "Atkinson Hyperlegible";
const FOOD515 = { fl: "#FF9A2E", dk: "#B85A00", ln: "#F08A1C" }, WAT515 = { fl: "#2F8FE0", dk: "#1F5FA8", ln: "#3A9BEA" };
let _i515 = 0; const id515 = (p) => p + "515_" + (++_i515);
const fdot515 = (x, y, r = 11) => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${FOOD515.fl}" stroke="${FOOD515.dk}" stroke-width="${n2(r * .3)}"/>`;
const wdrop515 = (x, y, r = 11) => `<path d="M${n2(x)} ${n2(y - r * 1.5)} Q${n2(x + r * 1.1)} ${n2(y - r * .1)} ${n2(x)} ${n2(y + r)} Q${n2(x - r * 1.1)} ${n2(y - r * .1)} ${n2(x)} ${n2(y - r * 1.5)}Z" fill="${WAT515.fl}" stroke="#fff" stroke-width="${n2(r * .25)}"/>`;
const leaf515 = (x, y, rot, sz = 1, c = "url(#e515Leaf)", curl = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${n2(sz)} ${n2(sz * (1 - .35 * curl))})"><path d="M0 0 Q26 -30 84 ${n2(-6 + 18 * curl)} Q34 ${n2(24 + 10 * curl)} 0 0Z" fill="${c}" stroke="#2A6E22" stroke-width="4" stroke-linejoin="round"/><path d="M4 0 Q40 -6 78 ${n2(-5 + 16 * curl)}" stroke="#2A6E22" stroke-width="2.5" fill="none"/></g>`;
// a point along a polyline [[x, y], ...] at u (0..1)
const along515 = (P, u) => { const L = []; let tot = 0; for (let i = 1; i < P.length; i++) { const d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); L.push(d); tot += d; }
  let a = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (a <= L[i] || i === L.length - 1) { const k = L[i] ? a / L[i] : 0; return [lerp(P[i][0], P[i + 1][0], k), lerp(P[i][1], P[i + 1][1], k)]; } a -= L[i]; } return P[P.length - 1]; };
// dots moving along a path: n dots, speed (path lengths a second); dir 1 from P[0] to the end
const flowDots515 = (P, t, n, sp, draw, o = {}) => { let s = ""; for (let i = 0; i < n; i++) { const u = ((i / n + t * sp + (o.ph || 0)) % 1 + 1) % 1; if (o.until !== undefined && u > o.until) continue; const [x, y] = along515(P, u); s += draw(x, y, i); } return s; };

/* ================================================================ the starfruit ================================================================ */
// a hanging starfruit (origin the top of its stalk); w its width; o.green: unripe green-yellow; seen from the side: three ribs show
function starfruit515(w, o = {}) { const h = w * 1.55, top = 26, c = o.green ? "url(#e515StarG)" : "url(#e515Star)", dk = o.green ? "#7E9A26" : "#B88A10", hw = w / 2;
  const sil = `M0 ${top} C${n2(hw * .55)} ${top} ${n2(hw * 1.02)} ${n2(top + h * .2)} ${n2(hw)} ${n2(top + h * .5)} C${n2(hw * .98)} ${n2(top + h * .8)} ${n2(hw * .4)} ${n2(top + h * .98)} 0 ${n2(top + h)} C${n2(-hw * .4)} ${n2(top + h * .98)} ${n2(-hw * .98)} ${n2(top + h * .8)} ${n2(-hw)} ${n2(top + h * .5)} C${n2(-hw * 1.02)} ${n2(top + h * .2)} ${n2(-hw * .55)} ${top} 0 ${top}Z`;
  return `<path d="M0 0 Q4 12 0 ${top + 4}" stroke="#5E7A2A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${sil}" fill="${c}" stroke="${dk}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M${n2(-hw * .45)} ${n2(top + h * .1)} Q${n2(-hw * .62)} ${n2(top + h * .5)} ${n2(-hw * .3)} ${n2(top + h * .92)} M${n2(hw * .45)} ${n2(top + h * .1)} Q${n2(hw * .62)} ${n2(top + h * .5)} ${n2(hw * .3)} ${n2(top + h * .92)} M0 ${top + 6} V${n2(top + h - 8)}" stroke="${dk}" stroke-width="3.5" fill="none" opacity=".7"/>`
    + `<ellipse cx="${n2(-hw * .25)}" cy="${n2(top + h * .32)}" rx="${n2(w * .07)}" ry="${n2(h * .14)}" fill="#fff" opacity=".45"/>`; }

/* ================================================================ the young tree ================================================================ */
// the trunk's half width at height y (y <= 0)
const trunkW515 = (H, y) => lerp(30, 17, clamp(-y / H));
const RING515 = { y: -92, h: 28 };
function ringBand515(H, ry, rh) { const w0 = trunkW515(H, ry) + 1, w1 = trunkW515(H, ry - rh) + 1, jag = (y, s) => [...Array(7)].map((_, i) => `${n2(-w0 + i * w0 / 3)} ${n2(y + s * (3 + 4 * hash(i, y)))}`).join(" L");
  return `<path d="M${n2(-w0)} ${ry} L${jag(ry, 1)} L${n2(w0)} ${ry} L${n2(w1)} ${ry - rh} L${jag(ry - rh, -1).split(" L").reverse().join(" L")} L${n2(-w1)} ${ry - rh}Z" fill="url(#e515Wood)" stroke="#8A5A30" stroke-width="3"/>`
    + `<path d="M${n2(-w0 * .6)} ${ry - rh * .3} l10 -6 M${n2(w0 * .1)} ${ry - rh * .6} l12 -5 M${n2(w0 * .5)} ${ry - rh * .25} l9 -6" stroke="#C9A46A" stroke-width="3" stroke-linecap="round"/>`; }
function ribbonBow515(k = 1, sway = 0) { if (k <= 0) return ""; const e = eo(clamp(k));
  return `<rect x="-36" y="-10" width="72" height="20" rx="6" fill="url(#e515Ribbon)" stroke="#9E1F4E" stroke-width="3"/>`
    + `<g transform="scale(${n2(e)})"><path d="M0 0 C-26 -42 -86 -36 -74 -4 C-66 18 -24 12 0 0Z M0 0 C26 -42 86 -36 74 -4 C66 18 24 12 0 0Z" fill="url(#e515Ribbon)" stroke="#9E1F4E" stroke-width="4" stroke-linejoin="round"/>`
    + `<path d="M-4 4 Q${n2(-30 + sway)} 50 ${n2(-44 + sway)} 92 L${n2(-22 + sway)} 84 Q${n2(-14 + sway * .6)} 44 4 6Z M4 4 Q${n2(30 + sway)} 50 ${n2(40 + sway)} 94 L${n2(18 + sway)} 86 Q${n2(12 + sway * .6)} 44 -4 6Z" fill="#FF5C93" stroke="#9E1F4E" stroke-width="3.5" stroke-linejoin="round"/>`
    + `<circle r="13" fill="#FF8DB5" stroke="#9E1F4E" stroke-width="4"/></g>`; }
// the plastic tree guard (origin its foot's middle; around a trunk of half width w): o.k 0..1 slid down from above
function treeGuard515(w, h = 190, k = 1) { const dy = -(1 - eo(clamp(k))) * 260, W = w + 22, id = id515("tg");
  let s = `<g transform="translate(0 ${n2(dy)})"><clipPath id="${id}"><rect x="${-W}" y="${-h}" width="${2 * W}" height="${h}" rx="12"/></clipPath>`
    + `<rect x="${-W}" y="${-h}" width="${2 * W}" height="${h}" rx="12" fill="url(#e515Guard)" stroke="#4E9A2E" stroke-width="5"/><g clip-path="url(#${id})">`;
  for (let i = -2; i < 9; i++) s += `<path d="M${-W - 10} ${n2(-h + i * 34)} L${W + 10} ${n2(-h + i * 34 + 46)}" stroke="#5FB03A" stroke-width="9" opacity=".75"/>`;
  return s + `</g><ellipse cx="0" cy="${-h}" rx="${W}" ry="9" fill="none" stroke="#4E9A2E" stroke-width="5"/><path d="M${n2(-W * .6)} ${-h + 16} V-14" stroke="#fff" stroke-width="7" opacity=".5" stroke-linecap="round"/></g>`; }
// the roots in the soil (origin the trunk's foot); o.pale: paler (cream-grey), never withered
const ROOTS515 = ["M0 0 C-14 70 -80 120 -190 160", "M0 0 C12 80 90 130 200 150", "M0 0 C-4 90 -10 160 -24 250", "M-70 100 C-120 116 -170 120 -240 108", "M70 100 C120 110 170 104 236 84", "M-12 150 C-50 186 -76 210 -96 262", "M8 160 C40 200 66 220 92 266"];
const rootPath515 = [[0, 0], [-4, 90], [-10, 160], [-24, 250]];
function roots515(o = {}) { const c = o.pale ? "#E7E1D4" : "#FFF6E2", e = o.pale ? "#C9C0AE" : "#D8C9A0";
  return ROOTS515.map((d, i) => `<path d="${d}" stroke="${e}" stroke-width="${i < 3 ? 20 : 12}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${i < 3 ? 13 : 7}" fill="none" stroke-linecap="round"/>`).join(""); }
// the crown: leaf clusters round (0, top)
function crown515(t, top, o = {}) { const sw = 4 * Math.sin(t * 1.2 + (o.ph || 0)); let s = "";
  const blobs = [[-120, 30, 120], [110, 20, 120], [0, -60, 140], [-180, -60, 90], [175, -50, 95], [0, 60, 110], [-70, -150, 90], [80, -140, 95]];
  s += blobs.map(([x, y, r], i) => `<circle cx="${n2(x + sw * (1 + i % 3) * .4)}" cy="${n2(top + y)}" r="${r}" fill="${["#4FA23A", "#5FB548", "#3E8A2E"][i % 3]}"/>`).join("");
  for (let i = 0; i < 30; i++) { const a = hash(i, 7) * Math.PI * 2, r = 40 + 170 * Math.sqrt(hash(i, 9)); s += leaf515(Math.cos(a) * r * 1.05 + sw, top - 20 + Math.sin(a) * r * .75, hash(i, 3) * 360, .55 + .25 * hash(i, 5), i % 2 ? "#6CC24A" : "#7ED957"); }
  return s; }
function youngTree515(t, o = {}) { const H = o.h || 520, top = -H - 150, ry = o.ringY || RING515.y, rh = RING515.h, sw = 3 * Math.sin(t * 1.2 + (o.ph || 0)); let s = "";
  s += `<ellipse cx="0" cy="4" rx="${o.roots ? 0 : 150}" ry="16" fill="${INK515}" opacity=".18"/>`;
  if (o.roots) s += roots515({ pale: o.pale });
  if (o.roots && o.q) s += T(150, 230, "?", 120, "#fff", { x: `stroke="${INK515}" stroke-width="14" stroke-linejoin="round" paint-order="stroke"` });
  // the trunk and two limbs
  s += `<path d="M-30 0 C-26 ${-H * .4} -20 ${-H * .8} -14 ${-H} L-120 ${n2(top + 70 + sw)} L-100 ${n2(top + 84 + sw)} L-6 ${-H - 10} L96 ${n2(top + 60 + sw)} L114 ${n2(top + 76 + sw)} L14 ${-H} C20 ${-H * .8} 26 ${-H * .4} 30 0Z" fill="url(#e515Bark)" stroke="#5A361C" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M-10 -30 q6 -40 -2 -80 M12 ${n2(-H * .45)} q-6 -50 2 -100 M-6 ${n2(-H * .75)} q6 -30 0 -60" stroke="#5A361C" stroke-width="3" fill="none" opacity=".55"/>`;
  // the tubes inside (cut away): orange from the crown down (broken at a ring), blue from the roots up
  const oP = [[-7, top + 120], [-7, -H], [-8, 0], ...(o.roots ? rootPath515.slice(1).map(([x, y]) => [x - 8, y]) : [])], bP = [...(o.roots ? rootPath515.slice(1).reverse().map(([x, y]) => [x + 8, y]) : []), [8, 0], [8, -H], [8, top + 120]];
  if (o.see) { const oc = FOOD515.ln, bc = WAT515.ln, cut = o.ring ? `stroke-dasharray="${n2(-ry - top - 120)} ${rh + 8} 2000"` : "";
    s += `<path d="${bP.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ")}" stroke="${bc}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".95"/>`
      + `<path d="${oP.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ")}" stroke="${oc}" stroke-width="9" fill="none" stroke-linecap="round" ${cut}/>`; }
  if (o.ring) s += ringBand515(H, ry, rh);
  s += crown515(t, top, o);
  if (o.fruits) s += o.fruits.map(([x, y, w]) => TF(x + sw, top + y, 1, starfruit515(w, {}))).join("");
  if (o.flowers) s += o.flowers.map(([x, y]) => TF(x + sw, top + y, 1, [0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-16" rx="11" ry="17" fill="#F7B7D6" stroke="#C2416E" stroke-width="3" transform="rotate(${i * 72})"/>`).join("") + `<circle r="9" fill="#FFD34D" stroke="#B88A10" stroke-width="3"/>`)).join("");
  // the dots: food from the crown down (stopping above a ring, piling up there), water from the roots up (past a thin ring)
  if (o.food) { const stopU = o.ring ? (-ry + rh - (top + 120)) / ((o.roots ? 250 : 0) - (top + 120)) : 2; let fd = "";
    for (let i = 0; i < 10; i++) { const u = ((i / 10 + t * .16) % 1); if (o.ring && u > stopU - .01) continue; const [x, y] = along515(oP, u); fd += fdot515(x, y, 10); }
    if (o.ring) for (let i = 0; i < 7; i++) fd += fdot515(-16 + (i % 4) * 11 + (i > 3 ? 5 : 0), ry - rh - 12 - (i > 3 ? 18 : 0), 9);
    s += OP(o.food, fd); }
  if (o.water) { let wd = ""; for (let i = 0; i < 9; i++) { const [x, y] = along515(bP, ((i / 9 + t * .18) % 1)); wd += wdrop515(x, y, 9); } s += OP(o.water, wd); }
  if (o.bow) s += TF(0, ry - rh - 44, 1, ribbonBow515(o.bow, 6 * Math.sin(t * 2.4)));
  if (o.guard !== undefined) s += treeGuard515(30, 190, o.guard);
  return s; }

/* ================================================================ the branches side by side ================================================================ */
// a woody starfruit branch standing up (origin its foot): leaves round the top, two starfruits hanging below them, above the ring
const BR515 = { ry: -170, rh: 30 };
function branch515(t, o = {}) { const L = o.len || 640, sw = 3 * Math.sin(t * 1.1 + (o.ph || 0)), dr = clamp(o.droop || 0), fw = o.fw || 80; let s = "";
  const w = (y) => lerp(26, 13, clamp(-y / L));
  s += `<path d="M-26 0 C-24 ${-L * .4} -16 ${-L * .8} ${n2(-12 + sw)} ${-L} L${n2(12 + sw)} ${-L} C16 ${-L * .8} 24 ${-L * .4} 26 0Z" fill="url(#e515Bark)" stroke="#5A361C" stroke-width="5"/>`
    + `<path d="M${n2(sw * .5)} ${-L * .72} L${n2(-110 + sw)} ${-L * .86} M${n2(sw * .5)} ${-L * .62} L${n2(120 + sw)} ${-L * .8}" stroke="#7A4A2A" stroke-width="12" stroke-linecap="round"/>`;
  // the cut: a thin ring (pale wood) or a deep cut (a dark notch deep into the wood on both sides)
  if (o.ring) { const y0 = BR515.ry, y1 = y0 - BR515.rh, a = w(y0) + 1, b = w(y1) + 1;
    s += `<path d="M${n2(-a)} ${y0} L${n2(a)} ${y0} L${n2(b)} ${y1} L${n2(-b)} ${y1}Z" fill="url(#e515Wood)" stroke="#8A5A30" stroke-width="3"/>`; }
  if (o.deep) { const y0 = BR515.ry + 4, y1 = y0 - BR515.rh - 8, a = w(y0) + 1;
    s += `<path d="M${n2(-a)} ${y0} L${n2(-a * .25)} ${n2((y0 + y1) / 2)} L${n2(-a)} ${y1}Z M${n2(a)} ${y0} L${n2(a * .25)} ${n2((y0 + y1) / 2)} L${n2(a)} ${y1}Z" fill="#3A2412" stroke="#2A1A0C" stroke-width="3"/>`
      + `<path d="M${n2(-a * .25)} ${n2((y0 + y1) / 2)} L${n2(a * .25)} ${n2((y0 + y1) / 2)}" stroke="#E6CE9A" stroke-width="5"/>`; }
  // the leaves round the top (drooping and curling after a deep cut, still green)
  for (let i = 0; i < 16; i++) { const side = i % 2 ? 1 : -1, y = -L * (.66 + .34 * (i / 15)) + 10, x = sw * (1 - y / -L) + side * (8 + 4 * (i % 3)), rot = side > 0 ? lerp(-30 - 20 * (i % 3), 70, dr) : lerp(-150 + 20 * (i % 3), 110, dr);
    s += leaf515(x, y, rot, .95 + .2 * hash(i, 4), i % 3 ? "url(#e515Leaf)" : "#6CC24A", dr); }
  // the fruits hang from short stalks below the leaves
  const fy = -L * .6, fr = [[-64, fy], [64, fy + 30]];   /* quality pass: hung clearly above the ring */
  s += fr.map(([x, y]) => `<path d="M${n2(sw * .5)} ${n2(y - 40)} Q${n2(x * .6)} ${n2(y - 36)} ${n2(x + sw * .5)} ${n2(y)}" stroke="#6E4226" stroke-width="7" fill="none" stroke-linecap="round"/>` + TF(x + sw * .5, y, 1, starfruit515(fw, {}))).join("");
  // the dots: food from the leaves down the branch (and into the fruits); water up from the foot to the leaves
  const fP = [[sw * .7 - 6, -L * .7], [-6, BR515.ry + (o.ring || o.deep ? -BR515.rh - 10 : 20)], ...(o.ring || o.deep ? [] : [[-6, 0]])], wP = [[6, 0], ...(o.deep ? [[6, BR515.ry + 12]] : [[6, -L * .7]])];
  if (o.food) { let fd = flowDots515(fP, t, o.ring || o.deep ? 6 : 9, .22, (x, y) => fdot515(x, y, 10));
    if (o.ring || o.deep) { const n = Math.round(4 + 6 * clamp(o.pile === undefined ? 1 : o.pile)); for (let i = 0; i < n; i++) fd += fdot515(-14 + (i % 3) * 14, BR515.ry - BR515.rh - 14 - Math.floor(i / 3) * 16, 9);
      fd += fr.map(([x, y], j) => flowDots515([[0, y - 40], [x * .6, y - 34], [x, y + 20]], t + j * .3, 3, .5, (xx, yy) => fdot515(xx, yy, 8))).join(""); }
    s += OP(o.food, fd); }
  if (o.water) s += OP(o.water, flowDots515(wP, t, o.deep ? 3 : 7, .25, (x, y) => wdrop515(x, y, 9)));
  return s; }
// the ring close, cut away along the branch (origin the ring's middle; 520 wide, 1000 tall): bark, the orange food-carrying tubes and the blue
// water-carrying tubes; at the ring (y -40..40) the bark and the orange tubes are removed, the blue run on; the dots in their real directions
function ringClose515(t, o = {}) { const W = 260, RH = 44; let s = "";
  s += `<rect x="${-W}" y="-560" width="${2 * W}" height="1120" fill="url(#e515Wood)"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${-W + 70 + i * 62} -560 V560" stroke="#E2C88E" stroke-width="5" opacity=".7"/>`;
  // the blue water-carrying tubes (run on through the ring)
  for (const x of [-150, -110, 110, 150]) s += `<rect x="${x - 15}" y="-560" width="30" height="1120" fill="#CFE6FF" stroke="${WAT515.dk}" stroke-width="4"/>`;
  // the orange food-carrying tubes (cut at the ring) and the bark (removed at the ring)
  for (const x of [-200, -180, 180, 200]) { s += `<rect x="${x - 9}" y="-560" width="18" height="${560 - RH}" fill="#FFE2C0" stroke="${FOOD515.dk}" stroke-width="3.5"/><rect x="${x - 9}" y="${RH}" width="18" height="${560 - RH}" fill="#FFE2C0" stroke="${FOOD515.dk}" stroke-width="3.5"/>`; }
  s += `<rect x="${-W - 40}" y="-560" width="50" height="${560 - RH}" fill="url(#e515Bark)"/><rect x="${W - 10}" y="-560" width="50" height="${560 - RH}" fill="url(#e515Bark)"/><rect x="${-W - 40}" y="${RH}" width="50" height="${560 - RH}" fill="url(#e515Bark)"/><rect x="${W - 10}" y="${RH}" width="50" height="${560 - RH}" fill="url(#e515Bark)"/>`
    + `<path d="M${-W - 40} ${-RH} H${-W + 10} M${W - 10} ${-RH} H${W + 40} M${-W - 40} ${RH} H${-W + 10} M${W - 10} ${RH} H${W + 40}" stroke="#5A361C" stroke-width="5"/>`
    + `<path d="M${-W + 10} ${-RH} V${RH} M${W - 10} ${-RH} V${RH}" stroke="#C9A46A" stroke-width="4" stroke-dasharray="8 6"/>`;
  // the dots: water up the blue tubes (all the way); food down the orange tubes, stopping and piling above the ring
  for (const x of [-150, -110, 110, 150]) for (let i = 0; i < 4; i++) { const y = 560 - ((i / 4 + t * .22 + hash(x, 2)) % 1) * 1120; s += wdrop515(x, y, 11); }
  for (const x of [-190, 190]) { for (let i = 0; i < 4; i++) { const y = -560 + ((i / 4 + t * .18 + hash(x, 3)) % 1) * (560 - RH - 30); s += fdot515(x, y, 10); }
    for (let i = 0; i < (o.pile === undefined ? 5 : o.pile); i++) s += fdot515(x + (i % 2 ? 8 : -8), -RH - 14 - i * 19, 10); }
  return s; }

/* ================================================================ the stem, the root and the leaf cut across ================================================================ */
// one bundle (origin its middle; pointing to the middle of the stem at angle a): an orange cap and a blue cap side by side
const bundle515 = (a, k, ob, bb) => `<g transform="rotate(${n2(a)}) scale(${n2(k)})"><ellipse cx="0" cy="-16" rx="22" ry="17" fill="#FFB25E" stroke="${FOOD515.dk}" stroke-width="3" opacity="${n2(ob)}"/>${[-11, 0, 11].map((x) => `<circle cx="${x}" cy="-17" r="5" fill="${FOOD515.fl}" opacity="${n2(ob)}"/>`).join("")}<ellipse cx="0" cy="16" rx="24" ry="19" fill="#9CCBFF" stroke="${WAT515.dk}" stroke-width="3" opacity="${n2(bb)}"/>${[-11, 0, 11].map((x) => `<circle cx="${x}" cy="18" r="6" fill="${WAT515.fl}" opacity="${n2(bb)}"/>`).join("")}</g>`;
function stemCut515(t, r = 240, o = {}) { const ob = o.hl === "blue" ? .25 : 1, bb = o.hl === "orange" ? .25 : 1; let s = `<circle r="${r}" fill="#9BD46E" stroke="#3E8A2E" stroke-width="12"/><circle r="${r - 22}" fill="#CBEFA8"/>`;
  for (let i = 0; i < 8; i++) { const a = i * 45 + 22.5, x = Math.sin(a * Math.PI / 180) * r * .66, y = -Math.cos(a * Math.PI / 180) * r * .66; s += TF(x, y, 1, bundle515(a, r / 240, ob, bb)); }
  return s + `<circle r="${r * .22}" fill="#E4F7CF" opacity=".8"/>`; }
function rootCut515(t, r = 150) { let s = `<circle r="${r}" fill="#F4EEDC" stroke="#C9B98E" stroke-width="10"/><circle r="${r * .5}" fill="#E8F0D8"/>`;
  for (let i = 0; i < 4; i++) { const a = i * 90 + 45; s += TF(Math.sin(a * Math.PI / 180) * r * .3, -Math.cos(a * Math.PI / 180) * r * .3, 1, bundle515(a + 180, .8, 1, 1)); }
  return s; }
function leafCut515(t, w = 340) { let s = `<path d="M${-w} 0 Q${-w * .5} -54 0 -64 Q${w * .5} -54 ${w} 0 Q${w * .5} 40 0 50 Q${-w * .5} 40 ${-w} 0Z" fill="#7ED957" stroke="#2A6E22" stroke-width="8"/><path d="M-40 -64 Q0 -110 40 -64" fill="#7ED957" stroke="#2A6E22" stroke-width="8"/>`;
  for (let i = 0; i < 5; i++) { const x = (i - 2) * w * .36, k = i === 2 ? .95 : .6; s += TF(x, -6, 1, bundle515(0, k, 1, 1)); }
  return s; }
// one tube along its length (screen units; the tube's middle at x, width w): kind "water" (drops and specks moving UP) or "food" (dots DOWN)
function tubeLong515(t, kind, x = 960, w = 400) { const W = kind === "water", c = W ? WAT515 : FOOD515, x0 = x - w / 2; let s = `<rect x="${x0}" y="-20" width="${w}" height="1120" fill="${W ? "#CFE9FF" : "#FFE6C8"}"/>`;
  for (let i = 0; i < 8; i++) { const y = ((i * 160 + (W ? t : -t) * 160) % 1280 + 1280) % 1280 - 140; s += `<path d="M${x0} ${n2(y)} q${w / 2} 26 ${w} 0" stroke="${c.dk}" stroke-width="6" fill="none" opacity=".35"/>`; }
  s += `<path d="M${x0} -20 V1100 M${x0 + w} -20 V1100" stroke="${c.dk}" stroke-width="12"/>`;
  if (W) { for (let i = 0; i < 7; i++) { const xx = x0 + 50 + hash(i, 3) * (w - 100), y = ((hash(i, 5) * 1200 - t * 220) % 1300 + 1300) % 1300 - 100; s += wdrop515(xx, y, 20); }
    for (let i = 0; i < 6; i++) { const xx = x0 + 50 + hash(i, 13) * (w - 100), y = ((hash(i, 15) * 1200 - t * 220) % 1300 + 1300) % 1300 - 100; s += `<path d="M${n2(xx)} ${n2(y - 14)} l14 14 l-14 14 l-14 -14Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3.5"/>`; } }
  else for (let i = 0; i < 9; i++) { const xx = x0 + 50 + hash(i, 23) * (w - 100), y = ((hash(i, 25) * 1200 + t * 200) % 1300 + 1300) % 1300 - 100; s += fdot515(xx, y, 19); }
  return s; }

/* ================================================================ props ================================================================ */
// an adult's gloved hands (origin between them; never a face, no tool): one hand points along the ring, the other steadies the trunk
function gloves515(t, o = {}) { const g = (x, y, rot, pt) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-150" y="-34" width="120" height="68" rx="16" fill="#5E7FA8" stroke="${INK515}" stroke-width="5"/><path d="M-36 -40 h96 a34 34 0 0 1 34 34 v20 a34 34 0 0 1 -34 34 h-96Z" fill="#F2A33A" stroke="${INK515}" stroke-width="5"/>`
  + (pt ? `<rect x="80" y="-30" width="90" height="26" rx="13" fill="#F2A33A" stroke="${INK515}" stroke-width="5"/>` : `<path d="M86 -30 q30 0 30 16 q0 16 -30 16 M86 0 q30 0 30 16 q0 16 -30 16" fill="#F2A33A" stroke="${INK515}" stroke-width="5"/>`)
  + `<path d="M-20 -22 h70 M-20 22 h70" stroke="#C97A1E" stroke-width="4" opacity=".6"/></g>`;
  /* quality pass: o.L / o.R nudge each hand [dx, dy, drot]; o.arms [[x, y], [x, y]] runs a sleeve from each cuff to that point (off the frame
     edge), so the hands belong to an adult reaching in; o.peel (0..1) a strip of bark peeling off the ring into the left hand */
  const L = o.L || [0, 0, 0], R = o.R || [0, 0, 0], cuff = (x, y, rot) => { const a = rot * Math.PI / 180; return [x - 150 * Math.cos(a), y - 150 * Math.sin(a)]; };
  let arms = "", strip = "";
  if (o.arms) { const sl = ([x0, y0], [x1, y1], bend) => { const cx = x0 + Math.sign(x1 - x0) * 200, d = `M${n2(x0)} ${n2(y0)} C${n2(cx)} ${n2(y0 + bend * 0)} ${n2(x1)} ${n2(y0 + 120)} ${n2(x1)} ${n2(y1)}`;
      return `<path d="${d}" stroke="${INK515}" stroke-width="86" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#3F7F86" stroke-width="74" fill="none" stroke-linecap="round"/>`
        + `<path d="${d}" stroke="#2E6369" stroke-width="10" fill="none" opacity=".5" transform="translate(0 18)"/>`; };
    arms = sl(cuff(-170 + L[0], L[1], L[2]), o.arms[0], -40) + sl(cuff(180 + R[0], -60 + R[1], 180 + R[2]), o.arms[1], -60); }
  if (o.peel !== undefined) { const p = clamp(o.peel), hx = -170 + L[0] + 40, hy = L[1] + 30;
    if (p < .999) { const ex = lerp(-40, hx, Math.min(1, p * 1.2)), ey = lerp(14, hy, p), d = `M-40 14 C${n2(-40 - 40 * p)} ${n2(30 - 40 * p)} ${n2(ex + 30)} ${n2(ey + 30)} ${n2(ex)} ${n2(ey)}`;
      strip = `<path d="${d}" stroke="#5A361C" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#9A6A40" stroke-width="20" fill="none" stroke-linecap="round"/>`; }
    else strip = `<path d="M${n2(hx - 10)} ${n2(hy)} c-30 10 -50 40 -40 70 c6 20 30 22 34 6" stroke="#5A361C" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M${n2(hx - 10)} ${n2(hy)} c-30 10 -50 40 -40 70 c6 20 30 22 34 6" stroke="#9A6A40" stroke-width="20" fill="none" stroke-linecap="round"/>`; }
  return arms + strip + g(-170 + L[0], L[1], L[2], true) + g(180 + R[0], -60 + R[1], 180 + R[2], false); }
// a ruler (origin its left end, along x; mm marks, a scale of px per mm); o.mm a marked length (a red span)
function ruler515(len, pxmm, o = {}) { let s = `<rect x="-14" y="-8" width="${n2(len * pxmm + 28)}" height="62" rx="8" fill="#FFF3B0" stroke="${INK515}" stroke-width="4"/>`;
  for (let m = 0; m <= len; m++) s += `<path d="M${n2(m * pxmm)} -8 v${m % 10 === 0 ? 30 : m % 5 === 0 ? 20 : 12}" stroke="${INK515}" stroke-width="${m % 10 === 0 ? 3 : 2}"/>`;
  for (let m = 0; m <= len; m += 10) s += T(n2(m * pxmm), 44, String(m), 18, INK515, { w: 700 });
  return s; }
const clock515 = (t, t0, txt = "THIRTY DAYS LATER") => `<g filter="url(#drop)"><rect x="-320" y="-70" width="640" height="140" rx="30" fill="#FFFDF6" stroke="${INK515}" stroke-width="6"/></g>`
  + `<g transform="translate(-240 0)"><circle r="48" fill="#fff" stroke="${INK515}" stroke-width="7"/><path d="M0 0 V-32" stroke="${INK515}" stroke-width="7" stroke-linecap="round" transform="rotate(${n2((t - t0) * 300)})"/><path d="M0 0 H22" stroke="${INK515}" stroke-width="7" stroke-linecap="round" transform="rotate(${n2((t - t0) * 40)})"/></g>`
  + T(50, 14, txt, 42, INK515, { w: 700 });

/* ================================================================ the ride's grounds (screen units) ================================================================ */
// inside a sunlit leaf: rows of green cells, light from above, little orange food dots made in them
function rideLeaf515(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#3E9A35"/>`;
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const x = c * 230 - 60 + (r % 2) * 115, y = r * 200 - 40 + 6 * Math.sin(t * 1.3 + c + r);
    s += `<rect x="${x}" y="${n2(y)}" width="200" height="170" rx="60" fill="#8ED86A" stroke="#2E7A28" stroke-width="7"/>` + [0, 1, 2].map((k) => `<ellipse cx="${x + 50 + k * 50}" cy="${n2(y + 60 + 30 * (k % 2))}" rx="18" ry="11" fill="#4FA23A"/>`).join(""); }
  s += `<rect width="1920" height="1080" fill="url(#e515Glow)" opacity=".45"/>`;
  for (let i = 0; i < 6; i++) s += `<path d="M${200 + i * 300} -20 L${140 + i * 300} 260" stroke="#FFF6B0" stroke-width="30" opacity=".25" stroke-linecap="round"/>`;
  for (let i = 0; i < 14; i++) { const x = hash(i, 31) * 1920, y = hash(i, 32) * 1080, k = .6 + .4 * Math.sin(t * 3 + i); s += fdot515(x, y, 12 * k); }
  return s; }
// inside an orange food-carrying tube rushing DOWN (the walls' rings move up past the riders); a blue water-carrying tube beside it (water UP)
function rideFood515(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#6CBF4A"/>`;
  // the blue tube at the right, water drops moving up
  s += `<rect x="1460" y="-20" width="280" height="1120" fill="#CFE6FF"/><path d="M1460 -20 V1100 M1740 -20 V1100" stroke="${WAT515.dk}" stroke-width="10"/>`;
  for (let i = 0; i < 6; i++) { const y = ((hash(i, 41) * 1200 - t * 260) % 1300 + 1300) % 1300 - 100; s += wdrop515(1520 + hash(i, 42) * 160, y, 22); }
  // the orange tube (the riders' tube), its rings rushing up
  s += `<rect x="420" y="-20" width="920" height="1120" fill="#FFE6C8"/>`;
  for (let i = 0; i < 8; i++) { const y = ((i * 160 - t * 420) % 1280 + 1280) % 1280 - 140; s += `<path d="M420 ${n2(y)} q460 40 920 0" stroke="${FOOD515.dk}" stroke-width="8" fill="none" opacity=".3"/>`; }
  s += `<path d="M420 -20 V1100 M1340 -20 V1100" stroke="${FOOD515.dk}" stroke-width="14"/>`;
  for (let i = 0; i < 10; i++) { const y = ((hash(i, 43) * 1200 + t * 300) % 1300 + 1300) % 1300 - 100; s += fdot515(480 + hash(i, 44) * 800, y, 18); }
  if (o.roots) { const u = clamp(o.roots); s += `<g transform="translate(0 ${n2(lerp(500, 0, eo(u)))})"><rect x="0" y="820" width="1920" height="300" fill="url(#e515Soil)"/>` + TF(880, 840, 1.4, roots515({})) + `</g>`; }
  return s; }
// the tube branching (a sky and leaf ground): one branch into a starfruit (left), one into a flower (right); food dots flowing out along both
function rideFork515(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e514Sky)"/><rect y="760" width="1920" height="320" fill="#7CC45E"/>`;
  const A = [[960, 1120], [960, 760], [560, 560], [430, 420]], B = [[960, 1120], [960, 760], [1360, 560], [1480, 430]];
  for (const P of [A, B]) { const d = "M" + P.map((p) => p.join(" ")).join(" L"); s += `<path d="${d}" stroke="#2E7A28" stroke-width="64" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" stroke="#FFE6C8" stroke-width="44" fill="none" stroke-linejoin="round"/>`; }
  s += TF(430, 230, 1.9, starfruit515(130, {}));
  s += TF(1490, 360, 1, [0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="-70" rx="52" ry="78" fill="#F7B7D6" stroke="#C2416E" stroke-width="6" transform="rotate(${i * 72})"/>`).join("") + `<circle r="40" fill="#FFD34D" stroke="#B88A10" stroke-width="6"/>`);
  s += flowDots515(A, t, 6, .3, (x, y) => fdot515(x, y, 14)) + flowDots515(B, t + .4, 6, .3, (x, y) => fdot515(x, y, 14));
  return s; }

/* ================================================================ the cards ================================================================ */
// the three card pictures and 0 the lock-in ring's picture: a young tree with a thin ring near its foot, its roots in a soil cut-away
function cardPic515(t, n) { const bgc = ["#FFF0D8", "#FFF2DC", "#F4EDE2", "#E6F1FB"][n];
  let s = `<rect x="-230" y="-230" width="460" height="460" fill="${bgc}"/><rect x="-230" y="40" width="460" height="190" fill="url(#e515Soil)"/><rect x="-230" y="30" width="460" height="16" fill="#5FB548"/>`;
  s += TF(0, 40, .36, youngTree515(t, { h: 300, ring: 1, roots: 1, ringY: -70, pale: false }));
  if (n === 0) s += T(120, 190, "?", 110, "#fff", { x: `stroke="${INK515}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
  if (n === 1) { for (let i = 0; i < 9; i++) s += fdot515(-80 + (i % 5) * 40, 110 + Math.floor(i / 5) * 40 + (i % 2) * 10, 13); s += T(140, 150, "+", 110, FOOD515.dk, { x: `stroke="#fff" stroke-width="10" paint-order="stroke"` }); }
  if (n === 2) { for (let i = 0; i < 5; i++) s += `<circle cx="${-80 + i * 40}" cy="120" r="13" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/>`; s += T(140, 160, "−", 110, "#fff", { x: `stroke="${INK515}" stroke-width="10" paint-order="stroke"` }); }
  if (n === 3) s += TF(120, -60, 2.4, wdrop515(0, 0, 22)) + `<path d="M70 -130 L170 -10 M170 -130 L70 -10" stroke="${TRACE_RED}" stroke-width="16" stroke-linecap="round"/>`;
  return s; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
const NTS515 = 46, NX515 = -650;
function easelB515(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK515, z = NTS515) => `<text x="${n2(x)}" y="${y}" font-family="${FAM515}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#3E8A5E"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 70 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (correct): one row
  const y1 = -826;
  s += band(0, y1, 96) + num(1, y1 + 46) + row(NX515, y1 + 62, "The leaves make food for the whole plant.");
  // line 2 (correct): two rows
  const y2 = y1 + 110;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150) + num(2, y2 + 44) + row(NX515, y2 + 60, "Water-carrying tubes carry water") + row(NX515, y2 + 118, "and mineral salts.");
  // line 3 (the mistake): "the same tubes" struck through; the green rewrite under it
  const y3 = y2 + 164, p0 = "Food and water travel in ", w0 = "the same tubes", p1 = ".", X = (str) => NX515 + tw(str, NTS515, 700, FAM515), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 96 + g) + num(3, y3 + 44) + row(NX515, y3 + 60, p0) + row(xa, y3 + 60, w0, st > .5 ? "#8E86A8" : INK515) + row(xb, y3 + 60, p1);
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y3 + 44} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "Food and water travel in separate tubes.", fz = 42, w = tw(f1, fz, 700, FAM515), cid = id515("bfx");
    s += `<clipPath id="${cid}"><rect x="${NX515 - 40}" y="${y3 + 82}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX515 + 4} ${y3 + 98} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX515 + 40}" y="${y3 + 132}" font-family="${FAM515}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // the doodles (right column): 1 a leaf with orange food dots; 2 a blue tube with an arrow up; 3 one tube with a drop and a food dot side by
  // side in it (after the fix: two tubes, one blue, one orange)
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += TF(bx - 50, y1 + 52, 1, leaf515(0, 0, -10, 1.2, "url(#e515Leaf)") + fdot515(40, -6, 8) + fdot515(70, 2, 8));
  s += `<g transform="translate(${bx} ${y2 + 70})"><rect x="-22" y="-60" width="44" height="120" rx="12" fill="#CFE6FF" stroke="${WAT515.dk}" stroke-width="4"/>${wdrop515(0, 20, 12)}<path d="M50 40 V-40 M36 -24 L50 -42 L64 -24" stroke="${WAT515.dk}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  s += `<g transform="translate(${bx} ${y3 + 50})">` + OP(1 - sw, `<rect x="-30" y="-50" width="60" height="100" rx="14" fill="#EFE6D8" stroke="${INK515}" stroke-width="4"/>${wdrop515(-10, 0, 11)}${fdot515(12, 6, 10)}`)
    + OP(sw, `<rect x="-62" y="-50" width="44" height="100" rx="12" fill="#CFE6FF" stroke="${WAT515.dk}" stroke-width="4"/>${wdrop515(-40, 4, 11)}<rect x="18" y="-50" width="44" height="100" rx="12" fill="#FFE2C0" stroke="${FOOD515.dk}" stroke-width="4"/>${fdot515(40, 4, 10)}`) + `</g>`;
  const H = 520 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK515}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${H}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#DDF3E4"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#2E7A4E", { a: "start", ls: 5 }) + s; }
