// p5e11art.js: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind | Where Did the Water in the Laundry Go? | P5 EP11"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e10art.js; it reuses P4 EP2's HDB corridor (BG.cor02,
// ep02art.js), P4 EP10's electronic balance (ebalE10), P4 EP19's wiggly heat lines (heatLine19), P5 EP9's boiling beaker (hotBeaker59 /
// boilClose59) and ASK AN ADULT badge (adultBadge59), P5 EP10's dashed outline of the air (vapourZone510) and clear droplet (drop510). Every
// prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). Every name ends in 511 (EP5's lesson: a new name
// can clash with an older art file).
//   stool511          a small round plastic stool (origin its feet's middle; 240 wide, 250 tall; the seat top at y -250)
//   towelTower511     Basil's wet towel, rolled up tight, standing on its end like a tower (origin its foot's middle; 170 wide, 330 tall):
//                     the spiral on top, stripes, darker where wet; o.drip drops falling from its foot (DRIP!), o.puddle a little puddle
//   towelHung511      the same towel spread flat over a bamboo pole (origin the middle of the pole; 520 wide, 420 hanging): o.wet 0..1
//                     (darker, drips), o.flap (a time: it flaps in the breeze from then)
//   poleRack511       a laundry pole stand: two metal T-stands with two bamboo poles across (origin the middle of the floor line; w wide);
//                     o.shirts: school shirts on hangers on the back pole (o.wet 0..1)
//   shirt511          a white school shirt on a hanger (origin the hanger's hook top; 300 wide, 380 tall); o.wet 0..1 (a blue-grey wet
//                     patch and drips)
//   shirtClose511     the wet shirt's fabric close (screen units): the cotton weave, the wet patch (o.patch 0..1: it shrinks AT ITS EDGES);
//                     SHP511(p) is the patch outline (for the red trace)
//   plate511 / glass511   a wide dinner plate (origin its foot's middle, 420 wide) and a tall, narrow glass (origin its foot's middle; 110
//                     wide, 330 tall) with the same water: o.w 0..1 how much water is left (the plate's thin layer shrinks at its edges; the
//                     glass's level hardly moves)
//   jugPour511        a small measuring jug tilted to pour (origin its spout's tip), the stream falling o.len px
//   dish511           a shallow glass dish of water (origin its foot's middle; 600 wide): the water's TOP SURFACE drawn lit (DSH511 = its
//                     outline for the red trace)
//   field511          the ride: a sunny, breezy school field at the puddle's level (screen units): the sky, the sun, the school block far
//                     off, the grass; puddle511 the puddle itself (o.edge 1..0: it shrinks at its edges, a dark damp ring where the water
//                     was; o.gust ripples)
//   leafBoat511       a big green leaf afloat as the trio's boat (origin its deck's middle; 520 wide)
//   towelRig511       AB 2.4: a wire frame on a base with a paper towel held by two clips (origin the base's middle; 300 wide, 440 tall);
//                     o.fold (folded in half: a fold line, half the height, thicker), o.wet 0..1 (a soft grey tint)
//   lamp511           a table lamp, its shade facing the towel (o.dir -1: faces left); the warm glow cone
//   fan511            a small desk fan seen from the side, its blades turning, facing its towel (o.dir -1: faces left); air lines towards it
//   cardPic511        the three card pictures (1 THE TALL GLASS, 2 BOTH AT THE SAME TIME, 3 THE WIDE PLATE) and 0 the lock-in ring's picture
//   easelM511         Momo's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 "When there is wind, water evaporates faster." (correct),
//                     2 the mistake "Water can only evaporate when it boils." (o.strike: red through "only" and "when it boils."; o.fix: the
//                     green rewrite "Water can evaporate at any temperature." under it), 3 "When the surrounding temperature is higher, water
//                     evaporates faster." (correct); a doodle by each line (a small fan blowing on a towel; a small boiling beaker that
//                     cross-fades to a puddle under a mild sun after the fix; a thermometer by a towel)
// THE SCIENCE IN THE PICTURES: water vapour is never drawn (a dashed outline of the air, labelled; nothing visible rises from the shirt or the
// puddle); wet patches and puddles shrink AT THEIR EDGES; evaporation at the exposed surface, boiling with big bubbles all through the water;
// wiggly heat arrows go from the warm surroundings INTO the water at the surface; the lamp shade and the fan face their towel; identical frames,
// clips and paper towels; the balance reads in grams (the bench 2.4 numbers); the plate's thin water dries first, the glass still holds water.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e511Tow", [[0, "#FF9A78"], [1, "#E0603F"]], 1, 0)
  + lg("e511Bam", [[0, "#E7C77A"], [.5, "#F6E2A2"], [1, "#C9A55A"]]) + lg("e511Sky", [[0, "#5FB6F0"], [1, "#CDEEFF"]])
  + lg("e511Grass", [[0, "#7CC85A"], [1, "#4E9E3A"]]) + lg("e511Pud", [[0, "#9FD2F2"], [1, "#5E9FD0"]]) + lg("e511Glass", [[0, "#EAF6FD"], [1, "#CDE6F5"]], 1, 0)
  + lg("e511Leaf", [[0, "#8BD86A"], [1, "#3E9A35"]]) + lg("e511Water", [[0, "#B9E2FA"], [1, "#7FBFEA"]])
  + `<radialGradient id="e511Glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF3B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFE48A" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e511Sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFBE0"/><stop offset=".55" stop-color="#FFE06A"/><stop offset="1" stop-color="#FFD34D" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);
const INK511 = "#2B2147", FAM511 = "Atkinson Hyperlegible";
const h511 = (i, s = 1) => hash(i, s);
// a falling drop (a clear bead) at phase p (0..1) from y0 to y0 + d
const fallDrop511 = (x, y0, d, p, r = 9) => p <= 0 || p >= 1 ? "" : drop510(x, y0 + d * p * p, r, p < .85 ? 1 : (1 - p) / .15);

/* ================================================================ the cold open and the payoff ================================================================ */
function stool511(o = {}) { const c = o.col || "#E0483A", cd = o.dark || "#B5322A";
  return `<ellipse cx="0" cy="6" rx="140" ry="14" fill="${INK511}" opacity=".18"/>`
    + `<path d="M-100 -226 L-120 0 M100 -226 L120 0 M-40 -226 L-50 -6 M40 -226 L50 -6" stroke="${cd}" stroke-width="18" stroke-linecap="round"/>`
    + `<path d="M-108 -120 H108" stroke="${cd}" stroke-width="12" stroke-linecap="round"/>`
    + `<path d="M-120 -250 Q0 -232 120 -250 V-222 Q0 -204 -120 -222Z" fill="${cd}" stroke="${INK511}" stroke-width="6" stroke-linejoin="round"/>`
    + `<ellipse cx="0" cy="-250" rx="120" ry="26" fill="${c}" stroke="${INK511}" stroke-width="6"/><ellipse cx="0" cy="-252" rx="30" ry="7" fill="${cd}"/>`; }
// the rolled towel tower: a cylinder 170 x 330, the spiral on top; wet (darker); drips from its foot
function towelTower511(t, o = {}) { const w = 78, H = 330, wob = 2 * Math.sin(t * 1.3), edge = (x, i) => n2(x + 5 * Math.sin(i * 2.1));
  let s = `<ellipse cx="0" cy="4" rx="${w + 14}" ry="16" fill="${INK511}" opacity=".18"/>`;
  if (o.puddle) s += `<ellipse cx="18" cy="4" rx="${n2(110 * o.puddle)}" ry="${n2(18 * o.puddle)}" fill="#9FD2F2" opacity=".75" stroke="#5E95B8" stroke-width="3"/>`;
  // the soft rolled body: wavy terry-cloth sides, darker where soaked (the lower half), stripes near both ends, a fabric texture of small loops
  let L = `M${-w} ${-H}`, R = `L${w} ${-H}`; for (let i = 1; i <= 8; i++) { const y = -H + i * (H - 14) / 8; L += ` L${edge(-w, i)} ${n2(y)}`; } for (let i = 8; i >= 1; i--) { const y = -H + i * (H - 14) / 8; R = ` L${edge(w, i + 3)} ${n2(y)}` + R; }
  s += `<g transform="rotate(${n2(wob * .3)} 0 0)"><path d="${L} Q0 16 ${w} -14 ${R.slice(1)} Z" fill="url(#e511Tow)" stroke="${INK511}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-w + 6} -170 Q0 -150 ${w - 6} -170 V-16 Q0 10 ${-w + 6} -16Z" fill="#9E2E16" opacity=".4"/>`
    + [-H + 52, -H + 74, -62, -40].map((y) => `<path d="M${-w + 6} ${y} Q0 ${y + 20} ${w - 6} ${y}" stroke="#F4F1E6" stroke-width="9" fill="none" opacity=".85"/>`).join("")
    + [...Array(26)].map((_, i) => `<circle cx="${n2(-w + 14 + h511(i, 21) * (2 * w - 28))}" cy="${n2(-H + 100 + h511(i, 22) * (H - 190))}" r="3.5" fill="#FFFFFF" opacity=".25"/>`).join("")
    + `<ellipse cx="0" cy="${-H}" rx="${w}" ry="28" fill="#FFA586" stroke="${INK511}" stroke-width="7"/>`
    + [62, 46, 30, 15].map((r, i) => `<ellipse cx="${-4 + i * 2}" cy="${-H + 1}" rx="${r}" ry="${n2(r * .36)}" fill="none" stroke="#C0452A" stroke-width="5"/>`).join("")
    + `<path d="M${w - 6} ${-H + 6} Q${w + 30} ${-H + 60} ${w + 12} ${-H + 150} L${w - 4} ${-H + 140} Q${w + 8} ${-H + 70} ${w - 16} ${-H + 18}Z" fill="#F0704F" stroke="${INK511}" stroke-width="5" stroke-linejoin="round"/></g>`;
  s += [-50, -10, 30, 60].map((x, i) => drop510(x, -22 + 6 * (i % 2), 8)).join("");
  if (o.drip) for (let i = 0; i < 4; i++) { const p = ((t * .9 + i * .27) % 1); s += fallDrop511(-48 + i * 34, -8, o.drip, p, 8); }
  return s; }
// the towel spread flat over a pole: the pole across the top, the two halves hanging (front and back), stripes; o.flap: billows in the breeze
function towelHung511(t, o = {}) { const wet = clamp(o.wet || 0), W = 260, L = 400, fl = o.flap === undefined ? 0 : clamp((t - o.flap) / .6), f = (x, y) => fl * (16 * Math.sin(t * 5.5 + x / 90 + y / 140) + 10 * (y / L));
  const col = wet > .5 ? "#D9573A" : "#FF9A78", cB = wet > .5 ? "#B5432A" : "#E0603F";
  const sheet = (dx, k) => { let d = `M${-W} 0`; for (let i = 0; i <= 10; i++) { const x = -W + i * W / 5; d += ` L${n2(x + f(x, 0) * .2)} 0`; }
    for (let i = 0; i <= 8; i++) { const y = L * i / 8; d += ` L${n2(W + f(W, y) * k)} ${n2(y + Math.abs(f(W, y)) * .3)}`; }
    for (let i = 10; i >= 0; i--) { const x = -W + i * W / 5, y = L + 10 * Math.sin(i * 1.3) * fl; d += ` L${n2(x + f(x, L) * k)} ${n2(y)}`; }
    for (let i = 8; i >= 0; i--) { const y = L * i / 8; d += ` L${n2(-W + f(-W, y) * k)} ${n2(y)}`; } return d + "Z"; };
  let s = `<path d="${sheet(0, .7)}" transform="translate(-14 -6)" fill="${cB}" stroke="${INK511}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="${sheet(0, 1)}" fill="${col}" stroke="${INK511}" stroke-width="7" stroke-linejoin="round"/>`
    + [L - 70, L - 44].map((y) => `<path d="M${-W + 6} ${y} H${W - 6}" stroke="#F6E7D0" stroke-width="10" opacity=".85" transform="translate(${n2(f(0, y) * .8)} 0)"/>`).join("");
  if (wet > .02) for (let i = 0; i < 5; i++) { const p = ((t * .8 + i * .21) % 1); s += fallDrop511(-200 + i * 100, L + 6, 160 * wet, p, 9 * wet + 2); }
  return `<path d="M${-W - 140} 0 H${W + 140}" stroke="#A98A4A" stroke-width="26" stroke-linecap="round"/><path d="M${-W - 140} -4 H${W + 140}" stroke="url(#e511Bam)" stroke-width="20" stroke-linecap="round"/>`
    + [-W - 60, -40, W + 70].map((x) => `<path d="M${x} -12 V12" stroke="#9A7A3A" stroke-width="5"/>`).join("") + s; }
// a white school shirt on a hanger (origin the hook's top); o.wet: a blue-grey wet patch and drips; o.dx a small sway
function shirt511(t, o = {}) { const wet = clamp(o.wet || 0), sw = 3 * Math.sin(t * 1.6 + (o.ph || 0));
  let s = `<g transform="rotate(${n2(sw)} 0 0)"><path d="M0 0 q-14 -2 -14 14 q0 12 14 18" fill="none" stroke="#8E9AA8" stroke-width="5"/><path d="M0 32 L-130 80 H130Z" fill="none" stroke="#8E9AA8" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-40 60 L-150 96 L-196 190 L-140 214 L-112 160 L-112 380 H112 V160 L140 214 L196 190 L150 96 L40 60 Q0 86 -40 60Z" fill="#FFFFFF" stroke="${INK511}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M-40 60 L-8 116 L0 94 L8 116 L40 60" fill="#F2F4F7" stroke="${INK511}" stroke-width="5" stroke-linejoin="round"/><path d="M0 100 V376" stroke="#D5DCE4" stroke-width="4"/>`
    + [140, 200, 260, 320].map((y) => `<circle cx="10" cy="${y}" r="5" fill="#D5DCE4"/>`).join("") + `<path d="M40 150 h44 v40 h-44z" fill="none" stroke="#D5DCE4" stroke-width="4"/>`;
  if (wet > .02) { s += `<path d="M-100 ${n2(380 - 220 * wet)} Q-40 ${n2(330 - 240 * wet)} 20 ${n2(370 - 200 * wet)} Q80 ${n2(320 - 220 * wet)} 104 ${n2(372 - 190 * wet)} V372 H-104Z" fill="#9FB8CC" opacity="${n2(.55 * wet + .15)}"/>`;
    for (let i = 0; i < 3; i++) { const p = ((t * .7 + i * .33 + (o.ph || 0)) % 1); s += fallDrop511(-60 + i * 60, 384, 120, p, 7); } }
  return s + `</g>`; }
// the pole stand: two metal T-stands (feet, upright, a forked top) and two bamboo poles across; shirts hang from the front pole
function poleRack511(t, o = {}) { const w = o.w || 1100, h = o.h || 620, x0 = -w / 2, x1 = w / 2;
  const stand = (x) => `<path d="M${x - 70} 0 L${x} -40 L${x + 70} 0" stroke="#6E7A86" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${x} -40 V${-h}" stroke="#8E9AA8" stroke-width="16" stroke-linecap="round"/><path d="M${x - 40} ${-h - 30} L${x} ${-h} L${x + 40} ${-h - 30}" stroke="#8E9AA8" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  let s = `<ellipse cx="0" cy="6" rx="${w / 2 + 60}" ry="16" fill="${INK511}" opacity=".12"/>` + stand(x0 + 40) + stand(x1 - 40)
    + `<path d="M${x0 - 60} ${-h - 18} H${x1 + 60}" stroke="#A98A4A" stroke-width="28" stroke-linecap="round"/><path d="M${x0 - 60} ${-h - 22} H${x1 + 60}" stroke="url(#e511Bam)" stroke-width="22" stroke-linecap="round"/>`
    + [x0 + 140, x0 + 420, 120, x1 - 200].map((x) => `<path d="M${x} ${-h - 32} V${-h - 6}" stroke="#9A7A3A" stroke-width="5"/>`).join("");
  (o.shirts || []).forEach(([x, wet, ph]) => { s += TF(x, -h - 10, o.sk || .8, shirt511(t, { wet, ph })); });
  return s; }

/* ================================================================ ZOOM IN! ================================================================ */
// the wet patch outline at size p (0..1): an irregular blob, centre (960, 600)
const SHP511 = (p, cx = 960, cy = 600) => { let d = ""; for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI * 2, r = p * (380 + 70 * Math.sin(a * 3 + 1) + 40 * Math.cos(a * 5)); d += (i ? " L" : "M") + `${n2(cx + Math.cos(a) * r * 1.25)} ${n2(cy + Math.sin(a) * r * .8)}`; } return d + "Z"; };
function shirtClose511(t, o = {}) { const p = o.patch === undefined ? .8 : o.patch, cx = o.cx || 960, cy = o.cy || 600;
  let s = `<rect width="1920" height="1080" fill="#F7F9FB"/>`;
  for (let y = 0; y < 1080; y += 18) s += `<path d="M0 ${y} H1920" stroke="#E3E8EE" stroke-width="3"/>`;
  for (let x = 0; x < 1920; x += 18) s += `<path d="M${x} 0 V1080" stroke="#EDF0F4" stroke-width="2"/>`;
  s += `<path d="M1560 0 V1080" stroke="#D5DCE4" stroke-width="6"/>` + [140, 420, 700, 980].map((y) => `<circle cx="1600" cy="${y}" r="22" fill="#FFFFFF" stroke="#C9D2DC" stroke-width="5"/><circle cx="1592" cy="${y - 4}" r="3" fill="#C9D2DC"/><circle cx="1608" cy="${y + 4}" r="3" fill="#C9D2DC"/>`).join("");
  if (p > .02) s += `<path d="${SHP511(p, cx, cy)}" fill="#9FB8CC" opacity=".55"/><path d="${SHP511(p * .7, cx, cy + 20)}" fill="#8AA6BE" opacity=".35"/>`
    + [[-.4, -.1], [.2, .25], [.45, -.2], [-.15, .35]].map(([a, b], i) => drop510(cx + a * 900 * p, cy + b * 600 * p, 14 + 4 * (i % 2), .8)).join("");
  return s; }
// a wide dinner plate (origin its foot's middle; 420 wide): the thin layer of water (o.w 0..1) shrinks at its edges
function plate511(t, o = {}) { const w = o.w === undefined ? 1 : clamp(o.w), r = 210;
  let s = `<ellipse cx="0" cy="4" rx="${r + 10}" ry="22" fill="${INK511}" opacity=".18"/><ellipse cx="0" cy="-14" rx="${r}" ry="52" fill="#FFFFFF" stroke="${INK511}" stroke-width="6"/>`
    + `<ellipse cx="0" cy="-10" rx="${r - 46}" ry="34" fill="#EEF2F6" stroke="#C9D2DC" stroke-width="4"/>`;
  if (w > .02) s += `<ellipse cx="0" cy="-10" rx="${n2((r - 50) * Math.sqrt(w))}" ry="${n2(32 * Math.sqrt(w))}" fill="url(#e511Water)" opacity=".85" stroke="#5E95B8" stroke-width="3"/><ellipse cx="${n2(-40 * Math.sqrt(w))}" cy="-20" rx="${n2(40 * Math.sqrt(w))}" ry="6" fill="#fff" opacity=".7"/>`;
  return s; }
// a tall, narrow glass (origin its foot's middle; 110 wide, 330 tall); o.w 0..1 the water left (the 50 ml fills it to about 250)
function glass511(t, o = {}) { const w = o.w === undefined ? 1 : clamp(o.w), W = 55, H = 330, lv = -18 - 230 * (.82 + .18 * w), wob = 2 * Math.sin(t * 2), id = e18id("gl511");
  const g = `M${-W} ${-H} L${-W + 6} -10 Q${-W + 8} 0 ${-W + 20} 0 H${W - 20} Q${W - 8} 0 ${W - 6} -10 L${W} ${-H}`;
  return `<ellipse cx="0" cy="4" rx="${W + 16}" ry="12" fill="${INK511}" opacity=".18"/><path d="${g}Z" fill="url(#e511Glass)" opacity=".55"/>`
    + `<clipPath id="${id}"><path d="${g}Z"/></clipPath><g clip-path="url(#${id})"><rect x="${-W}" y="${n2(lv + wob)}" width="${2 * W}" height="${n2(-lv)}" fill="url(#e511Water)" opacity=".85"/><ellipse cx="0" cy="${n2(lv + wob)}" rx="${W - 4}" ry="7" fill="#DDF1FD" stroke="#5E95B8" stroke-width="3"/></g>`
    + `<path d="${g}" fill="none" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/><ellipse cx="0" cy="${-H}" rx="${W}" ry="9" fill="none" stroke="#5E95B8" stroke-width="6"/><path d="M${-W + 16} ${-H + 30} V-40" stroke="#fff" stroke-width="8" opacity=".7" stroke-linecap="round"/>`; }
// a small measuring jug tilted to pour (origin its spout's tip); the stream falls o.len
function jugPour511(t, o = {}) { const L = o.len || 200, on = o.on === undefined ? 1 : o.on;
  return (on > .02 ? `<path d="M0 0 Q6 ${n2(L * .4)} 2 ${L}" stroke="#7FBFEA" stroke-width="12" fill="none" stroke-linecap="round" opacity="${n2(on)}"/>` : "")
    + `<g transform="rotate(-38)"><path d="M0 0 L-30 18 L-40 210 Q-40 230 -20 230 H140 Q160 230 160 210 L150 18 Z" fill="url(#e511Glass)" opacity=".7" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-34 120 H154 V210 Q154 224 140 224 H-20 Q-34 224 -34 210Z" fill="url(#e511Water)" opacity=".85"/><path d="M150 40 Q210 60 200 140 Q196 170 156 170" fill="none" stroke="#5E95B8" stroke-width="12"/>`
    + [70, 110, 150].map((y) => `<path d="M-30 ${y} h24" stroke="#5E95B8" stroke-width="4"/>`).join("") + `</g>`; }
// a shallow glass dish of water (origin its foot's middle; 600 wide); its top surface lit
const DSH511 = (k = 1) => `M${-270 * k} ${-62 * k} a${270 * k} ${40 * k} 0 1 0 ${540 * k} 0 a${270 * k} ${40 * k} 0 1 0 ${-540 * k} 0`;
function dish511(t, o = {}) { const lit = clamp(o.lit || 0), wob = 1.5 * Math.sin(t * 2.2);
  return `<ellipse cx="0" cy="6" rx="330" ry="30" fill="${INK511}" opacity=".18"/><path d="M-300 -70 L-280 -6 Q-276 6 -260 6 H260 Q276 6 280 -6 L300 -70" fill="url(#e511Glass)" opacity=".6" stroke="#5E95B8" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-286 -40 L-280 -8 Q-276 2 -262 2 H262 Q276 2 280 -8 L286 -40Z" fill="url(#e511Water)" opacity=".8"/>`
    + `<ellipse cx="0" cy="${n2(-62 + wob)}" rx="270" ry="40" fill="#BFE4FA" stroke="#5E95B8" stroke-width="4"/>`
    + (lit > .02 ? `<ellipse cx="0" cy="${n2(-62 + wob)}" rx="270" ry="40" fill="#FFFFFF" opacity="${n2(.45 * lit)}"/>` : "")
    + [[-120, -70], [40, -56], [150, -72]].map(([x, y]) => `<path d="M${x - 40} ${n2(y + wob)} q20 -6 40 0 t40 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".8"/>`).join("")
    + `<ellipse cx="0" cy="-70" rx="300" ry="44" fill="none" stroke="#5E95B8" stroke-width="6"/>`; }

/* ================================================================ the ride: the puddle on the school field ================================================================ */
// the field at the puddle's level (screen units): sky, sun, clouds drifting, the school block and fence far off, grass to the horizon (y 470)
function field511(t, o = {}) { const hz = o.hz || 470, gust = clamp(o.gust || 0);
  let s = `<rect width="1920" height="${hz + 20}" fill="url(#e511Sky)"/><circle cx="${o.sunX || 1620}" cy="${o.sunY || 140}" r="190" fill="url(#e511Sun)"/><circle cx="${o.sunX || 1620}" cy="${o.sunY || 140}" r="70" fill="#FFF3A0"/>`;
  for (let i = 0; i < 4; i++) { const x = ((i * 560 + t * (14 + 40 * gust)) % 2400) - 240, y = 90 + 60 * (i % 2); s += `<g opacity=".9"><ellipse cx="${n2(x)}" cy="${y}" rx="120" ry="34" fill="#fff"/><ellipse cx="${n2(x + 70)}" cy="${y - 20}" rx="80" ry="34" fill="#fff"/></g>`; }
  // the school block far off and its fence
  s += `<rect x="260" y="${hz - 150}" width="620" height="150" fill="#F1E6D2" stroke="#B9A98A" stroke-width="4"/>` + [0, 1, 2].map((r) => [...Array(8)].map((_, c) => `<rect x="${290 + c * 74}" y="${hz - 136 + r * 44}" width="46" height="26" fill="#9CC9E8"/>`).join("")).join("")
    + `<rect x="250" y="${hz - 160}" width="640" height="14" fill="#C2410C"/>` + `<path d="M0 ${hz - 30} H1920" stroke="#8E9AA8" stroke-width="4"/>` + [...Array(40)].map((_, i) => `<path d="M${i * 50} ${hz - 34} V${hz}" stroke="#8E9AA8" stroke-width="3"/>`).join("");
  s += `<rect y="${hz}" width="1920" height="${1080 - hz}" fill="url(#e511Grass)"/>`;
  for (let i = 0; i < 70; i++) { const x = h511(i, 3) * 1920, y = hz + 10 + h511(i, 4) ** 1.6 * (1080 - hz), k = .4 + (y - hz) / (1080 - hz), b = (6 + 10 * gust) * Math.sin(t * (2 + 4 * gust) + i);
    s += `<path d="M${n2(x)} ${n2(y)} q${n2(b * .5)} ${n2(-14 * k)} ${n2(b)} ${n2(-30 * k)} M${n2(x + 10 * k)} ${n2(y)} q${n2(b * .4)} ${n2(-12 * k)} ${n2(b * .8 + 8 * k)} ${n2(-24 * k)}" stroke="#3E8A30" stroke-width="${n2(3 + 2 * k)}" fill="none" stroke-linecap="round"/>`; }
  if (gust > .02) for (let i = 0; i < 6; i++) { const x = ((t * 900 + i * 380) % 2400) - 300, y = 220 + i * 120; s += `<path d="M${n2(x)} ${y} q60 -16 120 0 t120 0" stroke="#FFFFFF" stroke-width="7" fill="none" opacity="${n2(.6 * gust)}" stroke-linecap="round"/>`; }
  return s; }
// the puddle (screen units), centre (cx, cy), half-sizes rx, ry at edge = 1; it shrinks at its edges (o.edge), the damp ring stays dark
function puddle511(t, cx, cy, rx, ry, o = {}) { const e = clamp(o.edge === undefined ? 1 : o.edge), g = clamp(o.gust || 0);
  const shape = (k) => { let d = ""; for (let i = 0; i <= 28; i++) { const a = i / 28 * Math.PI * 2, wv = 1 + .06 * Math.sin(a * 4 + 1) + .04 * Math.cos(a * 7); d += (i ? " L" : "M") + `${n2(cx + Math.cos(a) * rx * k * wv)} ${n2(cy + Math.sin(a) * ry * k * wv)}`; } return d + "Z"; };
  let s = `<path d="${shape(1.04)}" fill="#6B5A3A" opacity=".55"/><path d="${shape(1.0)}" fill="#7E6A48" opacity=".5"/>`;
  if (e > .02) { const id = e18id("pd511"); s += `<path d="${shape(e)}" fill="url(#e511Pud)" stroke="#3E6E9A" stroke-width="5"/><clipPath id="${id}"><path d="${shape(e)}"/></clipPath><g clip-path="url(#${id})">`
    + [...Array(7)].map((_, i) => { const y = cy - ry + (i + .5) * 2 * ry / 7, x = cx - rx + ((t * (30 + 160 * g) + i * 170) % (2 * rx)); return `<path d="M${n2(x - 70)} ${n2(y)} q35 ${n2(-8 - 10 * g)} 70 0 t70 0" stroke="#FFFFFF" stroke-width="${n2(4 + 3 * g)}" fill="none" opacity=".7"/>`; }).join("")
    + `<ellipse cx="${n2(cx + rx * .35)}" cy="${n2(cy - ry * .3)}" rx="${n2(rx * .25)}" ry="${n2(ry * .18)}" fill="#FFFBE0" opacity=".55"/></g>`; }
  return s; }
// the leaf boat (origin its deck's middle; 520 wide): a big green leaf, its edges curled up, the midrib and veins; it bobs
function leafBoat511(t, k = 1) { const W = 260, b = 6 * Math.sin(t * 2.2);
  return TF(0, b, k, `<ellipse cx="0" cy="34" rx="${W + 30}" ry="22" fill="#2F5E8A" opacity=".35"/><path d="M${-W - 40} -10 Q${-W + 40} 60 0 62 Q${W - 40} 60 ${W + 40} -30 Q${W - 10} 6 0 8 Q${-W + 20} 6 ${-W - 40} -10Z" fill="url(#e511Leaf)" stroke="${INK511}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-W - 40} -10 Q${-W + 20} -22 0 -18 Q${W - 30} -20 ${W + 40} -30 Q${W - 10} 6 0 8 Q${-W + 20} 6 ${-W - 40} -10Z" fill="#A8E08A" stroke="${INK511}" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M${-W - 30} -8 Q0 0 ${W + 30} -26" stroke="#5E9A3A" stroke-width="5" fill="none"/>` + [-180, -100, -20, 60, 140].map((x) => `<path d="M${x} -6 l40 -12 M${x} -4 l36 10" stroke="#6FAE4A" stroke-width="3"/>`).join("")
    + `<path d="M${W + 40} -30 q30 -10 44 -40" stroke="#5E9A3A" stroke-width="8" fill="none" stroke-linecap="round"/>`); }

/* ================================================================ side by side: AB 2.4, drying paper towels ================================================================ */
// the wire frame on its base with a paper towel held by two clips (origin the base's middle); o.fold: folded in half; o.wet 0..1
function towelRig511(t, o = {}) { const wet = clamp(o.wet === undefined ? 1 : o.wet), fold = !!o.fold, sw = (o.sway || 0) * Math.sin(t * 7 + (o.ph || 0));
  const tw0 = 200, th = fold ? 140 : 280, ty = -400, tc = wet > .02 ? "#E3E9EE" : "#FFFFFF";
  let s = `<ellipse cx="0" cy="6" rx="190" ry="14" fill="${INK511}" opacity=".16"/><rect x="-170" y="-24" width="340" height="24" rx="8" fill="#8E9AA8" stroke="${INK511}" stroke-width="5"/>`
    + `<path d="M-140 -24 V-440 M140 -24 V-440 M-150 -430 H150" stroke="#9AA5B1" stroke-width="12" stroke-linecap="round"/>`;
  const tp = `M${-tw0 / 2} ${ty} H${tw0 / 2} L${n2(tw0 / 2 + sw)} ${ty + th} H${n2(-tw0 / 2 + sw)}Z`;
  s += `<path d="${tp}" fill="${tc}" stroke="${INK511}" stroke-width="5" stroke-linejoin="round"/>`
    + [...Array(fold ? 4 : 8)].map((_, i) => `<path d="M${-tw0 / 2 + 10} ${ty + 30 + i * 32} H${tw0 / 2 - 10}" stroke="#D5DCE4" stroke-width="3" transform="translate(${n2(sw * (i * 32 + 30) / th)} 0)"/>`).join("");
  if (wet > .02) s += `<path d="${tp}" fill="#8FB0C8" opacity="${n2(.32 * wet)}"/>`;
  if (fold) s += `<path d="M${n2(-tw0 / 2 + sw)} ${ty + th} H${n2(tw0 / 2 + sw)}" stroke="${INK511}" stroke-width="9" stroke-linecap="round"/><path d="M${-tw0 / 2 + 6} ${ty + 8} L${n2(-tw0 / 2 + 6 + sw)} ${ty + th - 8}" stroke="#C9D2DC" stroke-width="10"/>`;
  s += [-60, 60].map((x) => `<path d="M${x - 18} ${ty - 34} h36 v30 l-6 18 h-24 l-6 -18z" fill="#2B2B33" stroke="${INK511}" stroke-width="4" stroke-linejoin="round"/><path d="M${x - 10} ${ty - 34} q10 -24 20 0" stroke="#B9C3CD" stroke-width="5" fill="none"/>`).join("");
  return s; }
// a table lamp (origin its base's middle), its shade tilted to face the towel (o.dir 1: faces right, -1: left); the warm glow
function lamp511(t, o = {}) { const d = o.dir || 1, on = o.on === undefined ? 1 : o.on;
  return `<g transform="scale(${d} 1)">` + (on > .02 ? `<path d="M120 -360 L560 -560 L560 -100 Z" fill="url(#e511Glow)" opacity="${n2(on * (.85 + .1 * Math.sin(t * 9)))}"/>` : "")
    + `<ellipse cx="0" cy="4" rx="120" ry="14" fill="${INK511}" opacity=".18"/><path d="M-100 0 Q-100 -34 0 -38 Q100 -34 100 0Z" fill="#3E4450" stroke="${INK511}" stroke-width="6"/>`
    + `<path d="M0 -36 L-40 -230 L40 -340" stroke="#59616B" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-40" cy="-230" r="14" fill="#8E9AA8" stroke="${INK511}" stroke-width="5"/>`
    + `<g transform="translate(40 -340) rotate(-28)"><path d="M-20 -60 L140 -110 L170 60 L-10 40Z" fill="#E0A21A" stroke="${INK511}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="150" cy="-24" rx="30" ry="88" fill="#FFF3B0" stroke="${INK511}" stroke-width="6"/></g></g>`; }
// a small desk fan seen from the side (origin its base's middle), facing its towel (o.dir 1: right, -1: left): the blades spin (a blur
// with moving tips), air lines blow towards the towel
function fan511(t, o = {}) { const d = o.dir || 1, on = o.on === undefined ? 1 : o.on, sp = t * 24;
  let s = `<ellipse cx="0" cy="4" rx="120" ry="14" fill="${INK511}" opacity=".18"/><path d="M-110 0 Q-110 -30 0 -34 Q110 -30 110 0Z" fill="#E9EEF3" stroke="${INK511}" stroke-width="6"/><rect x="-14" y="-230" width="28" height="200" rx="10" fill="#C9D2DC" stroke="${INK511}" stroke-width="5"/>`
    + `<path d="M-70 -300 Q-90 -230 -30 -210 H40 Q60 -260 40 -300Z" fill="#C9D2DC" stroke="${INK511}" stroke-width="6"/>`
    + `<ellipse cx="80" cy="-260" rx="${n2(40 + 6 * Math.abs(Math.sin(sp)))}" ry="150" fill="#DDF1FD" opacity=".5"/>`
    + [0, 1, 2].map((i) => { const a = sp + i * 2.09; return `<ellipse cx="80" cy="${n2(-260 + 120 * Math.sin(a))}" rx="16" ry="34" fill="#3A86FF" opacity=".75"/>`; }).join("")
    + `<ellipse cx="80" cy="-260" rx="44" ry="160" fill="none" stroke="#59616B" stroke-width="7"/>` + [-110, -50, 10, 70, 130].map((y) => `<path d="M${50} ${-260 + y} H112" stroke="#8E9AA8" stroke-width="3"/>`).join("")
    + `<circle cx="80" cy="-260" r="18" fill="#59616B"/>`;
  if (on > .02) for (let i = 0; i < 4; i++) { const p = ((t * 1.6 + i * .25) % 1), x = 140 + p * 260, y = -340 + i * 50; s += `<path d="M${n2(x)} ${y} q30 -10 60 0 t60 0" stroke="#5E95B8" stroke-width="6" fill="none" opacity="${n2(on * .8 * Math.sin(p * Math.PI))}" stroke-linecap="round"/>`; }
  return `<g transform="scale(${d} 1)">${s}</g>`; }

/* ================================================================ the cards ================================================================ */
// the three card pictures (inside the card's 440 x 320 window, origin its middle): the plate and the glass on one table; 1 the glass lit
// (a tick by it), 2 both lit with "=", 3 the plate lit; 0: a "?" over each (the lock-in ring)
function cardPic511(t, n) { const bgc = ["#E6F1FB", "#E6F1FB", "#FFF0D8", "#E2F5E6"][n];
  let s = `<rect x="-230" y="-230" width="460" height="460" fill="${bgc}"/><rect x="-230" y="110" width="460" height="120" fill="#D9B98A"/>`
    + TF(-95, 132, .55, plate511(t, {})) + TF(120, 140, .62, glass511(t, {}));
  const ring = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${P.sun}" stroke-width="10"/><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${INK511}" stroke-width="3"/>`;
  if (n === 1) s += ring(120, 40, 70, 140);
  if (n === 2) s += ring(-95, 120, 140, 44) + ring(120, 40, 70, 140) + T(10, -100, "=", 90, INK511);
  if (n === 3) s += ring(-95, 120, 140, 44);
  if (n === 0) s += [[-95, -30], [120, -150]].map(([x, y]) => TF(x, y, .7, `<circle r="40" fill="#FFD34D" stroke="${INK511}" stroke-width="6"/>` + T(0, 22, "?", 60, INK511))).join("");
  return s; }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
const NTS511 = 44, NX511 = -650;
function easelM511(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK511, z = NTS511) => `<text x="${n2(x)}" y="${y}" font-family="${FAM511}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const g = fx > .02 ? 66 : 0;
  // line 1 (correct): two rows
  s += band(0, -826, 150) + num(1, -776) + row(NX511, -760, "When there is wind, water") + row(NX511, -702, "evaporates faster.");
  // line 2 (the mistake): "Water can only evaporate when it boils." with "only" and "when it boils." struck through; the green rewrite under it
  const y2 = -654, p0 = "Water can ", w0 = "only", p1 = " evaporate ", w1 = "when it boils.", X = (str) => NX511 + tw(str, NTS511, 700, FAM511);
  const xO = X(p0), xO2 = X(p0 + w0), xW = X(p0 + w0 + p1), xW2 = X(p0 + w0 + p1 + w1);
  s += `<path d="M-720 ${y2 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 6, 96 + g) + num(2, y2 + 42)
    + row(NX511, y2 + 58, p0) + row(xO, y2 + 58, w0, st > .5 ? "#8E86A8" : INK511) + row(xO2, y2 + 58, p1) + row(xW, y2 + 58, w1, st > .5 ? "#8E86A8" : INK511);
  if (st > .02) { const u1 = clamp(st * 2), u2 = clamp(st * 2 - 1);
    s += `<path d="M${n2(xO - 6)} ${y2 + 43} H${n2(xO - 6 + (xO2 - xO + 12) * u1)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
      + (u2 > 0 ? `<path d="M${n2(xW - 6)} ${y2 + 43} H${n2(xW - 6 + (xW2 - xW + 12) * u2)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "Water can evaporate at any temperature.", w = tw(f1, 42, 700, FAM511), cid = e18id("mfx511");
    s += `<clipPath id="${cid}"><rect x="${NX511 - 40}" y="${y2 + 72}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="66"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX511 + 4} ${y2 + 88} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX511 + 40}" y="${y2 + 120}" font-family="${FAM511}" font-weight="700" font-size="42" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // line 3 (correct): two rows
  const y3 = y2 + 106 + g;
  s += `<path d="M-720 ${y3 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 6, 150) + num(3, y3 + 42) + row(NX511, y3 + 58, "When the surrounding temperature is") + row(NX511, y3 + 116, "higher, water evaporates faster.");
  // the doodles (right column): 1 a small fan blowing on a towel; 2 a boiling beaker (cross-fades to a puddle under a mild sun after the fix);
  // 3 a thermometer by a towel
  const bx = 590, sw = clamp((fx - .3) / .5);
  s += TF(bx - 70, -690, .32, fan511(t, {})) + TF(bx + 70, -690, .32, towelRig511(t, { wet: 1 }));
  const bk = hotBeaker59(t, { boil: 1 });
  s += OP(1 - sw, TF(bx, y2 + 92, .3, bk.back + bk.front)) + OP(sw, `<circle cx="${bx + 50}" cy="${y2 + 6}" r="22" fill="#FFE06A" stroke="${INK511}" stroke-width="4"/>` + `<ellipse cx="${bx - 20}" cy="${y2 + 74}" rx="70" ry="16" fill="url(#e511Pud)" stroke="#3E6E9A" stroke-width="4"/>`);
  s += `<rect x="${bx - 92}" y="${y3 - 4}" width="22" height="110" rx="11" fill="#fff" stroke="${INK511}" stroke-width="4"/><rect x="${bx - 86}" y="${y3 + 30}" width="10" height="66" fill="#E0302A"/><circle cx="${bx - 81}" cy="${y3 + 104}" r="16" fill="#E0302A" stroke="${INK511}" stroke-width="4"/>`
    + TF(bx + 40, y3 + 134, .3, towelRig511(t, { wet: 1 }));
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK511}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${560 + g}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE9C2"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#B0561E", { a: "start", ls: 5 }) + s; }
