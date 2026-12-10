// p5e07art.js: P5 EP7 Explained "Flowering Plants: Pollination to Germination, Seeds and Spores | What Comes First? | P5 EP7" (3 Dec 2026):
// the code art of the episode (no new paintings). Loaded after p5e06art.js (bean56 reused), p5e05art.js (bulbul55, berries55, berryTree55,
// seedling55, BG.park55), p5e04art.js (leaf54, ovuleBig54, maleCell54 / femaleCell54) and p5e03art.js (smooth53, ell53, grain53, bee53).
// Every prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). The mango tree, its flowers and fruits, the
// fruit bat, the fern, the moss and the rain tree are code art, not characters (plants have no face; nothing here speaks). Every name ends in
// 57 (EP5's lesson: a new name can clash with an older art file and stop the page loading).
//   BG.garden57     the school garden by day (world -192..2112 x -108..1188): the sky, a two-storey school block behind a hedge, the lawn, a
//                   brick-edged garden bed; the big MANGO TREE at the left (drawn in the set: mangoTree57)
//   mangoTree57     the school mango tree (origin = the trunk's foot; about 1000 tall): a thick trunk, a dense dark crown of long pointed
//                   leaves, upright clusters of tiny cream mango flowers (o.flowers), young mangoes hanging on long stalks (o.fruit)
//   panicle57       one upright cluster of tiny mango flowers (origin = the cluster's foot; about 200 tall), a pinkish stalk
//   mangoFlower57   ONE mango flower, big (origin = its centre; R = petal length): five small cream petals, the yellow disc, the green OVARY
//                   with its style and STIGMA, ONE upright stamen with a pink-purple ANTHER (o.grains: pollen on it; o.lit: "anther" |
//                   "stigma" glows); MF57(R) = the anther and stigma points for the red trace
//   ovaryCut57      the mango flower's ovary cut open (origin = the ovary's centre): the wall, ONE ovule with its female reproductive cell; o.u
//                   0..1: a glowing male reproductive cell comes down the style into the ovule (no pollen tube drawn), o.fuse: the two fuse
//                   (a glow ring)
//   mango57         a mango (origin = its stalk's top): o.ripe 0 young green .. 1 ripe (yellow with a red blush), o.L size; mangoHalf57 a mango cut
//                   in half: the flesh round ONE large flat seed
//   fruitBat57      a fruit bat in flight (origin = its body; faces right), wings beating, a ripe mango held in its mouth (o.mango)
//   seed57          the mango seed (the stone; origin = its centre): o.g germination: it splits, a root goes down first, then a shoot rises
//                   with bronze-red young leaves (o.r, o.h, o.lv)
//   pot57           a terracotta pot of soil (origin = its foot); o.flower: a tiny mango flower stuck in stalk-down (the cold open's mistake),
//                   o.seed: a mango seed pressed in (the payoff); plate57 a plate with a ripe mango (o.mango) or the set-aside flower (o.flower)
//   loop57          THE STORY LOOP: four pictures round a circle (pollination, fertilisation, seed dispersal, germination), curved arrows in ONE
//                   direction, each label on a plain line, NEVER numbered; o.track draws it as a little ride track (rails and sleepers),
//                   o.lit[i], o.dim (links dimmed from a station on), o.state (the answer: ✓ ✓ NOW NEXT)
//   cart57          the little ride cart (origin = the floor of the cart's middle); the riders are drawn by the shot, the cart's front over
//                   their legs only
//   rainTrunk57     a rain tree trunk with ridged bark and moss patches (x0, w); fern57 a bird's-nest fern on it (a rosette of long, wide,
//                   undivided fronds round a brown "nest"; NO flowers); frondUnder57 the underside of a frond: the midrib, the side veins and
//                   rows of brown dots along them (the spores are in them; only on the underside); spores57 a drifting puff of tiny spores
//   moss57          moss on a damp wall (soft green cushions, thin stalks with tiny brown capsules; no flowers)
//   cardPic57       the three card pictures (1 pollination and fertilisation, 2 germination only, 3 nothing: seeds always there) and 0 the lock-in
//                   ring's picture (the bulbul with a berry; a seed on the grass far away)
//   easelP57        Pip's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 the mistake "Seed dispersal happens before fertilisation."
//                   (o.strike: red through "before"; o.fix: the green "after" written above it), 2 and 3 correct; o.lit = [l1, l2, l3]
// THE SCIENCE IN THE PICTURES (the script's science checks): the four processes in the sexual reproduction of flowering plants are
// pollination (pollen grains from an ANTHER to a STIGMA), fertilisation (the male and female reproductive cells fuse in an ovule; the ovule
// develops into a seed and the ovary into a fruit), seed dispersal (the seed carried away from the parent: the fruit bat) and germination
// (water, air and warmth; root first, then shoot), each needing the one before; the loop has NO numbers (the P3 life-cycle rule). Mango flowers
// are small, in upright clusters; the mango hangs on a long stalk and holds ONE large flat seed. Ferns and mosses have NO flowers and NO seeds:
// the spores are in the brown dots on the UNDERSIDE of the fern's fronds only; moss has tiny capsules on thin stalks. No pollen tube, no
// self- / cross-pollination, no fern life cycle in detail.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e57Sky", [[0, "#58B4F6"], [.7, "#BFE6FF"], [1, "#E8F7FF"]]) + lg("e57Lawn", [[0, "#9BD46A"], [1, "#5FA544"]]) + lg("e57Soil", [[0, "#7A5236"], [1, "#4E3220"]])
  + lg("e57Pot", [[0, "#E58A55"], [1, "#B8572E"]], 1, 0) + lg("e57Trunk", [[0, "#8A6A50"], [.5, "#A58468"], [1, "#6E5240"]], 1, 0) + lg("e57Frond", [[0, "#8BD15A"], [1, "#4E9A34"]], 1, 0)
  + lg("e57Wall", [[0, "#C9C6BC"], [1, "#9E9A8E"]]) + lg("e57Dusk", [[0, "#2E2A6A"], [.6, "#8A5AA8"], [1, "#F2A86A"]]) + lg("e57Bark", [[0, "#7A6656"], [.5, "#94806C"], [1, "#5E4C3E"]], 1, 0)
  + `<radialGradient id="e57Ripe" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#FFE36A"/><stop offset=".55" stop-color="#F7B733"/><stop offset="1" stop-color="#E0602E"/></radialGradient>`
  + `<radialGradient id="e57Young" cx=".35" cy=".3" r=".85"><stop offset="0" stop-color="#C6E67A"/><stop offset=".6" stop-color="#7DB83E"/><stop offset="1" stop-color="#4E8A2A"/></radialGradient>`
  + `<radialGradient id="e57Flesh" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#FFE48A"/><stop offset="1" stop-color="#F7B232"/></radialGradient>`
  + `<radialGradient id="e57Crown" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#4F9A3E"/><stop offset="1" stop-color="#245A26"/></radialGradient>`
  + `<radialGradient id="e57Glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6B0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE36A" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);
const INK57 = "#2B2147";
const h57 = (i, s = 1) => hash(i, s);

/* ================================================================ the mango tree, its flowers and fruit ================================================================ */
// one long pointed mango leaf (origin = its stalk; along +x)
const leaf57 = (L, c = "#2F6E2C") => `<path d="M0 0 C${n2(L * .25)} ${n2(-L * .13)} ${n2(L * .75)} ${n2(-L * .12)} ${n2(L)} 0 C${n2(L * .75)} ${n2(L * .12)} ${n2(L * .25)} ${n2(L * .13)} 0 0Z" fill="${c}" stroke="#1C4A1C" stroke-width="2.5"/><path d="M0 0 H${n2(L * .92)}" stroke="#7FB860" stroke-width="2" opacity=".7"/>`;
// one upright cluster of tiny mango flowers (origin = its foot); k scales; sway in degrees
function panicle57(t, k = 1, o = {}) { const sw = 3 * Math.sin(t * 1.4 + (o.ph || 0)); let s = `<g transform="rotate(${n2(sw)}) scale(${n2(k)})"><path d="M0 0 Q4 -100 0 -200" stroke="#C0607A" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  for (let i = 0; i < 16; i++) { const y = -30 - i * 11, w = 70 * (1 - i / 17), d = i % 2 ? 1 : -1;
    s += `<path d="M0 ${y} q${n2(d * w * .5)} -8 ${n2(d * w)} -14" stroke="#C0607A" stroke-width="3" fill="none"/>`;
    for (let j = 0; j < 3; j++) { const fx = d * w * (.4 + j * .3), fy = y - 6 - j * 5, c = (i + j) % 3 === 0 ? "#F6D46A" : "#FFF6D8";
      s += `<circle cx="${n2(fx)}" cy="${n2(fy)}" r="7" fill="${c}" stroke="#C9A040" stroke-width="1.5"/><circle cx="${n2(fx)}" cy="${n2(fy)}" r="2.6" fill="#E07A3A"/>`; } }
  return s + `<circle cx="0" cy="-206" r="6" fill="#FFF6D8" stroke="#C9A040" stroke-width="1.5"/></g>`; }
// a mango (origin = the stalk's top end; it hangs down +y); r 0 young green .. 1 ripe; L its length
function mango57(L = 120, r = 0, o = {}) { const stalk = o.stalk === undefined ? L * .6 : o.stalk, w = L * .5;
  return `<path d="M0 0 Q${n2(L * .06)} ${n2(stalk * .5)} 0 ${n2(stalk)}" stroke="#6A5A2A" stroke-width="${n2(Math.max(3, L * .04))}" fill="none" stroke-linecap="round"/>`
    + `<g transform="translate(0 ${n2(stalk)})"><path d="M0 0 C${n2(w * .9)} ${n2(-L * .05)} ${n2(w * 1.05)} ${n2(L * .6)} ${n2(w * .35)} ${n2(L * .95)} C${n2(-w * .1)} ${n2(L * 1.15)} ${n2(-w * .75)} ${n2(L * .9)} ${n2(-w * .7)} ${n2(L * .45)} C${n2(-w * .65)} ${n2(L * .1)} ${n2(-w * .35)} ${n2(-L * .02)} 0 0Z" fill="url(#${r > .5 ? "e57Ripe" : "e57Young"})" stroke="${r > .5 ? "#A8481E" : "#3E6E22"}" stroke-width="${n2(Math.max(3, L * .035))}"/>`
    + `<ellipse cx="${n2(-w * .25)}" cy="${n2(L * .32)}" rx="${n2(w * .14)}" ry="${n2(L * .16)}" fill="#fff" opacity=".35"/>` + (r > .5 && r < 1.5 ? `<ellipse cx="${n2(w * .35)}" cy="${n2(L * .3)}" rx="${n2(w * .32)}" ry="${n2(L * .22)}" fill="#E0482E" opacity=".35"/>` : "") + `</g>`; }
// a mango cut in half, lengthwise (origin = its centre): the skin, the yellow flesh, ONE large flat seed in the middle (o.lit 0..1 the seed glows)
function mangoHalf57(L = 300, o = {}) { const w = L * .5;
  const outline = `M0 ${n2(-L * .5)} C${n2(w * .9)} ${n2(-L * .55)} ${n2(w * 1.05)} ${n2(L * .1)} ${n2(w * .35)} ${n2(L * .45)} C${n2(-w * .1)} ${n2(L * .65)} ${n2(-w * .75)} ${n2(L * .4)} ${n2(-w * .7)} ${n2(-L * .05)} C${n2(-w * .65)} ${n2(-L * .4)} ${n2(-w * .35)} ${n2(-L * .52)} 0 ${n2(-L * .5)}Z`;
  return `<path d="${outline}" fill="#7DB83E" stroke="#3E6E22" stroke-width="${n2(L * .02)}"/><g transform="scale(.9) translate(0 ${n2(L * .01)})"><path d="${outline}" fill="url(#e57Flesh)"/></g>`
    + (o.lit ? `<ellipse cx="${n2(w * .05)}" cy="${n2(-L * .02)}" rx="${n2(w * .5)}" ry="${n2(L * .42)}" fill="url(#e57Glow)" opacity="${n2(o.lit)}"/>` : "")
    + `<ellipse cx="${n2(w * .05)}" cy="${n2(-L * .02)}" rx="${n2(w * .32)}" ry="${n2(L * .3)}" fill="#F3E6C4" stroke="#B89A5E" stroke-width="${n2(L * .015)}" transform="rotate(-8 ${n2(w * .05)} ${n2(-L * .02)})"/>`
    + [...Array(7)].map((_, i) => `<path d="M${n2(w * .05 - w * .22 + i * w * .07)} ${n2(-L * .26)} Q${n2(w * .05 - w * .2 + i * w * .07)} ${n2(-L * .02)} ${n2(w * .05 - w * .22 + i * w * .07)} ${n2(L * .22)}" stroke="#D6C08A" stroke-width="${n2(L * .008)}" fill="none"/>`).join(""); }
// the school mango tree (origin = the trunk's foot); o.flowers 0..1, o.fruit 0..1 (young mangoes), o.ripe (ripe ones), o.k
function mangoTree57(t, o = {}) { const sw = 1.2 * Math.sin(t * .9 + (o.ph || 0)); let s = `<ellipse cx="0" cy="6" rx="420" ry="40" fill="${INK57}" opacity=".18"/>`;
  s += `<path d="M-70 0 C-60 -150 -50 -280 -40 -380 L-150 -560 M-40 -380 L60 -600 M-40 -380 C-30 -300 40 -150 70 0Z" fill="url(#e57Trunk)" stroke="#4E3A2A" stroke-width="8" stroke-linejoin="round"/>`
    + `<path d="M-40 -380 L-170 -580" stroke="#7A5C44" stroke-width="40" stroke-linecap="round"/><path d="M-36 -390 L70 -620" stroke="#7A5C44" stroke-width="36" stroke-linecap="round"/>`
    + [[-30, -120], [10, -230], [-20, -320]].map(([x, y]) => `<path d="M${x - 18} ${y} q18 -10 36 0" stroke="#5E4634" stroke-width="5" fill="none"/>`).join("");
  let cr = `<g transform="rotate(${n2(sw)} -40 -400)">`;
  const B = [[-420, -640, 260], [-160, -820, 300], [160, -840, 290], [400, -660, 250], [-280, -480, 220], [260, -480, 230], [0, -620, 300], [-40, -960, 230], [520, -500, 170], [-560, -480, 160]];
  B.forEach(([x, y, r], i) => { cr += `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#e57Crown)" stroke="#1C4A1C" stroke-width="6"/>`; });
  // the long drooping leaves round the crown's edge and over it
  for (let i = 0; i < 46; i++) { const a = (i / 46) * Math.PI * 2, R = 560 + 60 * h57(i, 3), x = Math.cos(a) * R * 1.0, y = -660 + Math.sin(a) * R * .62, ang = a * 180 / Math.PI + 40 * (h57(i, 4) - .5) + 30;
    cr += TF(x * .92, y, 1, leaf57(110 + 30 * h57(i, 5), i % 3 ? "#2F6E2C" : "#3E8A36"), ang); }
  for (let i = 0; i < 40; i++) { const x = -520 + h57(i, 6) * 1040, y = -980 + h57(i, 7) * 560, ang = 60 + 60 * (h57(i, 8) - .5);
    cr += TF(x, y, 1, leaf57(90 + 30 * h57(i, 9), i % 2 ? "#3A8034" : "#2A6228"), ang); }
  if (o.flowers) { const F = [[-460, -860], [-180, -1080], [140, -1090], [430, -880], [620, -640], [-640, -620], [0, -900], [-320, -700], [300, -700]];
    F.forEach(([x, y], i) => { cr += OP(o.flowers, TF(x, y + 20, o.fk || .55, panicle57(t, 1, { ph: i }))); }); }
  if (o.fruit) { const M = [[-300, -420], [-90, -420], [180, -400], [380, -440], [60, -470]];
    M.forEach(([x, y], i) => { cr += OP(o.fruit, TF(x, y, 1, mango57(o.mk || 70, o.ripe && i % 2 === 0 ? 1 : 0, { stalk: 90 + 30 * (i % 3) }), 3 * Math.sin(t * 1.3 + i))); }); }
  return s + cr + `</g>`; }

/* ================================================================ the school garden (BG.garden57) ================================================================ */
BG.garden57 = () => { let s = `<rect x="-200" y="-120" width="2320" height="900" fill="url(#e57Sky)"/>`;
  s += [[260, 90, 1], [1250, 60, 1.3], [1850, 140, .9]].map(([x, y, k]) => TF(x, y, k, `<g fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="110" ry="44"/><ellipse cx="70" cy="-24" rx="70" ry="44"/><ellipse cx="-60" cy="-14" rx="60" ry="36"/></g>`)).join("");
  // the school block: two storeys, the corridors with blue railings, windows, a red-brown roof edge
  s += `<rect x="560" y="200" width="1580" height="460" fill="#F3E4C4" stroke="#C9B48E" stroke-width="6"/><rect x="540" y="180" width="1620" height="34" fill="#B8573A"/>`;
  for (const y of [250, 460]) { s += `<rect x="560" y="${y + 140}" width="1580" height="18" fill="#D9C9A4"/>` + [...Array(14)].map((_, i) => `<rect x="${600 + i * 110}" y="${y}" width="74" height="96" rx="6" fill="#9CC9EC" stroke="#6E9AC0" stroke-width="5"/><path d="M${637 + i * 110} ${y} V${y + 96}" stroke="#6E9AC0" stroke-width="3"/>`).join("")
    + `<path d="M560 ${y + 112} H2140" stroke="#3A7AC8" stroke-width="8"/>` + [...Array(32)].map((_, i) => `<path d="M${570 + i * 50} ${y + 112} V${y + 140}" stroke="#3A7AC8" stroke-width="5"/>`).join(""); }
  // the hedge and the lawn
  s += `<rect x="-200" y="640" width="2320" height="560" fill="url(#e57Lawn)"/>` + [...Array(30)].map((_, i) => `<circle cx="${-200 + i * 80}" cy="${646 + 10 * Math.sin(i * 1.7)}" r="${48 + 10 * (i % 3)}" fill="${i % 2 ? "#3E8A36" : "#4F9A3E"}" stroke="#2A6228" stroke-width="4"/>`).join("")
    + `<rect x="-200" y="660" width="2320" height="40" fill="#3E8A36"/>` + [...Array(40)].map((_, i) => `<path d="M${-180 + h57(i, 11) * 2280} ${n2(760 + h57(i, 12) * 420)} l-6 -16 m6 16 l6 -14" stroke="#4E9A34" stroke-width="4" fill="none"/>`).join("");
  // the brick-edged garden bed (soil) across the middle ground
  s += `<path d="M700 840 H2000 L2060 930 H640Z" fill="url(#e57Soil)" stroke="#9A4A2A" stroke-width="10" stroke-linejoin="round"/>` + [...Array(14)].map((_, i) => `<rect x="${650 + i * 100}" y="926" width="92" height="30" rx="4" fill="#C0603A" stroke="#8A3E22" stroke-width="4"/>`).join("")
    + [[860, 846], [1180, 842], [1520, 846], [1820, 844]].map(([x, y]) => `<path d="M${x} ${y} q-30 -60 -10 -110 M${x} ${y} q20 -50 50 -80 M${x} ${y} q-10 -40 -50 -60" stroke="#3E8A36" stroke-width="10" fill="none" stroke-linecap="round"/>`).join("");
  s += TF(150, 900, 1, mangoTree57(0, { flowers: 1, fruit: 1, fk: .5 }));
  return s; };
window.BG_OBST = window.BG_OBST || {};

/* ================================================================ one mango flower, big ================================================================ */
const MF57 = (R) => ({ anther: [R * .5, -R * 1.05], stigma: [-R * .22, -R * .78], ovary: [-R * .12, -R * .28] });
function mangoFlower57(t, R = 200, o = {}) { const M = MF57(R), lit = o.lit; let s = "";
  for (let i = 0; i < 5; i++) { const a = -90 + 72 * i + 36, rad = a * Math.PI / 180, x = Math.cos(rad) * R * .55, y = Math.sin(rad) * R * .55 + R * .1;
    s += TF(x, y, 1, `<path d="M${n2(-R * .5)} 0 C${n2(-R * .45)} ${n2(-R * .3)} ${n2(R * .45)} ${n2(-R * .32)} ${n2(R * .52)} 0 C${n2(R * .45)} ${n2(R * .3)} ${n2(-R * .45)} ${n2(R * .3)} ${n2(-R * .5)} 0Z" fill="#FFF8E2" stroke="#C9A860" stroke-width="${n2(R * .025)}"/>`
      + `<path d="M${n2(-R * .45)} 0 H${n2(R * .1)} M${n2(-R * .45)} ${n2(-R * .06)} L${n2(-R * .05)} ${n2(-R * .16)} M${n2(-R * .45)} ${n2(R * .06)} L${n2(-R * .05)} ${n2(R * .16)}" stroke="#F0B43A" stroke-width="${n2(R * .03)}" stroke-linecap="round"/>`, a + 180); }
  s += `<ellipse cx="0" cy="${n2(R * .08)}" rx="${n2(R * .42)}" ry="${n2(R * .3)}" fill="#F2C230" stroke="#B8861A" stroke-width="${n2(R * .025)}"/>` + [...Array(5)].map((_, i) => { const a = i * 72 * Math.PI / 180; return `<circle cx="${n2(Math.cos(a) * R * .3)}" cy="${n2(R * .08 + Math.sin(a) * R * .2)}" r="${n2(R * .05)}" fill="#E39A22"/>`; }).join("");
  // the short staminodes (no anther), then the one fertile stamen and its anther
  s += [[-.32, .05], [.28, .18], [-.05, .26]].map(([x, y]) => `<path d="M${n2(R * x)} ${n2(R * y)} l${n2(R * .02)} ${n2(-R * .14)}" stroke="#EAD07A" stroke-width="${n2(R * .035)}" stroke-linecap="round"/>`).join("");
  s += `<path d="M${n2(R * .3)} ${n2(R * .05)} C${n2(R * .4)} ${n2(-R * .3)} ${n2(R * .52)} ${n2(-R * .6)} ${M.anther[0]} ${n2(M.anther[1] + R * .12)}" stroke="#F4E6B0" stroke-width="${n2(R * .05)}" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="${M.anther[0]}" cy="${M.anther[1]}" rx="${n2(R * .1)}" ry="${n2(R * .14)}" fill="#B84A8A" stroke="#6E2250" stroke-width="${n2(R * .022)}"/>`;
  if (o.grains) for (let i = 0; i < o.grains; i++) s += TF(M.anther[0] + R * .13 * Math.cos(i * 2.1), M.anther[1] + R * .13 * Math.sin(i * 2.1), 1, grain53(R * .035));
  // the ovary (green, on the disc), the style and the small stigma at its tip
  s += `<ellipse cx="${M.ovary[0]}" cy="${n2(M.ovary[1] + R * .2)}" rx="${n2(R * .16)}" ry="${n2(R * .18)}" fill="#8CC84E" stroke="#3E6E22" stroke-width="${n2(R * .025)}"/>`
    + `<path d="M${n2(M.ovary[0] - R * .02)} ${n2(M.ovary[1] + R * .04)} C${n2(M.ovary[0] - R * .06)} ${n2(M.ovary[1] - R * .2)} ${n2(M.stigma[0] + R * .04)} ${n2(M.stigma[1] + R * .25)} ${M.stigma[0]} ${n2(M.stigma[1] + R * .04)}" stroke="#D8E8A0" stroke-width="${n2(R * .04)}" fill="none" stroke-linecap="round"/>`
    + `<circle cx="${M.stigma[0]}" cy="${M.stigma[1]}" r="${n2(R * .05)}" fill="#E8F2B0" stroke="#7A9A3A" stroke-width="${n2(R * .02)}"/>`;
  if (o.onStigma) s += TF(M.stigma[0] + R * .03, M.stigma[1] - R * .05, 1, grain53(R * .035));
  if (lit) { const p = M[lit]; s = `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2(R * .3)}" fill="url(#e57Glow)"/>` + s; }
  return s; }

/* ================================================================ the ovary cut open: fertilisation ================================================================ */
// origin = the ovary's centre; R = its half-height. o.u 0..1 the glowing male reproductive cell comes down the style; o.fuse 0..1
function ovaryCut57(t, R = 220, o = {}) { const u = clamp(o.u || 0), f = clamp(o.fuse || 0); let s = "";
  const styleTop = [-R * .1, -R * 2.0], styleBot = [0, -R * .9];
  s += `<path d="M${n2(styleBot[0] - R * .06)} ${n2(styleBot[1] + R * .05)} C${n2(-R * .12)} ${n2(-R * 1.3)} ${n2(styleTop[0] - R * .1)} ${n2(styleTop[1] + R * .4)} ${n2(styleTop[0] - R * .05)} ${n2(styleTop[1] + R * .05)} L${n2(styleTop[0] + R * .07)} ${n2(styleTop[1] + R * .05)} C${n2(styleTop[0] + R * .02)} ${n2(styleTop[1] + R * .4)} ${n2(R * .06)} ${n2(-R * 1.3)} ${n2(styleBot[0] + R * .07)} ${n2(styleBot[1] + R * .05)}Z" fill="#E4F0B4" stroke="#7A9A3A" stroke-width="${n2(R * .02)}"/>`
    + `<ellipse cx="${n2(styleTop[0])}" cy="${n2(styleTop[1])}" rx="${n2(R * .13)}" ry="${n2(R * .08)}" fill="#F0F6C6" stroke="#7A9A3A" stroke-width="${n2(R * .02)}"/>` + TF(styleTop[0] + R * .02, styleTop[1] - R * .06, 1, grain53(R * .06));
  // the ovary wall (cut: a pale rim), the hollow, one ovule on a short stalk
  s += `<ellipse cx="0" cy="0" rx="${n2(R * .82)}" ry="${R}" fill="#8CC84E" stroke="#3E6E22" stroke-width="${n2(R * .03)}"/><ellipse cx="0" cy="${n2(R * .03)}" rx="${n2(R * .66)}" ry="${n2(R * .84)}" fill="#F2F8DC" stroke="#B8D08A" stroke-width="${n2(R * .02)}"/>`
    + `<path d="M0 ${n2(R * .86)} Q${n2(R * .08)} ${n2(R * .6)} 0 ${n2(R * .52)}" stroke="#9AB860" stroke-width="${n2(R * .05)}" fill="none"/>`
    + `<ellipse cx="0" cy="${n2(R * .08)}" rx="${n2(R * .42)}" ry="${n2(R * .52)}" fill="#FFF3D2" stroke="#C9A860" stroke-width="${n2(R * .025)}"/>`;
  // the female reproductive cell; the male cell coming down; the fusion glow ring
  const fc = [0, R * .02]; s += `<circle cx="${n2(fc[0])}" cy="${n2(fc[1])}" r="${n2(R * .16)}" fill="#F59A2E" stroke="#9A4A00" stroke-width="${n2(R * .02)}"/>`;
  if (u > 0 && f < 1) { const path = [[styleTop[0], styleTop[1] + R * .1], [-R * .05, -R * 1.2], [0, -R * .7], [0, -R * .3], [fc[0], fc[1]]], seg = u * (path.length - 1), k = Math.min(path.length - 2, Math.floor(seg)), v = seg - k;
    const x = lerp(path[k][0], path[k + 1][0], v) * (1 - f) + fc[0] * f, y = lerp(path[k][1], path[k + 1][1], v) * (1 - f) + fc[1] * f;
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R * .2)}" fill="url(#e57Glow)"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R * .08)}" fill="#3A86E8" stroke="#1F4FA0" stroke-width="${n2(R * .02)}"/>`; }
  if (f > 0) s += `<circle cx="${n2(fc[0])}" cy="${n2(fc[1])}" r="${n2(R * (.2 + .35 * f))}" fill="none" stroke="#FFE36A" stroke-width="${n2(R * .05 * (1 - f * .5))}" opacity="${n2(1 - f * .6)}"/><circle cx="${n2(fc[0])}" cy="${n2(fc[1])}" r="${n2(R * .3)}" fill="url(#e57Glow)" opacity="${n2(f)}"/>`
    + `<circle cx="${n2(fc[0])}" cy="${n2(fc[1])}" r="${n2(R * .16)}" fill="#C870C8" stroke="#6E2A7A" stroke-width="${n2(R * .02)}" opacity="${n2(f)}"/>`;
  return s; }

/* ================================================================ the fruit bat ================================================================ */
function fruitBat57(t, o = {}) { const b = Math.sin(t * 9 + (o.ph || 0)), up = b * 60; let s = "";
  const wing = (d) => { const tipY = -40 - up, midY = 10 - up * .5; return `<path d="M${d * 20} -20 L${d * 150} ${n2(tipY - 40)} L${d * 280} ${n2(tipY)} L${d * 250} ${n2(midY + 30)} Q${d * 200} ${n2(midY + 10)} ${d * 180} ${n2(midY + 50)} Q${d * 130} ${n2(midY + 20)} ${d * 110} ${n2(midY + 60)} Q${d * 60} ${n2(midY + 30)} ${d * 20} 30Z" fill="#5A3E34" stroke="#2E1E18" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M${d * 20} -20 L${d * 150} ${n2(tipY - 40)} L${d * 280} ${n2(tipY)} M${d * 150} ${n2(tipY - 40)} L${d * 180} ${n2(midY + 50)} M${d * 150} ${n2(tipY - 40)} L${d * 110} ${n2(midY + 60)}" stroke="#8A6A5A" stroke-width="4" fill="none"/>`; };
  s += wing(-1) + `<ellipse cx="0" cy="10" rx="58" ry="42" fill="#8A5A3A" stroke="#3E2618" stroke-width="5"/><ellipse cx="-6" cy="16" rx="34" ry="24" fill="#B07A4E"/>` + wing(1);
  // the head: a fox-like snout, big dark eyes, pointed ears (faces right)
  s += `<g transform="translate(64 -20)"><path d="M-10 -26 L-4 -62 L14 -30Z M14 -30 L34 -60 L34 -24Z" fill="#6E4A34" stroke="#2E1E18" stroke-width="4" stroke-linejoin="round"/><ellipse cx="10" cy="0" rx="36" ry="30" fill="#C08A5A" stroke="#3E2618" stroke-width="5"/>`
    + `<path d="M30 -8 Q66 0 62 12 Q50 20 30 16Z" fill="#B07A4E" stroke="#3E2618" stroke-width="4"/><circle cx="62" cy="10" r="5" fill="#2E1E18"/><circle cx="18" cy="-8" r="8" fill="#1E1410"/><circle cx="21" cy="-11" r="3" fill="#fff"/></g>`;
  if (o.mango) s += TF(118, -8, 1, mango57(110, 1, { stalk: 0 }), -70);
  // the feet tucked behind
  s += `<path d="M-40 44 l-16 18 M-30 48 l-8 20" stroke="#2E1E18" stroke-width="5" stroke-linecap="round"/>`;
  return `<g transform="scale(${o.dir === -1 ? -1 : 1} 1)">${s}</g>`; }

/* ================================================================ the mango seed and its germination ================================================================ */
// the stone (origin = its centre, a = half its length): a flat fibrous oval; o.g: o.r root first, then o.h shoot, o.lv the young bronze-red leaves
function seed57(t, a = 120, o = {}) { const r = clamp(o.r || 0), h = clamp(o.h || 0), lv = clamp(o.lv || 0), split = r > 0 || o.split; let s = "";
  if (h > 0) { const L = a * 3.2 * h, tip = [a * .2, -a * .3 - L]; s += `<path d="M${n2(a * .15)} ${n2(-a * .35)} C${n2(a * .3)} ${n2(-a * .35 - L * .4)} ${n2(a * .05)} ${n2(-a * .3 - L * .7)} ${n2(tip[0])} ${n2(tip[1])}" stroke="#6E9A3A" stroke-width="${n2(a * .14)}" fill="none" stroke-linecap="round"/>`;
    if (lv > 0) s += [-1, 1].map((d) => TF(tip[0], tip[1], lv, `<g transform="rotate(${d > 0 ? -35 : -145})">${leaf57(a * 1.5, "#B8503A")}</g>`)).join(""); }
  if (r > 0) { const L = a * 2.6 * r; s += `<path d="M${n2(-a * .1)} ${n2(a * .5)} C${n2(-a * .2)} ${n2(a * .5 + L * .4)} ${n2(a * .05)} ${n2(a * .5 + L * .7)} ${n2(-a * .05)} ${n2(a * .5 + L)}" stroke="#F4ECD2" stroke-width="${n2(a * .13)}" fill="none" stroke-linecap="round"/><path d="M${n2(-a * .1)} ${n2(a * .5)} C${n2(-a * .2)} ${n2(a * .5 + L * .4)} ${n2(a * .05)} ${n2(a * .5 + L * .7)} ${n2(-a * .05)} ${n2(a * .5 + L)}" stroke="#C9BC94" stroke-width="${n2(a * .02)}" fill="none"/>`
    + (r > .6 ? [...Array(6)].map((_, i) => `<path d="M${n2(-a * .05)} ${n2(a * .5 + L * (.6 + i * .06))} l${n2((i % 2 ? 1 : -1) * a * .12)} ${n2(a * .05)}" stroke="#E8DEC0" stroke-width="3"/>`).join("") : ""); }
  s += `<ellipse cx="0" cy="0" rx="${n2(a * .62)}" ry="${a}" fill="#E8D7AE" stroke="#9A7A48" stroke-width="${n2(a * .04)}" transform="rotate(-12)"/>`
    + [...Array(8)].map((_, i) => `<path d="M${n2(-a * .4 + i * a * .11)} ${n2(-a * .8)} Q${n2(-a * .5 + i * a * .12)} 0 ${n2(-a * .4 + i * a * .11)} ${n2(a * .8)}" stroke="#C9AE7A" stroke-width="${n2(a * .025)}" fill="none" transform="rotate(-12)"/>`).join("");
  if (split) s += `<path d="M${n2(a * .05)} ${n2(-a * .9)} q${n2(a * .1)} ${n2(a * .5)} -${n2(a * .04)} ${n2(a * .9)} q${n2(a * .08)} ${n2(a * .4)} -${n2(a * .02)} ${n2(a * .8)}" stroke="#6A4A22" stroke-width="${n2(a * .05)}" fill="none" stroke-linecap="round" transform="rotate(-12)"/>`;
  return s; }

// a small berry seed lying on the ground (origin = its centre; r = half its length): a smooth brown oval with a highlight (the pick: the bulbul's
// berry seed, much smaller than a mango seed)
const berrySeed57 = (r = 20) => `<ellipse cx="0" cy="${n2(r * .55)}" rx="${n2(r * 1.1)}" ry="${n2(r * .3)}" fill="${INK57}" opacity=".22"/><ellipse cx="0" cy="0" rx="${r}" ry="${n2(r * .66)}" fill="#7A4A26" stroke="#3E2414" stroke-width="${n2(Math.max(2, r * .08))}" transform="rotate(-14)"/><ellipse cx="${n2(-r * .3)}" cy="${n2(-r * .22)}" rx="${n2(r * .3)}" ry="${n2(r * .14)}" fill="#fff" opacity=".45" transform="rotate(-14)"/>`;
/* ================================================================ the pot, the plate ================================================================ */
// origin = the pot's foot; 260 wide, 230 tall; the soil's top at y -212
function pot57(t, o = {}) { let s = `<ellipse cx="0" cy="4" rx="150" ry="20" fill="${INK57}" opacity=".2"/><path d="M-104 0 L-130 -190 H130 L104 0Z" fill="url(#e57Pot)" stroke="#7A3418" stroke-width="7" stroke-linejoin="round"/>`
  + `<rect x="-146" y="-232" width="292" height="50" rx="10" fill="#D9774A" stroke="#7A3418" stroke-width="7"/><ellipse cx="0" cy="-226" rx="128" ry="18" fill="url(#e57Soil)" stroke="#3E2618" stroke-width="5"/>`
  + [...Array(9)].map((_, i) => `<circle cx="${-100 + i * 25}" cy="${-226 + 6 * Math.sin(i * 2.3)}" r="4" fill="#3E2618"/>`).join("");
  if (o.flower) s += TF(14, -224, 1, plantedFlower57(t, o.fk || .55));
  if (o.seed) s += `<g transform="translate(10 -236)">${seed57(t, 40)}</g><path d="M-70 -224 q35 -18 70 -6 q30 8 60 -4" stroke="#3E2618" stroke-width="6" fill="none"/>`;
  return s; }
// a tiny mango-flower cluster planted stalk-down (the cold open): its stalk end pushed into the soil, the flowers up (origin = the soil point)
const plantedFlower57 = (t, k = 1) => TF(0, 0, k, panicle57(t, 1, { ph: 1 }));
// a plate (origin = its centre); o.mango a ripe mango lying on it, o.flower the set-aside flower cluster lying on it
function plate57(t, o = {}) { return `<ellipse cx="0" cy="10" rx="170" ry="34" fill="${INK57}" opacity=".18"/><ellipse cx="0" cy="0" rx="160" ry="38" fill="#FFFFFF" stroke="#9AA8B6" stroke-width="6"/><ellipse cx="0" cy="-2" rx="110" ry="22" fill="#F1F4F8"/>`
  + (o.mango ? TF(-60, -40, 1, mango57(130, 1, { stalk: 6 }), -80) : "") + (o.flower ? TF(-90, -12, .55, panicle57(t, 1, { ph: 2 }), 80) : ""); }

/* ================================================================ THE STORY LOOP ================================================================ */
// four small round pictures (origin = the picture's centre, r 110)
const LPIC57 = [
  (t) => `<circle r="110" fill="#FFF3E0"/>` + TF(-10, 26, .34, mangoFlower57(t, 200, { grains: 3 })) + TF(56, -56, .24, bee53(t, { fly: 1 })),
  (t) => `<circle r="110" fill="#EFE6FF"/>` + TF(0, 40, .3, ovaryCut57(t, 220, { u: 1, fuse: .8 })),
  (t) => `<circle r="110" fill="#E0F2FF"/>` + TF(-6, -2, .34, fruitBat57(t, { mango: 1 })),
  (t) => `<circle r="110" fill="#E8F6DC"/><rect x="-110" y="40" width="220" height="70" fill="#8A6A44"/>` + TF(0, 30, .35, seed57(t, 80, { r: .7, h: .8, lv: 1 })),
];
const LNAME57 = ["POLLINATION", "FERTILISATION", "SEED DISPERSAL", "GERMINATION"];
const LCOL57 = ["#D9466E", "#3A6ADB", "#0FA37A", "#D99A12"];
const LANG57 = [-90, 0, 90, 180];                      // top, right, bottom, left: the story goes round clockwise
const loopPt57 = (i, R = 330) => [R * Math.cos(LANG57[i] * Math.PI / 180), R * Math.sin(LANG57[i] * Math.PI / 180)];
// the arc from station i to i+1 (clockwise), shortened at both ends; returns a path
const loopArc57 = (i, R = 330, pad = 26) => { const a0 = (LANG57[i] + pad) * Math.PI / 180, a1 = (LANG57[i] + 90 - pad) * Math.PI / 180;
  return `M${n2(R * Math.cos(a0))} ${n2(R * Math.sin(a0))} A${R} ${R} 0 0 1 ${n2(R * Math.cos(a1))} ${n2(R * Math.sin(a1))}`; };
const arrowHead57 = (i, R, col) => { const a1 = (LANG57[i] + 90 - 26) * Math.PI / 180, x = R * Math.cos(a1), y = R * Math.sin(a1), ang = (LANG57[i] + 90 - 26) + 90;
  return TF(x, y, 1, `<path d="M-22 -18 L10 0 L-22 18Z" fill="${col}" stroke="${INK57}" stroke-width="4" stroke-linejoin="round"/>`, ang); };
// o.lit[i] 0..1 (a station lights), o.dim: the links and stations AFTER station o.dim[0] dim progressively (o.dim[1] 0..1), o.track (rails),
// o.labels (default on), o.state = ["done","done","now","next"], o.R
function loop57(t, o = {}) { const R = o.R || 330, lit = o.lit || [0, 0, 0, 0], D = o.dim; let s = "";
  const dimOf = (i) => { if (!D) return 0; const k = i - D[0]; return k <= 0 ? 0 : clamp(D[1] * 3 - (k - 1)); };   // station dim 0..1
  const linkDim = (i) => { if (!D) return 0; const k = i + 1 - D[0]; return k <= 0 ? 0 : clamp(D[1] * 3 - (k - 1)); };
  if (o.track) { s += `<circle r="${R + 18}" fill="none" stroke="#6E5A48" stroke-width="10"/><circle r="${R - 18}" fill="none" stroke="#6E5A48" stroke-width="10"/>`
      + [...Array(48)].map((_, i) => { const a = i * Math.PI / 24; return `<path d="M${n2((R - 26) * Math.cos(a))} ${n2((R - 26) * Math.sin(a))} L${n2((R + 26) * Math.cos(a))} ${n2((R + 26) * Math.sin(a))}" stroke="#A9865E" stroke-width="9"/>`; }).join(""); }
  for (let i = 0; i < 4; i++) { const dm = linkDim(i), col = dm > .5 ? "#8E8AA0" : LCOL57[(i + 1) % 4];
    s += OP(1 - .7 * dm, `<path d="${loopArc57(i, R)}" stroke="${INK57}" stroke-width="${o.track ? 22 : 30}" fill="none" stroke-linecap="round"/><path d="${loopArc57(i, R)}" stroke="${col}" stroke-width="${o.track ? 12 : 18}" fill="none" stroke-linecap="round"/>` + arrowHead57(i, R, col)); }
  for (let i = 0; i < 4; i++) { const [x, y] = loopPt57(i, R), dm = dimOf(i), L = lit[i] || 0, st = o.state ? o.state[i] : null;
    let g = (L > .02 ? `<circle r="${n2(150 + 10 * Math.sin(t * 5))}" fill="url(#e57Glow)" opacity="${n2(L)}"/>` : "") + `<g filter="url(#dropS)"><circle r="122" fill="#fff"/></g><clipPath id="lpc57_${i}"><circle r="110"/></clipPath><g clip-path="url(#lpc57_${i})">${LPIC57[i](t)}</g><circle r="116" fill="none" stroke="${L > .5 ? LCOL57[i] : INK57}" stroke-width="${L > .5 ? 12 : 8}"/>`;
    if (dm > 0) g += `<circle r="118" fill="#3A3650" opacity="${n2(.62 * dm)}"/>`;
    if (st === "done") g += TF(84, -84, 1, `<circle r="38" fill="#2F9A4A" stroke="#fff" stroke-width="6"/>` + T(0, 16, "✓", 46, "#fff"));
    if (st === "now") g += TF(0, -150, 1, tpill(0, 0, "NOW", 40, P.sun, P.ink, { w: 700 }));
    if (st === "next") g += TF(0, -150, 1, tpill(0, 0, "NEXT", 36, "#fff", P.ink, { w: 700 }));
    s += TF(x, y, o.pk || 1, g); }
  if (o.labels !== false) for (let i = 0; i < 4; i++) { const [x, y] = loopPt57(i, R), dm = dimOf(i), side = [[0, -1], [1, 0], [0, 1], [-1, 0]][i], k = o.pk || 1;
    const lx = x + side[0] * (122 * k + 170) + (i === 0 ? 300 : i === 2 ? -300 : 0), ly = y + side[1] * (122 * k + 40) + (i === 0 ? 40 : i === 2 ? -40 : 0) + (i % 2 ? 0 : 0);
    const ax = x + (i === 0 ? 110 * k : i === 2 ? -110 * k : side[0] * 122 * k), ay = y + (i === 0 ? -20 : i === 2 ? 20 : 0);
    s += OP(1 - .6 * dm, LAB57(`<path d="M${n2(ax)} ${n2(ay)} L${n2(lx - side[0] * 20 - (i === 0 ? 150 : i === 2 ? -150 : 0))} ${n2(ly)}" stroke="${INK57}" stroke-width="5"/>` + TF(lx, ly, o.lk || 1, tpill(0, 0, LNAME57[i], 36, dm > .5 ? "#D8D4E4" : "#FFF6DA", INK57, { w: 700 })))); }
  return s; }
const LAB57 = (s) => `<g data-lab="1">${s}</g>`;
// the little ride cart (origin = the cart floor's middle; about 300 wide); front = the panel drawn over the riders' legs
const cart57 = { back: () => `<path d="M-150 -10 L-140 -90 H140 L150 -10Z" fill="#C8302E" stroke="${INK57}" stroke-width="7" stroke-linejoin="round"/>`,
  front: (t) => `<path d="M-160 -60 H160 L150 20 H-150Z" fill="#E8463C" stroke="${INK57}" stroke-width="7" stroke-linejoin="round"/><path d="M-140 -40 H140" stroke="#FFD34D" stroke-width="8"/>`
    + [-90, 90].map((x) => `<circle cx="${x}" cy="30" r="26" fill="#3A3650" stroke="${INK57}" stroke-width="6"/><circle cx="${x}" cy="30" r="9" fill="#C9C2DE" transform="rotate(${n2(t * 300)} ${x} 30)"/><path d="M${x - 18} 30 H${x + 18}" stroke="#C9C2DE" stroke-width="4" transform="rotate(${n2(t * 300)} ${x} 30)"/>`).join("") };

/* ================================================================ the rain tree, the fern, the moss ================================================================ */
// a rain tree trunk filling a band (x0..x0+w, y -120..1200), ridged bark and moss patches
function rainTrunk57(x0, w, o = {}) { let s = `<rect x="${x0}" y="-120" width="${w}" height="1320" fill="url(#e57Bark)"/>`;
  for (let i = 0; i < 9; i++) { const x = x0 + w * (.08 + i * .11); s += `<path d="M${n2(x)} -120 C${n2(x + 14)} 300 ${n2(x - 14)} 700 ${n2(x + 8)} 1200" stroke="#4E3E32" stroke-width="${6 + (i % 3) * 3}" fill="none" opacity=".6"/>`; }
  for (let i = 0; i < 7; i++) { const x = x0 + w * h57(i, 61), y = 100 + 900 * h57(i, 62); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(30 + 40 * h57(i, 63))}" ry="${n2(16 + 20 * h57(i, 64))}" fill="#6E9A3E" opacity=".75"/>`; }
  return s; }
// one bird's-nest fern frond (origin = its base; along -y, length L, width W): wide, undivided, wavy edged, a dark midrib; o.sori: the underside
function frond57(L, W, o = {}) { const pts = []; for (let i = 0; i <= 12; i++) { const v = i / 12, w = W * Math.sin(Math.PI * Math.min(1, v * 1.15)) * (v < .9 ? 1 : (1 - v) * 10) * .5 + 6; pts.push([w + 6 * Math.sin(i * 1.9), -L * v]); }
  const side = (d) => pts.map(([x, y]) => [d * x, y]); const pR = side(1), pL = side(-1).reverse();
  let s = `<path d="${smooth53([[0, 0], ...pR, [0, -L - 8], ...pL], true)}" fill="${o.under ? "#9BCB6E" : "url(#e57Frond)"}" stroke="#2E6A22" stroke-width="5"/><path d="M0 0 Q4 ${n2(-L * .5)} 0 ${n2(-L)}" stroke="${o.under ? "#6E5A2E" : "#3A2A1E"}" stroke-width="7" fill="none"/>`;
  if (o.sori) for (let i = 2; i < 12; i++) { const y = -L * i / 13; for (const d of [-1, 1]) { const wv = W * .42 * Math.sin(Math.PI * i / 13);
      s += `<path d="M0 ${n2(y)} L${n2(d * wv)} ${n2(y - wv * .8)}" stroke="#7A9A4E" stroke-width="3"/>` + [...Array(3)].map((_, j) => `<ellipse cx="${n2(d * wv * (.3 + j * .25))}" cy="${n2(y - wv * .8 * (.3 + j * .25))}" rx="${n2(Math.max(7, W * .028))}" ry="${n2(Math.max(5, W * .02))}" fill="#7A4A22" stroke="#4E2E14" stroke-width="2"/>`).join(""); } }
  return s; }
// the bird's-nest fern (origin = the nest's centre), fronds radiating round a brown fibrous nest; NO flowers
function fern57(t, k = 1, o = {}) { let s = ""; const N = 11;
  for (let i = 0; i < N; i++) { const a = -150 + i * (120 / (N - 1)) + 4 * Math.sin(t * 1.2 + i), L = 360 + 80 * h57(i, 71); s += TF(0, 0, 1, frond57(L, 120, { sori: false }), a + 90); }
  s += `<ellipse cx="0" cy="20" rx="120" ry="60" fill="#6A4A2E" stroke="#3E2618" stroke-width="5"/>` + [...Array(12)].map((_, i) => `<path d="M${-100 + i * 18} 0 q8 30 0 60" stroke="#4E3420" stroke-width="4" fill="none"/>`).join("");
  return TF(0, 0, k, s); }
// a puff of tiny spores drifting (origin = where they leave; u 0..1)
function spores57(t, u, n = 40) { let s = ""; for (let i = 0; i < n; i++) { const v = clamp(u * 1.3 - h57(i, 81) * .3); if (v <= 0) continue; const x = v * (300 + 900 * h57(i, 82)), y = -v * (120 + 260 * h57(i, 83)) + 40 * Math.sin(t * 2 + i);
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(4 + 3 * h57(i, 84))}" fill="#8A5A2A" opacity="${n2(1 - v * .6)}"/>`; } return s; }
// moss on a damp wall (origin = the wall's foot left; w wide): soft green cushions; thin stalks with tiny capsules (no flowers)
function moss57(t, w = 900, o = {}) { let s = "";
  for (let i = 0; i < 14; i++) { const x = 40 + i * (w - 80) / 13, r = 50 + 30 * h57(i, 91); s += `<ellipse cx="${n2(x)}" cy="${n2(-r * .4)}" rx="${n2(r)}" ry="${n2(r * .6)}" fill="${i % 2 ? "#5FA53E" : "#4E9A34"}" stroke="#2E6A22" stroke-width="4"/>`
    + [...Array(6)].map((_, j) => `<path d="M${n2(x - r * .6 + j * r * .25)} ${n2(-r * .6)} l-3 -6 m3 6 l3 -7" stroke="#8ACB5E" stroke-width="3"/>`).join(""); }
  for (let i = 0; i < 18; i++) { const x = 60 + h57(i, 92) * (w - 120), L = 60 + 40 * h57(i, 93), sw = 4 * Math.sin(t * 1.5 + i);
    s += `<path d="M${n2(x)} -40 q${n2(sw)} ${n2(-L * .5)} ${n2(sw * 1.5)} ${n2(-L)}" stroke="#B88A4A" stroke-width="3" fill="none"/><ellipse cx="${n2(x + sw * 1.5)}" cy="${n2(-40 - L)}" rx="5" ry="9" fill="#8A5A2A" stroke="#4E2E14" stroke-width="2" transform="rotate(${n2(sw * 4)} ${n2(x + sw * 1.5)} ${n2(-40 - L)})"/>`; }
  return s; }

/* ================================================================ the card pictures ================================================================ */
// 1 POLLINATION AND FERTILISATION (a flower, a bee, then the glowing ovule) · 2 GERMINATION ONLY (a sprouting seed) · 3 NOTHING: SEEDS ARE ALWAYS
// THERE (a flower with seeds drawn inside it, a big "?") · 0 the lock-in ring (the bulbul with a berry, a seed on the grass far away)
function cardPic57(t, n) { if (n === 0) return `<rect x="-230" y="-230" width="460" height="460" fill="#CFEAFF"/><rect x="-230" y="60" width="460" height="200" fill="#7CC456"/>`
  + TF(-70, 40, .85, bulbul55(t, { eat: 1, berry: 1 })) + TF(120, 110, 1, berrySeed57(16)) + `<path d="M20 70 Q60 20 100 90" stroke="#fff" stroke-width="6" stroke-dasharray="10 10" fill="none"/>`;
  const bgc = ["#FFF1E8", "#EEF6E4", "#F3EEFF"][n - 1]; let s = `<rect x="-230" y="-200" width="460" height="360" fill="${bgc}"/>`;
  if (n === 1) s += TF(-110, 10, .5, mangoFlower57(t, 200, { grains: 3 })) + TF(-40, -110, .4, bee53(t, { fly: 1 })) + `<path d="M-10 0 H40" stroke="${INK57}" stroke-width="8"/><path d="M40 -14 L62 0 L40 14Z" fill="${INK57}"/>` + TF(130, 60, .33, ovaryCut57(t, 220, { u: 1, fuse: 1 }));
  if (n === 2) s += `<rect x="-230" y="80" width="460" height="80" fill="#8A6A44"/>` + TF(0, 60, .7, seed57(t, 80, { r: .6, h: .7, lv: 1 }));
  if (n === 3) s += TF(-60, 40, .55, mangoFlower57(t, 200, {})) + [[-80, 30], [-40, 50], [-70, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8" fill="#6A4A22"/>`).join("") + T(150, 40, "?", 150, "#8B5CF6", { x: `stroke="${INK57}" stroke-width="8" paint-order="stroke"` });
  return s; }

/* ================================================================ Pip's MY NOTES easel (three statements) ================================================================ */
const NTS57 = 44, NX57 = -650;
// line 1 is the mistake this time ("Seed dispersal happens before fertilisation."): the red strike through "before", the green "after" written
// above it (o.fix); 2 and 3 correct (syllabus wording); doodles: 1 a fertilised ovule -> a bat carrying a mango (after the fix the arrow reads
// the right way: ovule first, then the bat), 2 a fern frond with brown dots underneath, 3 an ovule -> a seed
function easelP57(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK57, z = NTS57) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  if (lit[0] > .02) s += `<rect x="-728" y="-818" width="1180" height="124" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  const wb = tw("before", NTS57, 700, FAM22), w0 = 0;
  s += num(1, -784) + row(NX57, -770, "Seed dispersal happens") + row(NX57, -722, "before", st > .5 ? "#8E86A8" : INK57) + row(NX57 + wb + 14, -722, "fertilisation.");
  if (st > .02) s += `<path d="M${NX57 - 6} -736 H${n2(NX57 - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "after fertilisation.", w1 = tw(f1, NTS57, 700, FAM22), cid = e22id("nfx57");
    s += `<clipPath id="${cid}"><rect x="${NX57 - 40}" y="-700" width="${n2(clamp(fx * 1.2) * (w1 + 300))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX57 + 10} -704 l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX57 + 46}" y="-660" font-family="${FAM22}" font-weight="700" font-size="${NTS57}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  s += `<path d="M-720 -638 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-628" width="1180" height="124" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  s += num(2, -594) + row(NX57, -580, "Ferns and mosses reproduce") + row(NX57, -532, "from spores.") + `<path d="M-720 -508 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[2] > .02) s += `<rect x="-728" y="-498" width="1180" height="124" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[2])}"/>`;
  s += num(3, -464) + row(NX57, -450, "The ovule develops") + row(NX57, -402, "into a seed.") + `<path d="M-720 -370 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles
  const sw = clamp((fx - .3) / .5);
  const dBat = TF(0, 0, .22, fruitBat57(0, { mango: 1 })), dOv = `<circle r="30" fill="#FFF3D2" stroke="#C9A860" stroke-width="4"/><circle r="12" fill="#C870C8"/>`;
  s += OP(1 - sw, TF(460, -760, 1, dBat) + TF(640, -760, 1, dOv) + `<path d="M590 -760 H515" stroke="${INK57}" stroke-width="5"/><path d="M515 -770 L500 -760 L515 -750Z" fill="${INK57}"/>`)
    + OP(sw, TF(460, -760, 1, dOv) + TF(640, -760, 1, dBat) + `<path d="M500 -760 H575" stroke="#1F8A4C" stroke-width="5"/><path d="M575 -770 L590 -760 L575 -750Z" fill="#1F8A4C"/>`);
  s += TF(560, -520, .3, `<g transform="rotate(90)">${frond57(320, 110, { sori: true, under: true })}</g>`, 0);
  s += TF(480, -430, 1, dOv) + `<path d="M520 -430 H580" stroke="${INK57}" stroke-width="5"/><path d="M580 -440 L595 -430 L580 -420Z" fill="${INK57}"/>` + TF(640, -430, .28, seed57(0, 100));
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK57}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="590" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#D8F1EA"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#1F7A6A", { a: "start", ls: 5 }) + s; }
