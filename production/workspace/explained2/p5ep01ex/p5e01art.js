// p5e01art.js: P5 EP1 Explained "Reproduction: Cells, Continuity, Characteristics | Why Do Living Things Reproduce?" (30 Nov 2026): the code
// art of the episode (no new paintings). Loaded after ep02art.js. Every prop and place is code art; the buddies are the teacher's plain
// paintings (noitems.js). The pandas, the deer and the family are code art, not characters (they never speak).
//   tank51          the class guppy tank on the Help Desk (origin = the tank's base centre; 360 wide, 250 tall): water, gravel, a water plant,
//                   adult guppies (males with big colourful tails, larger grey-gold females) swimming the way they face; o.flakes (a cloud
//                   of flakes on the water: the big scoop), o.pinch (a few flakes: the right amount), o.fry (tiny newborn guppies beside
//                   their parents; guppies give birth to live young: no eggs)
//   heldScoop51     the big fish-food scoop in Basil's plain POINTING painting (lib.js buddy0 o.held), tipped over the tank and shaking,
//                   flakes pouring from its mouth; scoopMouth51 gives the mouth's point (sprite px) so Basil is placed from it
//   heldPinch51     a pinch of flakes at his pointing paw (the payoff), a few flakes falling
//   tablet51        the Help Desk tablet on its stand, a panda photo on its screen (the ZOOM IN! dives into it)
//   panda51         a giant panda sitting (real proportions: white body, black legs and shoulder band, round black ears, black eye patches);
//                   o.cub (a young cub, the same patches); PANDA51 holds the parts for the red traces; bamboo51 (a stalk with leaves)
//   deer51          a deer, side view (FACES: right; origin = between the hooves): brown, a pale belly and rump; o.fawn (small, white
//                   spots), o.graze, o.op (fades gently out of view: never shown lying down)
//   reserve51       the deer reserve: grass inside a wooden fence, trees beyond; yearClock51 (the 10-YEAR clock); deerCount51
//   cells51         a leaf's surface of box-like cells (a regular pattern, no cell parts); cellRect51 (one cell, for the trace)
//   micro51         a school light microscope (copied from P3 ep07/things.js `microscope`, renamed)
//   person51        a drawn family member (head and shoulders, front view; no names): o.who mum / dad / girl; o.dimples, o.lobe ("free" /
//                   "attached"); PERSON51 gives the cheek and earlobe points for the traces; earClose51 (an ear close up)
//   cardPic51       the three card pictures (1 THE SAME · 2 MORE · 3 FEWER AND FEWER: the reserve's deer)
//   easelP51        Pip's MY NOTES easel (o.lit, o.strike: red through "all its characteristics from its mother.", o.fix: the green
//                   rewrite; the line-2 doodle cross-fades from a cub with its mother only to the cub between BOTH its parents)
// THE SCIENCE IN THE PICTURES (the script's science checks): cells are box-like units only (no cell parts); the cub's black eye patches, round
// black ears and black legs are its parents' too; the old deer fade gently (never lying down); fawns are spotted; the daughter has Mum's
// dimples and Dad's attached earlobes; guppies give birth to live young (tiny fry beside the adults, no eggs); a pinch of food, not a scoop.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e51Water", [[0, "#9FE0F0"], [1, "#4FA9C8"]]) + lg("e51Glass", [[0, "#FFFFFF", .5], [1, "#E6FAFF", .1]], 1, 0) + lg("e51Grav", [[0, "#C9A77A"], [1, "#9C7A50"]])
  + lg("e51Bam", [[0, "#9BD46A"], [1, "#5FA33A"]], 1, 0) + lg("e51Grass", [[0, "#9BD36A"], [1, "#6BB348"]]) + lg("e51Sky", [[0, "#8FD0F5"], [1, "#E4F5FF"]])
  + lg("e51Deer", [[0, "#B07440"], [1, "#8A5428"]]) + lg("e51Cell", [[0, "#B9E88E"], [1, "#8FD064"]]) + lg("e51Fur", [[0, "#FFFFFF"], [1, "#E9E6DF"]])
  + `<radialGradient id="e51Glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#F6FFB8" stop-opacity=".9"/><stop offset="1" stop-color="#C8F27A" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);
const INK51 = "#2B2147";
const FLK51 = ["#E8542E", "#F2A33A", "#F5D04A", "#7BBF4A", "#C8462E"];

/* ================================================================ the guppy tank ================================================================ */
// a guppy (FACES: +x when dir = 1), drawn at (x, y), body length about 46 * s; o.male (a big colourful fan tail), o.col (the tail colour);
// o.fry (a tiny newborn: pale, see-through, big eye)
function guppy51(x, y, s, dir, t, o = {}) { const w = Math.sin(t * 9 + x * .05) * 6, fl = dir < 0 ? -1 : 1;
  let g = "";
  if (o.fry) g = `<path d="M-10 0 Q-2 -5 8 -2 Q12 0 8 2 Q-2 5 -10 0Z" fill="#E9F3EC" opacity=".85" stroke="#7FA79A" stroke-width="1.2"/><path d="M-10 0 L-16 ${n2(-3 + w * .3)} L-16 ${n2(3 + w * .3)}Z" fill="#DDEBE4" opacity=".8"/><circle cx="6" cy="-.5" r="2.4" fill="${INK51}"/>`;
  else if (o.male) { const c = o.col || "#F06A2A", c2 = o.col2 || "#2E6FD8";
    g = `<path d="M-20 0 Q-36 ${n2(-26 + w)} -58 ${n2(-22 + w)} Q-64 ${n2(0 + w * .6)} -58 ${n2(22 + w)} Q-36 ${n2(26 + w)} -20 0Z" fill="${c}" stroke="${INK51}" stroke-width="2.5"/>`
      + [0, 1, 2].map((i) => `<circle cx="${-44 + i * 6}" cy="${n2(-10 + i * 9 + w * .5)}" r="3.4" fill="${INK51}" opacity=".7"/>`).join("")
      + `<path d="M-24 0 Q-10 -12 10 -9 Q24 -6 26 0 Q24 6 10 8 Q-10 11 -24 0Z" fill="#C9D3D6" stroke="${INK51}" stroke-width="2.5"/><path d="M-12 -5 Q0 -9 8 -6 L4 2 Q-6 4 -12 -5Z" fill="${c2}" opacity=".85"/><path d="M-6 -9 Q2 -18 10 -9" fill="${c}" stroke="${INK51}" stroke-width="2"/><circle cx="17" cy="-2" r="3.6" fill="#fff"/><circle cx="18" cy="-2" r="2" fill="${INK51}"/>`; }
  else g = `<path d="M-26 0 L-44 ${n2(-12 + w * .6)} Q-48 ${n2(0 + w * .5)} -44 ${n2(12 + w * .6)}Z" fill="#B9B49A" stroke="${INK51}" stroke-width="2.5" opacity=".9"/><path d="M-30 0 Q-14 -17 12 -13 Q32 -8 34 0 Q32 9 12 13 Q-14 16 -30 0Z" fill="#B7B08C" stroke="${INK51}" stroke-width="2.5"/><path d="M-22 4 Q0 12 20 6" stroke="#E7E1C4" stroke-width="5" fill="none" opacity=".8"/><ellipse cx="-2" cy="6" rx="8" ry="5" fill="#5A4E3A" opacity=".55"/><circle cx="24" cy="-3" r="4.4" fill="#fff"/><circle cx="25" cy="-3" r="2.4" fill="${INK51}"/>`;
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(fl * s)} ${n2(s)})">${g}</g>`; }
// one swimmer's path: back and forth across the tank, facing the way it goes
const swim51 = (t, cx, A, w, ph) => { const x = cx + A * Math.sin(t * w + ph), v = Math.cos(t * w + ph); return [x, v >= 0 ? 1 : -1]; };
const ADULTS51 = [{ male: 1, col: "#F06A2A", col2: "#2E6FD8", cx: -40, y: -120, A: 90, w: .55, ph: 0, s: 1.15 }, { male: 1, col: "#3A7BEA", col2: "#F0A12A", cx: 30, y: -160, A: 80, w: .62, ph: 2.1, s: 1.1 },
  { cx: 10, y: -85, A: 70, w: .42, ph: 4.2, s: 1.2 }, { cx: -20, y: -175, A: 60, w: .5, ph: 1.0, s: 1.05 }];
// flakes floating on the water and drifting down; n flakes, seeded
const flakes51 = (t, n, y0, w, seed = 3, sink = 1) => [...Array(n)].map((_, i) => { const x = -w / 2 + hash(i, seed) * w, k = hash(i, seed + 7), dy = sink * ((t * (8 + 14 * k) + 200 * k) % 150) * (k > .55 ? 1 : 0), r = 4 + 3 * hash(i, seed + 2);
  return `<path d="M${n2(x - r)} ${n2(y0 + dy)} l${n2(r)} ${n2(-r * .6)} l${n2(r)} ${n2(r * .7)} l${n2(-r * .8)} ${n2(r * .5)}Z" fill="${FLK51[i % 5]}" stroke="${INK51}" stroke-width="1" opacity=".95"/>`; }).join("");
function tank51(t, o = {}) { const W = 360, H = 250, wy = -215, id = e22id("tk51");
  let s = `<ellipse cx="0" cy="4" rx="${W / 2 + 20}" ry="12" fill="${INK51}" opacity=".22"/>`;
  s += `<clipPath id="${id}"><rect x="${-W / 2}" y="${-H}" width="${W}" height="${H}"/></clipPath><g clip-path="url(#${id})">`;
  s += `<rect x="${-W / 2}" y="${-H}" width="${W}" height="${H}" fill="#E8F7FB"/><rect x="${-W / 2}" y="${wy}" width="${W}" height="${-wy}" fill="url(#e51Water)"/>`;
  s += `<path d="M${-W / 2} ${n2(wy)} ${[...Array(13)].map((_, i) => `L${n2(-W / 2 + i * 30)} ${n2(wy + 3 * Math.sin(t * 2.4 + i))}`).join(" ")} L${W / 2} ${wy}" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`;
  // light ripples, the water plant (left), a stone, the gravel
  s += [0, 1, 2].map((i) => `<path d="M${-120 + i * 110} ${-150 + 20 * i} q30 ${n2(-8 + 6 * Math.sin(t + i))} 60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>`).join("");
  s += [0, 1, 2, 3, 4].map((i) => { const x = -150 + i * 12, sw = 6 * Math.sin(t * 1.3 + i); return `<path d="M${x} -26 Q${n2(x - 14 + sw)} -90 ${n2(x + sw * 1.5)} ${-150 - i * 8}" stroke="${["#3E9A35", "#57B043", "#2F8A2C"][i % 3]}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }).join("");
  s += `<path d="M120 -24 Q130 -60 160 -58 Q186 -56 180 -24Z" fill="#8C8A84" stroke="${INK51}" stroke-width="3"/>`;
  s += `<rect x="${-W / 2}" y="-30" width="${W}" height="30" fill="url(#e51Grav)"/>` + [...Array(26)].map((_, i) => `<circle cx="${n2(-W / 2 + 8 + hash(i, 41) * (W - 16))}" cy="${n2(-26 + hash(i, 43) * 22)}" r="${n2(4 + 3 * hash(i, 45))}" fill="${["#D8BC90", "#A98760", "#E9D3AE"][i % 3]}"/>`).join("");
  // the flakes: a thick cloud on the water (the big scoop), or a few (the pinch)
  if (o.flakes) s += OP(clamp(o.flakes), flakes51(t, Math.round(60 * clamp(o.flakes)), wy + 2, W - 30, 3, 1) + flakes51(t, Math.round(30 * clamp(o.flakes)), wy - 2, W - 60, 11, 0));
  if (o.pinch) s += OP(clamp(o.pinch), flakes51(t, 6, wy + 2, 120, 17, .4));
  // the adult guppies; the newborns (fry) dart beside them
  for (const g of ADULTS51) { const [x, d] = swim51(t, g.cx, g.A, g.w, g.ph); s += guppy51(x, g.y + 6 * Math.sin(t * 1.7 + g.ph), g.s, d, t, g); }
  if (o.fry) { const f = clamp(o.fry); for (let i = 0; i < 7; i++) { const [x, d] = swim51(t, -60 + i * 22, 40 + 10 * (i % 3), .9 + .13 * i, i * 1.3); s += OP(f, guppy51(x, -60 - 18 * (i % 4) + 5 * Math.sin(t * 3 + i), o.fryS || 1.25, d, t, { fry: 1 })); } }
  s += `</g>`;
  // the glass box: the rim and the base, a shine
  s += `<rect x="${-W / 2}" y="${-H}" width="${W}" height="${H}" fill="url(#e51Glass)" stroke="#5A7E8C" stroke-width="6"/><path d="M${-W / 2 + 22} ${-H + 18} L${-W / 2 + 60} ${-H + 18} L${-W / 2 + 30} -40 L${-W / 2 + 14} -40Z" fill="#fff" opacity=".35"/>`
    + `<rect x="${-W / 2 - 8}" y="${-H - 8}" width="${W + 16}" height="14" rx="5" fill="#2F3A44"/><rect x="${-W / 2 - 8}" y="-12" width="${W + 16}" height="16" rx="5" fill="#2F3A44"/>`;
  return s; }
// the tank's water surface (tank units), for the flakes' fall
const TANKWY51 = -215;

/* ---------- the big scoop, held in Basil's pointing paw ---------- */
// the scoop: its handle in his curled fingers (sprite px 578, 278), running out to the right and down; a deep round cup at the end, tipped
// mouth-down over the tank. o.tilt (deg), o.shake (0..1: SHAKA-SHAKA), o.pour (flakes falling from the mouth), o.fallTo (sprite y of the water)
const SCP51 = { hx: 578, hy: 278, len: 150, cup: 46, tilt: 6, cupRot: 92 };
// the mouth's point (sprite px): the cup's centre at the handle's end, its mouth turned cupRot degrees from the handle (92: facing down)
const scoopMouth51 = (tilt = SCP51.tilt, cupRot = SCP51.cupRot) => { const a = tilt * Math.PI / 180, b = (tilt + cupRot) * Math.PI / 180, L = SCP51.len + SCP51.cup * .55, m = SCP51.cup * .9;
  return [SCP51.hx + L * Math.cos(a) + m * Math.cos(b), SCP51.hy + L * Math.sin(a) + m * Math.sin(b)]; };
const heldScoop51 = (o = {}) => (name, t) => { if (!/^basil_pointing/.test(name)) return ""; const sh = (o.shake || 0) * 9 * Math.sin(t * 22), tl = o.tilt === undefined ? SCP51.tilt : o.tilt, cr = SCP51.cupRot + sh, L = SCP51.len, C = SCP51.cup;
  let s = `<g transform="translate(${SCP51.hx} ${SCP51.hy}) rotate(${n2(tl)})">`
    + `<rect x="-26" y="-11" width="${L + 10}" height="22" rx="11" fill="#2E86DE" stroke="${INK51}" stroke-width="5"/><path d="M-10 -4 H${L - 20}" stroke="#fff" stroke-width="5" opacity=".4" stroke-linecap="round"/>`
    + `<g transform="translate(${n2(L + C * .55)} 0) rotate(${n2(cr)})"><g transform="rotate(90)"><path d="M${-C} ${-C * .9} Q${-C * 1.1} ${C * .9} 0 ${C * 1.0} Q${C * 1.1} ${C * .9} ${C} ${-C * .9}Z" fill="#3D9BF0" stroke="${INK51}" stroke-width="6" stroke-linejoin="round"/>`
    + [...Array(7)].map((_, i) => `<circle cx="${n2(-C * .7 + i * C * .23)}" cy="${n2(-C * .7 + 3 * Math.sin(i))}" r="6" fill="${FLK51[i % 5]}"/>`).join("") + `</g></g></g>`;
  if ((o.pour || 0) > .02) { const [mx, my] = scoopMouth51(tl, cr), fy = o.fallTo || my + 220;
    for (let i = 0; i < 26; i++) { const u = ((t * (1.1 + .5 * hash(i, 61)) + hash(i, 63)) % 1), x = mx - 34 + 68 * hash(i, 65) + 14 * Math.sin(t * 3 + i) * u, y = lerp(my, fy, u), r = 5 + 4 * hash(i, 67);
      s += `<path d="M${n2(x - r)} ${n2(y)} l${n2(r)} ${n2(-r * .6)} l${n2(r)} ${n2(r * .7)} l${n2(-r * .8)} ${n2(r * .5)}Z" fill="${FLK51[i % 5]}" stroke="${INK51}" stroke-width="1.4" opacity="${n2(o.pour * (u < .9 ? 1 : (1 - u) * 10))}"/>`; } }
  return s; };
// a pinch of flakes at his pointing paw's fingertip (sprite px 600, 216: the pointing finger), a few falling (the payoff)
const heldPinch51 = (o = {}) => (name, t) => { if (!/^basil_pointing/.test(name)) return ""; const fy = o.fallTo || 560, d = o.drop === undefined ? 1e9 : o.drop;
  let s = t < d ? [0, 1, 2, 3].map((i) => `<circle cx="${592 + i * 7}" cy="${n2(244 + (i % 2) * 6)}" r="6" fill="${FLK51[i]}" stroke="${INK51}" stroke-width="1.4"/>`).join("") : "";
  if (t >= d) for (let i = 0; i < 5; i++) { const u = clamp((t - d - i * .05) / .55); if (u <= 0 || u >= 1) continue; s += `<circle cx="${n2(596 + i * 8 + 10 * Math.sin(i * 2) * u)}" cy="${n2(lerp(248, fy, u * u))}" r="6" fill="${FLK51[i]}" stroke="${INK51}" stroke-width="1.4"/>`; }
  return s; };

/* ================================================================ the tablet (the ZOOM IN! source) ================================================================ */
// the Help Desk tablet on a small stand (origin = the stand's foot on the desk); its screen holds a photo of the panda mother and cub
const TAB51 = { w: 300, h: 210, y: -250 };
function tablet51(t) { const { w, h, y } = TAB51, id = e22id("tb51");
  return `<path d="M-40 0 L0 -60 L40 0Z" fill="#59616B" stroke="${INK51}" stroke-width="5"/><g transform="rotate(-4 0 ${y + h / 2})"><rect x="${-w / 2 - 14}" y="${y - 14}" width="${w + 28}" height="${h + 28}" rx="22" fill="#2B2F36" stroke="${INK51}" stroke-width="5"/>`
    + `<clipPath id="${id}"><rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath><g clip-path="url(#${id})"><rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" fill="#CFEAC0"/>`
    + `<g transform="translate(0 ${y + h + 10}) scale(.42)">${bamboo51(t, -260, 0, 520, { n: 5 })}${bamboo51(t, 300, 0, 560, { n: 5, ph: 2 })}${panda51(t, { x: -60 })}${panda51(t, { cub: 1, x: 190 })}</g></g>`
    + `<rect x="${-w / 2}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#fff" stroke-width="3" opacity=".4"/></g>`; }
const tabletScreen51 = () => [0, TAB51.y + TAB51.h / 2];

/* ================================================================ the giant pandas ================================================================ */
// a bamboo stalk from (x, y) upwards, length L: green segments with nodes and a few long pointed leaves; o.n leaves, o.ph (sway phase)
function bamboo51(t, x, y, L, o = {}) { const n = o.n === undefined ? 4 : o.n, sw = 2 * Math.sin(t * .9 + (o.ph || 0)), segs = 5;
  let s = `<g transform="translate(${x} ${y}) rotate(${n2(sw * .4 + (o.rot || 0))})"><path d="M0 0 V${-L}" stroke="#4F8F2E" stroke-width="30" stroke-linecap="round"/><path d="M0 0 V${-L}" stroke="url(#e51Bam)" stroke-width="22" stroke-linecap="round"/>`;
  for (let i = 1; i < segs; i++) s += `<path d="M-15 ${n2(-L * i / segs)} H15" stroke="#3E7A24" stroke-width="7" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) { const yy = -L * (.35 + .6 * i / Math.max(1, n)), sd = i % 2 ? 1 : -1, a = sd * (55 + 12 * (i % 3)) + sw * 2;
    s += `<g transform="translate(0 ${n2(yy)}) rotate(${n2(a - 90)})">${bamLeaf51(120 + 20 * (i % 2))}</g>`; }
  return s + `</g>`; }
// one long pointed bamboo leaf, from its base at (0, 0) along +x
const bamLeaf51 = (L = 130, col = "#6BBF45") => `<path d="M0 0 Q${n2(L * .35)} ${n2(-L * .13)} ${L} 0 Q${n2(L * .35)} ${n2(L * .13)} 0 0Z" fill="${col}" stroke="#2F6B1C" stroke-width="4" stroke-linejoin="round"/><path d="M4 0 H${n2(L * .85)}" stroke="#3E8A2A" stroke-width="2.5"/>`;
// the panda's parts (panda units, origin = the middle of its seat on the ground; facing the viewer, head turned a little): the head centre,
// the eye patches, the ears, the four legs (for the red traces and the labels). The cub is drawn at its own proportions (scale and head).
const PANDA51 = { head: [0, -330], eyeL: [-36, -336], eyeR: [36, -336], earL: [-74, -408], earR: [74, -408], armL: [-104, -150], armR: [104, -150], legL: [-92, -40], legR: [92, -40] };
function panda51(t, o = {}) { const cub = !!o.cub, k = cub ? .55 : 1, hk = cub ? 1.35 : 1, x = o.x || 0, br = 1 + .012 * Math.sin(t * 2.2 + x), blink = (t * .7 + x * .01) % 4 < .12;
  const H = PANDA51, hy = H.head[1], ink = INK51;
  // the body (white), the hind legs and feet (black, forward), the front legs (black) and the black band over the shoulders
  let s = `<ellipse cx="0" cy="8" rx="170" ry="20" fill="${ink}" opacity=".18"/>`;
  s += `<g transform="scale(1 ${n2(br)})"><ellipse cx="0" cy="-150" rx="140" ry="152" fill="url(#e51Fur)" stroke="${ink}" stroke-width="6"/>`
    + `<path d="M-132 -205 Q-150 -270 -86 -268 Q0 -262 86 -268 Q150 -270 132 -205 Q100 -232 0 -230 Q-100 -232 -132 -205Z" fill="#1E1B22" stroke="${ink}" stroke-width="5"/>`
    + `<path d="M-138 -200 Q-150 -120 -118 -80 Q-96 -60 -74 -86 Q-84 -150 -92 -214Z" fill="#1E1B22" stroke="${ink}" stroke-width="5"/><path d="M138 -200 Q150 -120 118 -80 Q96 -60 74 -86 Q84 -150 92 -214Z" fill="#1E1B22" stroke="${ink}" stroke-width="5"/>`
    + `<ellipse cx="-92" cy="-36" rx="62" ry="44" fill="#1E1B22" stroke="${ink}" stroke-width="5"/><ellipse cx="92" cy="-36" rx="62" ry="44" fill="#1E1B22" stroke="${ink}" stroke-width="5"/>`
    + `<ellipse cx="-104" cy="-26" rx="26" ry="18" fill="#4A4550"/><ellipse cx="104" cy="-26" rx="26" ry="18" fill="#4A4550"/></g>`;
  // the head (white, round), the ears (black, round), the eye patches (black, tilted), the eyes, the nose and the mouth
  const hh = (inner) => `<g transform="translate(0 ${n2(hy * (1 - hk) * .0)}) translate(0 ${hy}) scale(${hk}) translate(0 ${-hy})">${inner}</g>`;
  s += hh(`<circle cx="${H.earL[0]}" cy="${H.earL[1]}" r="36" fill="#1E1B22" stroke="${ink}" stroke-width="5"/><circle cx="${H.earR[0]}" cy="${H.earR[1]}" r="36" fill="#1E1B22" stroke="${ink}" stroke-width="5"/>`
    + `<ellipse cx="0" cy="${hy}" rx="104" ry="92" fill="url(#e51Fur)" stroke="${ink}" stroke-width="6"/>`
    + `<ellipse cx="${H.eyeL[0]}" cy="${H.eyeL[1]}" rx="25" ry="35" fill="#1E1B22" transform="rotate(32 ${H.eyeL[0]} ${H.eyeL[1]})"/><ellipse cx="${H.eyeR[0]}" cy="${H.eyeR[1]}" rx="25" ry="35" fill="#1E1B22" transform="rotate(-32 ${H.eyeR[0]} ${H.eyeR[1]})"/>`
    + (blink ? `<path d="M-46 -340 Q-36 -334 -26 -340 M26 -340 Q36 -334 46 -340" stroke="#fff" stroke-width="4" fill="none"/>` : `<circle cx="-33" cy="-342" r="9" fill="#fff"/><circle cx="-31" cy="-342" r="5.5" fill="#1E1B22"/><circle cx="33" cy="-342" r="9" fill="#fff"/><circle cx="31" cy="-342" r="5.5" fill="#1E1B22"/>`)
    + `<path d="M-15 -300 Q0 -308 15 -300 Q10 -288 0 -284 Q-10 -288 -15 -300Z" fill="#1E1B22"/><path d="M0 -284 V-276 M-12 -270 Q0 -262 12 -270" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`);
  if (o.stalk) s += `<g transform="translate(112 -128) rotate(24)"><path d="M0 0 V-200" stroke="#4F8F2E" stroke-width="22" stroke-linecap="round"/><path d="M0 0 V-200" stroke="url(#e51Bam)" stroke-width="15" stroke-linecap="round"/><path d="M-11 -100 H11" stroke="#3E7A24" stroke-width="5"/><g transform="translate(0 -190) rotate(-30)">${bamLeaf51(90)}</g><g transform="translate(0 -150) rotate(40)">${bamLeaf51(80)}</g></g>`
    + `<ellipse cx="114" cy="-132" rx="30" ry="24" fill="#1E1B22" stroke="${ink}" stroke-width="5"/>`;
  if (o.leaf) s += `<g transform="translate(118 -150) rotate(-62)">${bamLeaf51(330, "#78C84E")}</g><ellipse cx="116" cy="-146" rx="30" ry="24" fill="#1E1B22" stroke="${ink}" stroke-width="5"/>`;
  return `<g transform="translate(${x} 0) scale(${k})">${s}</g>`; }
// a part of a panda (x, k as drawn; cub: its head scaled about the head centre) on screen, the panda group at (gx, gy) scale gk
const pandaPt51 = (p, o = {}) => { const cub = !!o.cub, k = cub ? .55 : 1, hk = cub ? 1.35 : 1, x = o.x || 0, isHead = p[1] < -250 ? 1 : 0, hy = PANDA51.head[1];
  const lx = isHead ? p[0] * hk : p[0], ly = isHead ? hy + (p[1] - hy) * hk : p[1]; return [x + k * lx, k * ly]; };

/* ================================================================ the deer and the reserve ================================================================ */
// a deer, side view (FACES: right; origin = under its middle, at the hooves). o.fawn (small, white spots), o.graze (head down), o.op
function deer51(t, o = {}) { const f = !!o.fawn, k = f ? .64 : 1, ph = o.ph || 0, g = o.graze ? 1 : 0, tail = 5 * Math.sin(t * 3 + ph), ink = INK51, nod = g ? 0 : 2 * Math.sin(t * 1.1 + ph);
  const leg = (x0, top, knee, foot, w0, hind) => { const kx = x0 + knee, fx = x0 + foot; return `<path d="M${x0 - w0 / 2} ${top} Q${n2(kx - 9)} ${hind ? -70 : -64} ${n2(kx - 6)} -58 L${n2(fx - 5)} -6 L${n2(fx + 6)} -6 L${n2(kx + 6)} -58 Q${n2(kx + 9)} ${hind ? -76 : -70} ${x0 + w0 / 2} ${top}Z" fill="#8F582A" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/><path d="M${n2(fx - 7)} -8 h14 l2 8 h-18Z" fill="#2E2018"/>`; };
  const sw = (i) => 3 * Math.sin(t * 1.6 + ph + i);
  let s = `<ellipse cx="10" cy="4" rx="100" ry="10" fill="${ink}" opacity=".18"/>`;
  s += leg(-62, -128, -12 + sw(0), -4, 30, 1) + leg(60, -118, 2 + sw(1), 4, 22, 0);   // the far legs
  s += `<path d="M-96 -170 Q${n2(-112 - tail)} -160 ${n2(-108 - tail)} -146 Q-100 -150 -94 -158Z" fill="#F4EEE2" stroke="${ink}" stroke-width="3"/>`;
  const body = g ? "M-95 -165 C-95 -195 -40 -195 20 -190 C50 -188 74 -186 94 -168 L148 -76 C156 -62 166 -44 170 -26 L176 -8 C173 1 160 2 153 -4 L134 -30 C126 -44 116 -62 106 -82 L92 -116 C84 -112 72 -110 60 -110 L-60 -112 C-90 -112 -101 -130 -95 -165Z"
    : `M-95 -165 C-95 -195 -40 -195 20 -190 C50 -188 62 -195 78 -214 L${n2(104 + nod)} -262 C${n2(108 + nod)} -280 ${n2(128 + nod)} -284 ${n2(140 + nod)} -272 L${n2(168 + nod)} -246 C${n2(174 + nod)} -240 ${n2(170 + nod)} -230 ${n2(160 + nod)} -230 L${n2(128 + nod)} -236 C${n2(118 + nod)} -232 ${n2(110 + nod)} -222 108 -210 L96 -160 C92 -130 80 -112 60 -110 L-60 -112 C-90 -112 -101 -130 -95 -165Z`;
  s += `<path d="${body}" fill="url(#e51Deer)" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/>`;
  s += `<path d="M-62 -116 Q0 -104 66 -114" stroke="#EEDFC6" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="-86" cy="-150" rx="11" ry="17" fill="#F4EEE2"/>`;
  if (f) s += [[-60, -170], [-34, -176], [-8, -178], [18, -176], [44, -172], [-48, -150], [-22, -154], [4, -156], [30, -152], [-70, -146]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5.5" fill="#FFF6E6"/>`).join("");
  s += leg(-50, -128, -10 - sw(2), -2, 34, 1) + leg(72, -120, 4 - sw(3), 6, 24, 0);       // the near legs
  // the ears, the eye, the nose
  if (g) s += `<ellipse cx="146" cy="-92" rx="8" ry="20" fill="#9A6234" stroke="${ink}" stroke-width="4" transform="rotate(-30 146 -92)"/><circle cx="160" cy="-46" r="4.5" fill="#2E2018"/><circle cx="174" cy="-10" r="4" fill="#2E2018"/>`;
  else s += `<ellipse cx="${n2(108 + nod)}" cy="-286" rx="8" ry="20" fill="#9A6234" stroke="${ink}" stroke-width="4" transform="rotate(-32 ${n2(108 + nod)} -286)"/><ellipse cx="${n2(122 + nod)}" cy="-290" rx="8" ry="20" fill="#A86A36" stroke="${ink}" stroke-width="4" transform="rotate(-18 ${n2(122 + nod)} -290)"/>`
    + `<circle cx="${n2(132 + nod)}" cy="-262" r="5" fill="#2E2018"/><circle cx="${n2(133.5 + nod)}" cy="-263.5" r="1.6" fill="#fff"/><circle cx="${n2(166 + nod)}" cy="-240" r="4.5" fill="#2E2018"/>`;
  return `<g opacity="${n2(o.op === undefined ? 1 : o.op)}" transform="scale(${k})">${s}</g>`; }
// the reserve: sky, far trees, the grass, a wooden fence round the field (o.w the width, origin = the field's middle front); deer drawn by the caller
function reserve51(t, w = 1920, h = 1080, o = {}) { const gy = o.gy || h * .36;
  let s = `<rect x="0" y="0" width="${w}" height="${h}" fill="url(#e51Sky)"/>` + `<ellipse cx="${w * .8}" cy="${h * .12}" rx="${w * .07}" ry="${h * .03}" fill="#fff" opacity=".85"/><ellipse cx="${w * .3}" cy="${h * .08}" rx="${w * .05}" ry="${h * .025}" fill="#fff" opacity=".7"/>`;
  s += [...Array(9)].map((_, i) => { const x = w * (.03 + i * .12), r = w * (.05 + .02 * (i % 3)); return `<circle cx="${n2(x)}" cy="${n2(gy - r * .4)}" r="${n2(r)}" fill="${i % 2 ? "#4E9B3E" : "#5FAE4E"}"/>`; }).join("");
  s += `<rect x="0" y="${n2(gy)}" width="${w}" height="${n2(h - gy)}" fill="url(#e51Grass)"/>`;
  s += [...Array(40)].map((_, i) => { const x = hash(i, 71) * w, y = gy + 20 + hash(i, 73) * (h - gy - 30); return `<path d="M${n2(x)} ${n2(y)} l-6 -14 M${n2(x)} ${n2(y)} l0 -18 M${n2(x)} ${n2(y)} l6 -14" stroke="#4E9B3E" stroke-width="3" stroke-linecap="round"/>`; }).join("");
  // the fence along the back of the field
  const fy = gy + 6; s += `<path d="M0 ${n2(fy - 40)} H${w} M0 ${n2(fy - 18)} H${w}" stroke="#8A5A2B" stroke-width="7"/>` + [...Array(Math.ceil(w / 120) + 1)].map((_, i) => `<rect x="${i * 120 - 6}" y="${n2(fy - 60)}" width="12" height="64" rx="3" fill="#7A4A22"/>`).join("");
  return s; }
// the 10-YEAR clock: a dial filling by yr / 10, the year number big in the middle (origin = its centre)
function yearClock51(yr, o = {}) { const R = o.R || 90, a = clamp(yr / 10) * Math.PI * 2, x = R * Math.sin(a), y = -R * Math.cos(a), big = a > Math.PI ? 1 : 0;
  return `<g filter="url(#dropS)"><circle r="${R + 18}" fill="#fff" stroke="${INK51}" stroke-width="7"/></g><circle r="${R}" fill="#F3EEDC"/>`
    + (yr > .02 ? (yr >= 9.99 ? `<circle r="${R}" fill="#FFC83A"/>` : `<path d="M0 0 L0 ${-R} A${R} ${R} 0 ${big} 1 ${n2(x)} ${n2(y)}Z" fill="#FFC83A"/>`) : "")
    + [...Array(10)].map((_, i) => { const b = i / 10 * Math.PI * 2; return `<path d="M${n2((R - 4) * Math.sin(b))} ${n2(-(R - 4) * Math.cos(b))} L${n2((R + 10) * Math.sin(b))} ${n2(-(R + 10) * Math.cos(b))}" stroke="${INK51}" stroke-width="4"/>`; }).join("")
    + T(0, 18, String(Math.floor(yr + 1e-6)), 64, INK51) + T(0, R + 62, "YEARS", 36, INK51, { ls: 3 }); }
// a big count chip: "8 DEER" (origin = its centre)
const deerCount51 = (n, o = {}) => tpill(0, 0, `${n} DEER`, o.size || 56, o.fill || "#fff", o.ink || INK51, { w: 700 });
// the reserve's deer places (screen units of a full-frame reserve shot): 8 adults; fawns beside some
const DEER8 = [[330, 690, 0, 1], [600, 780, 1, -1], [860, 680, 2, 1], [1100, 800, 3, -1], [1330, 720, 4, 1], [1540, 840, 5, -1], [700, 940, 6, 1], [1220, 960, 7, -1]];
// a herd in a box (x0..x1, y0..y1, local); n adults shown, each fading by fade(i) 0..1; fawns: count; sc the deer scale
function herd51(t, n, o = {}) { const sc = o.sc || .8, fade = o.fade || (() => 1), fawns = o.fawns || 0, P_ = o.pts || DEER8;
  let s = ""; const all = P_.map(([x, y, i, d]) => ({ x, y, i, d, fawn: 0 })).slice(0, Math.max(n, 0));
  if (fawns) for (let j = 0; j < fawns; j++) { const p = P_[j * 2 % P_.length]; all.push({ x: p[0] + 110, y: p[1] + 40, i: 10 + j, d: p[3], fawn: 1 }); }
  all.sort((a, b) => a.y - b.y);
  for (const q of all) { const op = q.fawn ? (o.fawnOp === undefined ? 1 : o.fawnOp) : fade(q.i); if (op <= .01) continue;
    s += `<g transform="translate(${q.x} ${q.y}) scale(${n2(q.d * sc)} ${sc})">${deer51(t, { fawn: q.fawn, ph: q.i, graze: q.i % 3 === 1, op })}</g>`; }
  return s; }

/* ================================================================ the leaf's cells ================================================================ */
// a leaf's surface: box-like cells in rows (each row offset by half a cell), green walls; drawn over x0..x1, y0..y1 (local units); o.glow
// (0..1) makes every cell glow; o.light (a soft moving light)
const CW51 = 150, CH51 = 76;
const rowOff51 = (r) => Math.floor(hash(((r % 97) + 97) % 97, 23) * CW51);
function cells51(t, x0, y0, x1, y1, o = {}) { let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#A9D77A"/>`; const g = o.glow || 0;
  for (let r = Math.floor(y0 / CH51) - 1; r * CH51 < y1 + CH51; r++) { const off = rowOff51(r);
    for (let c = Math.floor((x0 - off) / CW51) - 1; c * CW51 + off < x1 + CW51; c++) { const x = c * CW51 + off, y = r * CH51, h = hash(r * 31 + c, 5), sh = .9 + .1 * h;
      s += `<rect x="${n2(x + 5)}" y="${n2(y + 5)}" width="${CW51 - 10}" height="${CH51 - 10}" rx="22" fill="url(#e51Cell)" stroke="#5E9F3A" stroke-width="4" opacity="${n2(sh)}"/><rect x="${n2(x + 18)}" y="${n2(y + 13)}" width="${CW51 - 56}" height="10" rx="5" fill="#fff" opacity=".3"/>`
        + (g > .02 ? `<rect x="${n2(x + 5)}" y="${n2(y + 5)}" width="${CW51 - 10}" height="${CH51 - 10}" rx="22" fill="#F6FFB8" opacity="${n2(g * (.35 + .25 * Math.sin(t * 4 + h * 6)))}"/>` : ""); } }
  if (o.light) s += `<ellipse cx="${n2((x0 + x1) / 2 + 300 * Math.sin(t * .4))}" cy="${n2((y0 + y1) / 2)}" rx="${(x1 - x0) * .5}" ry="${(y1 - y0) * .5}" fill="url(#e51Glow)" opacity=".35"/>`;
  return s; }
// one cell's rectangle (local units) at row r, column c, as drawn by cells51 (for the red trace and the label)
const cellRect51 = (r, c) => { const x = c * CW51 + rowOff51(r) + 5, y = r * CH51 + 5, w = CW51 - 10, h = CH51 - 10, q = 22; return { x, y, w, h, d: `M${x + q} ${y} H${x + w - q} Q${x + w} ${y} ${x + w} ${y + q} V${y + h - q} Q${x + w} ${y + h} ${x + w - q} ${y + h} H${x + q} Q${x} ${y + h} ${x} ${y + h - q} V${y + q} Q${x} ${y} ${x + q} ${y}Z` }; };

/* ================================================================ the school microscope (P3 ep07/things.js `microscope`, renamed) ================================================================ */
const micro51 = () => `<ellipse cx="0" cy="6" rx="190" ry="16" fill="${P.ink}" opacity=".22"/><path d="M-170 0 Q-176 -44 -130 -46 H130 Q176 -44 170 0z" fill="#3E4A66" stroke="#2B2147" stroke-width="6" stroke-linejoin="round"/><path d="M-140 -32 H60" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".3"/>
  <path d="M70 -44 Q150 -150 132 -300 Q118 -410 30 -440 L10 -396 Q70 -372 78 -290 Q88 -170 20 -60z" fill="#F4F6FA" stroke="#8D97B2" stroke-width="6" stroke-linejoin="round"/>
  <circle cx="92" cy="-190" r="30" fill="#3E4A66" stroke="#2B2147" stroke-width="5"/><circle cx="92" cy="-190" r="12" fill="#8D97B2"/><circle cx="104" cy="-118" r="19" fill="#3E4A66" stroke="#2B2147" stroke-width="5"/>
  <rect x="-70" y="-92" width="84" height="46" rx="12" fill="#3E4A66" stroke="#2B2147" stroke-width="5"/><ellipse cx="-28" cy="-96" rx="26" ry="9" fill="#FFE9A8"/>
  <rect x="-178" y="-204" width="270" height="22" rx="8" fill="#3E4A66" stroke="#2B2147" stroke-width="5"/><rect x="-92" y="-214" width="124" height="10" rx="3" fill="#DDF1FF" stroke="#8FB9D4" stroke-width="3"/>
  <g transform="translate(-28 -330) rotate(-14)"><rect x="-34" y="-190" width="68" height="200" rx="14" fill="#F4F6FA" stroke="#8D97B2" stroke-width="6"/><path d="M-18 -170 V-10" stroke="#fff" stroke-width="7" opacity=".6"/><rect x="-28" y="-228" width="56" height="44" rx="10" fill="#3E4A66" stroke="#2B2147" stroke-width="5"/></g>
  <g transform="translate(-22 -322)"><ellipse cx="0" cy="0" rx="54" ry="20" fill="#3E4A66" stroke="#2B2147" stroke-width="5"/><rect x="-14" y="6" width="26" height="56" rx="6" fill="#59616B" stroke="#2B2147" stroke-width="4"/></g>`;

/* ================================================================ the family (no names) ================================================================ */
// a person, head and shoulders, front view (origin = the chin; the head about 300 tall): o.who "mum" (long dark hair tucked behind her ears,
// a pink top), "dad" (short hair, a blue shirt), "girl" (two bunches, a yellow top); o.dimples (two small dimples by the smile), o.lobe
// "free" (the lobe hangs below where the ear joins the head) or "attached" (the ear's lower edge runs straight into the side of the head)
const PERSON51 = { dimL: [-58, -78], dimR: [58, -78], earL: [-122, -150], earR: [122, -150], lobeL: [-118, -100], lobeR: [118, -100] };
function person51(t, o = {}) { const who = o.who || "mum", skin = o.skin || (who === "dad" ? "#E2A877" : "#EDB98A"), hair = who === "girl" ? "#3A2A20" : who === "dad" ? "#2A211C" : "#24191A", ink = INK51, blink = (t * .6 + (who === "dad" ? 1.3 : who === "girl" ? 2.1 : 0)) % 4 < .12;
  const top = who === "dad" ? "#3C7BD8" : who === "girl" ? "#F5C33B" : "#E86A9A";
  const ear = (sd) => { const x = 122 * sd; if (o.lobe === "attached") return `<path d="M${x - 8 * sd} -196 Q${x + 26 * sd} -206 ${x + 30 * sd} -160 Q${x + 30 * sd} -124 ${x + 12 * sd} -112 Q${x + 2 * sd} -104 ${x - 10 * sd} -96" fill="${skin}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M${x + 4 * sd} -176 Q${x + 18 * sd} -170 ${x + 14 * sd} -148" stroke="${ink}" stroke-width="3.5" fill="none" opacity=".6"/>`;
    return `<path d="M${x - 8 * sd} -196 Q${x + 26 * sd} -206 ${x + 30 * sd} -160 Q${x + 30 * sd} -128 ${x + 18 * sd} -112 Q${x + 22 * sd} -88 ${x + 6 * sd} -84 Q${x - 8 * sd} -84 ${x - 8 * sd} -104" fill="${skin}" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M${x + 4 * sd} -176 Q${x + 18 * sd} -170 ${x + 14 * sd} -148" stroke="${ink}" stroke-width="3.5" fill="none" opacity=".6"/>`; };
  let s = `<path d="M-190 160 Q-180 40 -70 20 L70 20 Q180 40 190 160Z" fill="${top}" stroke="${ink}" stroke-width="6"/><path d="M-44 14 V40 Q0 70 44 40 V14Z" fill="${skin}" stroke="${ink}" stroke-width="5"/>`;
  if (who === "mum") s += `<path d="M-128 -170 Q-150 -40 -120 40 L-80 30 Q-110 -60 -104 -150Z" fill="${hair}"/><path d="M128 -170 Q150 -40 120 40 L80 30 Q110 -60 104 -150Z" fill="${hair}"/>`;
  if (who === "girl") s += `<circle cx="-150" cy="-200" r="40" fill="${hair}"/><circle cx="150" cy="-200" r="40" fill="${hair}"/><circle cx="-124" cy="-214" r="12" fill="#E8542E"/><circle cx="124" cy="-214" r="12" fill="#E8542E"/>`;
  s += ear(-1) + ear(1);
  s += `<ellipse cx="0" cy="-150" rx="122" ry="148" fill="${skin}" stroke="${ink}" stroke-width="6"/>`;
  s += who === "dad" ? `<path d="M-124 -170 Q-130 -300 0 -304 Q130 -300 124 -170 Q100 -250 0 -244 Q-100 -250 -124 -170Z" fill="${hair}"/>`
    : `<path d="M-126 -150 Q-140 -306 0 -306 Q140 -306 126 -150 Q104 -232 30 -240 Q-60 -250 -126 -150Z" fill="${hair}"/>`;
  s += blink ? `<path d="M-62 -160 Q-46 -152 -30 -160 M30 -160 Q46 -152 62 -160" stroke="${ink}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    : `<ellipse cx="-46" cy="-162" rx="12" ry="15" fill="${ink}"/><ellipse cx="46" cy="-162" rx="12" ry="15" fill="${ink}"/><circle cx="-42" cy="-167" r="4" fill="#fff"/><circle cx="50" cy="-167" r="4" fill="#fff"/>`;
  s += `<path d="M-66 -196 Q-46 -208 -26 -198 M26 -198 Q46 -208 66 -196" stroke="${hair}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M0 -150 Q-8 -118 4 -114" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>`;
  s += `<path d="M-40 -84 Q0 -50 40 -84" stroke="${ink}" stroke-width="6" fill="#fff" stroke-linecap="round"/><ellipse cx="-74" cy="-112" rx="18" ry="11" fill="#F08A8A" opacity=".45"/><ellipse cx="74" cy="-112" rx="18" ry="11" fill="#F08A8A" opacity=".45"/>`;
  if (o.dimples) s += `<path d="M-64 -86 Q-58 -76 -52 -86" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M52 -86 Q58 -76 64 -86" stroke="${ink}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  return s; }
// an ear close up in a circle (radius R): the side of the head, the ear; o.lobe "free" / "attached"; origin = the circle's centre
function earClose51(o = {}) { const R = o.R || 160, skin = o.skin || "#E2A877", id = e22id("ec51"), att = o.lobe === "attached";
  const ear = att ? `M-6 -122 Q60 -150 84 -70 Q100 -10 70 38 Q52 64 24 76 L-36 104` : `M-6 -122 Q60 -150 84 -70 Q100 -10 70 38 Q62 52 56 58 Q76 106 36 114 Q4 116 -4 84 L-20 70`;
  return `<clipPath id="${id}"><circle r="${R}"/></clipPath><g clip-path="url(#${id})"><rect x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" fill="${skin}"/>`
    + `<path d="M${-R} ${-R} H40 Q-30 -150 -60 -110 Q-80 -60 ${-R} -40Z" fill="#2A211C"/><path d="M-120 ${R} Q-40 120 -36 104" stroke="${INK51}" stroke-width="5" fill="none" opacity=".5"/>`
    + `<path d="${ear}" fill="#D58A55" stroke="${INK51}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><path d="M8 -96 Q58 -100 60 -40 Q60 0 30 20" stroke="${INK51}" stroke-width="5" fill="none" opacity=".55"/><path d="M14 -40 Q34 -36 30 -10" stroke="${INK51}" stroke-width="4" fill="none" opacity=".45"/></g>`
    + `<circle r="${R}" fill="none" stroke="#fff" stroke-width="10"/><circle r="${R}" fill="none" stroke="${INK51}" stroke-width="5"/>`; }
// the earlobe's outline in earClose51 units (for the red trace)
const lobeD51 = (att) => att ? "M70 38 Q52 64 24 76 L-36 104" : "M56 58 Q76 106 36 114 Q4 116 -4 84";

/* ================================================================ the card pictures ================================================================ */
// 1 THE SAME (8 deer, = 8) · 2 MORE (a crowded reserve) · 3 FEWER AND FEWER (two deer left)
function cardPic51(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#CDEBFF"/><rect x="-230" y="-40" width="460" height="200" fill="url(#e51Grass)"/><path d="M-230 -54 H230 M-230 -34 H230" stroke="#8A5A2B" stroke-width="5"/>`;
  const sp = n === 1 ? [[-150, 20], [-60, 0], [40, 24], [140, 4], [-170, 110], [-80, 90], [30, 120], [140, 100]] : n === 2 ? [[-170, 10], [-100, 30], [-30, 0], [40, 26], [110, 6], [180, 28], [-190, 100], [-120, 120], [-50, 90], [20, 120], [90, 96], [160, 124]] : [[-80, 60], [90, 90]];
  sp.sort((a, b) => a[1] - b[1]).forEach(([x, y], i) => { s += `<g transform="translate(${x} ${y}) scale(${(i % 2 ? -1 : 1) * .42} .42)">${deer51(t, { ph: i, graze: i % 3 === 1 })}</g>`; });
  s += T(160, -110, n === 1 ? "= 8" : n === 2 ? "8+" : "", 64, INK51);
  if (n === 3) s += `<path d="M130 -150 V-70 M100 -100 L130 -66 L160 -100" stroke="#C2410C" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (n === 2) s += `<path d="M60 -80 V-160 M30 -130 L60 -164 L90 -130" stroke="#1F8A4C" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  return s; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
const NTS51 = 50, NX51 = -650;
function easelP51(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK51, z = NTS51) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1180" height="110" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-746" r="28" fill="#4FA23A"/>` + T(-694, -733, "1", 38, "#fff") + row(NX51, -730, "All living things are made up of cells.") + `<path d="M-720 -672 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-656" width="1180" height="150" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const pre = "A young one gets", wrong = "all its characteristics from its mother.", ww = tw(wrong, NTS51, 700, FAM22);
  s += `<circle cx="-694" cy="-604" r="28" fill="#4FA23A"/>` + T(-694, -591, "2", 38, "#fff") + row(NX51, -588, pre) + row(NX51, -526, wrong, st > .5 ? "#8E86A8" : INK51);
  if (st > .02) s += `<path d="M${NX51 - 6} -542 H${n2(NX51 - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const z = NTS51 - 2, f1 = "A young one gets its characteristics", f2 = "from both its parents.", w1 = tw(f1, z, 700, FAM22), w2 = tw(f2, z, 700, FAM22), cid = e22id("nfx51"), u1 = clamp(fx * 1.9), u2 = clamp(fx * 1.9 - .9);
    s += `<clipPath id="${cid}a"><rect x="${NX51 - 40}" y="-500" width="${n2(u1 * (w1 + 60))}" height="70"/></clipPath><clipPath id="${cid}b"><rect x="${NX51 - 40}" y="-436" width="${n2(u2 * (w2 + 60))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><text x="${NX51}" y="-452" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f1)}</text><path d="M${NX51 - 30} -494 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX51}" y="-390" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  s += `<path d="M-720 -360 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: line 1 a small leaf of box-like cells; line 2 a small panda cub with its mother only (the mistake) -> the cub between its
  // mother AND its father (the fix), cross-faded
  { const id = e22id("ed51"); s += `<g transform="translate(560 -760) rotate(-12)"><clipPath id="${id}"><path d="M-110 0 Q-40 -60 110 0 Q-40 60 -110 0Z"/></clipPath><g clip-path="url(#${id})"><g transform="translate(-200 -70) scale(.42)">${cells51(t, 0, 0, 980, 340)}</g></g><path d="M-110 0 Q-40 -60 110 0 Q-40 60 -110 0Z" fill="none" stroke="#2F6B1C" stroke-width="5"/><path d="M-110 0 L-140 14" stroke="#2F6B1C" stroke-width="6" stroke-linecap="round"/></g>`; }
  const sw = clamp((fx - .3) / .5);
  s += OP(1 - sw, `<g transform="translate(530 -380) scale(.36)">${panda51(t, { x: -150 })}${panda51(t, { cub: 1, x: 150 })}</g>`);
  s += OP(sw, `<g transform="translate(540 -380) scale(.3)">${panda51(t, { x: -310 })}${panda51(t, { cub: 1, x: 0 })}${panda51(t, { x: 310 })}</g>`);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK51}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#DCEBFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#5B3FD6", { a: "start", ls: 5 }) + s; }
