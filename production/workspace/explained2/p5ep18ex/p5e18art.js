// p5e18art.js: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs | How Does a Fish Breathe Underwater? | P5 EP18"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e17art.js; it reuses P4 EP21's kitchen (kitchen21), EP16's
// body outline (resp516) and EP10's droplet (drop510). Every prop and place is code art; the buddies are the teacher's plain paintings
// (noitems.js). Every name ends in 518 (EP5's lesson: a new name can clash with an older art file).
//   BG.kitchen518     P4 EP21's kitchen at home (the clock's hands turn); the counter top is the floor the buddies stand on
//   goldfish518       a goldfish in side view (origin the middle of its body, facing right, about 420 long): fins, a forked tail, an eye,
//                     the mouth (o.open 0..1), the gill cover (a curved flap behind the eye); o.cut 0..1 lifts the gill cover in a cut-away
//                     to show the red, feathery gills under it; o.flow 0..1 a blue water path in through the mouth, over the gills and out
//                     under the gill cover (never in through the gills from the side, never backwards)
//   swimFish518       a small goldfish that swims to and fro inside a box (it always faces the way it swims)
//   bowl518           a round goldfish bowl on the counter (origin its bottom middle; r its radius): clear water, gravel, o.n goldfish, no
//                     bubbler
//   tank518           a glass fish tank (origin its bottom middle; w, h): clear water, gravel, a water plant, o.n goldfish; o.bubbler 0..1 an
//                     air stone with a stream of bubbles and its air tube up over the rim to a small pump (the payoff)
//   fishBag518        a small clear plastic bag of water with a goldfish (origin the bag's neck); heldBag518: Momo holds it, tipped over
//                     the bowl, in the paws of her SITTING (talking) painting (lib.js o.held); heldNet518: a small fish net with a goldfish
//   beaker518         a glass beaker of warm water (origin its bottom middle) with a green leaf in it; o.drop 0..1 the leaf falling in;
//                     o.bub 0..1 tiny bubbles on the leaf's surface (mostly its underside)
//   leafSurf518       the leaf's surface magnified (screen units): cells, TINY OPENINGS (two lips round a slit), a bubble at one
//   opening518        one tiny opening close (screen units): o.ox 0..1 an OXYGEN arrow in; o.co 0..1 a CARBON DIOXIDE arrow out (arrows,
//                     never dots: gases are never drawn as if seen)
//   rideMouth518 / rideGills518 / rideSwap518 / rideCover518 / rideTank518: the ride's grounds (screen units): in through the open mouth;
//                     over the red feathery gills; one gill close, an OXYGEN arrow from the water into it and a CARBON DIOXIDE arrow out of
//                     it into the water; out under the gill cover; outside the fish in the tank
//   leafPic518        a leaf (origin its middle; about 300 long) for the side by side
//   graph518          the line graph AMOUNT OF OXYGEN IN THE WATER against TIME, the line falling smoothly (o.u 0..1 draws it)
//   cardPic518        the three card pictures (a tank of goldfish and the oxygen in its water: 1 INCREASES, 2 STAYS THE SAME, 3
//                     DECREASES) and 0 the lock-in's (the crowded bowl and a "?")
//   easelB518         Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "Plants take in only carbon
//                     dioxide." (o.strike: red through "only carbon dioxide"; o.fix: the green rewrite "Plants also take in oxygen and give
//                     out carbon dioxide."; the line 2 doodle cross-fades from one arrow in to an arrow in and an arrow out)
// THE SCIENCE IN THE PICTURES (P5 vocabulary): plants, fish and humans all take in oxygen and give out carbon dioxide, through different
// parts: tiny openings on a plant's leaves, a fish's gills, our lungs. Water enters a fish's mouth, passes over the red, feathery gills (the
// oxygen dissolved in the water is taken in; carbon dioxide passes out into the water) and leaves under the gill cover. A leaf in warm water
// shows small bubbles on its surface, from its tiny openings (the bubbles are air: never labelled OXYGEN). More goldfish in the same water,
// with no bubbler, take in more of its oxygen, so the oxygen in the water decreases. Gases are arrows and words, never dots; never particles,
// molecules or the word stomata.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e518Fish", [[0, "#FFB347"], [.55, "#FF8A1F"], [1, "#E8650F"]]) + lg("e518Water", [[0, "#DDF3FF", .55], [1, "#A9DBF5", .75]])
  + lg("e518Glass", [[0, "#FFFFFF", .55], [.25, "#E8F6FF", .12], [.8, "#FFFFFF", .05], [1, "#FFFFFF", .45]], 1, 0) + lg("e518Leaf", [[0, "#7DCB52"], [1, "#3E9A3A"]])
  + lg("e518Gill", [[0, "#FF6B7A"], [1, "#C21E3A"]]) + rg("e518Mouth", [[0, "#5A1E2E"], [.6, "#9E3A4A"], [1, "#E8806A"]]) + lg("e518Deep", [[0, "#7FC8EE"], [1, "#2E7FB8"]])
  + lg("e518Warm", [[0, "#F4FBFF", .7], [1, "#D6EEFB", .85]]))(window.XDEFSE4C);
const INK518 = INK516, FAM518 = "Atkinson Hyperlegible";
const OXC518 = GAS516.o, COC518 = GAS516.c, WAT518 = "#2F7FC1";   // the oxygen and carbon dioxide colours (EP16, EP17), the water arrows
let _i518 = 0; const id518 = (p) => p + "518_" + (++_i518);
const arrow518 = (x0, y0, x1, y1, col, a = 1, w = 26) => { if (a <= .02) return ""; const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, l = L * a;
  return `<g transform="translate(${n2(x0)} ${n2(y0)}) rotate(${n2(ang)})"><path d="M0 ${-w / 2} H${n2(Math.max(0, l - w * 1.4))} V${-w * 1.1} L${n2(l)} 0 L${n2(Math.max(0, l - w * 1.4))} ${w * 1.1} V${w / 2} H0Z" fill="${col}" stroke="${INK518}" stroke-width="7" stroke-linejoin="round"/></g>`; };

/* ================================================================ the kitchen ================================================================ */
BG.kitchen518 = () => kitchen21(window._T || 0).replace(/<g transform="translate\(1180 735\)">.*?<\/g>/, "").replace(/<g transform="translate\(1560 735\)">.*?<\/g>/, "");   // no fruit bowl, no spoon jar: the counter kept clear for the goldfish bowl
const KIT518 = { top: 740 };   // the counter's back edge; the counter top runs to the frame bottom (the buddies stand on it)

/* ================================================================ the goldfish ================================================================ */
const FISHB518 = "M170 0 C160 -86 50 -112 -60 -92 C-128 -78 -158 -34 -160 0 C-158 34 -128 78 -60 92 C50 112 160 86 170 0Z";
const GILLC518 = "M70 -74 Q110 -10 64 76";   // the gill cover's back edge (behind the eye)
function goldfish518(t, o = {}) { const sw = Math.sin(t * 6 + (o.ph || 0)), op = clamp(o.open === undefined ? .4 + .3 * Math.max(0, Math.sin(t * 3 + (o.ph || 0))) : o.open), cut = clamp(o.cut || 0), id = id518("fb");
  let s = `<path d="M-140 0 C-190 ${n2(-40 + 6 * sw)} -240 ${n2(-120 + 10 * sw)} -262 ${n2(-104 + 10 * sw)} C-246 -50 -232 -10 -226 0 C-232 10 -246 50 -262 ${n2(104 + 10 * sw)} C-240 ${n2(120 + 10 * sw)} -190 ${n2(40 + 6 * sw)} -140 0Z" fill="#FF9A3A" stroke="${INK518}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-160 -60 L-236 -88 M-160 60 L-236 88 M-170 -20 L-240 -34 M-170 20 L-240 34" stroke="#E8650F" stroke-width="4" opacity=".6"/>`
    + `<path d="M-70 -86 C-40 -160 30 -168 70 -96" fill="#FF9A3A" stroke="${INK518}" stroke-width="7" stroke-linejoin="round"/><path d="M-40 -100 L-20 -146 M0 -102 L14 -150 M36 -98 L46 -136" stroke="#E8650F" stroke-width="4" opacity=".6"/>`
    + `<path d="M-80 84 C-90 ${n2(130 + 4 * sw)} -40 ${n2(140 + 4 * sw)} -20 92" fill="#FF9A3A" stroke="${INK518}" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<clipPath id="${id}"><path d="${FISHB518}"/></clipPath><path d="${FISHB518}" fill="url(#e518Fish)" stroke="${INK518}" stroke-width="8" stroke-linejoin="round"/>`
    + `<g clip-path="url(#${id})" opacity=".35">${[...Array(18)].map((_, i) => { const x = -110 + (i % 6) * 34, y = -50 + Math.floor(i / 6) * 40 + (i % 2) * 18; return `<path d="M${x} ${y - 14} Q${x + 16} ${y} ${x} ${y + 14}" stroke="#C2530A" stroke-width="4" fill="none"/>`; }).join("")}</g>`
    + `<path d="M-120 -30 Q-40 -70 80 -60" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" fill="none" opacity=".35"/>`;
  // the gills under the cover (the cut-away): a dark cavity, four red feathery gill arches
  if (cut > .02) { let g = `<path d="M18 -66 Q-8 0 16 66 L68 70 Q100 0 70 -70Z" fill="#5A1E2E"/>`;
    for (let i = 0; i < 4; i++) { const x = 30 + i * 11; g += `<path d="M${x} -58 Q${x - 18} 0 ${x} 58" stroke="#C21E3A" stroke-width="7" fill="none"/>`;
      for (let j = 0; j < 12; j++) { const u = -52 + j * 9.5, xx = x - 18 * (1 - (u / 58) * (u / 58)); g += `<path d="M${n2(xx)} ${n2(u)} l-14 ${n2(-3 + 6 * (j % 2))}" stroke="${j % 2 ? "#FF5A6E" : "#E8304A"}" stroke-width="5" stroke-linecap="round"/>`; } }
    s += OP(clamp(cut * 2), `<g clip-path="url(#${id})">${g}</g>`);
    // the gill cover in the cut-away: only its outline is left (dashed), so the gills read under it
    s += `<path d="M20 -70 Q-6 0 18 70 Q50 78 64 76 Q110 -10 70 -74 Q44 -78 20 -70Z" fill="#FF9A3A" fill-opacity="${n2(1 - .9 * clamp(cut * 1.5))}" stroke="${INK518}" stroke-width="5" stroke-dasharray="${cut > .5 ? "14 10" : "none"}"/>`; }
  else s += `<path d="M70 -74 Q${n2(110 + 12 * (1 - op))} -10 64 76" stroke="#C2530A" stroke-width="8" fill="none" stroke-linecap="round"/>`;   // fix 12 Dec: the gill cover pumps with the mouth
  s += `<path d="M-60 44 C-30 64 -10 100 -40 114 C-60 104 -70 74 -60 44Z" fill="#FFB347" stroke="${INK518}" stroke-width="5" opacity=".95"/>`;
  s += `<circle cx="112" cy="-28" r="20" fill="#FFFFFF" stroke="${INK518}" stroke-width="5"/><circle cx="118" cy="-28" r="11" fill="${INK518}"/><circle cx="122" cy="-33" r="4" fill="#FFFFFF"/>`;
  s += `<ellipse cx="166" cy="6" rx="${n2(6 + 8 * op)}" ry="${n2(5 + 12 * op)}" fill="#7A2A1A" stroke="${INK518}" stroke-width="5"/>`;
  if (o.flow > .02) { const f = clamp(o.flow), d = "M330 4 L180 6 Q110 8 66 18 Q40 40 76 84 Q40 150 -60 160 L-150 156";
    s += OP(f, `<path d="${d}" stroke="#FFFFFF" stroke-width="26" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/><path d="${d}" stroke="${WAT518}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="30 22" stroke-dashoffset="${n2(-t * 90)}"/>`
      + `<path d="M-150 156 l30 -22 l2 46z" fill="${WAT518}" stroke="${INK518}" stroke-width="4" stroke-linejoin="round"/><path d="M262 4 l34 -22 l0 44z" fill="${WAT518}" stroke="${INK518}" stroke-width="4" stroke-linejoin="round"/>`); }
  return s; }
// a small goldfish swimming to and fro inside a box (x0..x1 at height y); it always faces the way it swims
function swimFish518(t, x0, x1, y, k, ph = 0, sp = .5) { const u = Math.sin(t * sp + ph), x = lerp(x0, x1, (u + 1) / 2), v = Math.cos(t * sp + ph), dir = clamp(v / (sp * .14), -1, 1);   // fix 12 Dec (audit): the turn eases over about .28 s (was an instant flip)
  return `<g transform="translate(${n2(x)} ${n2(y + 8 * Math.sin(t * 1.7 + ph * 2))}) scale(${n2(k * dir)} ${n2(k)})">${goldfish518(t, { ph })}</g>`; }

/* ================================================================ the bowl and the tank ================================================================ */
// a round goldfish bowl (origin its bottom middle; r its radius): clear water to 80 %, gravel, n goldfish; no bubbler
const FISHPOS518 = [[-.45, -.35], [.35, -.5], [-.1, -.85], [.5, -.95], [-.55, -1.05], [.1, -1.25], [-.35, -1.5], [.4, -1.4], [0, -.6], [-.2, -1.15]];
function bowl518(t, r = 260, o = {}) { const n = o.n === undefined ? 8 : o.n, id = id518("bw"), cy = -r * .98, top = cy - r * .86, wl = cy - r * .55;
  const body = `M${n2(-r * .48)} 0 C${n2(-r * 1.25)} ${n2(-r * .05)} ${n2(-r * 1.2)} ${n2(top + r * .15)} ${n2(-r * .55)} ${n2(top)} L${n2(r * .55)} ${n2(top)} C${n2(r * 1.2)} ${n2(top + r * .15)} ${n2(r * 1.25)} ${n2(-r * .05)} ${n2(r * .48)} 0Z`;
  let s = `<ellipse cx="0" cy="4" rx="${n2(r * .9)}" ry="${n2(r * .09)}" fill="${INK518}" opacity=".18"/><clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})">`
    + `<rect x="${-r * 1.3}" y="${n2(wl)}" width="${r * 2.6}" height="${n2(-wl + 10)}" fill="url(#e518Water)"/><path d="M${-r * 1.3} ${n2(wl)} H${r * 1.3}" stroke="#7FB8DA" stroke-width="5"/>`
    + [...Array(26)].map((_, i) => `<circle cx="${n2(-r * .7 + hash(i, 31) * r * 1.4)}" cy="${n2(-r * .06 - hash(i, 32) * r * .12)}" r="${n2(r * (.04 + .03 * hash(i, 33)))}" fill="${["#C9A27A", "#E8D2B0", "#9E7E5A", "#F2C29A"][i % 4]}"/>`).join("");
  for (let i = 0; i < n; i++) { const [fx, fy] = FISHPOS518[i % FISHPOS518.length], y = fy * r * .6 - r * .2; s += swimFish518(t + i * .7, fx * r - r * .18, fx * r + r * .18, Math.max(wl + r * .2, y), (o.fk || .16) * r / 260, i * 1.3, .7); }
  s += `</g><path d="${body}" fill="url(#e518Glass)" stroke="#7FB3D3" stroke-width="${n2(Math.max(4, r * .025))}"/><ellipse cx="0" cy="${n2(top)}" rx="${n2(r * .55)}" ry="${n2(r * .07)}" fill="none" stroke="#7FB3D3" stroke-width="${n2(Math.max(4, r * .025))}"/>`
    + `<path d="M${n2(-r * .75)} ${n2(cy - r * .2)} Q${n2(-r * .82)} ${n2(cy + r * .3)} ${n2(-r * .55)} ${n2(cy + r * .62)}" stroke="#FFFFFF" stroke-width="${n2(r * .05)}" stroke-linecap="round" fill="none" opacity=".75"/>`;
  return s; }
// a glass tank (origin its bottom middle; w, h): water, gravel, a water plant, n goldfish; o.bubbler 0..1: an air stone, its bubbles, the
// tube up over the rim to a small pump standing beside the tank (right)
function tank518(t, w = 900, h = 560, o = {}) { const n = o.n === undefined ? 4 : o.n, id = id518("tk"), wl = -h + 50, bb = clamp(o.bubbler || 0);
  let s = `<ellipse cx="0" cy="6" rx="${w * .56}" ry="${n2(h * .05)}" fill="${INK518}" opacity=".18"/><clipPath id="${id}"><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">`
    + `<rect x="${-w / 2}" y="${wl}" width="${w}" height="${-wl}" fill="url(#e518Water)"/><path d="M${-w / 2} ${wl} H${w / 2}" stroke="#7FB8DA" stroke-width="5"/>`
    + `<path d="M${-w / 2} -10 Q${-w / 4} -50 0 -34 Q${w / 4} -20 ${w / 2} -50 V0 H${-w / 2}Z" fill="#D9B98E"/>` + [...Array(Math.round(w / 22))].map((_, i) => `<circle cx="${n2(-w / 2 + 10 + hash(i, 41) * (w - 20))}" cy="${n2(-10 - hash(i, 42) * 26)}" r="${n2(6 + 5 * hash(i, 43))}" fill="${["#C9A27A", "#E8D2B0", "#9E7E5A", "#F2C29A"][i % 4]}"/>`).join("");
  const px = w * .32; if (o.plant !== undefined ? o.plant : bb > .02) s += [0, 1, 2, 3].map((j) => `<path d="M${px + j * 16} -30 Q${n2(px + j * 16 + 30 * Math.sin(t * 1.2 + j))} ${-h * .4} ${n2(px + j * 22 - 20 + 20 * Math.sin(t * 1.1 + j))} ${n2(-h * (.6 + .08 * j))}" stroke="#3E9A3A" stroke-width="16" fill="none" stroke-linecap="round"/>`).join("");
  // fix 12 Dec (audit: the eight goldfish overlapped and passed through each other): eight depth lanes; neighbouring lanes swim in opposite
  // halves of the tank, so no two fish ever overlap; each its own phase and speed
  for (let i = 0; i < n; i++) { const sl = [3, 6, 1, 4, 7, 0, 5, 2][i % 8], ly = wl + 55 + sl * (h - 175) / 7, half = sl % 2 ? 1 : -1, fl = (o.fk || .3) * w / 900 * 220;
    s += swimFish518(t + i * .9, half < 0 ? -w / 2 + 40 + fl : 30 + fl, half < 0 ? -30 - fl : w / 2 - 40 - fl, ly, (o.fk || .3) * w / 900, i * 1.7, .42 + .05 * (i % 3)); }
  if (bb > .02) { const ax = -w * .38; s += `<rect x="${ax - 34}" y="-58" width="68" height="30" rx="12" fill="#8E9AA8" stroke="${INK518}" stroke-width="5"/>`;
    for (let i = 0; i < 16; i++) { const u = (t * .7 + i / 16) % 1, y = lerp(-60, wl + 8, u), x = ax + 14 * Math.sin(i * 2.3 + t * 4) + 26 * u * Math.sin(i); s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(7 + 7 * hash(i, 47))}" fill="#FFFFFF" fill-opacity=".55" stroke="#5E8DB0" stroke-width="3" opacity="${n2(bb * (u < .9 ? 1 : (1 - u) * 10))}"/>`; } }
  s += `</g><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="url(#e518Glass)" stroke="#7FB3D3" stroke-width="7"/><rect x="${-w / 2 - 10}" y="${-h - 16}" width="${w + 20}" height="22" rx="6" fill="#4E5A68"/><rect x="${-w / 2 - 10}" y="-12" width="${w + 20}" height="22" rx="6" fill="#4E5A68"/>`
    + `<path d="M${-w / 2 + 30} ${-h + 40} V-40" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".5"/>`;
  if (bb > .02) { const ax = -w * .38, pX = -w / 2 - 120; s += OP(bb, `<path d="M${ax} -58 V${-h - 40} Q${ax} ${-h - 90} ${(ax + pX) / 2} ${-h - 90} Q${pX} ${-h - 90} ${pX} ${-h + 40} V-60" stroke="#6E8A9A" stroke-width="12" fill="none"/>`
      + `<g transform="translate(${pX} 0)"><rect x="-70" y="-90" width="140" height="90" rx="20" fill="#E6ECF2" stroke="${INK518}" stroke-width="6"/><circle cx="0" cy="-45" r="16" fill="#8E9AA8"/><path d="M-40 -96 V-90 M40 -96 V-90" stroke="${INK518}" stroke-width="6"/></g>`); }
  return s; }

/* ================================================================ the bag and the net (held by Momo) ================================================================ */
// a small clear bag of water with a goldfish (origin the neck); o.tip 0..1 tipped on its side (the open neck to the right, pouring)
function fishBag518(t, o = {}) { const id = id518("bg"), fish = o.fish === undefined ? 1 : o.fish;
  const body = "M-22 0 C-120 40 -130 230 -60 270 C-10 300 30 300 80 270 C150 230 130 40 22 0Z";
  let s = `<clipPath id="${id}"><path d="${body}"/></clipPath><g clip-path="url(#${id})">` + (o.ang === undefined ? `<rect x="-160" y="110" width="320" height="200" fill="url(#e518Water)"/><path d="M-160 110 H160" stroke="#7FB8DA" stroke-width="4"/>`
      : `<g transform="rotate(${n2(-o.ang)})"><rect x="-420" y="${n2(o.lv)}" width="840" height="840" fill="url(#e518Water)"/><path d="M-420 ${n2(o.lv)} H420" stroke="#7FB8DA" stroke-width="4"/></g>`)
    + (fish > .02 ? OP(fish, TF(10, 200, .34, goldfish518(t, { ph: 1 }))) : "") + `</g>`;
  s += `<path d="${body}" fill="#FFFFFF" fill-opacity=".3" stroke="#6FA0C0" stroke-width="7"/><path d="M-22 0 Q-30 -30 -40 -44 M22 0 Q30 -30 40 -44" stroke="#8FB8D0" stroke-width="5" fill="none"/><path d="M-80 60 Q-100 150 -66 220" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" fill="none" opacity=".7"/>`;
  return s; }
// Momo's SITTING (talking) painting: her crossed paws meet at about (500, 372) in the painting's pixels: she holds the bag's neck there, the bag
// tipped so its open neck points to her left side of the frame (the bowl), a short stream of water from it; o.tip(t) 0..1
const BAGAT518 = [512, 372], BAGNECK518 = [700, 318];
function heldBag518(o = {}) { return (name, t) => { if (!/^momo_sit_/.test(name)) return ""; const tp = typeof o.tip === "function" ? o.tip(t) : (o.tip === undefined ? 1 : o.tip);
  // fix 12 Dec (the teacher's pour rule): the bag tips PAST level so its open neck is its LOWEST point; the water inside keeps a level surface
  // (o.ang / o.lv in fishBag518) and the stream leaves from the neck's LOWER lip, curving down into the bowl
  const [nx, ny] = BAGNECK518, rot = lerp(50, 100, eo(tp)) + 2 * Math.sin(t * 2.2), ra = rot * Math.PI / 180, ca = Math.cos(ra), sa = Math.sin(ra);
  const lip = (x, y) => [x * ca - y * sa, x * sa + y * ca], L1 = lip(40, -44), L2 = lip(-40, -44), low = L1[1] > L2[1] ? L1 : L2, pour = clamp((tp - .62) * 4);
  let s = `<g transform="translate(${nx} ${ny}) rotate(${n2(rot)}) scale(.62)">${fishBag518(t, { fish: o.fish === undefined ? 0 : o.fish, ang: rot, lv: low[1] - 16 + 60 * (1 - pour) })}</g>`;
  if (pour > .01) { const sx = nx + .62 * low[0], sy = ny + .62 * low[1], d = `M${n2(sx)} ${n2(sy)} Q${n2(sx + 50)} ${n2(sy + 4)} ${n2(sx + 80)} ${n2(sy + 70)}`; s += OP(pour, `<path d="${d}" stroke="#9FD3F0" stroke-width="24" fill="none" stroke-linecap="round" opacity=".85"/><path d="${d}" stroke="#FFFFFF" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="18 26" stroke-dashoffset="${n2(-t * 120)}" opacity=".8"/>`); }
  return s; }; }   // the bag's body rests on her crossed paws (drawn over them), so it reads as held
// a small fish net (origin its handle's grip), the net hoop to the right with a goldfish in it (o.fish 0..1)
function fishNet518(t, o = {}) { const fish = o.fish === undefined ? 1 : o.fish;
  return `<path d="M0 0 L250 -70" stroke="#2E7FB8" stroke-width="16" stroke-linecap="round"/><ellipse cx="320" cy="-88" rx="82" ry="34" fill="none" stroke="#2E7FB8" stroke-width="10" transform="rotate(-16 320 -88)"/>`
    + `<path d="M244 -70 Q300 40 360 20 Q400 -10 398 -112" fill="#FFFFFF" fill-opacity=".25" stroke="#8FB8D0" stroke-width="4"/>` + [...Array(6)].map((_, i) => `<path d="M${260 + i * 22} -80 Q${280 + i * 18} 0 ${290 + i * 16} 20" stroke="#8FB8D0" stroke-width="2" fill="none"/>`).join("")
    + (fish > .02 ? OP(fish, TF(320, -20, .17, goldfish518(t, { ph: 2 }))) : ""); }
function heldNet518(o = {}) { return (name, t) => { if (!/^momo_sit_/.test(name)) return ""; const f = typeof o.fish === "function" ? o.fish(t) : (o.fish === undefined ? 1 : o.fish);
  return `<g transform="translate(${BAGAT518[0]} ${BAGAT518[1]}) rotate(${n2(-6 + 3 * Math.sin(t * 2))})">${fishNet518(t, { fish: f })}</g>`; }; }

/* ================================================================ the leaf, the beaker and the tiny openings ================================================================ */
// a leaf (origin its middle, pointing right; about 300 long): a midrib and side veins
const LEAFD518 = "M-150 0 C-100 -80 60 -100 150 0 C60 100 -100 80 -150 0Z";
const leafPic518 = (k = 1, o = {}) => `<g transform="scale(${n2(k)})"><path d="M-150 0 L-200 14" stroke="#3E7A2A" stroke-width="9" stroke-linecap="round"/><path d="${LEAFD518}" fill="url(#e518Leaf)" stroke="#2E6A2A" stroke-width="7" stroke-linejoin="round"/><path d="M-150 0 Q0 -6 150 0" stroke="#D8F0B8" stroke-width="6" fill="none"/>`
  + [-90, -40, 10, 60].map((x) => `<path d="M${x} -2 Q${x + 26} -30 ${x + 50} -50 M${x} 2 Q${x + 26} 30 ${x + 50} 50" stroke="#D8F0B8" stroke-width="4" fill="none" opacity=".8"/>`).join("") + (o.extra || "") + `</g>`;
// a glass beaker of warm water (origin its bottom middle; 360 wide, 440 tall), the leaf in it lying slanted; o.drop 0..1 the leaf falling in
// (a splash ring on the surface as it lands); o.bub 0..1 the tiny bubbles on its surface (most on its underside)
function beaker518(t, o = {}) { const w = 360, h = 440, wl = -300, id = id518("bk"), dr = o.drop === undefined ? 1 : clamp(o.drop), bub = clamp(o.bub || 0);
  const noLeaf = o.drop !== undefined && o.drop < 0, ly = lerp(-640, -150, eo(dr)), rot = lerp(-30, -12, dr);
  let s = `<ellipse cx="0" cy="6" rx="${w * .6}" ry="18" fill="${INK518}" opacity=".18"/><clipPath id="${id}"><path d="M${-w / 2} ${-h} V-24 Q${-w / 2} 0 ${-w / 2 + 24} 0 H${w / 2 - 24} Q${w / 2} 0 ${w / 2} -24 V${-h}Z"/></clipPath>`;
  const leaf = `<g transform="translate(0 ${n2(ly)}) rotate(${n2(rot)})">${leafPic518(.85)}${bub > .02 ? [...Array(16)].map((_, i) => { const x = -110 + i * 14, under = i % 4 !== 0, y = under ? 30 + 24 * Math.sin((x + 150) / 300 * Math.PI) : -30 - 20 * Math.sin((x + 150) / 300 * Math.PI); return `<circle cx="${x}" cy="${n2(y + (under ? 8 : -8))}" r="${n2(6 + 3 * hash(i, 51))}" fill="#FFFFFF" fill-opacity=".6" stroke="#5E8DB0" stroke-width="2.5" opacity="${n2(clamp(bub * 1.6 - hash(i, 52) * .6))}"/>`; }).join("") : ""}</g>`;
  s += `<g clip-path="url(#${id})"><rect x="${-w / 2}" y="${wl}" width="${w}" height="${-wl}" fill="url(#e518Warm)"/>${dr >= .99 && !noLeaf ? leaf : ""}<path d="M${-w / 2} ${wl} H${w / 2}" stroke="#7FB8DA" stroke-width="5"/></g>`;
  if (dr < .99 && !noLeaf) s += leaf;
  s += `<path d="M${-w / 2} ${-h} V-24 Q${-w / 2} 0 ${-w / 2 + 24} 0 H${w / 2 - 24} Q${w / 2} 0 ${w / 2} -24 V${-h} L${w / 2 + 26} ${-h - 24}" fill="url(#e518Glass)" stroke="#6FA9C9" stroke-width="8" stroke-linejoin="round"/>`
    + [0, 1, 2, 3].map((i) => `<path d="M${-w / 2 + 14} ${-80 - i * 70} h${i % 2 ? 30 : 50}" stroke="#6FA9C9" stroke-width="5"/>`).join("") + `<path d="M${w / 2 - 40} ${-h + 40} V-60" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity=".6"/>`;
  return s; }
// the leaf surface magnified (screen units): a green field of cells; tiny openings (two curved lips round a dark slit), one with a bubble
const OPEN518 = [[520, 380], [980, 300], [1360, 520], [760, 720], [1180, 820], [300, 760], [1580, 300]];
// fix 12 Dec (audit: the leaf inserts never moved): the two lips (guard cells) swell and the slit opens and closes slowly (t, ph)
const tinyOpen518 = (x, y, k = 1, rot = 0, t = 0, ph = 0) => { const op = .45 + .55 * (.5 + .5 * Math.sin(t * 1.4 + ph)), sh = n2(9 + 9 * op), lw = n2(24 + 4 * op);
  return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${rot}) scale(${n2(k)})"><path d="M-46 0 C-46 -40 46 -40 46 0 C46 40 -46 40 -46 0Z" fill="#5FA83A" stroke="#2E6A2A" stroke-width="5"/><path d="M-36 0 C-30 -${lw} 30 -${lw} 36 0 C30 ${lw} -30 ${lw} -36 0Z" fill="#9ED86A" stroke="#2E6A2A" stroke-width="4"/><path d="M-26 0 C-14 -${sh} 14 -${sh} 26 0 C14 ${sh} -14 ${sh} -26 0Z" fill="#1E3A14"/></g>`; };
function leafSurf518(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#6FBF4A"/>`;
  for (let i = 0; i < 70; i++) { const x = (i % 10) * 200 + (Math.floor(i / 10) % 2) * 100, y = Math.floor(i / 10) * 170 - 40; s += `<path d="M${x} ${y} l90 20 l20 90 l-60 70 l-90 -10 l-30 -90z" fill="#7DCB52" stroke="#4E9A32" stroke-width="5" opacity=".9"/>`; }
  s += OPEN518.map(([x, y], i) => tinyOpen518(x, y, 1.15, (i * 37) % 60 - 30, t, i * 1.9)).join("");
  if (o.bubble > .02) { const [x, y] = OPEN518[0], r = 30 + 26 * eo(clamp(o.bubble)); s += `<circle cx="${x + 10}" cy="${n2(y - 30 - r)}" r="${n2(r)}" fill="#FFFFFF" fill-opacity=".45" stroke="#5E8DB0" stroke-width="5"/><ellipse cx="${n2(x - r * .25)}" cy="${n2(y - 30 - r * 1.4)}" rx="${n2(r * .2)}" ry="${n2(r * .28)}" fill="#FFFFFF"/>`; }
  return s; }
// one tiny opening close (screen units): the cells round it, the two lips; o.ox an OXYGEN arrow in (from the air into the slit), o.co a
// CARBON DIOXIDE arrow out
function opening518(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#4E9A32"/>`;
  for (let i = 0; i < 30; i++) { const x = (i % 6) * 360 - 60 + (Math.floor(i / 6) % 2) * 180, y = Math.floor(i / 6) * 260 - 80; s += `<path d="M${x} ${y} l170 30 l30 170 l-110 120 l-170 -20 l-50 -170z" fill="#6FBF4A" stroke="#3E8A2A" stroke-width="6"/>`; }
  s += tinyOpen518(960, 620, 5.4, 0, t, .4) + `<g opacity=".25">${[0, 1, 2].map((i) => `<path d="M${780 + i * 120} 612 q20 -10 40 0" stroke="#000" stroke-width="5" fill="none"/>`).join("")}</g>`;
  s += arrow518(500, 240, 890, 560, OXC518, clamp(o.ox || 0), 44) + arrow518(1030, 560, 1420, 240, COC518, clamp(o.co || 0), 44)
    + flow518(500, 240, 890, 560, t, clamp(o.ox || 0), 44) + flow518(1030, 560, 1420, 240, t, clamp(o.co || 0), 44);
  return s; }

// fix 12 Dec (audit pattern D): white dashes flow along an arrow518's shaft, the way it points (once the arrow is fully drawn)
const flow518 = (x0, y0, x1, y1, t, a = 1, w = 26) => { if (a < .98) return ""; const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, e = Math.max(0, L - w * 1.6);
  return `<g transform="translate(${n2(x0)} ${n2(y0)}) rotate(${n2(ang)})"><path d="M${n2(w * .3)} 0 H${n2(e)}" stroke="#FFFFFF" stroke-width="${n2(w * .28)}" stroke-dasharray="${n2(w * .5)} ${n2(w * .7)}" stroke-dashoffset="${n2(-t * w * 3)}" stroke-linecap="round" opacity=".85"/></g>`; };
/* ================================================================ the ride's grounds (screen units) ================================================================ */
const streaks518 = (t, y0, y1, dir = 1, n = 22, col = "#FFFFFF", sp = 900) => [...Array(n)].map((_, i) => { const y = lerp(y0, y1, hash(i, 61)), L = 80 + 140 * hash(i, 62), x = ((hash(i, 63) * 2400 + dir * t * sp) % 2400 + 2400) % 2400 - 240;
  return `<path d="M${n2(x)} ${n2(y)} h${n2(L * dir)}" stroke="${col}" stroke-width="${n2(4 + 5 * hash(i, 64))}" stroke-linecap="round" opacity="${n2(.35 + .35 * hash(i, 65))}"/>`; }).join("");
// in through the open mouth: the round lips framing a dark pink tunnel, water streaks rushing in
function rideMouth518(t) { let s = `<rect width="1920" height="1080" fill="#2E7FB8"/><circle cx="960" cy="560" r="900" fill="url(#e518Mouth)"/>`;
  for (let i = 0; i < 6; i++) { const r = ((i * 160 + t * 260) % 960) + 40; s += `<circle cx="960" cy="560" r="${n2(r)}" fill="none" stroke="#E8806A" stroke-width="${n2(4 + r / 60)}" opacity="${n2(.15 + .25 * r / 960)}"/>`; }
  s += [...Array(18)].map((_, i) => { const a = hash(i, 71) * Math.PI * 2, u = ((t * .8 + hash(i, 72)) % 1), r0 = lerp(950, 120, u); return `<path d="M${n2(960 + Math.cos(a) * r0)} ${n2(560 + Math.sin(a) * r0)} L${n2(960 + Math.cos(a) * (r0 - 140))} ${n2(560 + Math.sin(a) * (r0 - 140))}" stroke="#BFE6FF" stroke-width="8" stroke-linecap="round" opacity=".6"/>`; }).join("");
  s += `<path d="M0 0 H1920 V1080 H0Z M960 120 C1500 120 1700 330 1700 560 C1700 800 1500 1000 960 1000 C420 1000 220 800 220 560 C220 330 420 120 960 120Z" fill="#FF8A1F" fill-rule="evenodd" stroke="${INK518}" stroke-width="10"/>`
    + `<path d="M960 150 C1460 150 1660 340 1660 560" stroke="#FFB347" stroke-width="24" fill="none" opacity=".7"/>`;
  return s; }
// over the red feathery gills: four big gill arches across the bottom, each a comb of red filaments; the water streaks flow over them
const gillArch518 = (x, y, w, h, t, ph = 0) => { let s = `<path d="M${x - w / 2} ${y} Q${x} ${y - h} ${x + w / 2} ${y}" stroke="#A8162E" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  for (let j = 0; j <= 28; j++) { const u = j / 28, px = (1 - u) * (1 - u) * (x - w / 2) + 2 * (1 - u) * u * x + u * u * (x + w / 2), py = (1 - u) * (1 - u) * y + 2 * (1 - u) * u * (y - h) + u * u * y, a = -Math.PI / 2 + (u - .5) * 2.2, L = 70 + 14 * Math.sin(j * 1.3), sw = 6 * Math.sin(t * 3 + j * .5 + ph);
    s += `<path d="M${n2(px)} ${n2(py)} q${n2(Math.cos(a) * L * .5 + sw)} ${n2(Math.sin(a) * L * .5)} ${n2(Math.cos(a) * L)} ${n2(Math.sin(a) * L)}" stroke="${j % 2 ? "#FF5A6E" : "#E8304A"}" stroke-width="11" stroke-linecap="round" fill="none"/>`; }
  return s; };
function rideGills518(t) { let s = `<rect width="1920" height="1080" fill="#7A2A3A"/><rect width="1920" height="620" fill="#2E7FB8" opacity=".55"/>`;
  s += streaks518(t, 120, 640, 1, 26, "#CFEFFF", 700);
  s += gillArch518(300, 1060, 560, 420, t, 0) + gillArch518(780, 1080, 600, 460, t, 1) + gillArch518(1280, 1070, 600, 440, t, 2) + gillArch518(1760, 1060, 560, 420, t, 3);
  return s; }
// one gill close: a big red feathery gill; the water (blue) above; an OXYGEN arrow from the water into the gill (o.ox), a CARBON DIOXIDE arrow
// out of the gill into the water (o.co); the arrows sit on the gill's top edge
function rideSwap518(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e518Deep)"/>` + streaks518(t, 60, 520, 1, 20, "#E6F7FF", 500);
  const my = (x) => { const u = (x + 40) / 2000; return (1 - u) * (1 - u) * 1100 + 2 * (1 - u) * u * 380 + u * u * 1100; };
  for (let j = 0; j < 44; j++) { const x = -60 + j * 47, y = my(x), sw = 10 * Math.sin(t * 3 + j * .6); s += `<path d="M${x} ${n2(y + 60)} q${n2(sw)} -90 ${n2(14 + sw)} -170" stroke="${j % 2 ? "#FF5A6E" : "#E8304A"}" stroke-width="34" stroke-linecap="round" fill="none"/>`; }
  s += `<path d="M-40 1100 Q960 380 1960 1100Z" fill="url(#e518Gill)" stroke="#8E1024" stroke-width="8"/>` + [...Array(9)].map((_, i) => `<path d="M${120 + i * 210} 1100 Q${n2(140 + i * 210)} ${n2(my(140 + i * 210) + 120)} ${n2(160 + i * 210)} ${n2(my(160 + i * 210) + 40)}" stroke="#FF8A9A" stroke-width="10" fill="none" opacity=".6"/>`).join("");
  s += arrow518(470, 170, 760, my(760) - 90, OXC518, clamp(o.ox || 0), 46) + arrow518(1170, my(1170) - 90, 1460, 170, COC518, clamp(o.co || 0), 46);
  return s; }
// out under the gill cover: the cover's curved orange flap over the top, the bright tank water outside to the right, streaks rushing out
function rideCover518(t) { let s = `<rect width="1920" height="1080" fill="#5A1E2E"/><path d="M1180 1100 Q1340 760 1600 700 Q1800 680 1960 720 V1100Z" fill="url(#e518Deep)"/>`;
  s += [...Array(16)].map((_, i) => { const u = ((t * .9 + hash(i, 91)) % 1), x0 = lerp(200, 1500, u), y0 = lerp(500 + 300 * hash(i, 92), 900 + 120 * hash(i, 93), u * u); return `<path d="M${n2(x0)} ${n2(y0)} l${n2(160)} ${n2(40 + 60 * u)}" stroke="#CFEFFF" stroke-width="9" stroke-linecap="round" opacity="${n2(.3 + .5 * u)}"/>`; }).join("");
  s += gillArch518(420, 1090, 700, 380, t, 0) + `<path d="M-40 -40 H1960 V640 Q1700 600 1500 660 Q1260 740 1150 1000 Q1100 760 900 640 Q600 470 -40 460Z" fill="#FF8A1F" stroke="${INK518}" stroke-width="10" stroke-linejoin="round"/>`
    + `<path d="M1960 640 Q1700 600 1500 660 Q1260 740 1150 1000" stroke="#C2530A" stroke-width="14" fill="none"/><path d="M200 300 Q700 240 1300 320" stroke="#FFB347" stroke-width="20" fill="none" opacity=".6"/>`;
  return s; }
// outside the fish in the tank: the water, the gravel floor (the riders stand on it), a water plant, the fish's big head at the left
function rideTank518(t) { let s = `<rect width="1920" height="1080" fill="url(#e518Deep)"/>` + [...Array(5)].map((_, i) => `<path d="M${200 + i * 400} 0 L${n2(140 + i * 400 + 60 * Math.sin(t * .5 + i))} 900" stroke="#FFFFFF" stroke-width="60" opacity=".06"/>`).join("");
  s += `<path d="M0 930 Q480 890 960 920 Q1440 950 1920 900 V1080 H0Z" fill="#D9B98E"/>` + [...Array(60)].map((_, i) => `<circle cx="${n2(hash(i, 81) * 1920)}" cy="${n2(950 + hash(i, 82) * 120)}" r="${n2(10 + 10 * hash(i, 83))}" fill="${["#C9A27A", "#E8D2B0", "#9E7E5A", "#F2C29A"][i % 4]}"/>`).join("");
  s += [0, 1, 2, 3].map((j) => `<path d="M${1700 + j * 30} 940 Q${n2(1700 + j * 30 + 50 * Math.sin(t * 1.2 + j))} 600 ${n2(1660 + j * 40 + 40 * Math.sin(t + j))} ${300 + j * 60}" stroke="#3E9A3A" stroke-width="30" fill="none" stroke-linecap="round"/>`).join("");
  s += TF(-120, 380, 2.6, goldfish518(t, { open: .5 }), 6);
  return s; }

/* ================================================================ the graph ================================================================ */
// origin = the axes' corner; w, h; the line falls smoothly from high to low as time goes on (o.u 0..1 draws it)
const GRAPHD518 = (w, h) => `M0 ${n2(-h * .86)} C${n2(w * .25)} ${n2(-h * .84)} ${n2(w * .45)} ${n2(-h * .6)} ${n2(w * .62)} ${n2(-h * .42)} C${n2(w * .78)} ${n2(-h * .26)} ${n2(w * .9)} ${n2(-h * .18)} ${n2(w * .98)} ${n2(-h * .14)}`;
function graph518(t, w = 820, h = 520, o = {}) { const u = o.u === undefined ? 1 : clamp(o.u);
  let s = `<rect x="-150" y="${-h - 90}" width="${w + 220}" height="${h + 250}" rx="26" fill="#FFFDF6" stroke="${INK518}" stroke-width="6"/>`;
  s += [1, 2, 3, 4].map((i) => `<path d="M0 ${n2(-h * i / 5)} H${w}" stroke="#E6DDC8" stroke-width="3"/>`).join("");
  s += `<path d="M0 ${-h - 20} V0 H${w + 30}" stroke="${INK518}" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M-14 ${-h - 10} L0 ${-h - 34} L14 ${-h - 10}Z M${w + 20} -14 L${w + 44} 0 L${w + 20} 14Z" fill="${INK518}"/>`;
  if (u > .01) s += `<path d="${GRAPHD518(w, h)}" stroke="${WAT518}" stroke-width="14" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="${n2(u)} 2"/>`;
  s += `<text x="${n2(w / 2)}" y="80" font-family="Fredoka" font-weight="700" font-size="42" fill="${INK518}" text-anchor="middle">TIME</text>`
    + `<text transform="translate(-70 ${n2(-h / 2)}) rotate(-90)" font-family="Fredoka" font-weight="700" font-size="30" fill="${INK518}" text-anchor="middle">AMOUNT OF OXYGEN IN THE WATER</text>`;
  return s; }

/* ================================================================ the cards ================================================================ */
// the card pictures: a tank of goldfish and an arrow for the oxygen in its water (1 up: INCREASES; 2 flat: STAYS THE SAME; 3 down: DECREASES);
// 0: the lock-in's picture (the crowded bowl and a "?")
function cardPic518(t, n) { const bgc = ["#E6F4FB", "#FFF0E0", "#E8F8EF", "#F3ECFA"][n];
  let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  if (n === 0) return s + TF(-20, 250, 1.15, bowl518(t, 200, { n: 8 })) + TF(170, -170, 1.1, `<circle r="52" fill="${P.sun}" stroke="${INK518}" stroke-width="7"/>` + T(0, 21, "?", 66, INK518));
  s += TF(-80, 250, .72, tank518(t, 560, 420, { n: 8, fk: .34 })) + T(-40, -168, "OXYGEN", 56, OXC518, { ls: 3 });
  const ax = 215; s += n === 1 ? arrow518(ax, 150, ax, -150, OXC518, 1, 50) : n === 2 ? arrow518(ax - 90, 0, ax + 90, 0, OXC518, 1, 50) : arrow518(ax, -150, ax, 150, OXC518, 1, 50);
  return s; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
const NTS518 = 46, NX518 = -650;
function easelB518(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  // fix 12 Dec (audit): o.ptr = a yellow pointer arrow bobbing beside the line being read (lit)
  const ptr = (y) => `<g transform="translate(${n2(-790 + 14 * Math.sin(t * 7))} ${y})"><path d="M-70 -20 H-10 V-40 L30 0 L-10 40 V20 H-70Z" fill="${P.sun}" stroke="${INK518}" stroke-width="6" stroke-linejoin="round"/></g>`;
  const row = (x, y, txt, col = INK518, z = NTS518) => `<text x="${n2(x)}" y="${y}" font-family="${FAM518}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 112 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (correct): two rows
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX518, y1 + 62, "A fish takes in oxygen through") + row(NX518, y1 + 120, "its gills.");
  // line 2 (the mistake): one row; "only carbon dioxide" struck through; the green rewrite under it (two rows)
  const y2 = y1 + 164, p0 = "Plants take in ", w0 = "only carbon dioxide.", X = (str) => NX518 + tw(str, NTS518, 700, FAM518), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 92 + g) + num(2, y2 + 44) + row(NX518, y2 + 60, p0) + row(xa, y2 + 60, w0, st > .5 ? "#8E86A8" : INK518);
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y2 + 44} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "Plants also take in oxygen and", f2 = "give out carbon dioxide.", fz = 42, w = tw(f1, fz, 700, FAM518), cid = id518("bfx");
    s += `<clipPath id="${cid}"><rect x="${NX518 - 40}" y="${y2 + 80}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="62"/><rect x="${NX518 - 40}" y="${y2 + 138}" width="${n2(clamp(fx * 1.2 - .5) * 2 * (w + 80))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX518 + 4} ${y2 + 96} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX518 + 40}" y="${y2 + 126}" font-family="${FAM518}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text><text x="${NX518 + 40}" y="${y2 + 182}" font-family="${FAM518}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  // line 3 (correct): two rows
  const y3 = y2 + 106 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX518, y3 + 60, "We take in oxygen from the air") + row(NX518, y3 + 118, "through our lungs.");
  // the doodles (right column): 1 a goldfish, its gill cover lifted (red gills); 2 a leaf with one arrow in (CARBON DIOXIDE) before the fix,
  // an arrow in (OXYGEN) and an arrow out (CARBON DIOXIDE) after it (cross-faded); 3 the two pink lungs
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 70}) scale(.27)">${goldfish518(t, { cut: 1, open: .5 })}</g>`;
  s += `<g transform="translate(${bx - 10} ${y2 + 40})">${leafPic518(.42)}` + OP(1 - sw, arrow518(-120, -70, -40, -14, COC518, 1, 16) + T(-110, -84, "CARBON DIOXIDE", 18, COC518))
    + OP(sw, arrow518(-120, -70, -40, -14, OXC518, 1, 16) + arrow518(40, -14, 120, -70, COC518, 1, 16) + T(-104, -84, "OXYGEN", 18, OXC518) + T(110, -84, "CARBON DIOXIDE", 16, COC518)) + `</g>`;
  s += `<g transform="translate(${bx} ${y3 + 70})"><path d="M-14 -60 V-20 M14 -60 V-20" stroke="#B5455F" stroke-width="10"/><path d="M-14 -20 C-60 -40 -80 20 -70 50 C-60 70 -20 66 -14 40Z M14 -20 C60 -40 80 20 70 50 C60 70 20 66 14 40Z" fill="#F7A1B5" stroke="#B5455F" stroke-width="6"/></g>`;
  if (o.ptr) [y1 + 46, y2 + 44, y3 + 44].forEach((y, i) => { if (lit[i] > .5) s += ptr(y); });
  const H = 650 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK518}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${H}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }
