// p5e13art.js: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution | Does a Running Tap Really Matter? | P5 EP13"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e12art.js; it reuses P4 EP2's cut-away plant (plantX02) and
// pedal bin (bin02), P5 EP6's green bean (bean56) and water bottle (bottle56), P5 EP10's clear droplet (drop510), P5 EP12's big droplet
// (bigDrop512), sun (sunDisc512), cloud (cloud512) and big world with its reservoir and river (world512). Every prop and place is code art;
// the buddies are the teacher's plain paintings (noitems.js). Every name ends in 513 (EP5's lesson: a new name can clash with an older art file).
//   BG.wash513        the school washroom (world -192..2112 x -108..1188, live SVG): pale aqua tiles, three mirrors, a long counter with three
//                     white basins and chrome taps (SINK513 = the basins' x; the counter's stone top runs y 584..624: the buddies stand ON it at y 606, or on
//                     the floor), the floor tiles; no soap boxes (they sat behind the buddies' heads)
//   tapRun513         the running water from a tap's spout (screen units): a clear-blue stream with moving glints, the splash in the basin
//   sink513           one basin set in a strip of counter, its tap (origin the basin rim's middle; 560 wide): o.run 0..1 (the stream; the
//                     lever up), o.cup (a cup of water on the counter at the right), o.brush (a toothbrush lying by it), o.swirl
//   heldBrush513      Basil's toothbrush (and o.cup: a cup of water) in his TALKING painting's paws (lib.js buddy0 o.held: drawn inside the
//                     painting, so his mouth still moves); foam on the brush head and a few bubbles on his beard, clear of his mouth
//   heldWrap513       a sweet wrapper in Basil's talking painting's paw (the bin shot; o.gone: thrown)
//   jug513            a measuring jug with litre marks 1..8 (origin its foot's middle; 240 wide, 380 tall): o.L litres in it, o.q a "?" on it
//   meter513          a round water meter (origin its middle): LITRES, the counter rolling (o.L), the needle spinning (o.spin)
//   kid513            a pupil (a simple pictogram, never a character: no lines) drinking from a water bottle, in a round panel
//   cat513 / fish513  a cat lapping from a water bowl; an orange fish swimming (code art, never characters: no faces drawn big, no lines)
//   potPlant513       a potted plant on the bench (origin the pot's foot): o.droop 0..1 (no water: the stem bends, the leaves hang, still
//                     green, a little paler), the soil dry or damp
//   reservoir513      the ride: a reservoir under a blue sky (screen units): green banks, trees, HDB blocks far off, the water's surface;
//                     o.rain (rain falling and rings on the water)
//   works513          the ride: the waterworks (screen units): a building, three big tanks of clean water, pipes to the HDB homes at the right
//   tapGiant513       the ride: the tap seen from the drop's size (screen units): the spout, the stream pouring, the basin, the plughole
//   drainIn513        the ride: inside the drain pipe under the sink (screen units): a grey pipe bending down and away
//   pond513           a pond cut away (panel units; o.w, o.h): the sky strip, the surface, sun rays from above; o.litter (plastic bottles and
//                     bags floating: the rays stop at them), the water plants on the bottom (pale with litter, green when cleared), the water a
//                     little murky with litter (never sludge); no fish harmed (none drawn in the littered pond)
//   drain513          a roadside drain grating (origin its middle; 520 wide) with the generic KEEP LITTER OUT stencil, rainwater running in
//   wrapper513        a crinkled sweet wrapper (no brand)
//   habit513          the habit cards: 1 a shower timer at 5:00 (the shower head), 2 a half-flush button (the small half lit), 3 a rain barrel
//                     watering a potted plant
//   cardPic513        the three card pictures, two jugs each, a running tap over the left, a turned-off tap over the right (1 ABOUT FOUR
//                     TIMES AS MUCH: 8 vs 2, 2 ABOUT THE SAME: level, 3 JUST A TINY BIT MORE: a little fuller) and 0 the lock-in ring's picture
//                     (a running tap, a "?")
//   easelP513         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 "All living things need water to carry out life processes."
//                     (correct), 2 the mistake "The water cycle never stops, so we do not need to save water." (o.strike: red through "so we do
//                     not need to save water."; o.fix: the green rewrite "Clean water is limited, so we need to conserve water." under it),
//                     3 "Human activities such as littering can pollute our water bodies." (correct); a doodle by each line (a plant and a fish;
//                     a loop of curved arrows, after the fix a tap with one drop; a bottle going into a bin)
// THE SCIENCE IN THE PICTURES: every living thing needs water (a plant, a fish, a pupil, a cat); roots absorb water from the soil; the seed takes
// in water and germinates; the dry plant droops but stays green (positive language: no dead plants); rain fills the reservoir, the water is
// cleaned at the waterworks and piped to homes; a running tap sends clean water straight down the drain; litter floats on the surface and stops
// the sunlight from reaching the water plants (pale), the cleared pond's plants are green; litter near drains is carried to reservoirs, rivers
// and the sea (water bodies); 8.0 L vs 2.0 L on the bench (about four times as much). No particles, no molecules, no "energy", no harmed animals,
// no brand logos (PUB only in the description).
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e513Tile", [[0, "#D7F0EE"], [1, "#BFE3E0"]]) + lg("e513Floor", [[0, "#B9C7D6"], [1, "#8FA2B8"]]) + lg("e513Mirror", [[0, "#E6F5FF"], [1, "#A9CFE8"]], 1, 1)
  + lg("e513Chrome", [[0, "#F4F7FA"], [.5, "#B8C3CE"], [1, "#7E8B99"]], 1, 0) + lg("e513Stream", [[0, "#E6F6FF", .95], [.5, "#A9DCF7", .9], [1, "#E6F6FF", .95]], 1, 0)
  + lg("e513Res", [[0, "#5AAEE6"], [1, "#2B6E9E"]]) + lg("e513Clear", [[0, "#8FD0F2"], [1, "#3E8FC8"]]) + lg("e513Murky", [[0, "#9DB79A"], [1, "#5F7A66"]])
  + lg("e513Pipe", [[0, "#5FA8E0"], [.5, "#2F78B8"], [1, "#1E4F80"]]) + lg("e513Grey", [[0, "#C9CFD6"], [.5, "#8E98A4"], [1, "#5E6874"]]) + lg("e513Jug", [[0, "#F1F9FF"], [1, "#D6ECFA"]], 1, 0)
  + lg("e513Water", [[0, "#9FD8F6"], [1, "#4FA3D9"]]) + lg("e513Soil", [[0, "#8A5E3A"], [1, "#5A3A22"]]))(window.XDEFSE4C);
const INK513 = "#2B2147", FAM513 = "Atkinson Hyperlegible";
const h513 = (i, s = 1) => hash(i, s);
const LAB513 = (s) => `<g data-lab="1">${s}</g>`;

/* ================================================================ the school washroom ================================================================ */
const SINK513 = [360, 960, 1560], CTOP513 = 610;
BG.wash513 = () => { let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e513Tile)"/>`;
  // the wall tiles (grout lines), a darker band at the counter's height
  for (let x = -192; x < 2120; x += 96) s += `<path d="M${x} -110 V600" stroke="#A9D3CF" stroke-width="3"/>`;
  for (let y = -108; y < 600; y += 96) s += `<path d="M-192 ${y} H2112" stroke="#A9D3CF" stroke-width="3"/>`;
  s += `<rect x="-192" y="470" width="2310" height="44" fill="#7CC4BE"/><rect x="-192" y="470" width="2310" height="8" fill="#5FAAA4"/>`;
  // the mirrors (a glint each)
  SINK513.forEach((x) => { s += `<rect x="${x - 190}" y="40" width="380" height="380" rx="26" fill="#8FA2B8"/><rect x="${x - 178}" y="52" width="356" height="356" rx="20" fill="url(#e513Mirror)"/>`
    + `<path d="M${x - 120} 100 L${x - 40} 100 L${x - 170} 330 L${x - 170} 230Z" fill="#fff" opacity=".45"/><path d="M${x + 40} 380 L${x + 150} 180 L${x + 150} 250 L${x + 90} 380Z" fill="#fff" opacity=".3"/>`; });
  // the counter: its top (a light grey stone) and front, the cupboard doors under it
  s += `<rect x="-192" y="${CTOP513 - 26}" width="2310" height="40" fill="#E9EEF2" stroke="#9AAAB8" stroke-width="5"/><rect x="-192" y="${CTOP513 + 14}" width="2310" height="250" fill="#CCD6E0" stroke="#9AAAB8" stroke-width="5"/>`;
  for (let x = -150; x < 2100; x += 260) s += `<rect x="${x}" y="${CTOP513 + 34}" width="236" height="210" rx="10" fill="#D9E2EA" stroke="#A8B6C4" stroke-width="4"/><rect x="${x + 104}" y="${CTOP513 + 60}" width="28" height="8" rx="4" fill="#8E9AA8"/>`;
  // the basins set in the top and the taps behind them
  SINK513.forEach((x) => { s += `<ellipse cx="${x}" cy="${CTOP513 - 8}" rx="170" ry="26" fill="#FFFFFF" stroke="#9AAAB8" stroke-width="5"/><ellipse cx="${x}" cy="${CTOP513 - 4}" rx="140" ry="16" fill="#DCE6EE"/><ellipse cx="${x}" cy="${CTOP513 - 2}" rx="12" ry="5" fill="#6E7A88"/>`
    + tapBody513(x, CTOP513 - 22, 1, 0); });
  // the floor
  s += `<rect x="-192" y="${CTOP513 + 264}" width="2310" height="330" fill="url(#e513Floor)"/>`;
  for (let x = -192; x < 2120; x += 160) s += `<path d="M${x} ${CTOP513 + 264} L${x - 120} 1190" stroke="#7F92A8" stroke-width="3"/>`;
  for (const y of [940, 1020, 1110]) s += `<path d="M-192 ${y} H2112" stroke="#7F92A8" stroke-width="3"/>`;
  return s; };
// a chrome tap (origin the foot of its pillar on the counter; k scale; lever 0 down (off) .. 1 up (on)); the spout's mouth at (0, -96*k) + (62*k, 0)
const TAPMOUTH513 = (x, y, k = 1) => [x + 64 * k, y - 92 * k];
function tapBody513(x, y, k = 1, lever = 0) { const a = lerp(8, -38, lever);
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><ellipse cx="0" cy="0" rx="34" ry="10" fill="#7E8B99"/><rect x="-16" y="-130" width="32" height="130" rx="12" fill="url(#e513Chrome)" stroke="#5E6A78" stroke-width="4"/>`
    + `<path d="M0 -112 H52 Q72 -112 72 -92" fill="none" stroke="#5E6A78" stroke-width="26" stroke-linecap="round"/><path d="M0 -112 H52 Q72 -112 72 -92" fill="none" stroke="url(#e513Chrome)" stroke-width="18" stroke-linecap="round"/>`
    + `<g transform="translate(0 -132) rotate(${n2(a)})"><rect x="-8" y="-12" width="70" height="20" rx="10" fill="url(#e513Chrome)" stroke="#5E6A78" stroke-width="4"/></g><circle cx="0" cy="-132" r="16" fill="#C2CCD6" stroke="#5E6A78" stroke-width="4"/></g>`; }
// the running water (screen units): from the spout's mouth (x, y0) down to y1, w wide; a = 0..1 (the stream's strength)
function tapRun513(t, x, y0, y1, w = 26, a = 1, o = {}) { if (a <= .02) return ""; const ww = w * (.4 + .6 * a), L = y1 - y0;
  let s = `<path d="M${n2(x - ww / 2)} ${n2(y0)} Q${n2(x - ww * .45)} ${n2(y0 + L * .5)} ${n2(x - ww * .38)} ${n2(y1)} H${n2(x + ww * .38)} Q${n2(x + ww * .45)} ${n2(y0 + L * .5)} ${n2(x + ww / 2)} ${n2(y0)}Z" fill="url(#e513Stream)" stroke="#6FB6E2" stroke-width="${n2(Math.max(2, w * .1))}" opacity="${n2(.6 + .4 * a)}"/>`;
  for (let i = 0; i < 4; i++) { const p = ((t * 2.6 + i / 4) % 1); s += `<path d="M${n2(x - ww * .12)} ${n2(y0 + p * L)} v${n2(Math.min(L * .18, 60))}" stroke="#FFFFFF" stroke-width="${n2(Math.max(2, w * .16))}" stroke-linecap="round" opacity="${n2(.85 * a)}"/>`; }
  // the splash at the bottom
  const sp = o.splash === undefined ? 1 : o.splash; if (sp) for (let i = 0; i < 6; i++) { const p = (t * 3 + i / 6) % 1, dx = (i - 2.5) * w * .5 * (.5 + p), dy = -Math.sin(p * Math.PI) * w * .9; s += `<circle cx="${n2(x + dx)}" cy="${n2(y1 + dy)}" r="${n2(w * .12 * (1 - p) + 1.5)}" fill="#CFEBFB" stroke="#6FB6E2" stroke-width="1.5" opacity="${n2(a * (1 - p))}"/>`; }
  return s; }
// one basin in a strip of counter, with its tap (origin the basin rim's middle): o.run 0..1, o.cup, o.brush, o.foam
function sink513(t, o = {}) { const run = clamp(o.run || 0);
  let s = `<rect x="-300" y="-20" width="600" height="60" rx="10" fill="#E9EEF2" stroke="#9AAAB8" stroke-width="6"/><rect x="-300" y="40" width="600" height="140" fill="#CCD6E0" stroke="#9AAAB8" stroke-width="6"/>`
    + `<ellipse cx="0" cy="0" rx="210" ry="40" fill="#FFFFFF" stroke="#9AAAB8" stroke-width="6"/><ellipse cx="0" cy="6" rx="176" ry="26" fill="#DCE6EE"/><ellipse cx="0" cy="10" rx="16" ry="7" fill="#5E6A78"/>`;
  if (o.swirl || run > .1) s += `<g opacity="${n2(Math.max(o.swirl || 0, run) * .8)}">` + [0, 1, 2].map((i) => `<ellipse cx="0" cy="10" rx="${n2(40 + i * 34 + 6 * Math.sin(t * 6 + i))}" ry="${n2(9 + i * 6)}" fill="none" stroke="#8FCBEE" stroke-width="4" stroke-dasharray="${18 + i * 6} 14" stroke-dashoffset="${n2(-t * 120 * (i + 1))}"/>`).join("") + `</g>`;
  if (o.foam) s += [[-60, 4], [-20, 14], [30, 2], [70, 12], [-90, 10]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${12 + 6 * (i % 2)}" fill="#FFFFFF" stroke="#BFD7E6" stroke-width="3" opacity="${n2(o.foam)}"/>`).join("");
  s += tapBody513(-10, -46, 1.25, run > .05 ? 1 : 0);
  const [mx, my] = TAPMOUTH513(-10, -46, 1.25); s += tapRun513(t, mx, my + 6, 8, 28, run);
  if (o.cup) s += TF(250, -18, 1, cup513(o.cup === true ? .7 : o.cup));
  if (o.brush) s += `<g transform="translate(-230 -24) rotate(-6)">${brush513(.9, 0)}</g>`;
  return s; }
// a plastic cup of water (origin its foot's middle; 110 wide, 150 tall); w 0..1 the water
const cup513 = (w = .7) => { const top = -150, lv = -10 - 120 * clamp(w);
  return `<path d="M-55 ${top} L-44 0 H44 L55 ${top}Z" fill="#8FD3FF" opacity=".55" stroke="#2F78B8" stroke-width="6" stroke-linejoin="round"/>`
    + (w > .02 ? `<path d="M${n2(-55 + 11 * (lv - top) / -top)} ${n2(lv)} L-44 -4 H44 L${n2(55 - 11 * (lv - top) / -top)} ${n2(lv)}Z" fill="url(#e513Water)" opacity=".9"/><ellipse cx="0" cy="${n2(lv)}" rx="${n2(50 - 11 * (lv - top) / -top)}" ry="8" fill="#D6F0FF" stroke="#2F78B8" stroke-width="3"/>` : "")
    + `<ellipse cx="0" cy="${top}" rx="55" ry="10" fill="none" stroke="#2F78B8" stroke-width="6"/><path d="M-36 ${top + 24} V-20" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/>`; };
// a toothbrush (origin the handle's end; it points along +x; L long); foam 0..1 on the head
const brush513 = (k = 1, foam = 1) => `<g transform="scale(${n2(k)})"><rect x="0" y="-9" width="170" height="18" rx="9" fill="#3AA6E8" stroke="${INK513}" stroke-width="5"/><rect x="150" y="-11" width="70" height="20" rx="8" fill="#E9F4FB" stroke="${INK513}" stroke-width="5"/>`
  + [0, 1, 2, 3, 4].map((i) => `<rect x="${156 + i * 12}" y="-36" width="8" height="26" rx="3" fill="#FFFFFF" stroke="#7FB2D6" stroke-width="2"/>`).join("")
  + (foam > .02 ? `<g opacity="${n2(foam)}">${[[160, -44, 13], [180, -50, 16], [204, -44, 14], [222, -36, 10], [170, -30, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#BFD7E6" stroke-width="3"/>`).join("")}</g>` : "") + `</g>`;
// Basil's toothbrush (and a cup) in his TALKING painting's paws (sprite pixels: his right paw about (530, 492), his left about (445, 500));
// the brush rises to the right of his beard, the foam on its head; a few bubbles on his beard's right side (clear of his mouth)
const heldBrush513 = (o = {}) => (name, t) => { if (!/^basil_sit/.test(name)) return ""; const foam = o.foam === undefined ? 1 : o.foam;
  const sc = o.scrub ? 7 * Math.sin(t * 15) : 0; let s = `<g transform="translate(528 500) rotate(${n2(-62 + sc)})">${brush513(1.15, foam)}</g>`;
  if (foam > .02 && o.beard !== false) s += `<g opacity="${n2(foam)}">${[[612, 300, 11], [628, 318, 8], [600, 322, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" stroke="#BFD7E6" stroke-width="2.5"/>`).join("")}</g>`;
  if (o.cup) s += `<g transform="translate(440 560) scale(.62)">${cup513(o.cup === true ? .7 : o.cup)}</g>`;
  return s; };
// a sweet wrapper (origin its middle; 90 wide), crinkled ends
const wrapper513 = (k = 1) => `<g transform="scale(${n2(k)})"><path d="M-30 -18 H30 V18 H-30Z" fill="#FF6A9A" stroke="${INK513}" stroke-width="5"/><path d="M-30 -18 L-52 -28 L-46 0 L-54 26 L-30 18Z M30 -18 L52 -28 L46 0 L54 26 L30 18Z" fill="#FFB3CB" stroke="${INK513}" stroke-width="5" stroke-linejoin="round"/><path d="M-16 -6 H16" stroke="#fff" stroke-width="5" opacity=".7"/></g>`;
const heldWrap513 = (o = {}) => (name, t) => /^basil_sit/.test(name) && !o.gone ? `<g transform="translate(540 482) rotate(-20)">${wrapper513(1.1)}</g>` : "";

/* ================================================================ the jugs, the meter ================================================================ */
// a measuring jug (origin its foot's middle): litre marks 1..8 on the right; o.L litres (0..8); o.q a "?" ; o.lab a label under it
function jug513(t, o = {}) { const L = clamp((o.L || 0) / 8), H = 330, top = -H, lv = -14 - (H - 40) * L;
  let s = `<ellipse cx="0" cy="6" rx="140" ry="14" fill="${INK513}" opacity=".18"/><path d="M-110 ${top} L-100 0 H100 L110 ${top}Z" fill="url(#e513Jug)" opacity=".75" stroke="#4A88B8" stroke-width="7" stroke-linejoin="round"/>`;
  if (L > .005) s += `<path d="M${n2(-108 + 8 * (lv - top) / H)} ${n2(lv)} L-100 -6 H100 L${n2(108 - 8 * (lv - top) / H)} ${n2(lv)}Z" fill="url(#e513Water)" opacity=".85"/><path d="M${n2(-106 + 8 * (lv - top) / H)} ${n2(lv)} H${n2(106 - 8 * (lv - top) / H)}" stroke="#2F78B8" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 1; i <= 8; i++) { const y = -14 - (H - 40) * i / 8; s += `<path d="M66 ${n2(y)} H${i % 2 ? 86 : 100}" stroke="#2F5F88" stroke-width="4"/>` + (i % 2 ? "" : T(52, n2(y + 9), String(i), 26, "#2F5F88", { a: "end", w: 700 })); }
  s += (o.noLab ? "" : (o.labBg ? `<rect x="-22" y="${-H - 44}" width="124" height="42" rx="21" fill="#FFFFFF" opacity=".94" stroke="#2F5F88" stroke-width="3"/>` : "") + T(40, -H - 14, "LITRES", 24, "#2F5F88", { w: 700 })) + `<path d="M110 ${top + 30} q50 0 50 60 q0 60 -54 70" fill="none" stroke="#4A88B8" stroke-width="12"/><path d="M-110 ${top} l-26 -18" stroke="#4A88B8" stroke-width="8" stroke-linecap="round"/>`
    + `<path d="M-80 ${top + 30} V-40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".65"/>`;
  if (o.q) s += TF(-6, -170, o.q, `<g transform="rotate(${n2(5 * Math.sin(t * 1.7))})"><circle r="56" fill="#FFD34D" stroke="${INK513}" stroke-width="7"/>${T(0, 30, "?", 84, INK513)}</g>`);
  return s; }
// a water meter (origin its middle; r 150): the dial, LITRES, a counter, the needle spinning with the flow (o.spin rev/s), o.L the litres shown
function meter513(t, o = {}) { const r = o.r || 150, a = (o.spin || 0) * t * 360, Ls = (o.L === undefined ? 0 : o.L).toFixed(1);
  return `<g filter="url(#dropS)"><circle r="${r + 22}" fill="#3E4A5A"/></g><circle r="${r}" fill="#FFFDF6" stroke="#2B3442" stroke-width="8"/>`
    + [...Array(12)].map((_, i) => { const q = i * Math.PI / 6; return `<path d="M${n2(Math.cos(q) * r * .78)} ${n2(Math.sin(q) * r * .78)} L${n2(Math.cos(q) * r * .9)} ${n2(Math.sin(q) * r * .9)}" stroke="#2B3442" stroke-width="5"/>`; }).join("")
    + T(0, -r * .38, "LITRES", r * .2, "#2F5F88") + `<rect x="${-r * .5}" y="${r * .1}" width="${r}" height="${r * .34}" rx="10" fill="#1E2632"/>` + T(0, r * .36, Ls, r * .27, "#FFE06A", { read: 1 })
    + `<g transform="rotate(${n2(a)})"><path d="M0 ${n2(r * .12)} L${n2(-r * .06)} 0 L0 ${n2(-r * .72)} L${n2(r * .06)} 0Z" fill="#E0302A" stroke="#7A1410" stroke-width="3"/></g><circle r="${n2(r * .09)}" fill="#2B3442"/>`; }

/* ================================================================ living things need water ================================================================ */
// a pupil (a pictogram in school uniform, origin the chest's bottom middle; 220 wide): drinking from a water bottle (bottle tipped to the mouth)
/* quality pass (teacher's pour rule): the water in the tipped bottle lies at its LOW end, the neck at the mouth */
const kid513 = (t) => `<path d="M-110 0 Q-110 -120 0 -130 Q110 -120 110 0Z" fill="#FFFFFF" stroke="${INK513}" stroke-width="6"/><path d="M-20 -128 L0 -96 L20 -128" fill="#2F78B8" stroke="${INK513}" stroke-width="4"/>`
  + `<circle cx="0" cy="-200" r="72" fill="#F2C9A0" stroke="${INK513}" stroke-width="6"/><path d="M-72 -206 Q-70 -282 0 -280 Q70 -282 72 -206 Q50 -246 0 -246 Q-50 -246 -72 -206Z" fill="#2B2147"/>`
  + `<circle cx="-26" cy="-204" r="7" fill="${INK513}"/><path d="M14 -212 q10 -6 18 0" stroke="${INK513}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-44" cy="-180" r="10" fill="#FF9AA8" opacity=".6"/>`
  + `<circle cx="-4" cy="-172" r="7" fill="#8A3A3A"/><g transform="translate(112 -262) rotate(${n2(-127 + 3 * Math.sin(t * 2))})"><rect x="-26" y="-130" width="52" height="130" rx="16" fill="#BFE4FA" stroke="#2F78B8" stroke-width="6"/><rect x="-20" y="-124" width="40" height="64" rx="8" fill="#5AB0E8" opacity=".8"/><rect x="-18" y="-150" width="36" height="24" rx="6" fill="#3AA6E8" stroke="#2F78B8" stroke-width="5"/></g>`
  + `<path d="M70 -60 Q140 -130 76 -214" fill="none" stroke="#F2C9A0" stroke-width="26" stroke-linecap="round"/><path d="M70 -60 Q140 -130 76 -214" fill="none" stroke="${INK513}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`;
// a cat lapping from a bowl (origin the bowl's foot middle; faces left): crouched, head down to the water, the tail curling (no big face)
const cat513 = (t) => { const lap = Math.sin(t * 7) > .3 ? 1 : 0;
  return `<ellipse cx="60" cy="6" rx="230" ry="16" fill="${INK513}" opacity=".16"/><path d="M-110 -50 Q-104 0 -60 0 H60 Q104 0 110 -50Z" fill="#3A86FF" stroke="${INK513}" stroke-width="6"/><ellipse cx="0" cy="-50" rx="110" ry="16" fill="#9FD8F6" stroke="${INK513}" stroke-width="5"/>`
    + `<path d="M300 -10 Q330 -120 380 -150 Q400 -160 396 -140 Q350 -110 330 -10" fill="#B9B4AE" stroke="${INK513}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M70 -6 Q60 -130 190 -140 Q300 -140 320 -60 Q330 0 280 0 H90Z" fill="#D9D4CE" stroke="${INK513}" stroke-width="6"/><path d="M150 -130 Q200 -110 250 -132" stroke="#B9B4AE" stroke-width="12" fill="none" stroke-linecap="round"/>`
    + `<path d="M120 -10 V-40 M250 -10 V-40" stroke="${INK513}" stroke-width="5" stroke-linecap="round" opacity=".5"/>`
    + `<g transform="translate(60 -92) rotate(28)"><ellipse cx="0" cy="0" rx="62" ry="50" fill="#D9D4CE" stroke="${INK513}" stroke-width="6"/><path d="M-30 -40 L-46 -88 L-6 -50Z M24 -46 L34 -94 L52 -36Z" fill="#D9D4CE" stroke="${INK513}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-30 -10 q8 -6 16 0 M10 -12 q8 -6 16 0" stroke="${INK513}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="-4" cy="18" rx="9" ry="6" fill="#E8909A"/></g>`
    + (lap ? `<path d="M30 -46 q6 10 0 16" stroke="#E8909A" stroke-width="9" stroke-linecap="round" fill="none"/>` : "") + [0, 1].map((i) => `<ellipse cx="${n2(-20 + i * 50)}" cy="-50" rx="${n2(14 + 10 * ((t * 1.5 + i * .5) % 1))}" ry="${n2(3 + 2 * ((t * 1.5 + i * .5) % 1))}" fill="none" stroke="#fff" stroke-width="3" opacity="${n2(1 - ((t * 1.5 + i * .5) % 1))}"/>`).join(""); };
// an orange fish (origin its middle; faces left; 200 long), its tail swishing
const fish513 = (t, k = 1, ph = 0) => { const sw = 10 * Math.sin(t * 5 + ph); return `<g transform="scale(${n2(k)})"><path d="M60 0 L${n2(110)} ${n2(-40 + sw)} L${n2(104)} ${n2(40 + sw)}Z" fill="#FF9838" stroke="${INK513}" stroke-width="6" stroke-linejoin="round"/>`
  + `<ellipse cx="0" cy="0" rx="90" ry="48" fill="#FFB45C" stroke="${INK513}" stroke-width="6"/><path d="M-10 -46 Q20 -80 50 -40" fill="#FF9838" stroke="${INK513}" stroke-width="5"/><path d="M10 -30 Q-4 0 10 30" stroke="#E36A12" stroke-width="5" fill="none"/>`
  + `<circle cx="-52" cy="-10" r="10" fill="#fff" stroke="${INK513}" stroke-width="4"/><circle cx="-54" cy="-10" r="5" fill="${INK513}"/></g>`; };
// quality pass (12 Dec, audit K4): a swimming fish that always faces the way it moves. x = x0 + amp sin(w t + ph); it turns (a quick squash
// through side-on) when it changes direction; amp 0: it hangs still, facing left
const fishGo513 = (t, x0, y, k, amp, w, ph = 0, fph = 0) => { const x = x0 + amp * Math.sin(w * t + ph), v = amp * w * Math.cos(w * t + ph), m = Math.abs(amp * w);
  const sx = m < 1e-6 ? 1 : (v > 0 ? -1 : 1) * Math.max(.12, clamp(Math.abs(v) / (.3 * m))); return `<g transform="translate(${n2(x)} ${n2(y + 4 * Math.sin(t * 1.3 + ph))}) scale(${n2(sx * k)} ${n2(k)})">${fish513(t, 1, fph)}</g>`; };
// a potted plant on the bench (origin the pot's foot middle; about 420 tall): o.droop 0..1 (no water: the stem bends over, the leaves hang down,
// still green, a little paler; the soil dry and cracked), o.wet: the soil dark and damp
function potPlant513(t, o = {}) { const d = clamp(o.droop || 0), sw = 3 * Math.sin(t * 1.6 + (o.ph || 0)) * (1 - d);
  const g1 = d > .5 ? "#9CCB5A" : "#4FB548", g2 = d > .5 ? "#6E9E3A" : "#2E8A3A";
  let s = `<ellipse cx="0" cy="6" rx="130" ry="14" fill="${INK513}" opacity=".18"/><path d="M-110 -160 L-84 0 H84 L110 -160Z" fill="url(#gPot)" stroke="#8A3E1E" stroke-width="6" stroke-linejoin="round"/><rect x="-124" y="-182" width="248" height="34" rx="10" fill="#D9774A" stroke="#8A3E1E" stroke-width="6"/>`
    + `<ellipse cx="0" cy="-180" rx="112" ry="16" fill="${o.wet ? "#4A3020" : "#9A7A5A"}"/>` + (o.wet ? "" : `<path d="M-60 -182 l20 6 l-8 8 M30 -184 l16 8 l12 -4" stroke="#6E5236" stroke-width="3" fill="none"/>`);
  // the stem: straight up (healthy) or bending over (droop)
  const tipX = 150 * d + sw, tipY = -180 - lerp(260, 150, d), cx = 10 + 30 * d, cy = -180 - lerp(150, 170, d);
  s += `<path d="M0 -180 Q${n2(cx)} ${n2(cy)} ${n2(tipX)} ${n2(tipY)}" stroke="${g2}" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  const leaf = (u, side, sz) => { const x = lerp(0, tipX, u * u) + (1 - u) * cx * u * 2, y = lerp(-180, tipY, u), ang = side * lerp(-38, -100, d * .9) + (side < 0 ? 180 : 0) + d * 70 * (side > 0 ? 1 : -1) * .3;
    return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(side > 0 ? lerp(-30, 60, d) : lerp(210, 120, d))})"><path d="M0 0 Q${n2(sz * .5)} ${n2(-sz * .32)} ${n2(sz)} 0 Q${n2(sz * .5)} ${n2(sz * .32)} 0 0Z" fill="${g1}" stroke="${g2}" stroke-width="5"/><path d="M4 0 H${n2(sz * .85)}" stroke="${g2}" stroke-width="3"/></g>`; };
  [[.35, 1, 90], [.35, -1, 90], [.62, 1, 80], [.62, -1, 80], [.88, 1, 64], [.88, -1, 64]].forEach(([u, sd, sz]) => { s += leaf(u, sd, sz); });
  return s; }

/* ================================================================ the ride ================================================================ */
// a reservoir under a blue sky (screen units): far HDB blocks, green banks with trees, the wide water; o.rain 0..1, o.calm: little waves
function reservoir513(t, o = {}) { let s = `<rect width="1920" height="560" fill="url(#e512Sky)"/>` + (o.rain ? `<rect width="1920" height="560" fill="#7F93AA" opacity="${n2(.55 * o.rain)}"/>` : sunDisc512(260, 160, 70));
  [[1180, 300, 110, 190, "#F2E2C8"], [1320, 270, 100, 220, "#E8D6F0"], [1470, 320, 120, 170, "#DDEBC8"], [1620, 290, 96, 200, "#F2E2C8"]].forEach(([x, y, w, h, c]) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#9A8A7A" stroke-width="4"/>` + [...Array(5)].map((_, r) => `<path d="M${x + 10} ${y + 22 + r * 32} H${x + w - 10}" stroke="#8FB9D8" stroke-width="10" stroke-dasharray="14 8"/>`).join(""); });
  s += `<path d="M0 520 Q300 470 620 500 Q980 450 1320 490 Q1640 450 1920 480 V600 H0Z" fill="#4FA545" stroke="#2F6E2A" stroke-width="6"/>`
    + [[160, 470], [380, 455], [760, 452], [1080, 446], [1760, 440]].map(([x, y], i) => `<path d="M${x} ${y + 40} V${y}" stroke="#7A5230" stroke-width="12"/><circle cx="${x}" cy="${y - 20}" r="${40 + 8 * (i % 2)}" fill="#3E9A3A" stroke="#2A6E28" stroke-width="5"/>`).join("")
    + `<rect y="560" width="1920" height="520" fill="url(#e513Res)"/><path d="M0 562 Q480 548 960 562 T1920 562" stroke="#9FD6F5" stroke-width="8" fill="none"/>`
    + [...Array(8)].map((_, i) => `<path d="M${n2(((t * 26 + i * 260) % 2200) - 140)} ${640 + i * 52} q40 -10 80 0 t80 0" stroke="#D6F0FF" stroke-width="5" fill="none" opacity=".55"/>`).join("");
  if (o.rain) { for (let i = 0; i < 46; i++) { const x = h513(i, 11) * 1960 - 20, p = (t * (1.2 + .5 * h513(i, 12)) + h513(i, 13)) % 1, y = p * 640; s += `<path d="M${n2(x)} ${n2(y)} l-8 32" stroke="#E6F4FF" stroke-width="5" stroke-linecap="round" opacity="${n2(.8 * o.rain)}"/>`; }
    for (let i = 0; i < 10; i++) { const p = (t * .9 + h513(i, 14)) % 1; s += `<ellipse cx="${n2(100 + h513(i, 15) * 1720)}" cy="${n2(620 + h513(i, 16) * 400)}" rx="${n2(10 + 50 * p)}" ry="${n2(3 + 12 * p)}" fill="none" stroke="#D6F0FF" stroke-width="3" opacity="${n2(o.rain * (1 - p))}"/>`; } }
  return s; }
// the waterworks (screen units): a pale building, three big round tanks of clean water (bubbles rising), pipes leaving to the right
function works513(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#CFEAF7"/><rect y="760" width="1920" height="320" fill="#9DB3C4"/><path d="M0 760 H1920" stroke="#6E8496" stroke-width="6"/>`
    + `<rect x="120" y="330" width="460" height="430" fill="#F2EEE6" stroke="#8E9AA8" stroke-width="6"/><path d="M100 330 L350 230 L600 330Z" fill="#C9623A" stroke="#8A3E1E" stroke-width="6"/>`
    + [0, 1, 2].map((i) => `<rect x="${170 + i * 130}" y="420" width="90" height="110" rx="8" fill="#8FCBEE" stroke="#5E7E98" stroke-width="5"/>`).join("") + `<rect x="300" y="620" width="100" height="140" fill="#8E9AA8"/>`;
  // quality pass (12 Dec, audit: "three identical clear tanks, no cleaning step, static pipes, no pipe from the reservoir"): the water comes in
  // from the reservoir (the pipe at the left), settles murky in tank 1, runs down through sand and gravel in tank 2 (the filter), and leaves
  // clear from tank 3; the water flows along every pipe (moving dashes)
  [[740, 560], [1090, 560], [1440, 560]].forEach(([x, y], i) => { s += `<rect x="${x - 150}" y="${y - 160}" width="300" height="360" rx="20" fill="#DCE6EE" stroke="#5E7E98" stroke-width="7"/><rect x="${x - 134}" y="${y - 120}" width="268" height="304" rx="12" fill="url(#${i === 0 ? "e513Murky" : "e513Clear"})"/>`
    + (i === 0 ? [...Array(14)].map((_, j) => `<circle cx="${n2(x - 120 + h513(j, 24) * 240)}" cy="${n2(y - 100 + ((h513(j, 25) * 280 + t * 14) % 280))}" r="${n2(4 + 4 * h513(j, 26))}" fill="#6E5A3A" opacity=".5"/>`).join("") + `<rect x="${x - 134}" y="${y + 150}" width="268" height="34" rx="10" fill="#7A6242" opacity=".7"/>` : "")
    + (i === 1 ? `<rect x="${x - 134}" y="${y + 40}" width="268" height="72" fill="#E8D49A"/>` + [...Array(18)].map((_, j) => `<circle cx="${n2(x - 124 + (j % 9) * 31)}" cy="${n2(y + 54 + Math.floor(j / 9) * 26)}" r="5" fill="#C9AE6A"/>`).join("")
        + `<rect x="${x - 134}" y="${y + 112}" width="268" height="72" rx="10" fill="#9A9488"/>` + [...Array(12)].map((_, j) => `<ellipse cx="${n2(x - 118 + (j % 6) * 47)}" cy="${n2(y + 132 + Math.floor(j / 6) * 32)}" rx="20" ry="13" fill="#B7B1A4" stroke="#7E786C" stroke-width="3"/>`).join("")
        + [...Array(6)].map((_, j) => { const p = (t * .8 + j / 6) % 1; return `<path d="M${n2(x - 100 + j * 40)} ${n2(y + 40 + p * 140)} v14" stroke="#5AB0E8" stroke-width="6" stroke-linecap="round" opacity="${n2(.9 * (1 - p))}"/>`; }).join("") : "")
    + `<path d="M${x - 134} ${y - 120} q67 -12 134 0 t134 0" stroke="#D6F0FF" stroke-width="5" fill="none"/>`
    + (i === 2 ? [...Array(6)].map((_, j) => { const p = (t * .6 + h513(j + i * 9, 21)) % 1; return `<circle cx="${n2(x - 110 + h513(j + i * 9, 22) * 220)}" cy="${n2(y + 170 - p * 280)}" r="${n2(6 + 5 * h513(j, 23))}" fill="none" stroke="#E6F6FF" stroke-width="3" opacity="${n2(1 - p)}"/>`; }).join("") : ""); });
  // the HDB homes at the right (the pipe runs into them), clear of the shelf corner (top right)
  s += `<rect x="1720" y="520" width="170" height="240" fill="#F2E2C8" stroke="#9A8A7A" stroke-width="5"/>` + [...Array(3)].map((_, r) => `<path d="M1734 ${556 + r * 64} H1876" stroke="#8FB9D8" stroke-width="12" stroke-dasharray="16 10"/>`).join("")
    + `<path d="M-20 690 H120 M580 690 H590 M890 680 H940 M1240 680 H1290 M1590 680 H1720" stroke="#2F78B8" stroke-width="40"/><path d="M-20 690 H120 M580 690 H590 M890 680 H940 M1240 680 H1290 M1590 680 H1720" stroke="#5FA8E0" stroke-width="22"/>`
    + `<path d="M-20 690 H120 M580 690 H590 M890 680 H940 M1240 680 H1290 M1590 680 H1720" stroke="#E6F6FF" stroke-width="8" stroke-dasharray="14 22" stroke-dashoffset="${n2(-t * 90)}" stroke-linecap="round" opacity=".9"/>`;
  return s; }
// the tap seen from a drop's size (screen units): the huge spout top left, the stream pouring down into the basin, the plughole, a toothbrush
// lying on the basin's edge
function tapGiant513(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#D7F0EE"/>`;
  for (let x = 0; x < 1920; x += 200) s += `<path d="M${x} 0 V420" stroke="#A9D3CF" stroke-width="5"/>`; s += `<path d="M0 200 H1920 M0 400 H1920" stroke="#A9D3CF" stroke-width="5"/>`;
  s += `<path d="M-40 420 H1960 V1080 H-40Z" fill="#FFFFFF"/><path d="M-40 430 Q960 1240 1960 430" fill="#DCE6EE" stroke="#9AAAB8" stroke-width="10"/><ellipse cx="960" cy="930" rx="120" ry="40" fill="#5E6A78"/><ellipse cx="960" cy="922" rx="80" ry="22" fill="#2B3442"/>`
    + [0, 1, 2].map((i) => `<ellipse cx="960" cy="930" rx="${n2(160 + i * 90 + 12 * Math.sin(t * 6 + i))}" ry="${n2(48 + i * 24)}" fill="none" stroke="#8FCBEE" stroke-width="7" stroke-dasharray="${40 + i * 10} 26" stroke-dashoffset="${n2(-t * 300 * (i + 1))}" opacity=".85"/>`).join("")
    + `<path d="M-60 120 H700 Q840 120 840 240 V300" fill="none" stroke="#5E6A78" stroke-width="170" stroke-linecap="round"/><path d="M-60 120 H700 Q840 120 840 240 V300" fill="none" stroke="url(#e513Chrome)" stroke-width="140" stroke-linecap="round"/>`
    + tapRun513(t, 840, 360, 900, 120, 1, { splash: 1 })
    + `<g transform="translate(1260 520) rotate(-4)">${brush513(2.6, .6)}</g>`;
  return s; }
// inside the drain pipe under the sink (screen units): a grey pipe bending down and away, the water swirling down it
function drainIn513(t) { let s = `<rect width="1920" height="1080" fill="#2E3440"/>`;
  s += `<path d="M300 -60 V420 Q300 760 760 820 H2000" fill="none" stroke="url(#e513Grey)" stroke-width="520"/><path d="M300 -60 V420 Q300 760 760 820 H2000" fill="none" stroke="#1E232C" stroke-width="16" stroke-dasharray="1 0" opacity=".0"/>`;
  for (let i = 0; i < 12; i++) { const p = (t * 1.2 + h513(i, 41)) % 1, u = p; const [x, y] = u < .5 ? [300 + (h513(i, 42) - .5) * 280, -60 + u * 2 * 600] : [300 + (u - .5) * 2 * 1500, 600 + (u - .5) * 2 * 200 + (h513(i, 42) - .5) * 260];
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(10 + 10 * h513(i, 43))}" fill="#8FCBEE" opacity=".7"/>`; }
  return s + `<rect width="1920" height="1080" fill="url(#e513Grey)" opacity="0"/>`; }

/* ================================================================ the ponds ================================================================ */
// a pond cut away (origin the panel's top left; w x h): the sky strip, the surface at sy, sun rays from the top left; o.litter 0..1 (bottles
// and bags floating; the rays stop at them), o.lit the plants' state 0 pale .. 1 green; the water a little murky with litter
function pond513(t, o = {}) { const w = o.w || 880, h = o.h || 760, sy = o.sy || 250, lit = o.litter || 0, g = o.green === undefined ? (lit > .5 ? 0 : 1) : o.green, id = e18id("pd513");
  let s = `<rect width="${w}" height="${sy}" fill="url(#e512Sky)"/>` + sunDisc512(110, 90, 48)
    + `<path d="M0 ${sy - 40} Q${w * .3} ${sy - 70} ${w * .6} ${sy - 48} T${w} ${sy - 52} V${sy} H0Z" fill="#6DBA5A"/>`
    + `<rect y="${sy}" width="${w}" height="${h - sy}" fill="url(#${lit > .5 ? "e513Murky" : "e513Clear"})"/>`
    + `<path d="M0 ${h - 70} Q${w * .25} ${h - 100} ${w * .5} ${h - 80} T${w} ${h - 90} V${h} H0Z" fill="url(#e513Soil)"/>`;
  // the water plants on the bottom (pale: yellow-green, short, bent; green: tall, upright)
  const pc = g > .5 ? "#3FA845" : "#C8C98A", ps = g > .5 ? "#1F7A3A" : "#9A9A5A";
  for (let i = 0; i < 8; i++) { const x = 60 + i * (w - 120) / 7, H = (g > .5 ? 260 : 150) * (.8 + .3 * h513(i, 51)), b = (g > .5 ? 10 : 34) * Math.sin(t * 1.2 + i), y0 = h - 80;
    s += `<path d="M${n2(x)} ${y0} Q${n2(x + b)} ${n2(y0 - H * .5)} ${n2(x + b * 1.6 + (g > .5 ? 0 : 30))} ${n2(y0 - H)}" stroke="${ps}" stroke-width="8" fill="none" stroke-linecap="round"/>`
      + [.35, .6, .85].map((u, j) => `<ellipse cx="${n2(x + b * u * 1.4 + (j % 2 ? 18 : -18))}" cy="${n2(y0 - H * u)}" rx="${n2(g > .5 ? 26 : 18)}" ry="${n2(g > .5 ? 11 : 7)}" fill="${pc}" stroke="${ps}" stroke-width="3" transform="rotate(${j % 2 ? -25 : 25} ${n2(x + b * u * 1.4 + (j % 2 ? 18 : -18))} ${n2(y0 - H * u)})"/>`).join(""); }
  // the sun's rays into the water; with litter they stop at the floating things (o.rays 0..1)
  // quality pass (12 Dec, audit: "most rays still reach the pond floor"): with litter the floating bottles and bags cover most of the surface
  // (one about every 135 px, each drifting in from the left as it lands), every ray under a floating thing stops at it, and the water below
  // darkens with the litter; long rays reach the floor only in clear water
  const ra = o.rays === undefined ? 1 : o.rays, nL = Math.max(5, Math.round(w / 135)), LIT = [...Array(nL)].map((_, i) => [(i + .5) / nL + (h513(i, 71) - .5) * .25 / nL, i % 2 ? "bag" : "bottle"]);
  const litA = (i) => clamp(lit * 1.6 - i * .6 / nL), litX = (i) => LIT[i][0] * w + 8 * Math.sin(t * 1.1 + i) - 60 * (1 - ss(0, 1, litA(i)));
  if (lit > .02) s += `<rect y="${sy}" width="${w}" height="${h - sy}" fill="#0E2A22" opacity="${n2(.34 * clamp(lit))}"/>`;
  if (ra > .02) for (let i = 0; i < 7; i++) { const x = (.12 + i * .13) * w, hit = LIT.findIndex((_, j) => litA(j) > .5 && Math.abs(litX(j) - x - 12) < 78), blocked = hit >= 0, y1 = blocked ? sy + 4 : h - 120;
    s += `<path d="M${n2(x - 60)} ${n2(sy - 90)} L${n2(x + 40 * (y1 - sy + 90) / 300)} ${n2(y1)}" stroke="#FFE45A" stroke-width="14" stroke-linecap="round" opacity="${n2(.55 * ra)}"/>`
      + (blocked ? `<circle cx="${n2(x + 40 * 94 / 300)}" cy="${sy + 2}" r="9" fill="#FFE45A" opacity="${n2(.8 * ra)}"/>` : ""); }
  // the surface line, little waves
  s += `<path d="M0 ${sy} Q${w / 4} ${sy - 6} ${w / 2} ${sy} T${w} ${sy}" stroke="#D6F0FF" stroke-width="6" fill="none"/>`;
  if (lit > .02) LIT.forEach(([u, kind], i) => { const x = litX(i), y = sy + 3 * Math.sin(t * 1.7 + i), a = litA(i);
    if (a <= .02) return; s += OP(a, kind === "bottle" ? `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${-8 + 16 * (i % 2)})"><rect x="-56" y="-18" width="98" height="36" rx="16" fill="#CFEFFF" stroke="#4A88B8" stroke-width="5" opacity=".95"/><rect x="40" y="-10" width="24" height="20" rx="5" fill="#3AA6E8" stroke="#2F78B8" stroke-width="4"/><path d="M-34 -6 H20" stroke="#fff" stroke-width="5" opacity=".8"/></g>`
      : `<g transform="translate(${n2(x)} ${n2(y)})"><path d="M-64 -6 Q-40 -26 0 -14 Q40 -30 66 -6 Q40 16 0 10 Q-40 18 -64 -6Z" fill="#FFFFFF" fill-opacity=".85" stroke="#9AAAB8" stroke-width="4"/><path d="M-30 -2 Q0 8 30 -2" stroke="#C9D2DC" stroke-width="3" fill="none"/></g>`); });
  if (o.fish && lit < .5) s += fishGo513(t, w * .62, sy + 230, .45, 60, .6, 0, 1);
  return s; }
// a roadside drain grating (origin its middle; 520 wide, 200 deep, seen from a little above) with the generic KEEP LITTER OUT stencil on the
// kerb; o.flow 0..1 rainwater running into it; o.litter: a plastic bottle by it
function drain513(t, o = {}) { let s = `<rect x="-420" y="-180" width="840" height="120" fill="#B9B4AE" stroke="#7E7A74" stroke-width="5"/>` + T(0, -104, "KEEP LITTER OUT", 44, "#FFFFFF", { ls: 4, x: `stroke="#5E5A54" stroke-width="3" paint-order="stroke"` })
    + `<rect x="-420" y="-60" width="840" height="260" fill="#6E6A64"/><rect x="-260" y="-20" width="520" height="190" rx="12" fill="#2B2E34" stroke="#4A4E56" stroke-width="8"/>`
    + [...Array(9)].map((_, i) => `<rect x="${-236 + i * 54}" y="0" width="20" height="150" rx="6" fill="#8E949C"/>`).join("");
  const f = clamp(o.flow || 0); if (f > .02) for (let i = 0; i < 10; i++) { const p = (t * 1.3 + h513(i, 61)) % 1, x = -400 + p * 360 + 40 * h513(i, 62); s += `<path d="M${n2(x)} ${n2(-40 + 20 * h513(i, 63))} q20 -6 40 0" stroke="#9FD6F5" stroke-width="6" fill="none" opacity="${n2(f * (1 - p * .6))}"/>`; }
  if (o.litter) s += `<g transform="translate(-330 -6) rotate(-14)"><rect x="-56" y="-18" width="98" height="36" rx="16" fill="#CFEFFF" stroke="#4A88B8" stroke-width="5"/><rect x="40" y="-10" width="24" height="20" rx="5" fill="#3AA6E8" stroke="#2F78B8" stroke-width="4"/></g>`;
  return s; }

/* ================================================================ the habit cards ================================================================ */
// each card's picture (origin its middle; about 360 x 300)
function habit513(t, n) { if (n === 1) { const sec = Math.max(0, 300 - Math.floor((t * 6) % 300)); return `<g transform="translate(-60 -40)"><path d="M-120 -120 H-20 Q20 -120 20 -80 V-60" stroke="#8E9AA8" stroke-width="18" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="-50" rx="56" ry="18" fill="url(#e513Chrome)" stroke="#5E6A78" stroke-width="5"/>`
      + [...Array(7)].map((_, i) => { const p = (t * 2 + i / 7) % 1; return `<path d="M${-20 + i * 13} ${n2(-34 + p * 140)} v20" stroke="#5AB0E8" stroke-width="6" stroke-linecap="round" opacity="${n2(1 - p)}"/>`; }).join("") + `</g>`
      + `<g transform="translate(110 20)"><rect x="-90" y="-60" width="180" height="120" rx="20" fill="#2B3442" stroke="${INK513}" stroke-width="6"/><rect x="-74" y="-44" width="148" height="88" rx="10" fill="#1E2632"/>${T(0, 22, `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`, 56, "#FFE06A", { read: 1 })}</g>`; }   /* the timer counts down (it showed a fixed 5:00) */
  if (n === 2) { const p = .5 + .5 * Math.sin(t * 4); return `<rect x="-150" y="-110" width="300" height="220" rx="30" fill="#FFFFFF" stroke="#9AAAB8" stroke-width="7"/><circle cx="-56" cy="0" r="60" fill="#DCE6EE" stroke="#5E6A78" stroke-width="6"/><circle cx="64" cy="0" r="76" fill="#DCE6EE" stroke="#5E6A78" stroke-width="6"/>`
      + `<circle cx="-56" cy="0" r="${n2(66 + 6 * p)}" fill="none" stroke="#FFC83A" stroke-width="10"/>` + T(-56, 14, "½", 52, "#2F5F88") + T(64, 18, "FULL", 32, "#5E6A78") ; }
  return `<g transform="translate(-80 40)"><rect x="-90" y="-180" width="180" height="210" rx="24" fill="#2F78B8" stroke="${INK513}" stroke-width="6"/><path d="M-90 -120 H90 M-90 -40 H90" stroke="#1E4F80" stroke-width="10"/><ellipse cx="0" cy="-180" rx="90" ry="20" fill="#5FA8E0" stroke="${INK513}" stroke-width="5"/>`
    + `<path d="M-60 -250 Q0 -280 60 -250" stroke="#8FCBEE" stroke-width="6" fill="none" stroke-dasharray="10 10"/>` + [0, 1, 2].map((i) => { const p = (t * 1.2 + i / 3) % 1; return `<path d="M${-40 + i * 40} ${n2(-290 + p * 90)} l-4 16" stroke="#5AB0E8" stroke-width="5" stroke-linecap="round" opacity="${n2(1 - p)}"/>`; }).join("")
    + `<rect x="84" y="-40" width="44" height="18" rx="6" fill="#8E9AA8" stroke="${INK513}" stroke-width="4"/>` + [0, 1, 2].map((i) => { const p = (t * 2 + i / 3) % 1; return `<circle cx="${n2(124 + 8 * p)}" cy="${n2(-22 + p * 50)}" r="6" fill="#5AB0E8" opacity="${n2(1 - p)}"/>`; }).join("") + `</g>`
    + TF(140, 60, .42, potPlant513(t, { wet: 1 })); }

/* ================================================================ the cards ================================================================ */
// the three card pictures (inside the card's 440 x 320 window, origin its middle): two measuring jugs; 0: a running tap and a "?"
function cardPic513(t, n) { const bgc = ["#FFF0D8", "#E6F1FB", "#E6F1FB", "#E6F1FB"][n];
  let s = `<rect x="-230" y="-230" width="460" height="460" fill="${bgc}"/>`;
  if (n === 0) { s += TF(-10, 160, .62, sink513(t, { run: 1 })) + TF(150, -20, 1, `<g transform="rotate(${n2(5 * Math.sin(t * 1.7))})"><circle r="52" fill="#FFD34D" stroke="${INK513}" stroke-width="7"/>${T(0, 28, "?", 80, INK513)}</g>`); return s; }
  // the running tap's jug (left, a small running tap over it) | the turned-off tap's jug (right, the tap off)
  const [a, b] = n === 1 ? [8, 2] : n === 2 ? [5, 5] : [5.6, 5];
  // quality pass (12 Dec, audit K6: the jugs were cut at the top, the tap icons tiny and on the LITRES labels): each jug whole (.46; its tiny
  // LITRES heading left off at this size), a tap (.6, its spout to the left, clear of the number badge) over each jug, the running one
  // pouring down into its jug
  const lvY = (L) => 150 + .46 * (-14 - 290 * L / 8);
  s += TF(-105, 150, .46, jug513(t, { L: a, noLab: 1 })) + TF(105, 150, .46, jug513(t, { L: b, noLab: 1 }));
  s += TF(-35, -150, -.6, tapBody513(0, 130, 1, 1) + tapRun513(t, 72, 38, (lvY(a) + 150) / .6, 22, 1, { splash: 1 }), 0, .6) + TF(175, -150, -.6, tapBody513(0, 130, 1, 0), 0, .6);
  return s; }
const RUNTAG513 = (x, y, run) => TF(x, y, 1, tpill(0, 0, run ? "TAP RUNNING" : "TAP OFF", 26, run ? "#2F78B8" : "#5E6A78", "#fff", { w: 700 }));

/* ================================================================ Pip's MY NOTES easel ================================================================ */
const NTS513 = 44, NX513 = -650;
function easelP513(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK513, z = NTS513) => `<text x="${n2(x)}" y="${y}" font-family="${FAM513}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 66 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (correct): two rows
  s += band(0, -826, 150) + num(1, -776) + row(NX513, -760, "All living things need water to carry") + row(NX513, -702, "out life processes.");
  // line 2 (the mistake): two rows; "so we do" (row 1) and "not need to save water." (row 2) struck through; the green rewrite under it
  const y2 = -654, p0 = "The water cycle never stops, ", w0 = "so we do", w1 = "not need to save water.", X = (str) => NX513 + tw(str, NTS513, 700, FAM513), xa = X(p0), xb = X(p0 + w0), xc = NX513 + tw(w1, NTS513, 700, FAM513);
  s += `<path d="M-720 ${y2 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 6, 150 + g) + num(2, y2 + 42)
    + row(NX513, y2 + 58, p0) + row(xa, y2 + 58, w0, st > .5 ? "#8E86A8" : INK513) + row(NX513, y2 + 116, w1, st > .5 ? "#8E86A8" : INK513);
  if (st > .02) { const u1 = clamp(st * 2), u2 = clamp(st * 2 - 1);
    s += `<path d="M${n2(xa - 6)} ${y2 + 43} H${n2(xa - 6 + (xb - xa + 12) * u1)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
      + (u2 > 0 ? `<path d="M${n2(NX513 - 6)} ${y2 + 101} H${n2(NX513 - 6 + (xc - NX513 + 12) * u2)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "Clean water is limited, so we need to conserve water.", fz = 38, w = tw(f1, fz, 700, FAM513), cid = e18id("pfx513");
    s += `<clipPath id="${cid}"><rect x="${NX513 - 40}" y="${y2 + 130}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="66"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX513 + 4} ${y2 + 146} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX513 + 40}" y="${y2 + 178}" font-family="${FAM513}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // line 3 (correct): two rows
  const y3 = y2 + 164 + g;
  s += `<path d="M-720 ${y3 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 6, 150) + num(3, y3 + 42) + row(NX513, y3 + 58, "Human activities such as littering can") + row(NX513, y3 + 116, "pollute our water bodies.");
  // the doodles (right column): 1 a small plant beside a fish; 2 a small loop of curved arrows (after the fix: a tap with one drop); 3 a bottle
  // going into a bin
  const bx = 610, sw = clamp((fx - .3) / .5);
  s += TF(bx - 40, -700, .3, potPlant513(t, { wet: 1 })) + TF(bx + 64, -740, .32, fish513(t, 1));
  s += OP(1 - sw, `<g transform="translate(${bx} ${y2 + 70})"><path d="M-60 20 A60 46 0 1 1 50 36" fill="none" stroke="#2F6FA8" stroke-width="9" stroke-linecap="round"/><path d="M36 20 L52 42 L70 22" fill="none" stroke="#2F6FA8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></g>`)
    + OP(sw, `<g transform="translate(${bx} ${y2 + 70})"><path d="M-70 -30 H10 Q30 -30 30 -10 V10" stroke="#8E9AA8" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="-80" y="-50" width="30" height="40" rx="8" fill="#5E6A78"/>${drop510(30, 40, 16)}</g>`);
  s += TF(bx + 30, y3 + 132, .42, bin02()) + `<g transform="translate(${bx - 60} ${y3 + 40}) rotate(30)"><rect x="-34" y="-12" width="60" height="24" rx="10" fill="#CFEFFF" stroke="#4A88B8" stroke-width="4"/><rect x="24" y="-7" width="14" height="14" rx="4" fill="#3AA6E8"/></g>`;
  const H = 618 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK513}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${H}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE9C2"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#B0561E", { a: "start", ls: 5 }) + s; }
