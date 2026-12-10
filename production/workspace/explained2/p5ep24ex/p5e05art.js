// p5e05art.js: P5 EP5 Explained "Seed Dispersal: Wind, Water, Animals, Splitting | How Do Seeds Travel Without Legs?" (1 Dec 2026): the code
// art of the episode (no new paintings). Loaded after p5e04art.js (leaf54, ell53 / smooth53 reused) and sets22.js (tree22, ANGSANA_B) and
// art27.js (hdbBlock27, tree27, the msSky / msGrass gradients). Every prop and place is code art; the buddies are the teacher's plain
// paintings (noitems.js). The trees, fruits and the bulbul are code art, not characters (no face, they never speak).
//   BG.park55       the park by the void deck (world -192..2112 x -108..1188): the sky, HDB blocks behind, the void deck of the near block at
//                   the left (pillars, the shade under it), the lawn, a paved path (drawn live; the berry tree and the bench are drawn per shot)
//   berryTree55     a small tree with small red berries (origin = the trunk's foot; about 620 tall): a brown trunk, a round crown of leaf
//                   clusters, clusters of small red berries; BT55 = its perch and berry spots
//   bulbul55        a red-whiskered bulbul (origin = its feet; faces right): brown back, white belly, a pointed black crest, a red patch below
//                   the eye, a red patch under the tail; o.eat (pecks a berry), o.fly (wings up and down), o.berry (a berry in its beak)
//   pot55           the empty flower pot with a tag MY TREE; bench55 a park bench; seedling55 a young plant (two leaves and a growing tip)
//   angsanaFruit55  the angsana's winged fruit: a round, flat pod (the seed in the raised middle) with a thin papery wing all round it, fine
//                   veins; o.sx (0..1: the squash as it spins edge-on); AFR55 = the wing's outline for the red trace
//   angsanaTree55   the angsana tree by a road (tree22 + ANGSANA_B, P4 EP22's), bunches of winged fruits hanging at the twigs
//   coconut55 / coconutHalf55   a whole coconut; a coconut cut in half: the thin smooth skin, the thick brown FIBROUS HUSK (fibres, the air
//                   spaces between them), the hard dark shell, the white flesh; CH55 = the husk ring and the air spaces (for the traces)
//   burrFur55       a burr caught in a dog's fur (close: the hooked tips curled round the hairs); burr55 one burr
//   berries55       a bunch of small, juicy red berries on a twig
//   balsamPod55     a dry balsam pod (o.u 0..1: closed; it splits along its seams, the five strips coil up and fling the round seeds out)
//   fruits4_55      the four fruits in a row on a plain field (the ZOOM IN!)
//   fieldTop55      the field seen from above: the parent tree's round crown, its shade; o.mode "under" | "ring" | "scatter" young plants;
//                   o.paths (dotted bird flight paths); cardPic55 the three card pictures
//   crowd55 / spread55   the side by side: seedlings crowded in the parent's shade | spread out in the sun; needIcon55 (LIGHT, MINERAL SALTS,
//                   WATER, SPACE)
//   easelM55        Momo's MY NOTES easel (o.lit, o.strike: red through "so that they can germinate.", o.fix: the green "to reduce competition.")
// THE SCIENCE IN THE PICTURES (the script's science checks): the angsana fruit is a round flat pod with a papery wing all round (wind); the
// coconut's fibrous husk traps air between its fibres, so it floats (water; never "because it is light"); the burr's tiny hooks catch on fur,
// juicy berries are eaten and the seeds pass out in droppings far away (animals); the dry balsam pod splits along its seams and flings its seeds
// out (splitting: explosive action); the seeds are always drawn inside or with their fruits; young plants under the parent are crowded in its
// shade, competing for light, mineral salts, water and space (never food, air or oxygen); spread out, each gets more.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e55Sky", [[0, "#6EC3FF"], [.7, "#C9EBFF"], [1, "#FFF3D8"]]) + lg("e55Lawn", [[0, "#A6DA72"], [1, "#6DB346"]]) + lg("e55Bark", [[0, "#8A5A36"], [1, "#5E3A20"]], 1, 0)
  + lg("e55Wing", [[0, "#F3E3B0"], [1, "#D2B472"]]) + lg("e55Pod", [[0, "#B98A4C"], [1, "#7A5428"]]) + lg("e55Husk", [[0, "#B0743E"], [1, "#7E4A22"]]) + lg("e55Shell", [[0, "#6A4226"], [1, "#3E2412"]])
  + lg("e55Skin", [[0, "#9DBA4E"], [1, "#6E8A2E"]]) + lg("e55Coco", [[0, "#A8A04A"], [.6, "#8A7A34"], [1, "#6A5420"]], 1, 1) + lg("e55Balsam", [[0, "#C9D98A"], [1, "#8FA650"]], 1, 0) + lg("e55Sea", [[0, "#5FC0E8"], [1, "#2A7FB8"]]) + lg("e55Fur", [[0, "#F2DDB0"], [1, "#D9B57A"]])
  + `<radialGradient id="e55Berry" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FFB0A0"/><stop offset=".45" stop-color="#E8302A"/><stop offset="1" stop-color="#A3120E"/></radialGradient>`
  + `<radialGradient id="e55Crown" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#7FCB5B"/><stop offset="1" stop-color="#3E8A3A"/></radialGradient>`
  + `<radialGradient id="e55Shade" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#1E3A1A" stop-opacity=".42"/><stop offset="1" stop-color="#1E3A1A" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e55Seed" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#C9A06A"/><stop offset="1" stop-color="#6E4A22"/></radialGradient>`)(window.XDEFSE4C);
const INK55 = "#2B2147";
const h55 = (i, s = 1) => hash(i, s);

/* ================================================================ the park by the void deck ================================================================ */
BG.park55 = () => { let s = `<rect x="-200" y="-120" width="2320" height="1320" fill="url(#e55Sky)"/>`;
  for (const [x, y, r] of [[300, 40, 70], [420, 60, 50], [1500, 70, 80], [1640, 50, 56], [980, 20, 46]]) s += `<ellipse cx="${x}" cy="${y}" rx="${r * 1.8}" ry="${r * .7}" fill="#fff" opacity=".85"/>`;
  s += hdbBlock27(700, 160, 340, 470, "#F2E2C4", "#7BB0E0") + hdbBlock27(1150, 120, 360, 510, "#DCEBD9", "#43BF6C") + hdbBlock27(1640, 190, 420, 440, "#EAD9F0", "#E58A6B");
  // the near block's void deck at the left: its first storey, the pillars, the shade under it
  s += `<rect x="-200" y="-120" width="760" height="560" fill="#F3E7D2"/>` + [...Array(4)].map((_, r) => [...Array(5)].map((_, c) => `<rect x="${-170 + c * 145}" y="${-90 + r * 120}" width="90" height="62" fill="#9FCBEA" stroke="#C9B898" stroke-width="5"/>`).join("")).join("")
    + `<rect x="-200" y="440" width="760" height="40" fill="#E58A6B"/><rect x="-200" y="480" width="760" height="200" fill="#C9C0AE"/><rect x="-200" y="480" width="760" height="200" fill="#2B2147" opacity=".18"/>`
    + [-150, 80, 310, 520].map((x) => `<rect x="${x}" y="480" width="44" height="200" fill="#EFE5D2" stroke="#BFB29A" stroke-width="4"/>`).join("") + `<rect x="-120" y="560" width="200" height="60" rx="8" fill="#8FB8D8" opacity=".6"/>`;
  s += [880, 1420, 1980].map((x, i) => tree27(x, 680, .6 + .08 * (i % 2))).join("");
  // the lawn and the paved path that curves across it
  s += `<rect x="-200" y="660" width="2320" height="540" fill="url(#e55Lawn)"/><path d="M-200 680 H2120" stroke="#8CC860" stroke-width="10"/>`;
  s += `<path d="M560 680 Q620 820 360 1000 Q200 1110 160 1200 L520 1200 Q560 1100 700 1000 Q920 840 760 680Z" fill="#E4D7BE" stroke="#C9B898" stroke-width="6"/>`;
  for (let i = 0; i < 70; i++) { const x = -180 + h55(i, 3) * 2280, y = 700 + h55(i, 4) * 480; s += `<path d="M${n2(x)} ${n2(y)} l-6 -16 M${n2(x + 6)} ${n2(y)} l2 -18 M${n2(x + 12)} ${n2(y)} l8 -14" stroke="#5E9E3A" stroke-width="4" stroke-linecap="round" opacity=".55"/>`; }
  return s; };

/* ================================================================ the berry tree and the bulbul ================================================================ */
// origin = the trunk's foot; crown centre about (0, -440), radius about 300 x 230
const BT55 = { perch: [150, -300], berries: [[-180, -380], [-90, -560], [40, -470], [190, -420], [-230, -280], [110, -600], [250, -330], [-30, -330], [160, -520], [-160, -480]] };
function berryTree55(t, o = {}) { const sw = 3 * Math.sin(t * 1.1 + (o.ph || 0)); let s = `<ellipse cx="0" cy="4" rx="${o.shade ? 380 : 170}" ry="${o.shade ? 70 : 24}" fill="${INK55}" opacity="${o.shade ? .2 : .2}"/>`;
  s += `<path d="M-34 0 Q-22 -120 -26 -250 L26 -250 Q20 -120 34 0Z" fill="url(#e55Bark)" stroke="#4A2C16" stroke-width="5"/><path d="M-8 -230 L-120 -360 M10 -240 L130 -340 M0 -250 L-10 -420" stroke="#6E4528" stroke-width="22" stroke-linecap="round"/>`;
  const cl = [[0, -470, 190], [-170, -400, 150], [170, -400, 150], [-110, -560, 140], [110, -570, 140], [-230, -310, 110], [230, -300, 110], [0, -350, 160]];
  s += `<g transform="rotate(${n2(sw * .4)} 0 -250)">` + cl.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#e55Crown)" stroke="#2F6A2C" stroke-width="5"/>`).join("");
  for (let i = 0; i < 40; i++) { const a = h55(i, 7) * Math.PI * 2, rr = 60 + 220 * h55(i, 8), x = Math.cos(a) * rr * 1.1, y = -440 + Math.sin(a) * rr * .75; s += TF(x, y, .55, leaf54(60), n2(h55(i, 9) * 360)); }
  if (o.berries !== false) BT55.berries.forEach(([x, y], i) => { for (let j = 0; j < 4; j++) s += `<circle cx="${n2(x + (j % 2) * 16 - 8)}" cy="${n2(y + Math.floor(j / 2) * 15)}" r="${o.bigBerry ? 12 : 9}" fill="url(#e55Berry)" stroke="#7A0E0A" stroke-width="2"/>`; });
  return s + `</g>`; }
// the bulbul (origin = its feet on the perch; faces right; about 110 long at k 1)
function bulbul55(t, o = {}) { const peck = o.eat ? Math.max(0, Math.sin(t * 5)) : 0, fl = o.fly ? Math.sin(t * 22) : 0, hx = 30 + 10 * peck, hy = -62 + 18 * peck;
  let s = o.fly ? "" : `<path d="M-6 0 l-6 10 M6 0 l6 10" stroke="#5A4030" stroke-width="4" stroke-linecap="round"/>`;
  s += `<path d="M-30 -36 L-86 -22 L-80 -10 L-26 -24Z" fill="#5A4636" stroke="${INK55}" stroke-width="3"/>`;   // the tail
  s += `<ellipse cx="0" cy="-34" rx="40" ry="26" fill="#7A6250" stroke="${INK55}" stroke-width="4"/><ellipse cx="6" cy="-26" rx="28" ry="16" fill="#F6F1E6"/><ellipse cx="-24" cy="-18" rx="9" ry="6" fill="#E2332A"/>`;
  s += o.fly ? `<path d="M-6 -44 Q-30 ${n2(-100 - 40 * fl)} -60 ${n2(-90 - 50 * fl)} Q-30 -60 -6 -40Z" fill="#6A5242" stroke="${INK55}" stroke-width="4"/>` : `<path d="M-20 -46 Q10 -52 26 -36 Q4 -24 -24 -30Z" fill="#6A5242" stroke="${INK55}" stroke-width="3"/>`;
  s += `<g transform="translate(${n2(hx - 30)} ${n2(hy + 62)})"><circle cx="30" cy="-62" r="20" fill="#7A6250" stroke="${INK55}" stroke-width="4"/><path d="M16 -76 L22 -104 L36 -78Z" fill="#2B2147"/><circle cx="36" cy="-66" r="4.5" fill="${INK55}"/><circle cx="37" cy="-67" r="1.5" fill="#fff"/><ellipse cx="38" cy="-52" rx="7" ry="5" fill="#E2332A"/><path d="M48 -64 L66 -60 L48 -56Z" fill="#3A2A20"/>`
    + (o.berry ? `<circle cx="66" cy="-60" r="9" fill="url(#e55Berry)" stroke="#7A0E0A" stroke-width="2"/>` : "") + `</g>`;
  return TF(0, 0, o.k || 1, o.dir < 0 ? `<g transform="scale(-1 1)">${s}</g>` : s); }
// the empty pot with its tag MY TREE (origin = the pot's base; about 150 wide)
const pot55 = (o = {}) => `<ellipse cx="0" cy="4" rx="90" ry="14" fill="${INK55}" opacity=".2"/><path d="M-70 -120 L-54 0 H54 L70 -120Z" fill="#D9774A" stroke="#8A3E1E" stroke-width="6" stroke-linejoin="round"/><rect x="-82" y="-142" width="164" height="28" rx="8" fill="#E58A5A" stroke="#8A3E1E" stroke-width="6"/><ellipse cx="0" cy="-130" rx="70" ry="10" fill="#5A3A22"/>`
  + (o.seedling ? TF(0, -130, .9, seedling55(1)) : "") + (o.notag ? "" : `<path d="M50 -150 L64 -230" stroke="#C9A06A" stroke-width="8" stroke-linecap="round"/><g transform="translate(70 -250) rotate(8)"><rect x="-70" y="-30" width="140" height="58" rx="10" fill="#fff" stroke="${INK55}" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK55}">MY TREE</text></g>`);
// a young plant (origin = where it leaves the soil; about 120 tall at g 1): a soft stem, two seed leaves, two young leaves at the tip
function seedling55(g = 1, o = {}) { if (g <= 0) return ""; const L = 120 * g, sw = o.t ? 3 * Math.sin(o.t * 2 + (o.ph || 0)) : 0;
  return `<ellipse cx="0" cy="2" rx="${n2(26 * g)}" ry="${n2(6 * g)}" fill="#6A4A2A" opacity=".5"/><path d="M0 0 Q${n2(6 + sw)} ${n2(-L * .5)} ${n2(sw)} ${n2(-L)}" stroke="#4E8A35" stroke-width="${n2(Math.max(3, 9 * g))}" fill="none" stroke-linecap="round"/>`
    + TF(0, -L * .45, g * .55, leaf54(70), -150) + TF(0, -L * .45, g * .55, leaf54(70), -30) + TF(sw, -L, g * .7, leaf54(70), -125) + TF(sw, -L, g * .7, leaf54(70), -55); }
const bench55 = () => `<ellipse cx="0" cy="6" rx="250" ry="20" fill="${INK55}" opacity=".18"/><path d="M-190 0 V-90 M190 0 V-90 M-170 -90 L-150 -200 M170 -90 L150 -200" stroke="#3E6E4A" stroke-width="14" stroke-linecap="round"/>`
  + [0, 1, 2].map((i) => `<rect x="-230" y="${-104 + i * 18}" width="460" height="14" rx="6" fill="#B27A44" stroke="#6E4422" stroke-width="3"/>`).join("") + [0, 1, 2].map((i) => `<rect x="-200" y="${-214 + i * 26}" width="400" height="18" rx="6" fill="#B27A44" stroke="#6E4422" stroke-width="3"/>`).join("");

/* ================================================================ wind: the angsana fruit ================================================================ */
// a round, flat pod (the seed inside the raised middle) with a thin papery wing all round it (radius r; o.sx squashes it as it turns edge-on)
const AFR55 = (r) => { const pts = []; for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, rr = r * (1 + .05 * Math.sin(a * 7)); pts.push([rr * Math.cos(a), rr * Math.sin(a)]); } return smooth53(pts, true); };
function angsanaFruit55(r, o = {}) { const sx = o.sx === undefined ? 1 : o.sx; let s = `<path d="${AFR55(r)}" fill="url(#e55Wing)" stroke="#9A7A3A" stroke-width="${n2(Math.max(2, r * .03))}"/>`;
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; s += `<path d="M${n2(r * .42 * Math.cos(a))} ${n2(r * .42 * Math.sin(a))} Q${n2(r * .7 * Math.cos(a + .08))} ${n2(r * .7 * Math.sin(a + .08))} ${n2(r * .93 * Math.cos(a + .14))} ${n2(r * .93 * Math.sin(a + .14))}" stroke="#B89A58" stroke-width="${n2(Math.max(1.2, r * .012))}" fill="none" opacity=".8"/>`; }
  s += `<ellipse cx="0" cy="0" rx="${n2(r * .44)}" ry="${n2(r * .44)}" fill="url(#e55Pod)" stroke="#5E3E1C" stroke-width="${n2(Math.max(2, r * .03))}"/><ellipse cx="${n2(-r * .1)}" cy="${n2(-r * .12)}" rx="${n2(r * .2)}" ry="${n2(r * .14)}" fill="#D6B078" opacity=".55"/>`;
  if (o.seedView) s += `<ellipse cx="0" cy="0" rx="${n2(r * .24)}" ry="${n2(r * .14)}" fill="url(#e55Seed)" stroke="#4A2C10" stroke-width="3"/>`;
  return `<g transform="rotate(${n2(o.rot || 0)}) scale(${n2(Math.max(.08, sx))} 1)">${s}</g>`; }
// the angsana tree (origin = the trunk's foot; P4 EP22's branches) with bunches of winged fruits hanging at the twig tips
function angsanaTree55(t, o = {}) { const k = o.k || 1; let s = TF(0, 0, k, tree22(ANGSANA_B, 1, ["#9ED86E", "#6CBF52", "#4E9E44"], 3));
  ANGSANA_B.filter((b) => b[4] < 26).forEach(([, , x1, y1], i) => { for (let j = 0; j < 3; j++) { const fx = x1 + (j - 1) * 34, fy = y1 + 30 + 18 * (j % 2), sp = Math.sin(t * 1.5 + i + j); s += TF(fx * k, fy * k, k, angsanaFruit55(17, { sx: .7 + .3 * sp, rot: 20 * sp })); } });
  return s; }

/* ================================================================ water: the coconut ================================================================ */
const coconut55 = (r, o = {}) => `<ellipse cx="0" cy="${r * .98}" rx="${r * .8}" ry="${r * .1}" fill="${INK55}" opacity=".18"/><path d="M0 ${-r * 1.18} Q${r * .95} ${-r * .95} ${r} 0 Q${r * .9} ${r} 0 ${r} Q${-r * .9} ${r} ${-r} 0 Q${-r * .95} ${-r * .95} 0 ${-r * 1.18}Z" fill="${o.brown ? "url(#e55Husk)" : "url(#e55Coco)"}" stroke="#4A3A16" stroke-width="${n2(Math.max(3, r * .04))}"/>`
  + `<path d="M${-r * .5} ${-r * .6} Q${-r * .2} ${-r * .9} ${r * .1} ${-r * .95}" stroke="#fff" stroke-width="${n2(r * .06)}" fill="none" opacity=".35" stroke-linecap="round"/><path d="M0 ${-r * 1.15} Q${r * .3} ${-r * .2} ${r * .2} ${r * .98} M0 ${-r * 1.15} Q${-r * .35} ${-r * .2} ${-r * .3} ${r * .97}" stroke="#5A6A20" stroke-width="${n2(r * .03)}" fill="none" opacity=".55"/><ellipse cx="0" cy="${-r * 1.12}" rx="${r * .14}" ry="${r * .08}" fill="#6A4A22"/>`;
// cut in half (origin = the middle; radius r): the skin, the thick FIBROUS HUSK with its fibres and the air spaces between them, the hard shell, the flesh
const CH55 = { huskOut: .96, huskIn: .58, air: [...Array(26)].map((_, i) => { const a = i / 26 * Math.PI * 2 + .1 * Math.sin(i * 3), rr = .7 + .18 * h55(i, 41); return [rr * Math.cos(a), rr * Math.sin(a) * 1.06, (a * 180 / Math.PI)]; }) };
function coconutHalf55(r, o = {}) { let s = `<ellipse cx="0" cy="0" rx="${r}" ry="${r * 1.08}" fill="url(#e55Skin)" stroke="#3E3A12" stroke-width="${n2(Math.max(3, r * .02))}"/>`;
  s += `<ellipse cx="0" cy="0" rx="${r * CH55.huskOut}" ry="${r * CH55.huskOut * 1.08}" fill="url(#e55Husk)"/>`;
  for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2, r0 = r * (CH55.huskIn + .02), r1 = r * (CH55.huskOut - .02), b = a + .12 * Math.sin(i * 1.7); s += `<path d="M${n2(r0 * Math.cos(a))} ${n2(r0 * Math.sin(a) * 1.08)} Q${n2((r0 + r1) / 2 * Math.cos(b))} ${n2((r0 + r1) / 2 * Math.sin(b) * 1.08)} ${n2(r1 * Math.cos(a))} ${n2(r1 * Math.sin(a) * 1.08)}" stroke="${i % 3 ? "#D29A5A" : "#6E3E18"}" stroke-width="${n2(Math.max(1.5, r * .008))}" fill="none" opacity=".9"/>`; }
  CH55.air.forEach(([x, y, a], i) => { s += `<ellipse cx="${n2(x * r)}" cy="${n2(y * r)}" rx="${n2(r * .045)}" ry="${n2(r * .022)}" transform="rotate(${n2(a + 90)} ${n2(x * r)} ${n2(y * r)})" fill="${o.airLit ? "#EAF8FF" : "#F2DDB8"}" stroke="#7E4A22" stroke-width="${n2(Math.max(1, r * .006))}"/>`; });
  s += `<ellipse cx="0" cy="0" rx="${r * CH55.huskIn}" ry="${r * CH55.huskIn * 1.08}" fill="url(#e55Shell)" stroke="#2A1608" stroke-width="${n2(Math.max(2, r * .015))}"/><ellipse cx="0" cy="0" rx="${r * .5}" ry="${r * .54}" fill="#FFFDF4"/><ellipse cx="0" cy="0" rx="${r * .38}" ry="${r * .42}" fill="#EEF4F6"/>`;
  if (o.dim) s = `<g opacity=".55">${s}</g>`; return s; }
const huskRing55 = (r) => ell53(0, 0, r * (CH55.huskOut + CH55.huskIn) / 2, r * (CH55.huskOut + CH55.huskIn) / 2 * 1.08);

/* ================================================================ animals: the burr and the berries ================================================================ */
function burr55(r, o = {}) { let s = `<circle r="${r}" fill="#6E5A2A" stroke="#2E2008" stroke-width="${n2(Math.max(2, r * .05))}"/>`;
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2 + .1 * Math.sin(i), x0 = r * .8 * Math.cos(a), y0 = r * .8 * Math.sin(a), x1 = r * 1.55 * Math.cos(a), y1 = r * 1.55 * Math.sin(a), hx = x1 + r * .22 * Math.cos(a + 2.2), hy = y1 + r * .22 * Math.sin(a + 2.2);
    s += `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)} Q${n2(x1 + r * .2 * Math.cos(a + 1))} ${n2(y1 + r * .2 * Math.sin(a + 1))} ${n2(hx)} ${n2(hy)}" stroke="${o.lit ? "#3A2408" : "#4E3A14"}" stroke-width="${n2(Math.max(1.6, r * .07))}" fill="none" stroke-linecap="round"/>`; }
  return s + `<circle r="${r * .7}" fill="#7E6630"/><circle cx="${-r * .2}" cy="${-r * .25}" r="${r * .25}" fill="#A08A4A" opacity=".7"/>`; }
// a patch of a dog's brown fur, a burr caught in it (origin = the patch's middle, about 1200 x 700)
function burrFur55(t, o = {}) { let s = `<rect x="-800" y="-700" width="1600" height="1400" fill="url(#e55Fur)"/>`;
  for (let i = 0; i < 300; i++) { const x = -800 + h55(i, 51) * 1600, y = -700 + h55(i, 52) * 1400, L = 60 + 60 * h55(i, 53), sw = 6 * Math.sin(t * 1.3 + i); s += `<path d="M${n2(x)} ${n2(y)} q${n2(20 + sw)} ${n2(L * .5)} ${n2(10 + sw)} ${n2(L)}" stroke="${i % 3 ? "#FFF2D6" : "#B8884A"}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`; }
  s += TF(o.bx || 0, o.by || 0, 1, burr55(o.br || 120, { lit: o.lit }));
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, x = (o.bx || 0) + 150 * Math.cos(a), y = (o.by || 0) + 150 * Math.sin(a); s += `<path d="M${n2(x - 40 * Math.sin(a))} ${n2(y - 60)} q${n2(30 * Math.cos(a))} 60 ${n2(10 * Math.cos(a))} 120" stroke="#FFF2D6" stroke-width="5" fill="none" stroke-linecap="round"/>`; }
  return s; }
const berries55 = (k = 1, o = {}) => { let s = `<path d="M-120 -140 Q-20 -120 20 -40 M20 -40 Q60 -100 140 -120" stroke="#5E3A20" stroke-width="10" fill="none" stroke-linecap="round"/>` + TF(-110, -150, .9, leaf54(90), -20) + TF(130, -130, .9, leaf54(90), 200);
  [[0, 0], [30, 10], [-28, 14], [10, 34], [44, 40], [-20, 46], [16, 66]].forEach(([x, y]) => { s += `<path d="M${10 + x * .3} -40 L${x} ${y - 16}" stroke="#5E3A20" stroke-width="3"/><circle cx="${x}" cy="${y}" r="22" fill="url(#e55Berry)" stroke="#7A0E0A" stroke-width="3"/><circle cx="${x - 7}" cy="${y - 8}" r="6" fill="#fff" opacity=".6"/>`; });
  return TF(0, 0, k, s); };

/* ================================================================ splitting: the balsam pod ================================================================ */
// origin = the pod's middle; L long; o.u 0 closed, >0 the five seams split, the strips coil back and the seeds fly out (o.fly 0..1 along arcs)
function balsamPod55(L, o = {}) { const u = clamp(o.u || 0), w = L * .26; let s = `<path d="M${-L * .5} 0 Q${-L * .62} -6 ${-L * .7} -14" stroke="#7A9A3A" stroke-width="${n2(L * .04)}" fill="none" stroke-linecap="round"/>`;
  if (u <= 0) { s += `<path d="M${-L * .5} 0 Q${-L * .2} ${-w} ${L * .2} ${-w * .7} Q${L * .5} ${-w * .3} ${L * .55} 0 Q${L * .5} ${w * .3} ${L * .2} ${w * .7} Q${-L * .2} ${w} ${-L * .5} 0Z" fill="url(#e55Balsam)" stroke="#5E7A2A" stroke-width="${n2(L * .02)}"/>`;
    for (const f of [-.55, 0, .55]) s += `<path d="M${-L * .48} 0 Q0 ${n2(w * f * 1.4)} ${L * .53} 0" stroke="#6E8A34" stroke-width="${n2(L * .012)}" fill="none" opacity=".8"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${n2(-L * .35 + i * L * .09)} ${n2(-w * .55)} l${n2(L * .015)} ${n2(-L * .02)}" stroke="#E8F2C0" stroke-width="${n2(L * .01)}" stroke-linecap="round"/>`;
    return s; }
  // split: the five strips spring back from the stalk end, each curling into a coil (fanned out), the seeds flung out of the middle
  for (let i = 0; i < 5; i++) { const a0 = (i - 2) * .32, turn = lerp(.15, 5.0, eo(u)) * (i % 2 ? 1 : -1), pts = []; let x = -L * .5, y = 0, d = a0;
    for (let j = 0; j <= 24; j++) { pts.push([x, y]); const step = L * 1.05 / 24 * (1 - .45 * eo(u) * j / 24); d += turn / 24 * (.4 + 1.6 * j / 24); x += Math.cos(d) * step; y += Math.sin(d) * step; }
    s += `<path d="${smooth53(pts)}" stroke="#5E7A2A" stroke-width="${n2(L * .085)}" fill="none" stroke-linecap="round"/><path d="${smooth53(pts)}" stroke="url(#e55Balsam)" stroke-width="${n2(L * .06)}" fill="none" stroke-linecap="round"/>`; }
  const f = o.fly === undefined ? u : clamp(o.fly);
  for (let i = 0; i < 8; i++) { const a = -2.6 + i * .7, v = L * (1.1 + .5 * h55(i, 61)), x = -L * .2 + Math.cos(a) * v * f, y = Math.sin(a) * v * f + L * 1.4 * f * f; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(L * .05)}" fill="url(#e55Seed)" stroke="#3E2410" stroke-width="${n2(L * .01)}"/>`; }
  return s; }

/* ================================================================ the four fruits on a plain field ================================================================ */
const F4X55 = [330, 790, 1240, 1640], F4Y55 = 640;
function fruits4_55(t, o = {}) { const lit = o.lit || 0, op = (i) => lit && lit !== i + 1 ? .35 : 1;
  return OP(op(0), TF(F4X55[0], F4Y55, 1, angsanaFruit55(150, { rot: 10 })))
    + OP(op(1), TF(F4X55[1], F4Y55 + 20, 1, coconut55(150)))
    + OP(op(2), TF(F4X55[2], F4Y55, 1, burr55(80)))
    + OP(op(3), TF(F4X55[3], F4Y55, 1, balsamPod55(260, {}), -20)); }

/* ================================================================ the field from above ================================================================ */
// the field from above (origin = the parent tree's middle); o.mode: "under" (young plants crowded in its shade), "ring", "scatter"; o.pop (0..1)
const SCAT55 = [[-620, -210], [520, -300], [760, 160], [-420, 260], [240, 330], [-860, 60], [950, -120], [-200, -330], [420, 60]];
const topPlant55 = (k = 1) => `<g transform="scale(${n2(k)})">${[0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="-16" rx="10" ry="20" transform="rotate(${i * 90})" fill="${i % 2 ? "#6CC04A" : "#4E9E3A"}" stroke="#2F6A2C" stroke-width="3"/>`).join("")}<circle r="6" fill="#9BD86A"/></g>`;
function fieldTop55(t, o = {}) { const w = o.w || 1920, h = o.h || 1080; let s = `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#8CCB5E"/>`;
  for (let i = 0; i < 90; i++) s += `<circle cx="${n2(-w / 2 + h55(i, 71) * w)}" cy="${n2(-h / 2 + h55(i, 72) * h)}" r="${n2(8 + 10 * h55(i, 73))}" fill="#7BBE50" opacity=".6"/>`;
  s += `<ellipse cx="30" cy="40" rx="270" ry="250" fill="url(#e55Shade)"/>`;
  const sp = o.spread || 1, pts0 = o.mode === "under" ? [...Array(12)].map((_, i) => [-150 + 300 * h55(i, 81), -140 + 280 * h55(i, 82)]) : o.mode === "ring" ? [...Array(10)].map((_, i) => [330 * Math.cos(i / 10 * Math.PI * 2), 330 * Math.sin(i / 10 * Math.PI * 2)]) : o.mode === "scatter" ? SCAT55 : [], pts = pts0.map(([x, y]) => o.mode === "under" ? [x, y] : [x * sp, y * sp]);
  const under = [], over = []; pts.forEach(([x, y], i) => { const g = o.pop === undefined ? 1 : spring(t, o.pop + i * .18, .35); if (g > .02) (o.mode === "under" ? under : over).push(TF(x, y, (o.pk || 1) * g, topPlant55(1.2))); });
  s += `<circle cx="0" cy="0" r="220" fill="url(#e55Crown)" stroke="#2F6A2C" stroke-width="7" opacity="${o.mode === "under" ? .5 : 1}"/>` + [...Array(9)].map((_, i) => `<circle cx="${n2(140 * Math.cos(i * .7))}" cy="${n2(140 * Math.sin(i * .7) * .9)}" r="70" fill="#5FB04E" opacity=".45"/>`).join("");
  BT55.berries.forEach(([x, y], i) => { s += `<circle cx="${n2(x * .6)}" cy="${n2((y + 440) * .6)}" r="10" fill="url(#e55Berry)" stroke="#7A0E0A" stroke-width="2"/>`; });
  if (o.paths) SCAT55.forEach(([x, y], i) => { const u = clamp((t - o.paths - i * .2) / .9); if (u <= 0) return; s += `<path d="M0 0 Q${n2(x * .4 + 120 * (i % 2 ? 1 : -1))} ${n2(y * .4 - 160)} ${x} ${y}" stroke="#fff" stroke-width="7" stroke-dasharray="4 22" stroke-linecap="round" fill="none" opacity="${n2(.9 * u)}"/>`; });
  return s + under.join("") + over.join(""); }
// the three card pictures (each inside -230..230 x -200..160 of the card's picture window)
function cardPic55(t, n) { const mode = ["under", "ring", "scatter"][n - 1]; return `<g transform="scale(.42)">${fieldTop55(t, { mode, w: 1100, h: 860, pk: 1.6, spread: n === 3 ? .5 : 1 })}</g>`; }

/* ================================================================ the side by side ================================================================ */
// a parent tree with its young plants crowded in its shade (origin = the trunk's foot)
function crowd55(t, o = {}) { let s = `<ellipse cx="0" cy="10" rx="420" ry="80" fill="#1E3A1A" opacity=".3"/>`;
  const P_ = [[-260, 20], [-200, 50], [-140, 10], [-80, 44], [-20, 16], [50, 50], [110, 14], [170, 46], [230, 20], [-170, 70], [80, 74], [-40, 76]];
  s += P_.map(([x, y], i) => TF(x, y, .9 + .15 * h55(i, 91), seedling55(1, { t, ph: i }))).join("");
  return berryTree55(t, { shade: 0, berries: o.berries }) + s; }
const CROWD55 = [-280, -40, 280, 90];
function spread55(t, o = {}) { let s = ""; [[-600, 30], [-200, 60], [220, 20], [620, 70]].forEach(([x, y], i) => { s += `<ellipse cx="${x}" cy="${y + 4}" rx="80" ry="14" fill="#2A4A1A" opacity=".2"/>` + TF(x, y, 1.7, seedling55(1, { t, ph: i })); }); return s; }
// the four needs (o.k scale; origin = the icon's middle)
function needIcon55(kind) { if (kind === "light") return `<circle r="34" fill="#FFD34D" stroke="#C98A10" stroke-width="5"/>` + [...Array(8)].map((_, i) => `<path d="M${n2(44 * Math.cos(i * .785))} ${n2(44 * Math.sin(i * .785))} L${n2(60 * Math.cos(i * .785))} ${n2(60 * Math.sin(i * .785))}" stroke="#E8A510" stroke-width="7" stroke-linecap="round"/>`).join("");
  if (kind === "water") return `<path d="M0 -50 Q40 0 34 20 A34 34 0 0 1 -34 20 Q-40 0 0 -50Z" fill="#4FA8E8" stroke="#1F5FA0" stroke-width="5"/><path d="M-14 6 Q-16 22 -2 28" stroke="#fff" stroke-width="5" fill="none" opacity=".7" stroke-linecap="round"/>`;
  if (kind === "salts") return `<path d="M-50 10 Q0 -20 50 10 V40 H-50Z" fill="#8A5A30" stroke="#4A2C10" stroke-width="5"/>` + [[-26, 22], [0, 14], [24, 26], [-8, 32], [14, 34]].map(([x, y], i) => `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="${["#F2F2F2", "#9FD0F0", "#F0C8E0", "#FFF0A0", "#C8F0C8"][i]}" stroke="#4A2C10" stroke-width="2" transform="rotate(45 ${x} ${y})"/>`).join("") + `<path d="M0 -10 V-50 M0 -36 Q-18 -50 -26 -40 M0 -40 Q18 -56 26 -46" stroke="#4E8A35" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  return `<rect x="-40" y="-40" width="80" height="80" rx="10" fill="#fff" stroke="${INK55}" stroke-width="5" stroke-dasharray="10 8"/>` + [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => `<path d="M${a * 14} ${b * 14} L${a * 34} ${b * 34}" stroke="${INK55}" stroke-width="6" stroke-linecap="round"/><path d="M${a * 34 - b * 8 - a * 8} ${b * 34 - a * 8 - b * 8} L${a * 34} ${b * 34} L${a * 34 + b * 8 - a * 8} ${b * 34 + a * 8 - b * 8}" stroke="${INK55}" stroke-width="6" fill="none" stroke-linecap="round"/>`).join(""); }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
const NTS55 = 50, NX55 = -650;
function easelM55(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK55, z = NTS55) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-808" width="1180" height="136" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-764" r="28" fill="#4FA23A"/>` + T(-694, -751, "1", 38, "#fff") + row(NX55, -748, "Seeds can be dispersed by wind,") + row(NX55, -690, "water, animals and splitting.") + `<path d="M-720 -662 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-648" width="1180" height="136" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const wrong = "so that they can germinate.", ww = tw(wrong, NTS55, 700, FAM22);
  s += `<circle cx="-694" cy="-604" r="28" fill="#4FA23A"/>` + T(-694, -591, "2", 38, "#fff") + row(NX55, -588, "Seeds are dispersed") + row(NX55, -530, wrong, st > .5 ? "#8E86A8" : INK55);
  if (st > .02) s += `<path d="M${NX55 - 6} -546 H${n2(NX55 - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "to reduce competition.", w1 = tw(f1, NTS55, 700, FAM22), cid = e22id("nfx55");
    s += `<clipPath id="${cid}"><rect x="${NX55 - 40}" y="-500" width="${n2(clamp(fx * 1.2) * (w1 + 60))}" height="80"/></clipPath>`
      + `<g clip-path="url(#${cid})"><text x="${NX55}" y="-446" font-family="${FAM22}" font-weight="700" font-size="${NTS55}" fill="#1F8A4C">${esc(f1)}</text><path d="M${NX55 - 30} -488 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -400 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: line 1 a small winged fruit; line 2 a small parent tree with seeds flying off (a sprouting seed for the mistake, cross-fading
  // to the seedlings spread apart with room: less competition)
  s += TF(560, -730, 1, angsanaFruit55(46, { rot: 15 }));
  const sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(470 -540) scale(.22)">${berryTree55(0, { berries: false })}</g>` + [[-1, 0], [1, 1]].map(([d, i]) => `<path d="M${470 + d * 40} -620 q${d * 50} -30 ${d * 90} 10" stroke="${INK55}" stroke-width="4" stroke-dasharray="6 8" fill="none"/>`).join("")
    + OP(1 - sw, TF(640, -540, .5, seedling55(.9))) + OP(sw, TF(590, -540, .4, seedling55(.9)) + TF(690, -540, .4, seedling55(.9)) + `<text x="640" y="-478" text-anchor="middle" font-family="${FAM22}" font-weight="700" font-size="24" fill="#1F8A4C">room to grow</text>`);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK55}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#FFE1EC"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#C2417A", { a: "start", ls: 5 }) + s; }
