// p5e06art.js: P5 EP6 Explained "Germination: Water, Air, Warmth, Seed Leaves, Fair Test | Can a Seed Grow in the Dark?" (1 Dec 2026): the code
// art of the episode (no new paintings). Loaded after p5e05art.js (seedling55, needIcon55 kept there) and p5e03art.js (smooth53, ell53) and
// art27.js (hdbBlock27, tree27). Every prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). The beans,
// plates, cupboard and bean sprouts are code art, not characters (no face, they never speak). Every name ends in 56 (EP5's lesson: a new name
// can clash with an older art file and stop the page loading).
//   BG.class56      the classroom by day (world -192..2112 x -108..1188): the wall, a big window at the right with the sunny windowsill and a low
//                   cabinet under it (the sunbeam falls in across the floor), the whiteboard, the clock, the tall classroom cupboard at the left
//                   (closed), the floor
//   cupboard56      the classroom cupboard (origin = its foot's centre; 520 x 760): o.open 0..1 (the two doors swing open; inside it is dark,
//                   two shelves); o.inner = what stands on the lower shelf (drawn at the shelf's front edge, y -250)
//   plate56         a plate of cotton wool with five green (mung) bean seeds (origin = the plate's centre): o.wet 1 damp (grey-blue, glints,
//                   drops) / 0 dry (white, cracked); o.g 0..1 germination (the coat splits, a root goes down into the cotton first, then a
//                   curved shoot rises, the seed leaves open at its top); o.pale: grown in the dark (pale yellow, longer shoots); o.tag "X"/"Y"
//   bottle56        Momo's water bottle, capped (origin = its foot)
//   bean56          ONE green bean, big (origin = its centre, a = half its length): o.s swells, o.u the seed coat splits (CRACK), o.r the root
//                   comes out first and grows down (root hairs at its tip), o.h then the shoot rises (a hook), o.lv its first green leaves;
//                   BEANCRACK56(a) = the split for the red trace
//   coty56          the inside of the bean (the ride): o.view "cushion" | "wide" | "seedling"; o.k the seed leaves' size (1 -> .55: they shrink
//                   as their food is used up), o.glow 0..1 (golden specks flow from the seed leaves into the root and the shoot), o.lv the first
//                   green leaves opening at the shoot's top
//   needIcon56      WATER (a drop), AIR / OXYGEN (moving air), WARMTH (a thermometer with warm waves: never the Sun, light is not needed)
//   table56         a classroom table (origin = the top's front centre); lamp56 a window-light icon / dark icon for the fair test
//   cardPic56       the three card pictures (plate Y sunny and dry, plate X dark and damp; sprouts on the plates each card says)
//   easelB56        Basil's MY NOTES easel (o.lit, o.strike: red through "the light and the water.", o.fix: the green "only the light.")
//   taugeh56        a bowl of bean sprouts (taugeh) for Pip's line
// THE SCIENCE IN THE PICTURES (the script's science checks): a seed germinates when water, air (oxygen) and warmth are present; light is NOT
// needed (the dark, damp plate germinates; the sunny, DRY plate does not); the green bean takes in water and swells, its seed coat splits, the
// ROOT comes out first and grows down, then the curved SHOOT grows up; the two fleshy SEED LEAVES store food that the germinating seed uses up
// (they shrink), until its first green leaves open and the young plant makes its own food; dark-grown shoots are pale yellow and longer; the
// fair test changes ONLY the light (the table vs the cupboard), the plates the same in everything else. No energy, no photosynthesis, no seed
// parts beyond root, shoot and seed leaves (the seed coat is drawn, not named).
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e56Wall", [[0, "#FBF3E2"], [1, "#F1E4C8"]]) + lg("e56Floor", [[0, "#D9C29A"], [1, "#BFA273"]]) + lg("e56Sky", [[0, "#5EB8FF"], [.75, "#BFE6FF"], [1, "#FFF5D6"]])
  + lg("e56Sill", [[0, "#F4E1B8"], [1, "#D9BE88"]]) + lg("e56Steel", [[0, "#E4EAF0"], [1, "#C3CDD8"]], 1, 0) + lg("e56Wet", [[0, "#E8EEF4"], [1, "#B8C7D6"]]) + lg("e56Dry", [[0, "#FFFFFF"], [1, "#EFE7D8"]])
  + lg("e56Inside", [[0, "#2A2442"], [1, "#141024"]]) + lg("e56Wood", [[0, "#D6A56A"], [1, "#A9743E"]]) + lg("e56Root", [[0, "#FFFBEF"], [1, "#EDE2C2"]], 1, 0)
  + `<radialGradient id="e56Bean" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#9BD45E"/><stop offset=".55" stop-color="#4E9A2E"/><stop offset="1" stop-color="#2F6A1E"/></radialGradient>`
  + `<radialGradient id="e56Coty" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#FFFBD8"/><stop offset=".6" stop-color="#F2E39A"/><stop offset="1" stop-color="#D9C270"/></radialGradient>`
  + `<radialGradient id="e56Cave" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#FFF8D2"/><stop offset=".7" stop-color="#E9DC98"/><stop offset="1" stop-color="#5E8A34"/></radialGradient>`
  + `<radialGradient id="e56Beam" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#FFF6B8" stop-opacity=".55"/><stop offset="1" stop-color="#FFF6B8" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);
const INK56 = "#2B2147";
const h56x = (i, s = 1) => hash(i, s);

/* ================================================================ the classroom ================================================================ */
// the window's outside view (its own coordinates: x0, y0, w, h)
function outside56(x0, y0, w, h) { return `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="url(#e56Sky)"/>` + hdbBlock27(x0 + w * .45, y0 + h * .3, w * .3, h * .62, "#F2E2C4", "#7BB0E0")
  + `<circle cx="${x0 + w * .84}" cy="${y0 + h * .16}" r="${n2(h * .09)}" fill="#FFE36A"/>` + [...Array(10)].map((_, i) => `<path d="M${n2(x0 + w * .84 + h * .12 * Math.cos(i * .63))} ${n2(y0 + h * .16 + h * .12 * Math.sin(i * .63))} L${n2(x0 + w * .84 + h * .16 * Math.cos(i * .63))} ${n2(y0 + h * .16 + h * .16 * Math.sin(i * .63))}" stroke="#FFD34D" stroke-width="7" stroke-linecap="round"/>`).join("")
  + tree27(x0 + w * .16, y0 + h, .7) + `<rect x="${x0}" y="${y0 + h * .86}" width="${w}" height="${h * .14}" fill="#8CCB5E"/>`; }
const WIN56 = { x: 1010, y: 170, w: 880, h: 590 };   // the window; the sill's top at y 760..790
BG.class56 = () => { const W = WIN56; let s = `<rect x="-200" y="-120" width="2320" height="1100" fill="url(#e56Wall)"/>`;
  s += `<rect x="-200" y="-120" width="2320" height="70" fill="#FFFFFF"/>` + [300, 1300].map((x) => `<rect x="${x}" y="-92" width="420" height="24" rx="12" fill="#FFFDF0" stroke="#D8D0BC" stroke-width="4"/>`).join("");
  s += `<rect x="-200" y="700" width="2320" height="260" fill="#A9D4BF"/><rect x="-200" y="692" width="2320" height="16" fill="#7FB59C"/>`;
  // the window: the outside, the white frame, the panes; the sill and the low cabinet under it
  s += outside56(W.x, W.y, W.w, W.h) + `<rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" fill="none" stroke="#FFFFFF" stroke-width="26"/>`
    + [1, 2, 3].map((i) => `<rect x="${W.x + W.w * i / 4 - 8}" y="${W.y}" width="16" height="${W.h}" fill="#FFFFFF"/>`).join("") + `<rect x="${W.x}" y="${W.y + W.h * .42}" width="${W.w}" height="14" fill="#FFFFFF"/>`
    + `<rect x="${W.x}" y="${W.y}" width="${W.w}" height="${W.h}" fill="none" stroke="#C9C2B4" stroke-width="4"/>`;
  s += `<path d="M${W.x - 30} 760 H${W.x + W.w + 30} L${W.x + W.w + 50} 792 H${W.x - 50}Z" fill="url(#e56Sill)" stroke="#B89A66" stroke-width="5"/><rect x="${W.x - 50}" y="792" width="${W.w + 100}" height="22" fill="#C9A877"/>`
    + `<rect x="${W.x - 20}" y="814" width="${W.w + 40}" height="150" fill="#CFE3D8" stroke="#9CBFAE" stroke-width="5"/>` + [1, 2, 3].map((i) => `<path d="M${W.x - 20 + (W.w + 40) * i / 4} 820 V958" stroke="#9CBFAE" stroke-width="4"/><circle cx="${W.x - 20 + (W.w + 40) * i / 4 - 18}" cy="880" r="6" fill="#7FA090"/>`).join("");
  // the whiteboard, the clock, a class poster
  s += `<rect x="540" y="190" width="420" height="300" rx="10" fill="#FFFFFF" stroke="#9AA8B6" stroke-width="10"/><rect x="560" y="490" width="380" height="16" rx="6" fill="#9AA8B6"/>`
    + `<text x="750" y="250" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="40" fill="#2F6FD0">SCIENCE</text><path d="M640 420 q20 -60 0 -110 M640 380 q-40 -10 -50 -40 M640 360 q40 -20 50 -50" stroke="#3E9A3A" stroke-width="6" fill="none" stroke-linecap="round"/><ellipse cx="640" cy="430" rx="40" ry="12" fill="#C9A06A"/>`
    + `<path d="M760 330 h140 M760 380 h110 M760 430 h130" stroke="#C9D2DC" stroke-width="8" stroke-linecap="round"/>`
    + `<circle cx="300" cy="120" r="46" fill="#FFFFFF" stroke="#5A5470" stroke-width="8"/><path d="M300 120 V90 M300 120 L322 130" stroke="${INK56}" stroke-width="6" stroke-linecap="round"/>`;
  // the floor and the sunbeam across it
  s += `<rect x="-200" y="960" width="2320" height="240" fill="url(#e56Floor)"/>` + [...Array(12)].map((_, i) => `<path d="M${-200 + i * 200} 960 L${-420 + i * 230} 1200" stroke="#B08F60" stroke-width="3" opacity=".5"/>`).join("") + `<path d="M-200 1040 H2120" stroke="#B08F60" stroke-width="3" opacity=".4"/>`
    + `<path d="M${W.x} 790 L${W.x + W.w} 790 L1600 1200 L520 1200Z" fill="#FFF3B0" opacity=".28"/><path d="M${W.x + 20} ${W.y + 20} L${W.x + W.w - 20} ${W.y + 20} L${W.x + W.w - 20} 760 L${W.x + 20} 760Z" fill="#FFFBE0" opacity=".08"/>`;
  s += TF(200, 990, 1, cupboard56({ open: 0 }));
  return s; };

/* ================================================================ the classroom cupboard ================================================================ */
function cupboard56(o = {}) { const u = clamp(o.open || 0), W = 520, H = 760; let s = `<ellipse cx="0" cy="6" rx="${W * .56}" ry="18" fill="${INK56}" opacity=".2"/>`
  + `<rect x="${-W / 2}" y="${-H}" width="${W}" height="${H}" rx="12" fill="url(#e56Steel)" stroke="#7E8C9A" stroke-width="8"/><rect x="${-W / 2}" y="-34" width="${W}" height="34" fill="#8E9AA8"/>`;
  if (u > 0) { s += `<rect x="${-W / 2 + 18}" y="${-H + 18}" width="${W - 36}" height="${H - 64}" fill="url(#e56Inside)"/>`
      + [-500, -250].map((y) => `<rect x="${-W / 2 + 18}" y="${y}" width="${W - 36}" height="14" fill="#3A3456"/><path d="M${-W / 2 + 18} ${y + 14} H${W / 2 - 18}" stroke="#0E0B1A" stroke-width="6" opacity=".6"/>`).join("")
      + `<rect x="${-W / 2 + 40}" y="-640" width="60" height="140" fill="#3A3E66"/><rect x="${-W / 2 + 104}" y="-620" width="50" height="120" fill="#5A3E3E"/><rect x="${-W / 2 + 160}" y="-650" width="56" height="150" fill="#2E4E44"/>`
      + (o.inner ? `<g transform="translate(0 -250)">${o.inner}</g>` : "") + `<rect x="${-W / 2 + 18}" y="${-H + 18}" width="${W - 36}" height="${H - 64}" fill="#000" opacity="${n2(.25 * (o.dim || 0))}"/>`; }
  const th = u * 1.9, dw = (W / 2 - 14);
  [-1, 1].forEach((d) => { const hx = d * W / 2, ex = hx - d * dw * Math.cos(th), sk = 34 * Math.sin(th), face = Math.cos(th) > 0 ? "url(#e56Steel)" : "#AEB9C5";
    s += `<path d="M${n2(hx)} ${-H + 10} L${n2(ex)} ${n2(-H + 10 - sk)} L${n2(ex)} ${n2(-44 + sk)} L${n2(hx)} -44Z" fill="${face}" stroke="#7E8C9A" stroke-width="6" stroke-linejoin="round"/>`;
    if (Math.cos(th) > .15) s += `<rect x="${n2(ex + d * 26 - 7)}" y="${n2(-H / 2 - 60)}" width="14" height="120" rx="7" fill="#5E6A78"/>`; });
  if (u === 0) s += `<path d="M0 ${-H + 12} V-44" stroke="#7E8C9A" stroke-width="5"/>`;
  return s; }

/* ================================================================ the plates of beans ================================================================ */
const PB56 = [[-104, -26, -14], [-46, -40, 22], [16, -24, -8], [76, -38, 18], [128, -20, -24]];
// one small bean on the cotton (x, y, rot); g its germination; pale: dark-grown; L the shoot scale
function smallBean56(x, y, rot, g, pale, L = 1, i = 0) { let s = "";
  if (g > .05) { const r = clamp(g / .35), hh = clamp((g - .3) / .7), sh = (pale ? 150 : 96) * L * hh, lean = (i % 2 ? 1 : -1) * (pale ? 18 : 10), stem = pale ? "#EEE49A" : "#7CC24A", lf = pale ? "#E6D86A" : "#5DB33A";
    s += `<path d="M${x - 6} ${y + 6} q-4 ${n2(10 + 14 * r)} ${n2(-10 * r)} ${n2(22 * r)}" stroke="url(#e56Root)" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if (sh > 2) { const tx = x + lean, ty = y - sh, hook = hh < .5 ? 1 : 0;
      s += `<path d="M${x + 4} ${y - 2} Q${n2(x + lean * 1.6)} ${n2(y - sh * .55)} ${n2(tx)} ${n2(ty)}" stroke="${stem}" stroke-width="${pale ? 7 : 8}" fill="none" stroke-linecap="round"/>`
        + (hook ? `<path d="M${n2(tx)} ${n2(ty)} q12 -6 14 8" stroke="${stem}" stroke-width="7" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${n2(tx - 11)}" cy="${n2(ty - 3)}" rx="13" ry="7" transform="rotate(-25 ${n2(tx - 11)} ${n2(ty - 3)})" fill="${lf}" stroke="#3E6A22" stroke-width="2.5"/><ellipse cx="${n2(tx + 11)}" cy="${n2(ty - 3)}" rx="13" ry="7" transform="rotate(25 ${n2(tx + 11)} ${n2(ty - 3)})" fill="${lf}" stroke="#3E6A22" stroke-width="2.5"/>`); } }
  s += `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse rx="23" ry="15" fill="url(#e56Bean)" stroke="#24521A" stroke-width="3"/><path d="M-9 8 Q0 11 9 8" stroke="#F4F0D8" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="-7" cy="-6" rx="7" ry="3.5" fill="#fff" opacity=".45"/>`
    + (g > .05 ? `<path d="M-18 -4 l6 -6 l5 5 l6 -7 l6 6 l6 -5" stroke="#F2E7B0" stroke-width="4" fill="none" stroke-linejoin="round"/>` : "") + `</g>`;
  return s; }
function plate56(t, o = {}) { const wet = o.wet ? 1 : 0, g = clamp(o.g || 0), pale = !!o.pale; let s = `<ellipse cx="6" cy="34" rx="236" ry="40" fill="${INK56}" opacity=".18"/>`
  + `<ellipse cx="0" cy="12" rx="222" ry="58" fill="#F6F8FB" stroke="#8E9CAA" stroke-width="6"/><ellipse cx="0" cy="6" rx="178" ry="40" fill="#E2E8EF"/>`;
  // the cotton wool: a lumpy pad
  const pts = []; for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, rr = 1 + .07 * Math.sin(i * 2.7) + .05 * Math.cos(i * 4.1); pts.push([170 * rr * Math.cos(a), -16 + 44 * rr * Math.sin(a) - (Math.sin(a) < 0 ? 16 * -Math.sin(a) : 0)]); }
  s += `<path d="${smooth53(pts, true)}" fill="${wet ? "url(#e56Wet)" : "url(#e56Dry)"}" stroke="${wet ? "#8EA2B6" : "#CFC4AE"}" stroke-width="4"/>`;
  if (wet) s += [[-120, -10], [-60, 4], [40, 2], [110, -8], [0, -30], [150, 4]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${10 + 4 * (i % 2)}" ry="5" fill="#9FB8D0" opacity=".55"/><circle cx="${x + 4}" cy="${y - 2}" r="2.5" fill="#fff"/>`).join("")
    + [[-150, 18], [140, 24], [-20, 30]].map(([x, y]) => `<path d="M${x} ${y - 10} q7 9 0 14 q-7 -5 0 -14z" fill="#6FB0E8" stroke="#2F6FA8" stroke-width="2"/>`).join("");
  else s += [[-130, -6, 40], [-30, 6, 50], [60, -4, 44], [120, 10, 36]].map(([x, y, l]) => `<path d="M${x} ${y} l${l * .3} -6 l${l * .3} 7 l${l * .4} -5" stroke="#BFB197" stroke-width="3" fill="none"/>`).join("");
  PB56.forEach(([x, y, r], i) => { s += smallBean56(x, y, r, g * (o.ok ? (o.ok[i] === undefined ? 1 : o.ok[i]) : 1), pale, o.L || 1, i); });
  const tx56 = o.tagL ? -196 : 196; if (o.tag) s += `<path d="M${tx56} -10 V-110" stroke="#8A6A3A" stroke-width="6"/><g transform="translate(${tx56} -150)"><rect x="-46" y="-42" width="92" height="84" rx="14" fill="#fff" stroke="${INK56}" stroke-width="6"/>${T(0, 22, o.tag, 64, o.tag === "X" ? "#3A2F8A" : "#C2410C")}</g>`;
  return s; }
const bottle56 = () => `<ellipse cx="0" cy="4" rx="54" ry="12" fill="${INK56}" opacity=".2"/><rect x="-44" y="-220" width="88" height="222" rx="26" fill="#BFE4FA" opacity=".85" stroke="#4A88B8" stroke-width="6"/><rect x="-38" y="-150" width="76" height="146" rx="20" fill="#5FB4EA" opacity=".7"/>`
  + `<rect x="-30" y="-262" width="60" height="46" rx="10" fill="#2F5FA8" stroke="#1E3E70" stroke-width="5"/><rect x="-44" y="-120" width="88" height="40" fill="#FF9F5A"/><path d="M-26 -190 V-80" stroke="#fff" stroke-width="8" opacity=".5" stroke-linecap="round"/>`;

/* ================================================================ one green bean, big (the ZOOM IN!) ================================================================ */
const BEANPTS56 = (a) => { const pts = []; for (let i = 0; i < 30; i++) { const u = i / 30 * Math.PI * 2, kid = Math.sin(u) > 0 ? 1 - .1 * Math.pow(Math.sin(u), 6) : 1; pts.push([a * Math.cos(u), .64 * a * Math.sin(u) * kid]); } return pts; };
const BEANCRACK56 = (a) => `M${n2(-.62 * a)} ${n2(-.42 * a)} L${n2(-.4 * a)} ${n2(-.56 * a)} L${n2(-.2 * a)} ${n2(-.5 * a)} L${n2(0)} ${n2(-.64 * a)} L${n2(.2 * a)} ${n2(-.54 * a)} L${n2(.42 * a)} ${n2(-.6 * a)} L${n2(.64 * a)} ${n2(-.44 * a)}`;
function bean56(t, o = {}) { const a = o.a || 300, sw = 1 + .22 * clamp(o.s || 0), u = clamp(o.u || 0), r = clamp(o.r || 0), h = clamp(o.h || 0), lv = clamp(o.lv || 0), pale = !!o.pale;
  let s = `<ellipse cx="0" cy="${n2(.72 * a * sw)}" rx="${n2(a * 1.05 * sw)}" ry="${n2(.1 * a)}" fill="${INK56}" opacity=".16"/>`;
  // the root: out first, near the scar, growing down; root hairs near its tip
  if (r > 0) { const x0 = -.14 * a * sw, y0 = .5 * a * sw, L = r * 2.0 * a, d = `M${n2(x0)} ${n2(y0)} C${n2(x0 - .12 * a)} ${n2(y0 + .5 * L)} ${n2(x0 + .14 * a)} ${n2(y0 + .8 * L)} ${n2(x0 + .02 * a)} ${n2(y0 + L)}`;
    s += `<path d="${d}" stroke="#C9B98A" stroke-width="${n2(.11 * a + 6)}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#e56Root)" stroke-width="${n2(.11 * a)}" fill="none" stroke-linecap="round"/>`;
    if (r > .5) for (let i = 0; i < 9; i++) { const v = .55 + i * .045, yy = y0 + v * L, xx = x0 + .02 * a * Math.sin(v * 5), side = i % 2 ? 1 : -1; s += `<path d="M${n2(xx)} ${n2(yy)} l${n2(side * .09 * a)} ${n2(.03 * a)}" stroke="#E9DEC0" stroke-width="3" opacity="${n2(clamp((r - .5) * 3))}"/>`; } }
  // the shoot: then up past the bean's end, a hook at its top that straightens as the first green leaves open
  if (h > 0) { const x0 = .1 * a * sw, y0 = .52 * a * sw, Hh = h * 2.3 * a, col = pale ? "#EEE49A" : "#9ED45E", ex = .95 * a * sw, ey = y0 - Hh;
    const d = `M${n2(x0)} ${n2(y0)} C${n2(.8 * a * sw)} ${n2(y0 + .3 * a)} ${n2(1.2 * a * sw)} ${n2(y0 - .2 * a)} ${n2(1.12 * a * sw)} ${n2((y0 + ey) / 2)} S${n2(ex)} ${n2(ey + .2 * a)} ${n2(ex)} ${n2(ey)}`;
    s += `<path d="${d}" stroke="#5E8A2E" stroke-width="${n2(.12 * a + 6)}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="${n2(.12 * a)}" fill="none" stroke-linecap="round"/>`;
    const hk = 1 - lv; s += `<path d="M${n2(ex)} ${n2(ey)} q${n2(-.18 * a * hk)} ${n2(-.16 * a * hk)} ${n2(-.3 * a * hk)} ${n2(.02 * a)}" stroke="${col}" stroke-width="${n2(.11 * a)}" fill="none" stroke-linecap="round"/>`;
    if (lv > 0) [-1, 1].forEach((d2) => { s += TF(ex, ey, .55 * lv, `<g transform="rotate(${d2 * 60 - 90}) scale(${d2 > 0 ? 1 : 1} 1)">${leaf54(.75 * a)}</g>`); }); }
  // the bean itself: swelling, the coat splitting along its top, the pale seed leaf showing in the split
  s += `<g transform="scale(${n2(sw)})"><path d="${smooth53(BEANPTS56(a), true)}" fill="url(#e56Bean)" stroke="#1F4A14" stroke-width="${n2(Math.max(3, a * .025))}"/>`
    + `<path d="M${n2(-.3 * a)} ${n2(.56 * a)} Q0 ${n2(.64 * a)} ${n2(.3 * a)} ${n2(.56 * a)}" stroke="#F6F2DC" stroke-width="${n2(.07 * a)}" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="${n2(-.35 * a)}" cy="${n2(-.3 * a)}" rx="${n2(.3 * a)}" ry="${n2(.12 * a)}" fill="#fff" opacity=".28" transform="rotate(-12 ${n2(-.35 * a)} ${n2(-.3 * a)})"/>`;
  if (u > 0) { const op = clamp((u - .25) / .75); s += `<path d="${BEANCRACK56(a)}" stroke="#1F3A10" stroke-width="${n2(a * .03)}" fill="none" stroke-linejoin="round" opacity="${n2(clamp(u * 3))}"/>`
      + (op > 0 ? `<path d="${BEANCRACK56(a)} L${n2(.5 * a)} ${n2(-.6 * a + -.12 * a * op)} L0 ${n2(-.68 * a - .14 * a * op)} L${n2(-.5 * a)} ${n2(-.56 * a - .12 * a * op)}Z" fill="url(#e56Coty)" stroke="#A89A50" stroke-width="3" opacity="${n2(op)}"/>` : ""); }
  return s + `</g>`; }

/* ================================================================ the inside of the bean (the ride) ================================================================ */
// a big, pale, fleshy seed leaf (a cushion), centre (x, y), size w x hh
const cush56 = (x, y, w, hh, o = {}) => `<ellipse cx="${x}" cy="${n2(y + hh * .55)}" rx="${n2(w * .52)}" ry="${n2(hh * .14)}" fill="#5E5A22" opacity=".25"/><path d="M${n2(x - w / 2)} ${n2(y + hh * .45)} C${n2(x - w / 2)} ${n2(y - hh * .5)} ${n2(x - w * .2)} ${n2(y - hh * .62)} ${x} ${n2(y - hh * .6)} C${n2(x + w * .2)} ${n2(y - hh * .62)} ${n2(x + w / 2)} ${n2(y - hh * .5)} ${n2(x + w / 2)} ${n2(y + hh * .45)} Q${x} ${n2(y + hh * .62)} ${n2(x - w / 2)} ${n2(y + hh * .45)}Z" fill="url(#e56Coty)" stroke="#B8A050" stroke-width="7"/>`
  + [...Array(14)].map((_, i) => `<circle cx="${n2(x + (h56x(i, 61) - .5) * w * .8)}" cy="${n2(y + (h56x(i, 62) - .5) * hh * .7)}" r="${n2(5 + 6 * h56x(i, 63))}" fill="#E8D47A" opacity=".55"/>`).join("")
  + `<path d="M${n2(x - w * .34)} ${n2(y - hh * .32)} Q${x} ${n2(y - hh * .52)} ${n2(x + w * .3)} ${n2(y - hh * .34)}" stroke="#fff" stroke-width="12" fill="none" opacity=".45" stroke-linecap="round"/>` + (o.glow ? `<path d="M${n2(x - w / 2)} ${n2(y + hh * .45)} C${n2(x - w / 2)} ${n2(y - hh * .5)} ${n2(x - w * .2)} ${n2(y - hh * .62)} ${x} ${n2(y - hh * .6)} C${n2(x + w * .2)} ${n2(y - hh * .62)} ${n2(x + w / 2)} ${n2(y - hh * .5)} ${n2(x + w / 2)} ${n2(y + hh * .45)}" stroke="#FFD34D" stroke-width="${n2(10 * o.glow)}" fill="none" opacity=".8"/>` : "");
// the cave wall inside the seed coat (a green rim round the frame, the pale glow inside)
const cave56 = (o = {}) => `<rect width="1920" height="1080" fill="url(#e56Cave)"/><path d="M0 0 H1920 V1080 H0Z M120 140 Q960 -40 1800 140 Q2020 540 1800 940 Q960 1120 120 940 Q-100 540 120 140Z" fill="#3E7A26" fill-rule="evenodd" opacity="${o.rim === undefined ? .85 : o.rim}"/>`
  + [...Array(18)].map((_, i) => `<circle cx="${n2(200 + h56x(i, 71) * 1520)}" cy="${n2(160 + h56x(i, 72) * 760)}" r="${n2(4 + 6 * h56x(i, 73))}" fill="#FFF8C8" opacity=".5"/>`).join("");
// golden food specks travelling from (x0, y0) to (x1, y1) (the food moving into the root and the shoot: never backwards)
const specks56 = (t, x0, y0, x1, y1, n = 6, on = 1) => { if (on <= 0) return ""; let s = ""; for (let i = 0; i < n; i++) { const u = ((t * .5 + i / n) % 1), x = lerp(x0, x1, u), y = lerp(y0, y1, u) - 30 * Math.sin(u * Math.PI); s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="17" fill="#FFC93C" stroke="#A86A00" stroke-width="4" opacity="${n2(on * Math.sin(u * Math.PI))}"/>`; } return s; };
// the young plant's axis inside the bean: the root down, the shoot up between the seed leaves
function axis56(x, y, L, o = {}) { const sh = o.sh || L * .9; return `<path d="M${x} ${y} C${x - 20} ${y + L * .4} ${x + 26} ${y + L * .7} ${x + 6} ${y + L}" stroke="#C9B98A" stroke-width="58" fill="none" stroke-linecap="round"/><path d="M${x} ${y} C${x - 20} ${y + L * .4} ${x + 26} ${y + L * .7} ${x + 6} ${y + L}" stroke="url(#e56Root)" stroke-width="48" fill="none" stroke-linecap="round"/>`
  + `<path d="M${x} ${y} C${x + 10} ${y - sh * .4} ${x - 14} ${y - sh * .7} ${x} ${y - sh}" stroke="#5E8A2E" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M${x} ${y} C${x + 10} ${y - sh * .4} ${x - 14} ${y - sh * .7} ${x} ${y - sh}" stroke="#B8DC7A" stroke-width="44" fill="none" stroke-linecap="round"/>`; }

/* ================================================================ the need icons ================================================================ */
function needIcon56(kind) { if (kind === "water") return needIcon55("water");
  if (kind === "air" || kind === "oxygen") return `<circle r="52" fill="#E6F4FF" stroke="#3A86D0" stroke-width="5"/>` + [[-22, -16, 1], [-30, 6, .8], [-18, 26, .9]].map(([x, y, k]) => `<path d="M${x} ${y} q${n2(24 * k)} -14 ${n2(48 * k)} 0 q12 8 4 -10" stroke="#3A86D0" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("");
  // warmth: a thermometer with warm wavy lines (not the Sun: light is not needed)
  return `<rect x="-12" y="-52" width="24" height="76" rx="12" fill="#fff" stroke="${INK56}" stroke-width="5"/><rect x="-6" y="-24" width="12" height="44" fill="#E8432A"/><circle cy="34" r="20" fill="#E8432A" stroke="${INK56}" stroke-width="5"/>`
    + [-1, 1].map((d) => `<path d="M${d * 32} 20 q${d * 10} -14 0 -26 q${d * -10} -12 0 -26" stroke="#F08A2A" stroke-width="6" fill="none" stroke-linecap="round"/>`).join(""); }

/* ================================================================ the classroom table ================================================================ */
const table56 = (w = 900) => `<ellipse cx="0" cy="${330}" rx="${w * .55}" ry="22" fill="${INK56}" opacity=".18"/><path d="M${-w / 2} 0 L${w / 2} 0 L${w / 2 - 40} -70 L${-w / 2 + 40} -70Z" fill="url(#e56Wood)" stroke="#7E4F27" stroke-width="6" stroke-linejoin="round"/><rect x="${-w / 2}" y="0" width="${w}" height="34" fill="#9A6A38" stroke="#7E4F27" stroke-width="6"/>`
  + [-1, 1].map((d) => `<rect x="${d * (w / 2 - 50) - 14}" y="34" width="28" height="296" fill="#8E9AA8" stroke="#5E6A78" stroke-width="4"/>`).join("");
// the light / dark icons of the fair test
const lightIcon56 = () => `<circle r="56" fill="#FFE36A" stroke="#C98A10" stroke-width="6"/>` + [...Array(10)].map((_, i) => `<path d="M${n2(70 * Math.cos(i * .628))} ${n2(70 * Math.sin(i * .628))} L${n2(92 * Math.cos(i * .628))} ${n2(92 * Math.sin(i * .628))}" stroke="#F0B020" stroke-width="9" stroke-linecap="round"/>`).join("");
const darkIcon56 = () => `<circle r="60" fill="#1E1A33" stroke="#5A5480" stroke-width="6"/><path d="M14 -34 a38 38 0 1 0 22 58 a30 30 0 1 1 -22 -58z" fill="#C9C2E8"/>`;

/* ================================================================ the three card pictures ================================================================ */
// card n: plate Y (sunny windowsill, dry) at the left, plate X (dark cupboard, damp) at the right; sprouts on the plates the card says
function cardPic56(t, n) { const y = n === 1 || n === 3, x = n === 2 || n === 3;
  return `<rect x="-220" y="-160" width="220" height="320" fill="#FFE9A0"/><circle cx="-170" cy="-110" r="30" fill="#FFD34D"/><rect x="0" y="-160" width="220" height="320" fill="#1E1A33"/><path d="M0 -160 V160" stroke="${INK56}" stroke-width="6"/>`
    + TF(-110, 70, .46, plate56(t, { wet: 0, g: y ? 1 : 0, L: 1.5 })) + TF(110, 70, .46, plate56(t, { wet: 1, g: x ? 1 : 0, pale: 1, L: 1.3 }))
    + [[-46, "Y", "#C2410C"], [170, "X", "#3A2F8A"]].map(([x0, l, c]) => `<g transform="translate(${x0} -100)"><rect x="-36" y="-34" width="72" height="68" rx="12" fill="#fff" stroke="${INK56}" stroke-width="5"/>${T(0, 18, l, 52, c)}</g>`).join(""); }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
const NTS56 = 44, NX56 = -650;
// THREE statements (the teacher, 1 Dec: "revert 'My notes' to 3 options so this reduces 50% guessing"): 1 and 3 correct (syllabus wording),
// 2 the mistake; o.lit = [l1, l2, l3]
function easelB56(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK56, z = NTS56) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  if (lit[0] > .02) s += `<rect x="-728" y="-818" width="1180" height="124" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += num(1, -784) + row(NX56, -770, "Seeds germinate when water,") + row(NX56, -722, "air and warmth are present.") + `<path d="M-720 -698 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-688" width="1180" height="124" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const wrong = "the light and the water.", ww = tw(wrong, NTS56, 700, FAM22);
  s += num(2, -654) + row(NX56, -640, "My fair test changes") + row(NX56, -592, wrong, st > .5 ? "#8E86A8" : INK56);
  if (st > .02) s += `<path d="M${NX56 - 6} -606 H${n2(NX56 - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "only the light.", w1 = tw(f1, NTS56, 700, FAM22), cid = e22id("nfx56");
    s += `<clipPath id="${cid}"><rect x="${NX56 - 40}" y="-578" width="${n2(clamp(fx * 1.2) * (w1 + 60))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid})"><text x="${NX56}" y="-534" font-family="${FAM22}" font-weight="700" font-size="${NTS56}" fill="#1F8A4C">${esc(f1)}</text><path d="M${NX56 - 30} -568 l12 -14 l12 14" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; }
  s += `<path d="M-720 -508 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[2] > .02) s += `<rect x="-728" y="-498" width="1180" height="124" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[2])}"/>`;
  s += num(3, -464) + row(NX56, -450, "Light is not needed for the") + row(NX56, -402, "germination of seeds.") + `<path d="M-720 -370 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: 1 a small germinating bean; 2 two small plates (one DRY on the table, one damp in a cupboard), cross-fading after the fix to two
  // damp plates (only the light differs); 3 a small dark cupboard with sprouting beans
  s += TF(560, -762, .13, bean56(0, { a: 260, s: 1, u: 1, r: .6, h: .3 }));
  const sw = clamp((fx - .3) / .5), cupM = (inner) => `<rect x="-52" y="-96" width="104" height="104" rx="6" fill="#1E1A33" stroke="#7E8C9A" stroke-width="5"/>` + inner;
  s += OP(1 - sw, TF(470, -588, .26, plate56(0, { wet: 0 })) + TF(640, -596, 1, cupM(TF(0, -18, .19, plate56(0, { wet: 1 })))))
    + OP(sw, TF(470, -588, .26, plate56(0, { wet: 1 })) + TF(640, -596, 1, cupM(TF(0, -18, .19, plate56(0, { wet: 1 })))) + `<text x="560" y="-520" text-anchor="middle" font-family="${FAM22}" font-weight="700" font-size="22" fill="#1F8A4C">only the light differs</text>`);
  s += TF(560, -408, 1, cupM(TF(0, -18, .19, plate56(0, { wet: 1, g: 1, pale: true }))));
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK56}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="590" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#D8F1EA"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#1F7A6A", { a: "start", ls: 5 }) + s; }

/* ================================================================ a bowl of taugeh ================================================================ */
function taugeh56(t) { let s = `<ellipse cx="0" cy="96" rx="250" ry="26" fill="${INK56}" opacity=".2"/>`;
  for (let i = 0; i < 40; i++) { const x = -190 + h56x(i, 81) * 380, y = -30 + h56x(i, 82) * 60, a = (h56x(i, 83) - .5) * 1.6, L = 90 + 50 * h56x(i, 84), ex = x + L * Math.sin(a), ey = y - L * Math.cos(a) * .7;
    s += `<path d="M${n2(x)} ${n2(y)} Q${n2((x + ex) / 2 + 20 * Math.cos(a))} ${n2((y + ey) / 2)} ${n2(ex)} ${n2(ey)}" stroke="#F4F0DC" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${n2(x)} ${n2(y)} Q${n2((x + ex) / 2 + 20 * Math.cos(a))} ${n2((y + ey) / 2)} ${n2(ex)} ${n2(ey)}" stroke="#D8D0AE" stroke-width="2" fill="none" opacity=".6"/><ellipse cx="${n2(ex)}" cy="${n2(ey)}" rx="11" ry="8" fill="#F2E48A" stroke="#B8A040" stroke-width="2"/>`
      + (i % 4 === 0 ? `<ellipse cx="${n2(ex + 6)}" cy="${n2(ey + 4)}" rx="8" ry="5" fill="#4E9A2E"/>` : ""); }
  return s + `<path d="M-250 0 Q-240 110 0 116 Q240 110 250 0Z" fill="#F7F9FC" stroke="#4A6A9A" stroke-width="7"/><ellipse cx="0" cy="0" rx="250" ry="30" fill="none" stroke="#4A6A9A" stroke-width="7"/>`
    + [-150, -50, 50, 150].map((x) => `<path d="M${x - 20} 50 q20 -20 40 0" stroke="#4A6A9A" stroke-width="5" fill="none"/>`).join(""); }
