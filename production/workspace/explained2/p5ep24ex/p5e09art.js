// p5e09art.js: P5 EP9 Explained "Melting, Freezing, Boiling: Melting Point, Boiling Point | Why Won't the Thermometer Budge? | P5 EP9"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e08art.js; it reuses P4 EP18's laboratory thermometer
// (thermoE18 / thY / TH), P4 EP19's wiggly heat lines (heatIn19 / heatOut19), P4 EP20's ice cube (iceCube20) and flame gradient (e20Flame),
// P4 EP22's lab burner (bunsenE22) and cold-water gradient (e22Cold), P5 EP7's ride cart (cart57). Every prop and place is code art; the
// buddies are the teacher's plain paintings (noitems.js). Every name ends in 59 (EP5's lesson: a new name can clash with an older art file).
//   partyDecor59    the void deck birthday party dressing on the vdv2 void deck (world units): bunting under the ceiling, a HAPPY BIRTHDAY
//                   banner, balloons tied to the big pot
//   partyTable59    a folding party table with a cloth (origin = the middle of the top's front edge, 900 wide)
//   jug59           a glass party jug of water, ice cubes still floating (origin = the foot's middle; 250 wide, 330 tall): { back, front };
//                   o.ice the number of cubes (o.melt shrinks them)
//   thermoIn59      a laboratory thermometer (thermoE18) standing upright with its bulb in the water at (x, y), scale k; o.hide: a "?" tag
//                   hides the reading; o.T the reading (drawn true: 0 °C while ice is still melting)
//   heldCan59       a can of drink in Pip's TALKING painting's paws (lib.js buddy0 o.held: drawn inside the painting, so his mouth still
//                   moves); o.dip (a time): DUNK, one second in the water, then ZIP out
//   canStand59      the can standing in the jug's ice water (the payoff)
//   cake59, cups59  a small birthday cake, paper cups
//   hourCard59      the ONE HOUR LATER card
//   stateIce59 / stateGlass59 / stateFlask59   the three states: an ice cube (SOLID), water in a glass (LIQUID), an EMPTY-LOOKING flask
//                   (GAS: WATER VAPOUR, CANNOT BE SEEN: nothing is drawn in it)
//   iceRig59        AB 2.1: crushed ice in a beaker on a tripod stand, the thermometer held by a retort stand's clamp, its bulb in the ice
//                   and not touching the glass; o.melt 0..1 (the ice melts into water), o.T the reading
//   graph59         the heating graph TEMPERATURE (°C) against TIME (MIN): below 0, uphill to 0, FLAT at 0 (melting), uphill to 100, FLAT at
//                   100 (boiling); only 0 and 100 numbered (no made-up numbers); gPt59(u) / gAng59(u) the point / slope along the line
//   freezer59       an open freezer with a tray of water freezing (o.f 0..1 ice forming from the edges), a thermometer at 0 °C
//   boilRig59       a beaker of water on wire gauze on a tripod over a lab burner (o.flame "low" / "high"), a thermometer in a retort clamp;
//                   o.T the reading, o.boil 0..1 (big bubbles all through the water)
//   goggles59, adultBadge59   safety goggles lying on the bench (an object: nobody wears them), the ASK AN ADULT badge
//   boilClose59     the boiling beaker close: big bubbles rising from the bottom, a CLEAR GAP just above the water (steam: nothing drawn), the
//                   white mist higher up (tiny water droplets)
//   cardPic59       the three card pictures (1 BELOW 0 °C, 2 ABOUT 30 °C, 3 0 °C) and 0 the lock-in ring's picture
//   easelB59        Basil's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 and 3 correct, 2 the mistake "Ice loses heat and melts at
//                   0 °C." (o.strike: red through "loses heat"; o.fix: the green rewrite "Ice gains heat and melts at 0 °C." under it)
// THE SCIENCE IN THE PICTURES (the script's science checks): water in three states (ice, water, water vapour); water vapour and steam are never
// drawn (an empty-looking flask; a clear gap above boiling water); the white mist is tiny water droplets; ice GAINS heat from the warmer
// surroundings (wiggly lines pointing IN); water LOSES heat to the freezer (lines pointing OUT in all directions); every thermometer upright,
// readable and true to the words (0 °C while ice melts, 100 °C while water boils, never above); boiling: big bubbles from the bottom, all
// through the water; real apparatus (tripod, wire gauze, lab burner, retort stand), goggles on the bench and ASK AN ADULT on any heating.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e59Can", [[0, "#FF6B4A"], [.5, "#E8402A"], [1, "#B82A1A"]], 1, 0) + lg("e59Cloth", [[0, "#FFF4F8"], [1, "#F7D3E2"]]) + lg("e59Leg", [[0, "#B9C3CD"], [1, "#7E8A98"]], 1, 0)
  + lg("e59Frz", [[0, "#F4FBFF"], [1, "#D2E9F7"]]) + lg("e59Tray", [[0, "#C8D6E4"], [1, "#9DB0C4"]]) + lg("e59Hot", [[0, "#CFEFFF"], [1, "#7FC0EA"]])
  + lg("e59Mist", [[0, "#FFFFFF", 0], [.4, "#FFFFFF", .85], [1, "#FFFFFF", 0]], 1, 0) + lg("e59Cake", [[0, "#FFE3EC"], [1, "#F6B6CB"]]))(window.XDEFSE4C);
const INK59 = "#2B2147", FAM59 = "Atkinson Hyperlegible";
const h59 = (i, s = 1) => hash(i, s);

/* ================================================================ the party ================================================================ */
// the dressing on the vdv2 void deck (world units = screen units at zoom 1): bunting in three sagging strings under the ceiling, a HAPPY
// BIRTHDAY banner over the drinks stall, three balloons tied to the big pot at the left (they sway)
function partyDecor59(t) { let s = "";
  const cols = ["#FF6A3D", "#FFD34D", "#3AA6E8", "#8B5CF6", "#4FA23A", "#FF7FB0"];
  [[-200, 760, 150, 70], [700, 1500, 160, 60], [1400, 2150, 150, 70]].forEach(([x0, x1, y, sag], j) => { const N = 9;
    s += `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}" stroke="#7A6A58" stroke-width="4" fill="none"/>`;
    for (let i = 1; i < N; i++) { const u = i / N, x = lerp(x0, x1, u), yy = y + 4 * sag * u * (1 - u), sw = 4 * Math.sin(t * 2.2 + i + j);
      s += `<path d="M${n2(x - 26)} ${n2(yy)} L${n2(x + 26)} ${n2(yy)} L${n2(x + sw)} ${n2(yy + 62)}Z" fill="${cols[(i + j) % 6]}" stroke="${INK59}" stroke-width="3" stroke-linejoin="round"/>`; } });
  s += `<g transform="translate(990 262) rotate(${n2(1.2 * Math.sin(t * 1.3))})"><path d="M-330 -46 H330 L300 0 L330 46 H-330 L-300 0Z" fill="#FF6A9A" stroke="${INK59}" stroke-width="5" stroke-linejoin="round"/>`
    + T(0, 17, "HAPPY BIRTHDAY!", 50, "#fff", { ls: 3, x: `stroke="${INK59}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"` }) + `</g>`;
  [[250, 300, "#FF6A3D"], [330, 250, "#3AA6E8"], [410, 310, "#FFD34D"]].forEach(([x, y, c], i) => { const sx = x + 16 * Math.sin(t * 1.4 + i * 1.7), sy = y + 8 * Math.sin(t * 1.9 + i);
    s += `<path d="M${n2(sx)} ${n2(sy + 70)} Q${n2((sx + 330) / 2 + 20 * Math.sin(t + i))} ${n2((sy + 600) / 2)} 330 640" stroke="#6E6A78" stroke-width="3" fill="none"/>`
      + `<ellipse cx="${n2(sx)}" cy="${n2(sy)}" rx="56" ry="68" fill="${c}" stroke="${INK59}" stroke-width="5"/><path d="M${n2(sx - 8)} ${n2(sy + 66)} l8 10 l8 -10Z" fill="${c}" stroke="${INK59}" stroke-width="3"/><ellipse cx="${n2(sx - 18)}" cy="${n2(sy - 24)}" rx="12" ry="20" fill="#fff" opacity=".5"/>`; });
  return s; }
// a folding party table (origin = the middle of the top's front edge): the top 900 wide, a pink cloth with a scalloped hem, two metal legs
function partyTable59(o = {}) { const W = (o.w || 900) / 2, hem = 150; let sc = "";
  for (let x = W + 10; x > -W - 10 + 1; x -= 60) sc += ` Q${x - 30} ${hem + 26} ${x - 60} ${hem}`;
  return `<ellipse cx="0" cy="330" rx="${W + 40}" ry="22" fill="${INK59}" opacity=".18"/><path d="M${-W + 70} 140 L${-W + 40} 330 M${W - 70} 140 L${W - 40} 330" stroke="url(#e59Leg)" stroke-width="18" stroke-linecap="round"/>`
    + `<path d="M${-W} -46 H${W} L${W + 10} 0 H${-W - 10}Z" fill="#FFF8FB" stroke="${INK59}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M${-W - 10} 0 H${W + 10} V${hem}${sc} Z" fill="url(#e59Cloth)" stroke="${INK59}" stroke-width="5" stroke-linejoin="round"/>`
    + [...Array(Math.floor((2 * W) / 120))].map((_, i) => `<circle cx="${-W + 60 + i * 120}" cy="${hem * .55}" r="14" fill="#FF8FB8" opacity=".7"/>`).join(""); }
// a glass party jug (origin = the foot's middle): { back, front }; water up to WL59; o.ice cubes floating (o.melt 0..1 rounds and shrinks them)
const JW59 = 250, JH59 = 330, WL59 = -250;
function jug59(t, o = {}) { const w = JW59 / 2, id = e18id("jg59"), wob = 2.5 * Math.sin(t * 2.4), m = clamp(o.melt || 0), n = o.ice === undefined ? 4 : o.ice;
  const glass = `M${-w} ${-JH59} L${-w + 14} -16 Q${-w + 16} 0 ${-w + 34} 0 H${w - 34} Q${w - 16} 0 ${w - 14} -16 L${w} ${-JH59}`;
  const back = `<path d="${glass}Z" fill="#EAF6FD" opacity=".45"/>`;
  let front = `<clipPath id="${id}"><path d="${glass}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${-w - 10}" y="${n2(WL59 + wob)}" width="${JW59 + 20}" height="${-WL59 + 10}" fill="url(#e22Cold)" opacity=".62"/>`
    + `<path d="M${-w - 10} ${n2(WL59 + wob)} Q0 ${n2(WL59 + wob + 8)} ${w + 10} ${n2(WL59 + wob)}" stroke="#fff" stroke-width="5" fill="none" opacity=".8"/></g>`;
  const IC = [[-70, 8, 62], [-10, -12, 58], [30, 14, 50], [-88, -6, 44], [10, 6, 40]];
  for (let i = 0; i < n; i++) { const [x, r, z] = IC[i]; front += `<g transform="translate(${x} ${n2(WL59 + 2 + 3 * Math.sin(t * 1.7 + i * 1.3))}) rotate(${r + 4 * Math.sin(t * .9 + i)})">${iceCube20(t, z * (1 - .25 * m), { melt: m })}</g>`; }
  front += `<path d="${glass}" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><path d="M${-w - 6} ${-JH59} H${w + 6}" stroke="#5E95B8" stroke-width="8" stroke-linecap="round"/><path d="M${w - 6} ${-JH59 + 2} q34 -2 40 -30" stroke="#5E95B8" stroke-width="8" fill="none" stroke-linecap="round"/>`
    + `<path d="M${-w - 4} ${-JH59 + 60} Q${-w - 90} ${-JH59 + 70} ${-w - 84} ${-JH59 + 170} Q${-w - 76} ${-JH59 + 250} ${-w + 8} ${-JH59 + 250}" stroke="#5E95B8" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>`
    + `<path d="M${w - 34} ${-JH59 + 40} L${w - 46} -40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
  return { back, front }; }
// a laboratory thermometer standing upright, its bulb at (x, y) (in the water), scale k; o.hide: a yellow "?" tag on a string over the scale
function thermoIn59(t, x, y, k, o = {}) { return TF(x, y, k, thermoE18(t, { T: o.T === undefined ? 0 : o.T, k, trace: o.trace, lit: o.lit })) + (o.hide ? qTag59(t, x, y, k) : ""); }
// the yellow "?" tag hung over the thermometer's scale (it hides the reading): drawn AFTER the jug's front glass
function qTag59(t, x, y, k) { const ty = y - 560 * k; return `<path d="M${n2(x - 10 * k)} ${n2(y - 900 * k)} L${n2(x + 30 * k)} ${n2(ty - 120 * k)}" stroke="${INK59}" stroke-width="3" fill="none"/>`
  + TF(x + 6 * k, ty, k * 1.6, `<g transform="rotate(${n2(3 * Math.sin(t * 1.6))})"><g filter="url(#dropS)"><rect x="-70" y="-110" width="140" height="190" rx="22" fill="#FFD34D" stroke="${INK59}" stroke-width="7"/></g>` + T(0, 52, "?", 150, INK59) + `</g>`); }
// a can of drink (origin = its foot's middle; 84 wide, 150 tall): red with a white wave, no brand
const can59 = (o = {}) => `<path d="M-42 -150 H42 V-6 Q42 0 36 0 H-36 Q-42 0 -42 -6Z" fill="url(#e59Can)" stroke="${INK59}" stroke-width="6"/><path d="M-42 -100 Q-10 -70 42 -96 V-70 Q-10 -46 -42 -74Z" fill="#fff"/><rect x="-36" y="-162" width="72" height="16" rx="6" fill="#C9D2DC" stroke="${INK59}" stroke-width="5"/><path d="M-26 -140 V-20" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".45"/>`
  + (o.cold ? [...Array(7)].map((_, i) => `<ellipse cx="${n2(-30 + h59(i, 41) * 60)}" cy="${n2(-130 + h59(i, 42) * 110)}" rx="4" ry="6" fill="#DFF3FF" stroke="#7FB8DA" stroke-width="2"/>`).join("") : "");
// the can in Pip's TALKING painting's paws (sprite pixels: the paws meet at about (565, 432)); o.dip (a time): it goes down into the water for
// one second (DUNK), then is whipped out (ZIP); o.cold: little cold drops on it
const heldCan59 = (o = {}) => (name, t) => { if (!/^pip_sit/.test(name)) return ""; let d = 0;
  if (o.dip !== undefined) { const u = t - o.dip; d = u < 0 ? 0 : u < .18 ? 36 * eo(u / .18) : u < 1.0 ? 36 : u < 1.12 ? 36 * (1 - eo((u - 1.0) / .12)) - 10 * Math.sin((u - 1.0) / .12 * Math.PI) : 0; }
  return `<g transform="translate(566 ${n2(470 + d)}) rotate(-4)">${can59({ cold: o.cold })}</g>`; };
// a small birthday cake on a plate, three candles; paper cups
const cake59 = (t) => `<ellipse cx="0" cy="0" rx="120" ry="18" fill="#fff" stroke="${INK59}" stroke-width="5"/><path d="M-96 -6 V-90 Q0 -110 96 -90 V-6 Q0 10 -96 -6Z" fill="url(#e59Cake)" stroke="${INK59}" stroke-width="5"/><path d="M-96 -88 Q-80 -60 -64 -86 Q-48 -60 -32 -86 Q-16 -60 0 -86 Q16 -60 32 -86 Q48 -60 64 -86 Q80 -60 96 -88" fill="#fff" stroke="${INK59}" stroke-width="4"/>`
  + [-40, 0, 40].map((x, i) => `<rect x="${x - 6}" y="-150" width="12" height="52" rx="4" fill="${["#3AA6E8", "#FFD34D", "#8B5CF6"][i]}" stroke="${INK59}" stroke-width="3"/><path d="M${x} -152 q${n2(-9 + 2 * Math.sin(t * 11 + i))} -16 0 -32 q9 16 0 32Z" fill="#FFB020" stroke="#E06A10" stroke-width="2"/>`).join("");
const cups59 = () => [[-60, "#3AA6E8"], [0, "#FF6A3D"], [60, "#4FA23A"]].map(([x, c]) => `<path d="M${x - 26} -86 L${x - 20} 0 H${x + 20} L${x + 26} -86Z" fill="${c}" stroke="${INK59}" stroke-width="5" stroke-linejoin="round"/><path d="M${x - 26} -86 H${x + 26}" stroke="#fff" stroke-width="6"/>`).join("");
// the ONE HOUR LATER card (origin its middle; 520 x 170): a clock icon and the words
const hourCard59 = (t) => `<g filter="url(#drop)"><rect x="-270" y="-85" width="540" height="170" rx="26" fill="#FFFDF4" stroke="${INK59}" stroke-width="6"/></g><circle cx="-180" cy="0" r="52" fill="#fff" stroke="${INK59}" stroke-width="7"/><path d="M-180 0 V-34 M-180 0 L${n2(-180 + 30 * Math.cos(t * .8))} ${n2(30 * Math.sin(t * .8))}" stroke="${INK59}" stroke-width="7" stroke-linecap="round"/>`
  + T(60, -10, "ONE HOUR", 54, INK59, { ls: 2 }) + T(60, 50, "LATER", 54, "#E8402A", { ls: 4 });

/* ================================================================ three states ================================================================ */
// (origin = the foot's middle of each, about 300 tall)
const stateIce59 = (t, o = {}) => `<ellipse cx="0" cy="0" rx="150" ry="20" fill="#F2F6F8" stroke="${INK59}" stroke-width="5"/>` + TF(0, -110, 1, iceCube20(t, 170, {}));
const stateGlass59 = (t) => { const wob = 3 * Math.sin(t * 2.2); return `<path d="M-90 -280 L-74 -8 Q-72 0 -62 0 H62 Q72 0 74 -8 L90 -280Z" fill="#EAF6FD" opacity=".55"/><path d="M${-85} ${n2(-170 + wob)} Q0 ${n2(-160 + wob)} 85 ${n2(-170 + wob)} L74 -8 Q72 0 62 0 H-62 Q-72 0 -74 -8Z" fill="url(#e22Cold)" opacity=".8"/>`
  + `<path d="M-90 -280 L-74 -8 Q-72 0 -62 0 H62 Q72 0 74 -8 L90 -280" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><path d="M-62 -250 L-50 -30" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`; };
// the EMPTY-LOOKING flask: water vapour cannot be seen, so nothing is drawn inside it (a stopper on top: it holds the gas in)
const stateFlask59 = () => { const sh = `M-130 -14 Q-130 0 -112 0 H112 Q130 0 130 -14 L40 -250 V-330 H-40 V-250Z`;
  return `<path d="${sh}" fill="#F4FAFE" opacity=".55"/><path d="${sh}" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><rect x="-50" y="-372" width="100" height="56" rx="12" fill="#B08058" stroke="${INK59}" stroke-width="6"/><path d="M-96 -30 L-20 -230" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".65"/>`; };

/* ================================================================ AB 2.1: crushed ice in a beaker ================================================================ */
// a tripod stand (origin = the feet's middle; its ring at y -TPH59), the retort stand at the left with a clamp holding the thermometer
const TPH59 = 260;
const tripod59 = (w = 300) => `<path d="M${-w / 2 + 20} 0 L${-w / 2 + 50} ${-TPH59} M${w / 2 - 20} 0 L${w / 2 - 50} ${-TPH59} M0 10 L0 ${-TPH59}" stroke="#59616B" stroke-width="14" stroke-linecap="round"/><rect x="${-w / 2 + 30}" y="${-TPH59 - 14}" width="${w - 60}" height="20" rx="8" fill="#8E9AA8" stroke="${INK59}" stroke-width="5"/>`;
const gauze59 = (w = 300) => `<rect x="${-w / 2 + 10}" y="${-TPH59 - 26}" width="${w - 20}" height="14" rx="4" fill="#C9D2DC" stroke="${INK59}" stroke-width="4"/>` + [...Array(9)].map((_, i) => `<path d="M${n2(-w / 2 + 30 + i * (w - 60) / 8)} ${-TPH59 - 26} v14" stroke="#7E8A98" stroke-width="2"/>`).join("") + `<circle cx="0" cy="${-TPH59 - 19}" r="${w * .16}" fill="#E8E2D8" opacity=".9"/>`;
// the retort stand (origin its foot; the rod up to y -900) with a clamp at height cy reaching right to the thermometer at x tx
const retort59 = (tx, cy) => `<rect x="-130" y="-26" width="300" height="30" rx="10" fill="#3E4450" stroke="${INK59}" stroke-width="6"/><rect x="-12" y="-900" width="24" height="876" rx="10" fill="#8E9AA8" stroke="${INK59}" stroke-width="6"/>`
  + `<rect x="-26" y="${cy - 22}" width="52" height="44" rx="8" fill="#59616B" stroke="${INK59}" stroke-width="6"/><path d="M20 ${cy} H${tx - 30}" stroke="${INK59}" stroke-width="24" stroke-linecap="round"/><path d="M20 ${cy} H${tx - 30}" stroke="#B9C3CD" stroke-width="12" stroke-linecap="round"/>`
  + `<path d="M${tx - 34} ${cy - 22} h68 v44 h-68z" fill="#59616B" stroke="${INK59}" stroke-width="5"/>`;
// the beaker (origin its foot's middle; 300 wide, 340 tall): crushed ice (o.melt 0..1: the ice becomes water; water rises a little), { back, front }
const BW59 = 300, BH59 = 340;
function iceBeaker59(t, o = {}) { const w = BW59 / 2, m = clamp(o.melt || 0), id = e18id("ib59");
  const glass = `M${-w} ${-BH59} V-18 Q${-w} 0 ${-w + 18} 0 H${w - 18} Q${w} 0 ${w} -18 V${-BH59}`;
  const back = `<path d="${glass}Z" fill="#EAF6FD" opacity=".5"/>`;
  let f = `<clipPath id="${id}"><path d="${glass}Z"/></clipPath><g clip-path="url(#${id})">`;
  const wl = -20 - 200 * m; if (m > .02) f += `<rect x="${-w}" y="${n2(wl + 2 * Math.sin(t * 2))}" width="${BW59}" height="${n2(-wl + 4)}" fill="url(#e22Cold)" opacity=".7"/>`;
  const top = -230 + 40 * m;   /* the heap of crushed ice: many small angular chips */
  for (let i = 0; i < 46; i++) { const x = -w + 18 + h59(i, 51) * (BW59 - 36), y = lerp(top, -14, h59(i, 52)), z = (18 + 16 * h59(i, 53)) * (1 - .55 * m); if (m > .02 && h59(i, 54) < m) continue;
    f += `<path d="M${n2(x - z)} ${n2(y)} L${n2(x - z * .3)} ${n2(y - z * .9)} L${n2(x + z * .8)} ${n2(y - z * .5)} L${n2(x + z)} ${n2(y + z * .4)} L${n2(x - z * .2)} ${n2(y + z * .8)}Z" fill="#F2FBFF" stroke="#7FB8DA" stroke-width="3" stroke-linejoin="round"/>`; }
  f += `</g><path d="${glass}" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><path d="M${-w - 12} ${-BH59} H${w + 12}" stroke="#5E95B8" stroke-width="8" stroke-linecap="round"/>`
    + [100, 200].map((y) => `<path d="M${w - 60} ${-y} H${w - 16}" stroke="#5E95B8" stroke-width="4"/>`).join("") + `<path d="M${-w + 24} ${-BH59 + 26} V-36" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`;
  return { back, front: f }; }
// the whole AB 2.1 rig (origin = the tripod's feet on the bench): the tripod, the beaker on it, the retort stand at the left, the clamp holding
// the thermometer upright, its bulb in the middle of the ice (not touching the glass); o.T the reading (o.trace, o.lit)
function iceRig59(t, o = {}) { const bk = iceBeaker59(t, o), bY = -TPH59 - 14, tk = .62, bulbY = bY - 90;
  return TF(-330, 0, 1, retort59(330, bulbY - 560 * tk)) + tripod59(320) + TF(0, bY, 1, bk.back) + thermoIn59(t, 0, bulbY, tk, { T: o.T === undefined ? 0 : o.T, trace: o.trace, lit: o.lit }) + TF(0, bY, 1, bk.front); }

/* ================================================================ the heating graph (and the ride's track) ================================================================ */
// world units: origin the graph's axes corner; x 0..1200 (TIME), y up to -760 (TEMPERATURE): -10 °C at y -40, 6.4 px a degree (100 °C at -744)
const GY59 = (T) => -40 - (T + 10) * 6.4;
const GP59 = [[0, GY59(-10)], [170, GY59(0)], [520, GY59(0)], [800, GY59(100)], [1180, GY59(100)]];   // below 0 -> 0, flat (melting), up to 100, flat (boiling)
const gLen59 = (() => { let L = [0]; for (let i = 1; i < GP59.length; i++) L.push(L[i - 1] + Math.hypot(GP59[i][0] - GP59[i - 1][0], GP59[i][1] - GP59[i - 1][1])); return L; })();
// the point and the slope (degrees) at u 0..1 along the line
function gPt59(u) { const L = gLen59[gLen59.length - 1] * clamp(u); let i = 1; while (i < GP59.length - 1 && gLen59[i] < L) i++;
  const a = GP59[i - 1], b = GP59[i], f = (L - gLen59[i - 1]) / (gLen59[i] - gLen59[i - 1]); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI]; }
const gU59 = (i) => gLen59[i] / gLen59[gLen59.length - 1];   // the u at corner i
const gPath59 = (P = GP59) => P.map(([x, y], i) => (i ? "L" : "M") + n2(x) + " " + n2(y)).join(" ");
// o.u 0..1 how much of the line is drawn; o.track: drawn as a ride track (rails and sleepers); o.labels; o.lit [flat0, flat100] glow
function graph59(t, o = {}) { const u = o.u === undefined ? 1 : clamp(o.u), ink = o.ink || INK59; let s = "";
  s += `<path d="M0 30 V-800 M-30 0 H1240" stroke="${ink}" stroke-width="8" stroke-linecap="round"/><path d="M-16 -786 L0 -812 L16 -786 M1226 -16 L1252 0 L1226 16" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  [0, 100].forEach((v) => { s += `<path d="M-18 ${n2(GY59(v))} H18" stroke="${ink}" stroke-width="6"/><path d="M20 ${n2(GY59(v))} H1200" stroke="${ink}" stroke-width="2.5" stroke-dasharray="10 12" opacity=".35"/>` + T(-34, GY59(v) + 15, String(v), o.ns || 44, ink, { a: "end", read: 1 }); });
  if (o.labels !== false) s += T(-34, -830, "TEMPERATURE (°C)", o.ls || 34, ink, { a: "start", read: 1 }) + T(1240, 60 + (o.ls ? o.ls - 34 : 0), "TIME (MIN)", o.ls || 34, ink, { a: "end", read: 1 });
  if (o.lit) { if (o.lit[0] > .02) s += `<path d="M${GP59[1][0]} ${GP59[1][1]} H${GP59[2][0]}" stroke="${P.sun}" stroke-width="40" stroke-linecap="round" opacity="${n2(.55 * o.lit[0])}"/>`; if (o.lit[1] > .02) s += `<path d="M${GP59[3][0]} ${GP59[3][1]} H${GP59[4][0]}" stroke="${P.sun}" stroke-width="40" stroke-linecap="round" opacity="${n2(.55 * o.lit[1])}"/>`; }
  if (u > .002) { const da = u >= 1 ? "" : ` pathLength="1" stroke-dasharray="${n2(u)} 2"`;
    if (o.track) s += `<path d="${gPath59()}" stroke="#6E5A48" stroke-width="34" fill="none" stroke-linejoin="round"${da}/><path d="${gPath59()}" stroke="#A9865E" stroke-width="16" fill="none" stroke-linejoin="round" stroke-dasharray="4 26"${u >= 1 ? "" : ""}/><path d="${gPath59()}" stroke="#E8402A" stroke-width="8" fill="none" stroke-linejoin="round"${da}/>`;
    else s += `<path d="${gPath59()}" stroke="#E8402A" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"${da}/>`; }
  return s; }

/* ================================================================ freezing ================================================================ */
// an open chest freezer seen from the front (origin = its foot's middle; 640 wide, 480 tall), frosty inside, a metal tray of water in it
// (o.f 0..1: ice forming from the edges in), a thermometer in the tray at 0 °C (o.T), o.trace
function freezer59(t, o = {}) { const f = clamp(o.f || 0), id = e18id("fz59"); let s = "";
  s += `<rect x="-320" y="-480" width="640" height="480" rx="30" fill="#FFFFFF" stroke="${INK59}" stroke-width="7"/><rect x="-286" y="-450" width="572" height="300" rx="18" fill="url(#e59Frz)" stroke="#9DB0C4" stroke-width="5"/>`
    + [...Array(12)].map((_, i) => `<path d="M${n2(-270 + h59(i, 61) * 540)} ${n2(-440 + h59(i, 62) * 40)} l6 14 l6 -14" stroke="#B8D8EE" stroke-width="3" fill="none"/>`).join("")
    + `<rect x="-300" y="-120" width="600" height="20" rx="8" fill="#E8EEF4" stroke="${INK59}" stroke-width="4"/><rect x="200" y="-80" width="80" height="40" rx="10" fill="#C9D2DC" stroke="${INK59}" stroke-width="4"/>`;
  // the tray (front view of a shallow metal tray), water inside, ice crystals growing from the edges
  s += `<path d="M-220 -280 L-200 -190 H200 L220 -280Z" fill="url(#e59Tray)" stroke="${INK59}" stroke-width="6" stroke-linejoin="round"/><clipPath id="${id}"><path d="M-212 -262 L-198 -196 H198 L212 -262Z"/></clipPath>`
    + `<g clip-path="url(#${id})"><rect x="-220" y="-262" width="440" height="80" fill="url(#e22Cold)" opacity=".75"/>`
    + (f > .02 ? `<path d="M-230 -270 H${n2(-230 + 240 * f)} L${n2(-230 + 210 * f)} -180 H-230Z M230 -270 H${n2(230 - 240 * f)} L${n2(230 - 210 * f)} -180 H230Z" fill="#F2FBFF" opacity=".95"/>` + [...Array(10)].map((_, i) => { const side = i % 2 ? 1 : -1, x = side * (230 - 240 * f * h59(i, 63)); return `<path d="M${n2(x)} -262 l${n2(-side * 18)} 26 M${n2(x)} -240 l${n2(-side * 22)} 10" stroke="#9FD0F0" stroke-width="3"/>`; }).join("") : "")
    + `</g>`;
  s += thermoIn59(t, 30, -226, .42, { T: o.T === undefined ? 0 : o.T, trace: o.trace });
  return s; }

/* ================================================================ boiling ================================================================ */
// a beaker of water on wire gauze on a tripod over a lab burner (origin = the tripod's feet); o.flame "low" | "high"; o.boil 0..1 big bubbles
// all through the water; a thermometer held by a retort clamp at the right (o.T, o.trace)
function hotBeaker59(t, o = {}) { const w = BW59 / 2, b = clamp(o.boil || 0), id = e18id("hb59"), wl = -230, wob = 3 * Math.sin(t * 3);
  const glass = `M${-w} ${-BH59} V-18 Q${-w} 0 ${-w + 18} 0 H${w - 18} Q${w} 0 ${w} -18 V${-BH59}`;
  const back = `<path d="${glass}Z" fill="#EAF6FD" opacity=".5"/>`;
  let f = `<clipPath id="${id}"><path d="${glass}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${-w}" y="${n2(wl + wob * b)}" width="${BW59}" height="${-wl + 4}" fill="url(#e59Hot)" opacity=".75"/>`;
  if (b > .02) for (let i = 0; i < 16; i++) { const p = ((t * (.7 + .5 * h59(i, 71)) + h59(i, 72)) % 1), x = -w + 30 + h59(i, 73) * (BW59 - 60) + 6 * Math.sin(t * 6 + i), y = lerp(-16, wl + 10, p), r = (8 + 18 * p) * (.6 + .4 * h59(i, 74));
    if (h59(i, 75) > b) continue; f += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#FFFFFF" fill-opacity=".35" stroke="#FFFFFF" stroke-width="4"/>`; }
  f += `</g><path d="${glass}" fill="none" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round"/><path d="M${-w - 12} ${-BH59} H${w + 12}" stroke="#5E95B8" stroke-width="8" stroke-linecap="round"/><path d="M${-w + 24} ${-BH59 + 26} V-36" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".6"/>`;
  return { back, front: f }; }
function boilRig59(t, o = {}) { const bk = hotBeaker59(t, o), bY = -TPH59 - 26, tk = .6, bulbY = bY - 100, fk = o.flame === "high" ? 1.0 : .62;
  return TF(0, 0, .9, bunsenFlame59(t, fk)) + tripod59(320) + gauze59(320) + TF(0, bY, 1, bk.back)
    + thermoIn59(t, 40, bulbY, tk, { T: o.T === undefined ? 100 : o.T, trace: o.trace }) + TF(0, bY, 1, bk.front)
    + `<g transform="translate(370 0) scale(-1 1)">${retort59(330, bulbY - 560 * tk)}</g>`; }
// the lab burner (origin its foot) with the flame scaled fk (low .62, high 1.0): the burner's barrel stands under the tripod
function bunsenFlame59(t, fk) { const h = (150 + 10 * Math.sin(t * 14) + 6 * Math.sin(t * 23)) * fk;
  return `<path d="M-90 0 L-70 -40 H70 L90 0Z" fill="#3E4450" stroke="${INK59}" stroke-width="6" stroke-linejoin="round"/><rect x="-26" y="-150" width="52" height="112" rx="8" fill="#B9C3CD" stroke="${INK59}" stroke-width="6"/><rect x="-34" y="-100" width="68" height="24" rx="6" fill="#8E9AA8" stroke="${INK59}" stroke-width="5"/>`
    + `<path d="M-28 -146 Q-34 ${n2(-146 - h * .55)} ${n2(3 * Math.sin(t * 9))} ${n2(-146 - h)} Q34 ${n2(-146 - h * .55)} 28 -146Z" fill="url(#e20Flame)" stroke="#1F4FA8" stroke-width="4" opacity=".95"/>`
    + `<path d="M-13 -146 Q-13 ${n2(-146 - h * .35)} 0 ${n2(-146 - h * .5)} Q13 ${n2(-146 - h * .35)} 13 -146Z" fill="#E6F4FF" opacity=".9"/>`; }
// safety goggles lying on the bench (an object; nobody wears them) and the ASK AN ADULT badge
const goggles59 = () => `<path d="M-90 -10 Q-130 -30 -150 0" stroke="#3E4450" stroke-width="8" fill="none"/><path d="M90 -10 Q130 -30 150 0" stroke="#3E4450" stroke-width="8" fill="none"/><rect x="-100" y="-46" width="200" height="72" rx="30" fill="#BFE6FF" fill-opacity=".7" stroke="#2F6FA8" stroke-width="8"/><path d="M0 -40 V20" stroke="#2F6FA8" stroke-width="6"/><path d="M-70 -30 L-40 10" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
const adultBadge59 = () => `<g filter="url(#dropS)"><circle r="92" fill="#FFD34D" stroke="${INK59}" stroke-width="7"/></g>` + T(0, -10, "ASK AN", 34, INK59, { ls: 2 }) + T(0, 32, "ADULT", 38, "#C2410C", { ls: 3 });
// the boiling beaker close (screen units, a ground of its own): the beaker big at (cx, by) foot; big bubbles; a clear gap above the water
// (nothing drawn: steam cannot be seen); the white mist higher up (tiny water droplets); o.gapTrace, o.mist (0..1)
function boilClose59(t, cx, by, k, o = {}) { const bk = hotBeaker59(t, { boil: 1 }); let s = TF(cx, by, k, bk.back + bk.front);
  const top = by - BH59 * k, mist = clamp(o.mist === undefined ? 1 : o.mist);
  if (mist > .02) for (let i = 0; i < 9; i++) { const p = (t * .18 + h59(i, 81)) % 1, x = cx + (h59(i, 82) - .5) * 300 * k + 60 * Math.sin(t * .7 + i), y = top - 220 * k - p * 200 * k, r = (60 + 50 * p) * k;
    s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r * 1.4)}" ry="${n2(r)}" fill="#FFFFFF" opacity="${n2(mist * .75 * Math.sin(p * Math.PI))}"/>`; }
  return s; }

/* ================================================================ the cards ================================================================ */
// the three card pictures (inside the card's 440 x 320 window, origin its middle): the jug with ice and a thermometer reading the card's
// temperature (1 below 0: -5 °C, 2 about 30 °C, 3 0 °C); 0 the lock-in ring's picture: the jug, its thermometer hidden by a "?"
function cardPic59(t, n) { const bgc = ["#DCEFFF", "#DCEAF8", "#FFE3D2", "#E2F5E6"][n], T0 = [0, -5, 30, 0][n];
  const jg = jug59(t, { ice: 3 }); let s = `<rect x="-230" y="-230" width="460" height="460" fill="${bgc}"/>` + TF(-110, 150, .62, jg.back) + thermoIn59(t, -62, 150 - 50 * .62, .3, { T: T0 }) + TF(-110, 150, .62, jg.front);
  if (n === 0) return s + qTag59(t, -62, 150 - 50 * .62, .3);
  const th = thClose(t, 110, 30, 11, T0, { span: 8, level: T0, lit: 1 }); return s + th.svg; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
// THREE statements (teacher, 1 Dec): 1 "Water boils at 100 °C." (correct), 2 "Ice loses heat and melts at 0 °C." (the mistake: o.strike red
// through "loses heat", o.fix the green "Ice gains heat and melts at 0 °C." written under it), 3 "Water loses heat and freezes at 0 °C."
// (correct); o.lit = [l1, l2, l3]; a doodle by each line (a beaker with big bubbles; an ice cube by a thermometer with arrows that cross-fade
// from OUT to IN after the fix; a tray of ice)
const NTS59 = 46, NX59 = -650;
function easelB59(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK59, z = NTS59) => `<text x="${n2(x)}" y="${y}" font-family="${FAM59}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const band = (i, y, h = 124) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1180" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  s += band(0, -818, 100) + num(1, -770) + row(NX59, -754, "Water boils at 100 °C.") + `<path d="M-720 -706 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  const a2 = "Ice ", b2 = "loses heat", c2 = " and melts at 0 °C.", wa = tw(a2, NTS59, 700, FAM59), wb = tw(b2, NTS59, 700, FAM59);
  s += band(1, -700, fx > .02 ? 178 : 100) + num(2, -652) + row(NX59, -636, a2) + row(NX59 + wa, -636, b2, st > .5 ? "#8E86A8" : INK59) + row(NX59 + wa + wb, -636, c2);
  if (st > .02) s += `<path d="M${NX59 + wa - 6} -651 H${n2(NX59 + wa - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "Ice gains heat and melts at 0 °C.", w1 = tw(f1, 44, 700, FAM59), cid = e18id("bfx59");
    s += `<clipPath id="${cid}"><rect x="${NX59 - 40}" y="-610" width="${n2(clamp(fx * 1.2) * (w1 + 80))}" height="66"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX59 + 4} -594 l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX59 + 40}" y="-562" font-family="${FAM59}" font-weight="700" font-size="44" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  const y3 = fx > .02 ? -500 : -560;
  s += `<path d="M-720 ${y3 - 44} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 40, 100) + num(3, y3 + 8) + row(NX59, y3 + 24, "Water loses heat and freezes at 0 °C.");
  // the doodles (right column)
  s += TF(560, -748, .34, hotBeaker59(t, { boil: 1 }).back + hotBeaker59(t, { boil: 1 }).front);
  const sw = clamp((fx - .3) / .5);
  s += TF(520, -600, .5, iceCube20(t, 70)) + TF(640, -568, .2, thermoE18(t, { T: 0 })) + OP(1 - sw, heatOut19(t, 520, -600, [0, 90, 180, 270], 44, 84, { w: 5, amp: 5, wl: 22 })) + OP(sw, `<g>${heatIn19(t, 520, -600, [0, 90, 180, 270], 44, 84, { w: 5, amp: 5, wl: 22 })}</g>`);
  s += TF(580, y3 + 30, .3, `<path d="M-220 -100 L-200 -10 H200 L220 -100Z" fill="url(#e59Tray)" stroke="${INK59}" stroke-width="10"/><path d="M-200 -90 H200 L190 -20 H-190Z" fill="#F2FBFF" stroke="#7FB8DA" stroke-width="6"/>`)
    + heatOut19(t, 580, y3 + 14, [200, 270, 340], 50, 86, { w: 5, amp: 5, wl: 22 });
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK59}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${fx > .02 ? 560 : 500}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE9C2"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#B0561E", { a: "start", ls: 5 }) + s; }
