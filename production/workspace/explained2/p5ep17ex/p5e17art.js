// p5e17art.js: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide | What's in the Air You Breathe Out? | P5 EP17"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e16art.js; it reuses EP16's respiratory outline, head in
// profile and ride grounds (resp516, head516, ride*516), EP10's droplet and magnifier (drop510, magnifier510, lensClip510) and EP19's wiggly
// heat lines (heatLine19). Every prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). Every name ends in
// 517 (EP5's lesson: a new name can clash with an older art file).
//   BG.party517       the void deck (vdp4) dressed for a birthday party: bunting, a HAPPY BIRTHDAY! banner, a cake on the round table
//   balloon517        a party balloon (origin its knot; r its radius; o.half: half blown up, smaller and pear-shaped; o.str: the string
//                     length); balloonBunch517: a bunch HANGING from a party stand's hook (origin its foot; fix 12 Dec), o.tag 0..1 the payoff's tag hung on it
//                     (EXHALED AIR · LESS OXYGEN · MORE CARBON DIOXIDE)
//   heldBalloon517    Basil holds a balloon by its neck in the paws of his SITTING (talking) painting (lib.js o.held); o.grow 0..1
//   pane517           a cool glass window pane on a stand (origin its feet's middle): o.fog 0..1 a fog patch (tiny water droplets),
//                     o.smile (Pip's finger smiley drawn through the fog)
//   fogClose517       the fog close up (screen units): the glass on the right, the breath coming from the left (a dotted path, nothing
//                     drawn: water vapour cannot be seen), wiggly heat arrows from the breath INTO the cooler glass, the droplets on it
//   tube517           a test tube of limewater (origin its round bottom; 120 wide, 560 tall): clear limewater, o.milk 0..1 milky white;
//                     o.straw a straw down into it (o.bub 0..1 bubbles); o.pipe the hand pump's rubber tube down into it
//   rack517           a wooden test-tube rack (origin its middle bottom; n slots, gap)
//   pump517           a small rubber hand pump (a squeeze bulb), its tube leaving to the right; o.sq 0..1 squeezed
//   hand517           a pupil's hand (code art), holding a straw (origin the grip)
//   badge517          a round-ended safety badge (FOR TESTING ONLY, BLOW OUT ONLY)
//   mirror517         a cool hand mirror (origin the glass's middle; r): o.fog 0..1 a fog patch, o.fade 0..1 the fog fading from its edges
//   mrt517            a cool MRT train window (screen units): the outside soft behind, o.fog a fog patch from a breath
//   gridIO517         a 100-square grid for INHALED or EXHALED air (AB 4.2B): nitrogen 78 | 78, oxygen 21 | 16, carbon dioxide 0 (a tiny
//                     sliver: about 0.04) | 4 (about 4.4), other gases 1 | 2; o.hl dims all but one gas
//   cardPic517        the three card pictures (two bars, IN and OUT, the oxygen in each: 1 NONE AT ALL, 2 LESS, 3 MORE) and 0 the lock-in's
//   easelM517         Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 3: "Exhaled air has less nitrogen than
//                     inhaled air." (o.strike: red through "less nitrogen than"; o.fix: the green rewrite "The amount of nitrogen stays the
//                     same."; the line 3 doodle cross-fades from a smaller OUT nitrogen bar to two equal bars)
// THE SCIENCE IN THE PICTURES (P5 vocabulary): inhaled and exhaled air are both mixtures of gases; exhaled air has less oxygen (but still
// some), more carbon dioxide and more water vapour; the nitrogen stays the same. Gases are never drawn as if seen (the breath is clear: arrows
// and a dotted path only; water vapour is never drawn; the fog is tiny water droplets); limewater is clear before the test and milky white
// (cloudy) after; the straw is only blown OUT through; never particles or molecules.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e517Glass", [[0, "#DDF1FB", .85], [.5, "#F4FBFF", .6], [1, "#CFE8F6", .85]], 1, 1) + lg("e517Wood", [[0, "#C98A52"], [1, "#8A5A30"]])
  + lg("e517Lime", [[0, "#F2FAFF", .16], [1, "#CDE8F7", .3]]) + lg("e517Milk", [[0, "#FFFFFF"], [1, "#E9ECEA"]]) + lg("e517TubeG", [[0, "#FFFFFF", .7], [.3, "#EAF6FF", .15], [.75, "#FFFFFF", .05], [1, "#FFFFFF", .55]], 1, 0)
  + rg("e517Fog", [[0, "#FFFFFF", .97], [.7, "#EEF3F6", .9], [1, "#FFFFFF", 0]]) + lg("e517Mirror", [[0, "#5E9CC6"], [.55, "#8CC0E2"], [1, "#4E88B4"]], 1, 1)
  + lg("e517City", [[0, "#8EC9F0"], [1, "#DDF2FF"]]) + lg("e517Train", [[0, "#E6ECF2"], [1, "#B8C4D0"]]) + lg("e517Bulb", [[0, "#E2574C"], [1, "#9E2A22"]], 1, 1))(window.XDEFSE4C);
const INK517 = INK516, FAM517 = "Atkinson Hyperlegible";
const GAS517 = { n: GAS516.n, o: GAS516.o, c: GAS516.c, r: "#B9AE98" };   // the grid colours: nitrogen, oxygen, carbon dioxide, other gases
let _i517 = 0; const id517 = (p) => p + "517_" + (++_i517);
const BAL517 = ["#FF4D6D", "#FFB703", "#3A86FF", "#8338EC", "#06D6A0", "#FB5607"];

/* ================================================================ the party (the void deck, vdp4) ================================================================ */
// bunting swags across the top, a HAPPY BIRTHDAY! banner on the back wall (over the letterboxes), a cake on the round table (x 860, top y 752)
const PARTY517 = { tx: 860, ty: 752, gy: 905 };
const bunting517 = (x0, x1, y, sag, n, seed) => { let s = `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}" stroke="#7A5A3A" stroke-width="5" fill="none"/>`;
  for (let i = 1; i < n; i++) { const u = i / n, x = lerp(x0, x1, u), yy = y + 4 * sag * u * (1 - u); s += `<path d="M${n2(x - 26)} ${n2(yy)} L${n2(x + 26)} ${n2(yy)} L${n2(x)} ${n2(yy + 58)}Z" fill="${BAL517[(i + seed) % 6]}" stroke="#FFFFFF" stroke-width="3"/>`; }
  return s; };
BG.party517 = () => bg("vdp4") + bunting517(-200, 700, 92, 70, 11, 0) + bunting517(700, 1500, 96, 64, 10, 2) + bunting517(1500, 2120, 88, 60, 8, 4)
  + `<g transform="translate(980 212)"><path d="M-430 0 Q0 40 430 0 L430 96 Q0 136 -430 96Z" fill="#FFF6DA" stroke="#C9A24A" stroke-width="6"/>${T(0, 80, "HAPPY BIRTHDAY!", 66, "#E04A6A", { ls: 4, x: `stroke="#7A2A3A" stroke-width="4" paint-order="stroke"` })}</g>`
  + `<g transform="translate(${PARTY517.tx} ${PARTY517.ty})"><rect x="-74" y="-64" width="148" height="64" rx="10" fill="#FFF0F4" stroke="#C9637E" stroke-width="5"/><path d="M-74 -40 Q-50 -24 -26 -40 Q0 -24 26 -40 Q50 -24 74 -40" stroke="#F48CA2" stroke-width="10" fill="none"/>${[-40, 0, 40].map((x) => `<rect x="${x - 5}" y="-100" width="10" height="36" fill="${BAL517[(x / 40 + 4) % 6]}"/><path d="M${x} -116 q8 10 0 16 q-8 -6 0 -16" fill="#FFC83A"/>`).join("")}</g>`;
// one balloon: origin its knot; r its radius; o.half half blown up (smaller, pear-shaped); o.str the string's length (down), o.sw a sway
function balloon517(t, r, col, o = {}) { const h = o.half ? r * 1.25 : r * 1.18, w = o.half ? r * .78 : r, sw = o.sway === undefined ? 0 : o.sway;
  let s = "";
  if (o.str) s += `<path d="M0 0 q${n2(10 + sw)} ${n2(o.str * .35)} 0 ${n2(o.str * .65)} t${n2(-4 - sw * .5)} ${n2(o.str * .35)}" stroke="#7E7E88" stroke-width="${n2(Math.max(2.5, r * .03))}" fill="none"/>`;
  const b = `M0 ${n2(-r * .1)} C${n2(-w * 1.05)} ${n2(-r * .25)} ${n2(-w * 1.1)} ${n2(-h * 1.62)} 0 ${n2(-h * 1.65)} C${n2(w * 1.1)} ${n2(-h * 1.62)} ${n2(w * 1.05)} ${n2(-r * .25)} 0 ${n2(-r * .1)}Z`;
  const body = `<path d="${b}" fill="${col}" stroke="${INK517}" stroke-width="${n2(Math.max(3, r * .05))}" stroke-linejoin="round"/>`
    + `<path d="M${n2(-r * .13)} ${n2(r * .05)} L0 ${n2(-r * .12)} L${n2(r * .13)} ${n2(r * .05)}Z" fill="${col}" stroke="${INK517}" stroke-width="${n2(Math.max(2.5, r * .04))}" stroke-linejoin="round"/>`;
  // fix 12 Dec (audit): o.hang = the balloon HANGS from its knot (a mouth-blown balloon does not float: exhaled air is not lighter than room air)
  if (o.hang) return s + `<g transform="scale(1 -1)">${body}</g><ellipse cx="${n2(-w * .38)}" cy="${n2(h * .62)}" rx="${n2(w * .16)}" ry="${n2(h * .26)}" fill="#FFFFFF" opacity=".55" transform="rotate(-18 ${n2(-w * .38)} ${n2(h * .62)})"/>`;
  s += body + `<ellipse cx="${n2(-w * .38)}" cy="${n2(-h * 1.12)}" rx="${n2(w * .16)}" ry="${n2(h * .28)}" fill="#FFFFFF" opacity=".55" transform="rotate(18 ${n2(-w * .38)} ${n2(-h * 1.12)})"/>`;
  return s; }
// a bunch of balloons (fix 12 Dec, audit: mouth-blown balloons do not float, exhaled air is not lighter than room air): the bunch HANGS by its
// strings from the hook of a wooden party stand (origin the stand's foot, its hook at y -800); each balloon hangs from its knot and sways a
// little like a pendulum; o.tag 0..1 hangs the payoff's tag on the pole; o.add 0..1 Basil's red balloon tied on (the payoff)
function balloonBunch517(t, k = 1, o = {}) { const HK = [0, -800], B = [[-120, -640, 4], [-40, -700, 1], [70, -670, 2], [150, -590, 3], [-160, -550, 0], [40, -570, 5]].slice(0, o.n || 6);
  let s = `<ellipse cx="0" cy="4" rx="110" ry="16" fill="${INK517}" opacity=".18"/><path d="M-80 0 H80" stroke="#7E4F27" stroke-width="22" stroke-linecap="round"/><rect x="-11" y="${HK[1] - 10}" width="22" height="${-HK[1] + 4}" rx="8" fill="url(#e517Wood)" stroke="#5A361C" stroke-width="4"/>`
    + `<path d="M0 ${HK[1] - 4} q0 -34 30 -34 q30 0 30 30" stroke="#5E5E68" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const H = [HK[0] + 58, HK[1] - 6], add = clamp(o.add || 0), all = add > .02 ? [...B, [-10, -530, 0, add]] : B;
  for (const [x, y, c, a = 1] of all) { const an = .05 * Math.sin(t * 1.3 + c * 1.7), dx = x - H[0], dy = y - H[1], sx = H[0] + dx * Math.cos(an) - dy * Math.sin(an), sy = H[1] + dx * Math.sin(an) + dy * Math.cos(an);
    s += `<path d="M${H[0]} ${H[1]} Q${n2((H[0] + sx) / 2 + 6 * Math.sin(t * 1.1 + c))} ${n2((H[1] + sy) / 2)} ${n2(sx)} ${n2(sy)}" stroke="#7E7E88" stroke-width="3" fill="none"/>` + TF(sx, sy, a < 1 ? spring(a * .45, 0, .45) : 1, balloon517(t, 82, BAL517[c], { hang: 1 }), n2(an * 57)); }
  if (o.tag > .02) { const a = clamp(o.tag * 2), sc = lerp(1.5, 1, eo(clamp(o.tag * 1.4)));
    s += OP(a, TF(-20, -260, sc, `<path d="M20 -40 V-20" stroke="#7E7E88" stroke-width="4"/><g transform="rotate(${n2(3 * Math.sin(t * 1.5))})"><g filter="url(#dropS)"><path d="M-170 -20 H150 L180 40 L150 100 H-170Z" fill="#FFFDF6" stroke="${INK517}" stroke-width="6" stroke-linejoin="round"/></g><circle cx="140" cy="40" r="10" fill="none" stroke="${INK517}" stroke-width="4"/>`
      + T(-14, 22, "EXHALED AIR", 36, INK517) + T(-14, 58, "LESS OXYGEN", 28, GAS517.o) + T(-14, 90, "MORE CARBON DIOXIDE", 22, GAS517.c) + `</g>`)); }
  return TF(0, 0, k, s); }
// Basil's SITTING (talking) painting: both paws meet in front of his tummy (sprite px about 486, 520): he holds a balloon by its neck there;
// the balloon leans out to the side (never over his face); o.grow(t) 0..1 how far it is blown up
const BALAT517 = [486, 530];
function heldBalloon517(o = {}) { return (name, t) => { if (!/^basil_sit_/.test(name)) return ""; const g = typeof o.grow === "function" ? o.grow(t) : (o.grow === undefined ? 1 : o.grow);
  return `<g transform="translate(${BALAT517[0]} ${BALAT517[1]}) rotate(${n2(68 + 3 * Math.sin(t * 2))})">${balloon517(t, lerp(46, 98, eo(g)), o.col || BAL517[0], { half: g < .99 })}</g>`; }; }

/* ================================================================ the cool window pane on a stand ================================================================ */
// origin = its feet's middle; 560 wide, the glass from y -880 to -260; o.fog 0..1 a fog patch on it; o.smile 0..1 Pip's finger smiley in it
function fogPatch517(t, cx, cy, rx, ry, a, seed = 1) { if (a <= .02) return ""; let s = `<ellipse cx="${n2(cx)}" cy="${n2(cy)}" rx="${n2(rx)}" ry="${n2(ry)}" fill="url(#e517Fog)" opacity="${n2(a)}"/>`;
  for (let i = 0; i < 110; i++) { const an = hash(i, seed) * Math.PI * 2, rr = Math.sqrt(hash(i, seed + 1)) * .85; s += `<circle cx="${n2(cx + Math.cos(an) * rx * rr)}" cy="${n2(cy + Math.sin(an) * ry * rr)}" r="${n2(2.5 + 3 * hash(i, seed + 2))}" fill="#FFFFFF" stroke="#7FA4BE" stroke-width="1.2" opacity="${n2(a * (.7 + .25 * Math.sin(t * 2.2 + i * 1.3)))}"/>`; }
  return s; }
function pane517(t, o = {}) { const fog = clamp(o.fog || 0); let s = `<ellipse cx="0" cy="6" rx="300" ry="22" fill="${INK517}" opacity=".18"/>`;
  s += `<path d="M-180 0 L-150 -240 M180 0 L150 -240" stroke="#7E4F27" stroke-width="22" stroke-linecap="round"/><rect x="-230" y="-14" width="160" height="22" rx="8" fill="#8A5A30"/><rect x="70" y="-14" width="160" height="22" rx="8" fill="#8A5A30"/>`;
  s += `<rect x="-290" y="-900" width="580" height="660" rx="18" fill="url(#e517Wood)" stroke="#5A361C" stroke-width="6"/><rect x="-256" y="-866" width="512" height="592" rx="8" fill="url(#e517Glass)" stroke="#8FBCD6" stroke-width="5"/>`;
  s += `<path d="M-200 -820 L-120 -820 M-220 -760 L-60 -760" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".7"/><path d="M150 -420 L220 -490" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
  s += fogPatch517(t, 0, -560, 190, 150, fog, 7);
  if (o.smile > .02) s += OP(o.smile * fog, `<circle cx="0" cy="-560" r="92" fill="none" stroke="#CFE8F6" stroke-width="16"/><circle cx="-32" cy="-586" r="11" fill="#CFE8F6"/><circle cx="32" cy="-586" r="11" fill="#CFE8F6"/><path d="M-46 -536 Q0 -496 46 -536" stroke="#CFE8F6" stroke-width="14" fill="none" stroke-linecap="round"/>`);
  return s; }
// the fog close up (screen units): the cooler glass on the right (from x gx), the warm breath coming in from the left (a dotted path: water vapour
// cannot be seen), wiggly heat arrows from the breath INTO the glass (o.heat 0..1), the droplets on the glass (o.d 0..1), a magnifier on them
function fogClose517(t, o = {}) { const gx = o.gx || 1120, d = clamp(o.d === undefined ? 1 : o.d), h = clamp(o.heat || 0);
  let s = `<rect width="1920" height="1080" fill="#FFF3E4"/><rect x="${gx}" width="${1920 - gx}" height="1080" fill="url(#e517Glass)"/><rect x="${gx - 22}" width="26" height="1080" fill="url(#e517Wood)" stroke="#5A361C" stroke-width="4"/>`;
  s += `<path d="M${gx + 60} 120 L${gx + 260} 80 M${gx + 120} 960 L${gx + 300} 900" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity=".6"/>`;
  // the breath: a dotted path from the left to the glass (nothing drawn inside: it is clear)
  s += `<path d="M80 560 Q500 500 ${gx - 40} 560" stroke="#C98A52" stroke-width="10" fill="none" stroke-dasharray="4 28" stroke-linecap="round" stroke-dashoffset="${n2(-t * 60)}"/>`
    + `<path d="M80 640 Q560 700 ${gx - 40} 640" stroke="#C98A52" stroke-width="10" fill="none" stroke-dasharray="4 28" stroke-linecap="round" stroke-dashoffset="${n2(-t * 60)}"/>`;
  // the heat leaving the breath INTO the cooler glass
  if (h > .02) s += [430, 600, 770].map((y, i) => heatLine19(t, gx - 330, y, gx - 30, y + (i - 1) * 14, { u: clamp(h * 1.4 - i * .15), col: "#FF7A1A", ph: i * 1.7, w: 12, amp: 14 })).join("");
  // the droplets on the glass (tiny, clear, beading)
  for (let i = 0; i < 46; i++) { const x = gx + 40 + hash(i, 3) * (1880 - gx - 60), y = 140 + hash(i, 4) * 820, r = 8 + 10 * hash(i, 5); s += drop510(x, y, r, clamp(d * 1.6 - hash(i, 6) * .6)); }
  return s; }

/* ================================================================ the limewater test ================================================================ */
// a test tube (origin its round bottom's lowest point; 120 wide, 560 tall); the limewater fills the lower half: clear (a faint tint, a glint)
// or milky white (o.milk); o.straw: a straw from above into the liquid; o.pipe: the pump's rubber tube from above; o.bub 0..1 bubbles
function tube517(t, o = {}) { const w = 120, h = 560, lv = -300, m = clamp(o.milk || 0), id = id517("tb"), bub = clamp(o.bub || 0);
  const body = `M${-w / 2} ${-h} V${-w / 2} A${w / 2} ${w / 2} 0 0 0 ${w / 2} ${-w / 2} V${-h}`;
  let s = `<clipPath id="${id}"><path d="${body}Z"/></clipPath>`;
  s += `<path d="${body}" fill="#FFFFFF" fill-opacity=".25" stroke="none"/>`;
  s += `<g clip-path="url(#${id})"><rect x="${-w / 2}" y="${lv}" width="${w}" height="${-lv + 10}" fill="url(#e517Lime)"/>${OP(m, `<rect x="${-w / 2}" y="${lv}" width="${w}" height="${-lv + 10}" fill="url(#e517Milk)"/>`)}<path d="M${-w / 2} ${lv} H${w / 2}" stroke="#9FC6DE" stroke-width="5"/>`;
  if (bub > .02) for (let i = 0; i < 9; i++) { const u = (t * 1.1 + i / 9) % 1, x = (o.straw ? 8 : -6) + 18 * Math.sin(i * 2.7 + t * 3), y = lerp(-30, lv + 10, u); s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(7 + 6 * hash(i, 9))}" fill="#FFFFFF" fill-opacity=".5" stroke="#7FB3D3" stroke-width="3" opacity="${n2(bub)}"/>`; }
  s += `</g>`;
  if (o.straw) s += `<rect x="-6" y="-1300" width="26" height="${1300 - 40}" rx="8" fill="#FFFFFF" stroke="#E04A6A" stroke-width="4"/>${[...Array(14)].map((_, i) => `<path d="M-6 ${-1280 + i * 90} L20 ${-1250 + i * 90}" stroke="#E04A6A" stroke-width="8"/>`).join("")}`;
  if (o.pipe) s += `<path d="M-14 -40 V${-h - 60} Q-14 ${-h - 160} ${o.pipe[0]} ${o.pipe[1]}" stroke="#6E5A4A" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-14 -40 V${-h - 60} Q-14 ${-h - 160} ${o.pipe[0]} ${o.pipe[1]}" stroke="#A88E76" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  s += `<path d="${body}" fill="url(#e517TubeG)" stroke="#6FA9C9" stroke-width="7" stroke-linejoin="round"/><path d="M${-w / 2 - 8} ${-h} H${w / 2 + 8}" stroke="#6FA9C9" stroke-width="10" stroke-linecap="round"/>`;
  s += `<path d="M${-w * .3} ${-h + 40} V${-w * .7}" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity=".75"/>`;
  return s; }
// a wooden rack (origin its middle bottom): two shelves, n holes (gap apart); the tubes stand in it (their bottoms at y -30)
const rack517 = (n = 2, gap = 300) => { const W = (n - 1) * gap + 280; return `<ellipse cx="0" cy="6" rx="${W / 2 + 40}" ry="20" fill="${INK517}" opacity=".18"/><rect x="${-W / 2}" y="-30" width="${W}" height="30" rx="8" fill="#A9703C" stroke="#7E4F27" stroke-width="5"/>`
  + `<rect x="${-W / 2 + 10}" y="-260" width="26" height="240" fill="#8A5A30"/><rect x="${W / 2 - 36}" y="-260" width="26" height="240" fill="#8A5A30"/><rect x="${-W / 2}" y="-290" width="${W}" height="40" rx="8" fill="#C98A52" stroke="#7E4F27" stroke-width="5"/>`; };
const rackFront517 = (n = 2, gap = 300) => { const W = (n - 1) * gap + 280; return `<rect x="${-W / 2}" y="-290" width="${W}" height="40" rx="8" fill="#C98A52" stroke="#7E4F27" stroke-width="5" opacity=".92"/>` + [...Array(n)].map((_, i) => `<ellipse cx="${-(n - 1) * gap / 2 + i * gap}" cy="-270" rx="70" ry="10" fill="#7E4F27" opacity=".5"/>`).join(""); };
// a small rubber hand pump (a squeeze bulb; origin its middle): its nozzle on the right; o.sq 0..1 squeezed flatter
const pump517 = (t, o = {}) => { const sq = clamp(o.sq || 0); return `<g transform="scale(${n2(1 + .12 * sq)} ${n2(1 - .22 * sq)})"><ellipse cx="0" cy="0" rx="120" ry="84" fill="url(#e517Bulb)" stroke="${INK517}" stroke-width="7"/><ellipse cx="-40" cy="-30" rx="34" ry="16" fill="#FFFFFF" opacity=".35"/></g><rect x="112" y="-18" width="70" height="36" rx="10" fill="#5E5E68" stroke="${INK517}" stroke-width="5"/><rect x="-190" y="-14" width="72" height="28" rx="8" fill="#5E5E68" stroke="${INK517}" stroke-width="5"/>`; };
// a pupil's hand (code art), seen from the side, its fingers curled round a straw at the origin (the arm goes up out of the frame)
const hand517 = () => `<path d="M-60 -60 Q-70 -320 -40 -700 L80 -700 Q90 -320 70 -60Z" fill="#7FB3E8" stroke="${INK517}" stroke-width="7"/><path d="M-62 -70 Q-90 -10 -60 40 Q-20 70 40 60 Q86 50 84 -10 Q80 -70 40 -90 Q-30 -100 -62 -70Z" fill="#F2C29A" stroke="${INK517}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M-40 -20 Q0 -6 40 -20 M-44 12 Q0 26 44 12" stroke="#C98A6A" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-62 -40 Q-104 -70 -96 -120 Q-80 -140 -60 -112 Q-50 -86 -40 -70" fill="#F2C29A" stroke="${INK517}" stroke-width="7" stroke-linejoin="round"/>`;
// a safety badge (origin its middle): a coloured pill, a white icon disc, the words
const badge517 = (txt, col, icon = "!") => { const w = tw(txt, 38, 700) + 130; return `<g filter="url(#dropS)"><rect x="${n2(-w / 2)}" y="-36" width="${n2(w)}" height="72" rx="36" fill="${col}" stroke="#FFFFFF" stroke-width="6"/></g><circle cx="${n2(-w / 2 + 40)}" cy="0" r="24" fill="#FFFFFF"/>` + T(n2(-w / 2 + 40), 13, icon, 36, col) + T(n2(30), 13, txt, 38, "#FFFFFF", { ls: 2 }); };

/* ================================================================ the mirrors and the MRT window ================================================================ */
// a hand mirror (origin the glass's middle; r): a wooden frame, a handle down; o.fog 0..1 a fog patch; o.fade 0..1 the fog shrinking from its edges
function mirror517(t, r = 200, o = {}) { const fog = clamp(o.fog || 0), fd = clamp(o.fade || 0), id = id517("mr");
  let s = `<rect x="-34" y="${r * .9}" width="68" height="${r * 1.3}" rx="24" fill="url(#e517Wood)" stroke="#5A361C" stroke-width="6"/><circle r="${r + 26}" fill="url(#e517Wood)" stroke="#5A361C" stroke-width="7"/>`;
  s += `<clipPath id="${id}"><circle r="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="url(#e517Mirror)"/><path d="M${-r * .7} ${-r * .2} L${-r * .2} ${-r * .7} M${-r * .55} ${r * .1} L${r * .1} ${-r * .55}" stroke="#FFFFFF" stroke-width="${n2(r * .08)}" stroke-linecap="round" opacity=".7"/>`;
  const fr = r * (1.05 - .75 * fd) * (1 + .035 * Math.sin(t * 1.6));   // the fog clears from the edges inwards
  s += fogPatch517(t, 0, 0, fr, fr, fog * (1 - .3 * fd), 11) + `</g><circle r="${r}" fill="none" stroke="#5A361C" stroke-width="5"/>`;
  return s; }
// a cool MRT train window (screen units, the frame filling the shot): the window's rounded frame, the city outside soft, a fog patch (o.fog)
function mrt517(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e517Train)"/><rect x="0" y="930" width="1920" height="150" fill="#9AA8B6"/><rect x="0" y="0" width="1920" height="70" fill="#C9D2DC"/>`;
  const X = 260, Y = 140, W = 1400, Hh = 700;
  s += `<rect x="${X - 30}" y="${Y - 30}" width="${W + 60}" height="${Hh + 60}" rx="70" fill="#5E6A78"/><clipPath id="mrt517c"><rect x="${X}" y="${Y}" width="${W}" height="${Hh}" rx="50"/></clipPath><g clip-path="url(#mrt517c)"><rect x="${X}" y="${Y}" width="${W}" height="${Hh}" fill="url(#e517City)"/>`;
  for (let i = 0; i < 14; i++) { const u = ((i / 14 + t * .05) % 1), x = X - 200 + u * (W + 400), hgt = 180 + 200 * hash(i, 21); s += `<rect x="${n2(x)}" y="${n2(Y + Hh - hgt)}" width="${n2(90 + 50 * hash(i, 22))}" height="${n2(hgt)}" fill="#A9C4D8" opacity=".8"/>`; }
  s += `<rect x="${X}" y="${Y + Hh - 60}" width="${W}" height="60" fill="#8DBF6E" opacity=".7"/></g>`;
  s += `<path d="M${X + 80} ${Y + 90} L${X + 320} ${Y + 60} M${X + W - 300} ${Y + Hh - 80} L${X + W - 80} ${Y + Hh - 110}" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity=".55"/>`;
  s += fogPatch517(t, 960, 480, 300, 210, clamp(o.fog === undefined ? 1 : o.fog), 17);
  return s; }

/* ================================================================ the two 100-square grids ================================================================ */
// origin = the grid's top-left; c the cell size; kind "in" | "out" (AB 4.2B: in 78 N, 21 O, 1 other (carbon dioxide about 0.04: a sliver in
// the last square); out 78 N, 16 O, 4 carbon dioxide (about 4.4), 2 other); o.u 0..1 fills in reading order; o.hl "n"|"o"|"c" dims the rest
const GRIDN517 = { in: [78, 21, 0, 1], out: [78, 16, 4, 2] };
function gridIO517(t, c, kind, o = {}) { const [nN, nO, nC] = GRIDN517[kind], g = c * .14, u = clamp(o.u === undefined ? 1 : o.u), show = Math.round(100 * u), hl = o.hl, mo = o.morph === undefined ? 1 : clamp(o.morph);
  let s = `<rect x="-14" y="-14" width="${10 * c + 28}" height="${10 * c + 28}" rx="16" fill="#FFFDF6" stroke="${INK517}" stroke-width="6"/>`;
  for (let i = 0; i < 100; i++) { const x = (i % 10) * c, y = Math.floor(i / 10) * c, k = i < nN ? "n" : i < nN + nO ? "o" : i < nN + nO + nC ? "c" : "r", col = i < show ? GAS517[k] : "#EEE9DD", dim = hl && k !== hl && i < show ? .3 : 1;
    let cl = col, sc = 1; if (kind === "out" && i >= nN + nO && i < nN + 21 && i < show) { const f = mo * 5 - (i - nN - nO); if (f < 1) cl = GAS517.o; if (f > 0 && f < 1.4) sc = 1 + .35 * Math.sin(Math.PI * clamp(f / 1.4)); }   // the morph: oxygen -> carbon dioxide
    if (o.pulse && i < show && (cl === GAS517[o.pulse])) sc *= 1 + .07 * Math.max(0, Math.sin(t * 4 - i * .45));
    const cw = (c - g) * sc; s += `<rect x="${n2(x + c / 2 - cw / 2)}" y="${n2(y + c / 2 - cw / 2)}" width="${n2(cw)}" height="${n2(cw)}" rx="${n2(c * .14)}" fill="${cl}" opacity="${dim}"/>`; }
  if (kind === "in" && show >= 100) s += `<rect x="${n2(9 * c + g / 2)}" y="${n2(9 * c + g / 2)}" width="${n2(Math.max(4, c * .08))}" height="${n2(c - g)}" fill="${GAS517.c}" opacity="${hl && hl !== "c" ? .3 : 1}"/>`;   // about 0.04: a sliver
  return s; }

/* ================================================================ the cards ================================================================ */
// the card pictures: two bars, IN and OUT, the oxygen in each (1: none in OUT; 2: OUT lower; 3: OUT higher), a breath arrow; 0: the lock-in's
// picture (a half blown-up balloon and a "?")
function cardPic517(t, n) { const bgc = ["#FFF0F4", "#E6F1FB", "#E8F8EF", "#F3ECFA"][n];
  let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  if (n === 0) return s + TF(-30, 190, 1, balloon517(t, 120, BAL517[0], { half: 1, str: 0 })) + TF(140, -130, 1.1, `<circle r="52" fill="${P.sun}" stroke="${INK517}" stroke-width="7"/>` + T(0, 21, "?", 66, INK517));
  const out = [0, 0, 120, 280][n], bar = (x, hgt, lab, col) => `<rect x="${x - 70}" y="${n2(150 - 230)}" width="140" height="230" rx="18" fill="#FFFFFF" stroke="${INK517}" stroke-width="6"/>` + (hgt > 0 ? `<rect x="${x - 58}" y="${n2(138 - hgt * 218 / 280)}" width="116" height="${n2(hgt * 218 / 280)}" rx="12" fill="${col}"/>` : "") + T(x, 212, lab, 46, INK517);
  s += T(0, -200, "OXYGEN", 54, GAS517.o, { ls: 3 }) + bar(-120, 168, "IN", GAS517.o) + bar(120, out, "OUT", GAS517.o);
  if (n === 1) s += `<path d="M76 30 L164 118 M164 30 L76 118" stroke="${TRACE_RED}" stroke-width="16" stroke-linecap="round"/>`;
  return s; }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
const NTS517 = 46, NX517 = -650;
function easelM517(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  // fix 12 Dec (audit): o.ptr = a yellow pointer arrow bobbing beside the line being read (lit), so the board never sits still while it is read
  const ptr = (y) => `<g transform="translate(${n2(-790 + 14 * Math.sin(t * 7))} ${y})"><path d="M-70 -20 H-10 V-40 L30 0 L-10 40 V20 H-70Z" fill="${P.sun}" stroke="${INK517}" stroke-width="6" stroke-linejoin="round"/></g>`;
  const row = (x, y, txt, col = INK517, z = NTS517) => `<text x="${n2(x)}" y="${y}" font-family="${FAM517}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 70 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (correct): two rows
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX517, y1 + 62, "Exhaled air has more water") + row(NX517, y1 + 120, "vapour than inhaled air.");
  // line 2 (correct): two rows
  const y2 = y1 + 164;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150) + num(2, y2 + 44) + row(NX517, y2 + 60, "Limewater turns cloudy with") + row(NX517, y2 + 118, "carbon dioxide.");
  // line 3 (the mistake): "less nitrogen than" struck through; the green rewrite under it
  const y3 = y2 + 164, p0 = "Exhaled air has ", w0 = "less nitrogen than", X = (str) => NX517 + tw(str, NTS517, 700, FAM517), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150 + g) + num(3, y3 + 44) + row(NX517, y3 + 60, p0) + row(xa, y3 + 60, w0, st > .5 ? "#8E86A8" : INK517) + row(NX517, y3 + 118, "inhaled air.");
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y3 + 44} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "The amount of nitrogen stays the same.", fz = 42, w = tw(f1, fz, 700, FAM517), cid = id517("mfx");
    s += `<clipPath id="${cid}"><rect x="${NX517 - 40}" y="${y3 + 140}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX517 + 4} ${y3 + 156} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX517 + 40}" y="${y3 + 190}" font-family="${FAM517}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // the doodles (right column): 1 a hand mirror with fog; 2 a test tube of milky limewater; 3 two bars, IN and OUT, of nitrogen (OUT smaller
  // before the fix; the same height after it: cross-faded)
  const bx = 590, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 64}) scale(.24)">${mirror517(t, 190, { fog: 1 })}</g>`;
  s += `<g transform="translate(${bx} ${y2 + 128}) scale(.2)">${tube517(t, { milk: 1 })}</g>`;
  const nb = (x, hh, lab) => `<rect x="${x - 22}" y="${n2(50 - hh)}" width="44" height="${n2(hh)}" rx="6" fill="${GAS517.n}"/>` + T(x, 82, lab, 22, INK517);
  s += `<g transform="translate(${bx} ${y3 + 40})"><path d="M-70 50 H70" stroke="${INK517}" stroke-width="4"/>` + nb(-34, 96, "IN") + OP(1 - sw, nb(34, 56, "OUT")) + OP(sw, nb(34, 96, "OUT")) + `</g>`;
  if (o.ptr) [y1 + 46, y2 + 44, y3 + 44].forEach((y, i) => { if (lit[i] > .5) s += ptr(y); });
  const H = 650 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK517}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${H}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }
