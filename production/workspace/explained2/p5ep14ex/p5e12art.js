// p5e12art.js: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain | Where Was This Raindrop Before? | P5 EP12"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e11art.js; it reuses P4 EP19's wiggly heat lines (heatLine19),
// P4 EP20's ice cube (iceCube20), P5 EP10's clear droplet (drop510), dashed outline of the air (vapourZone510) and cold can (can510), and
// P5 EP11's falling drop (fallDrop511). Every prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). Every
// name ends in 512 (EP5's lesson: a new name can clash with an older art file).
//   catcher512        AB 2.8, the clean-water catcher (origin the bowl's foot middle; 760 wide, 300 tall): a big glass bowl of MUDDY water,
//                     a small empty glass cup standing in the middle, cling wrap over the top dipping to a pebble at its centre (right
//                     above the cup); o.drops 0..1 droplets under the wrap (they slide down to the dip), o.thick (more, bigger: a colder
//                     wrap), o.drip drips falling from the dip exactly into the cup, o.cup 0..1 the clean water in the cup, o.ice the ice
//                     cubes on the wrap (positions), o.circle a yellow ring round one droplet, o.q a "?" over the cup
//   WY512(x)          the cling wrap's height at x (catcher units; for drops and ice)
//   tub512            a small blue plastic tub with ice cubes in it (origin its foot's middle; 240 wide)
//   world512          the big world (screen units): the sky, the Sun (left: the shelf corner stays clear), the sea, the land with green hills,
//                     HDB blocks, a reservoir and a river running DOWNHILL to the sea; o.lit {sea, river, land} 0..1 yellow glows
//   vapourPath512     the path of the rising water vapour: a dashed line with an arrowhead (never dots or wisps: water vapour cannot be seen)
//   cloud512          a white (o.grey: grey) puffy cloud (origin its middle; 2*s wide); CLD512 its outline (for the red trace); o.drops: tiny
//                     water droplets shown inside it
//   dropsGather512    tiny water droplets appearing (u0) and gathering into a cloud's shape (u1)
//   cloudIn512        the ride: inside the cloud: a soft white-grey mist with floating droplets of many sizes
//   bigDrop512        one big clear droplet (a sphere with a glint), the riders' "boat"
//   loop512           the whole water cycle as a loop, NEVER numbered: the sea, WATER VAPOUR RISING (dashed), the cloud, the rain, the river on
//                     the hill and back to the sea; curved arrows all one way round
//   notTag512         the NOT FOR DRINKING tag
//   cardPic512        the three card pictures (1 LESS, 2 MORE, 3 THE SAME) and 0 the lock-in ring's picture (the catcher with ice, a "?")
//   easelB512         Basil's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 "Evaporation and condensation are two important processes
//                     in the water cycle." (correct), 2 "The water cycle gives us a continuous supply of water." (correct), 3 the mistake "Clouds
//                     are made of water vapour." (o.strike: red through "water vapour."; o.fix: the green rewrite "Clouds are made of tiny water
//                     droplets." under it); a doodle by each line (a small loop with curved arrows; a tap with a drop; a small white cloud, after
//                     the fix with tiny droplets drawn in it)
// THE SCIENCE IN THE PICTURES: water vapour is never drawn (a dashed path or a dashed outline only, always labelled CANNOT BE SEEN); clouds are
// white or grey and made of tiny water droplets; rain falls only from clouds; rivers run downhill to the sea; the loop is never numbered; the
// catcher's drips fall from the wrap's dip straight into the cup; the mud stays in the bowl; heat arrows go from the Sun INTO the water and
// OUT of the water vapour into the cooler air; no particles, no molecules, no "energy".
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e512Mud", [[0, "#A8804E"], [1, "#6E4E2A"]]) + lg("e512Sea", [[0, "#4FA3D9"], [1, "#1F5F95"]]) + lg("e512Sky", [[0, "#69B9EE"], [1, "#D6F0FF"]])
  + lg("e512Cool", [[0, "#2E4E9A"], [1, "#9CCBF0"]]) + lg("e512Hill", [[0, "#79C55A"], [1, "#3F8F35"]]) + lg("e512Mist", [[0, "#E9F1F8"], [1, "#C9D7E4"]])
  + lg("e512Cup", [[0, "#EAF6FD"], [1, "#CDE6F5"]], 1, 0) + lg("e512Clean", [[0, "#CFEBFB"], [1, "#8FCBEE"]]) + lg("e512Rain", [[0, "#7F93AA"], [1, "#C6D4E2"]])
  + `<radialGradient id="e512Sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFBE0"/><stop offset=".5" stop-color="#FFE06A"/><stop offset="1" stop-color="#FFD34D" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e512Ball" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".35" stop-color="#D8EEFB" stop-opacity=".85"/><stop offset="1" stop-color="#7DB6DE" stop-opacity=".9"/></radialGradient>`)(window.XDEFSE4C);
const INK512 = "#2B2147", FAM512 = "Atkinson Hyperlegible";
const h512 = (i, s = 1) => hash(i, s);
const LAB512 = (s) => `<g data-lab="1">${s}</g>`;
/* quality pass (12 Dec 2026, audit K3: "a flat yellow disc with a glow"): the Sun glows and has a surface: a pulsing glow, soft rays turning
   slowly, a hot white-yellow middle darkening to orange at the limb, and a granulated surface (soft cells drifting slowly); never a face */
const sunDisc512 = (x, y, r = 90) => { const t = window._T || 0, id = `sn512_${Math.round(x)}_${Math.round(y)}`, g = 1 + .05 * Math.sin(t * 2.2);
  let rays = ""; for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2 + t * .12, L = r * (1.55 + .25 * Math.sin(t * 1.7 + i * 1.3)), w = .13; rays += `<path d="M${n2(x + Math.cos(a - w) * r * 1.02)} ${n2(y + Math.sin(a - w) * r * 1.02)} L${n2(x + Math.cos(a) * L)} ${n2(y + Math.sin(a) * L)} L${n2(x + Math.cos(a + w) * r * 1.02)} ${n2(y + Math.sin(a + w) * r * 1.02)}Z" fill="#FFE27A"/>`; }
  let cells = ""; for (let i = 0; i < 16; i++) { const a = i * 2.39996 + t * .05, d = r * Math.sqrt((i + .5) / 16) * .92, cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d; cells += `<circle cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r * (.16 + .05 * Math.sin(t * 1.3 + i)))}" fill="${i % 3 ? "#FFB52E" : "#FFF3B0"}" opacity="${n2(.32 + .1 * Math.sin(t * .9 + i * 2))}"/>`; }
  return `<defs><radialGradient id="sunTex512" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFFBE0"/><stop offset=".55" stop-color="#FFE04A"/><stop offset=".86" stop-color="#FFB72E"/><stop offset="1" stop-color="#F08A1C"/></radialGradient><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath></defs>`
    + `<circle cx="${x}" cy="${y}" r="${n2(r * 2.4 * g)}" fill="url(#e512Sun)"/><g opacity=".45">${rays}</g><circle cx="${x}" cy="${y}" r="${n2(r * 1.08)}" fill="#FFD84A" opacity=".55"/>`
    + `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sunTex512)"/><g clip-path="url(#${id})">${cells}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#F29A1D" stroke-width="${n2(Math.max(2, r * .04))}" opacity=".7"/>`; };

/* ================================================================ the clean-water catcher (AB 2.8) ================================================================ */
const WY512 = (x) => -262 + 50 * Math.pow(Math.max(0, 1 - Math.abs(x) / 372), 1.4);   // the wrap sags to its dip (x 0, y -212) right above the cup
const CUP512 = { w: 62, top: -172, bot: -24 };
function catcher512(t, o = {}) { const dr = clamp(o.drops === undefined ? .6 : o.drops), thick = clamp(o.thick || 0), cupW = clamp(o.cup === undefined ? .2 : o.cup);
  const R = 380, top = -262, mud = -104, id = e18id("ct512");
  const bowl = `M${-R} ${top} Q${-R + 10} -40 ${-R + 120} -6 Q0 14 ${R - 120} -6 Q${R - 10} -40 ${R} ${top}`;
  let s = `<ellipse cx="0" cy="10" rx="${R + 30}" ry="26" fill="${INK512}" opacity=".18"/>`
    // the bowl's back wall and the muddy water (its surface wobbles a little)
    + `<path d="${bowl}Z" fill="#E8F3FA" opacity=".45"/><clipPath id="${id}"><path d="${bowl}Z"/></clipPath><g clip-path="url(#${id})">`
    + `<rect x="${-R}" y="${n2(mud + 2 * Math.sin(t * 1.8))}" width="${2 * R}" height="200" fill="url(#e512Mud)"/>`
    + [...Array(9)].map((_, i) => `<circle cx="${n2(-300 + h512(i, 3) * 600)}" cy="${n2(mud + 30 + h512(i, 4) * 70)}" r="${n2(5 + 6 * h512(i, 5))}" fill="#5A3E20" opacity=".55"/>`).join("") + `</g>`
    + `<ellipse cx="0" cy="${n2(mud + 2 * Math.sin(t * 1.8))}" rx="${R - 18}" ry="40" fill="#9A7445" stroke="#5A3E20" stroke-width="4"/>`
    + [[-240, 0], [-120, 1], [150, 2], [260, 3]].map(([x, i]) => `<path d="M${x - 30} ${n2(mud + 4 + 3 * Math.sin(t * 2 + i))} q15 -6 30 0 t30 0" stroke="#C7A272" stroke-width="4" fill="none"/>`).join("");
  // the small glass cup standing in the middle (its clean water: cupW)
  const { w, top: ct, bot: cb } = CUP512, lv = cb - 8 - (cb - ct - 22) * cupW;
  s += `<path d="M${-w} ${ct} L${-w + 6} ${cb} H${w - 6} L${w} ${ct}Z" fill="url(#e512Cup)" opacity=".9" stroke="#5E95B8" stroke-width="6" stroke-linejoin="round"/>`
    + (cupW > .02 ? `<path d="M${n2(-w + 5)} ${n2(lv)} H${n2(w - 5)} L${w - 7} ${cb - 4} H${-w + 7}Z" fill="url(#e512Clean)" opacity=".95"/><ellipse cx="0" cy="${n2(lv)}" rx="${w - 6}" ry="7" fill="#E4F5FE" stroke="#5E95B8" stroke-width="3"/>` : "")
    + `<ellipse cx="0" cy="${ct}" rx="${w}" ry="11" fill="none" stroke="#5E95B8" stroke-width="5"/><path d="M${-w + 14} ${ct + 18} V${cb - 20}" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/>`;
  // the drips: from the wrap's dip straight down into the cup
  if (o.drip) for (let i = 0; i < 2; i++) { const p = ((t * o.drip + i * .5) % 1); s += fallDrop511(0, -206, lv - (-206) - 4, p, thick > .5 ? 11 : 9); }
  // the droplets under the wrap (they slide down the slope to the dip)
  const n = Math.round(10 + 10 * thick); for (let i = 0; i < n; i++) { const side = i % 2 ? 1 : -1, u0 = h512(i, 7), a = clamp(dr * n - i * .9 + 1); if (a <= 0) continue;
    const xx = side * (40 + ((u0 * 300 + t * 26 * (.6 + u0)) % 320)); s += drop510(xx, WY512(xx) + 12 + (thick ? 3 : 0), (8 + 5 * thick) * (.8 + .4 * h512(i, 9)), a * Math.min(1, (Math.abs(xx) - 30) / 30)); }
  if (o.circle) { const xx = -170; s += `<circle cx="${xx}" cy="${n2(WY512(xx) + 14)}" r="${n2(30 + 3 * Math.sin(t * 5))}" fill="none" stroke="${P.sun}" stroke-width="9" opacity="${n2(clamp(o.circle))}"/><circle cx="${xx}" cy="${n2(WY512(xx) + 14)}" r="${n2(30 + 3 * Math.sin(t * 5))}" fill="none" stroke="${INK512}" stroke-width="3" opacity="${n2(clamp(o.circle))}"/>`; }
  // the cling wrap over the rim, the pebble on its dip, glints
  let wp = `M${-R - 10} ${top + 2}`; for (let i = 0; i <= 40; i++) { const x = -R - 10 + i * (2 * R + 20) / 40; wp += ` L${n2(x)} ${n2(WY512(x))}`; }
  s += `<path d="${wp} L${R + 10} ${top + 2}" fill="none" stroke="#FFFFFF" stroke-width="14" opacity=".55" stroke-linejoin="round"/><path d="${wp}" fill="none" stroke="#8FB4CC" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M-280 ${n2(WY512(-280) - 4)} L-150 ${n2(WY512(-150) - 4)} M160 ${n2(WY512(160) - 4)} L250 ${n2(WY512(250) - 4)}" stroke="#FFFFFF" stroke-width="6" opacity=".9" stroke-linecap="round"/>`
    + `<ellipse cx="0" cy="-226" rx="36" ry="20" fill="#8A8F98" stroke="${INK512}" stroke-width="5"/><ellipse cx="-10" cy="-232" rx="12" ry="5" fill="#C4C8CF"/>`;
  // ice cubes on top of the wrap (each sits on the wrap's slope)
  (o.ice || []).forEach(([x, k = 1, a = 1]) => { if (a > .02) s += OP(a, TF(x, WY512(x) - 32 * k, k, `<g transform="rotate(${n2(x / 30)})">${iceCube20(t, 62)}</g>`)); });
  // the bowl's front and rim
  s += `<path d="${bowl}" fill="none" stroke="#5E95B8" stroke-width="9" stroke-linejoin="round"/><ellipse cx="0" cy="${top}" rx="${R}" ry="20" fill="none" stroke="#5E95B8" stroke-width="7"/>`
    + `<path d="M${-R + 30} ${top + 40} Q${-R + 40} -60 ${-R + 130} -26" stroke="#fff" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/>`;
  if (o.q) s += TF(0, -360, o.q, `<g transform="rotate(${n2(5 * Math.sin(t * 1.7))})"><circle r="52" fill="#FFD34D" stroke="${INK512}" stroke-width="7"/>${T(0, 28, "?", 80, INK512)}</g>`);
  return s; }
// a small blue plastic tub of ice cubes (origin its foot's middle)
function tub512(t, o = {}) { const n = o.n === undefined ? 4 : o.n;
  return `<ellipse cx="0" cy="6" rx="140" ry="14" fill="${INK512}" opacity=".18"/>` + [...Array(n)].map((_, i) => TF(-70 + i * 46, -112 - 10 * (i % 2), .9, `<g transform="rotate(${-12 + i * 9})">${iceCube20(t, 56)}</g>`)).join("")
    + `<path d="M-120 -110 L-100 0 H100 L120 -110Z" fill="#3A86FF" stroke="${INK512}" stroke-width="7" stroke-linejoin="round"/><path d="M-128 -116 H128" stroke="#2E6BD0" stroke-width="16" stroke-linecap="round"/><path d="M-90 -80 H90" stroke="#7FB2FF" stroke-width="6" opacity=".7"/>`; }

/* ================================================================ the big world ================================================================ */
function world512(t, o = {}) { const lit = o.lit || {}, sx = o.sunX || 330, sy = o.sunY || 170;
  let s = `<rect width="1920" height="760" fill="url(#e512Sky)"/>` + sunDisc512(sx, sy, 86)
    + [0, 1].map((i) => { const x = ((i * 900 + t * 12) % 2300) - 200, y = 110 + 70 * i; return x > 1300 && y < 480 ? "" : `<g opacity=".9"><ellipse cx="${n2(x)}" cy="${y}" rx="110" ry="30" fill="#fff"/><ellipse cx="${n2(x + 60)}" cy="${y - 18}" rx="70" ry="30" fill="#fff"/></g>`; }).join("")
    // the sea (everywhere low), its waves
    + `<rect y="690" width="1920" height="390" fill="url(#e512Sea)"/>` + [...Array(7)].map((_, i) => `<path d="M${n2(((t * 30 + i * 260) % 900) - 120)} ${740 + i * 48} q30 -10 60 0 t60 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55"/>`).join("")
    // far hills and the land on the right, HDB blocks
    + `<path d="M760 700 Q900 560 1080 600 Q1260 500 1460 560 Q1660 480 1940 540 V760 H760Z" fill="#5FA846"/>`
    + [[1180, 520, 90, 130, "#F2E2C8"], [1300, 500, 80, 150, "#E8D6F0"], [1560, 500, 96, 120, "#DDEBC8"]].map(([x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#9A8A7A" stroke-width="4"/>` + [...Array(4)].map((_, r) => `<path d="M${x + 10} ${y + 22 + r * 28} H${x + w - 10}" stroke="#8FB9D8" stroke-width="10" stroke-dasharray="14 8"/>`).join("")).join("")
    + `<path d="M700 1080 Q720 820 900 760 Q1100 690 1400 700 Q1700 690 1940 660 V1080Z" fill="url(#e512Hill)" stroke="#2F6E2A" stroke-width="6"/>`
    // the reservoir and the river running downhill to the sea
    + `<ellipse cx="1430" cy="880" rx="170" ry="50" fill="#5AAAE0" stroke="#2B6E9E" stroke-width="6"/>`
    + `<path d="M1860 700 Q1700 760 1600 830 Q1540 870 1480 880 M1300 890 Q1100 900 1000 960 Q900 1020 760 1000" stroke="#4A9BD6" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M1860 700 Q1700 760 1600 830 Q1540 870 1480 880 M1300 890 Q1100 900 1000 960 Q900 1020 760 1000" stroke="#9FD6F5" stroke-width="10" fill="none" stroke-linecap="round" stroke-dasharray="30 40" stroke-dashoffset="${n2(-t * 60)}"/>`
    + `<path d="M720 1080 Q730 960 760 1000" stroke="#4A9BD6" stroke-width="30" fill="none"/>`;
  const glow = (d, a, w = 22) => a > .02 ? `<path d="${d}" fill="none" stroke="${P.sun}" stroke-width="${w}" opacity="${n2(.8 * a)}" stroke-linejoin="round" stroke-linecap="round"/>` : "";
  s += glow("M20 710 H700 Q690 900 700 1060 H20Z", lit.sea || 0, 16) + glow("M1860 700 Q1700 760 1600 830 Q1540 870 1480 880 M1300 890 Q1100 900 1000 960 Q900 1020 760 1000", lit.river || 0, 18)
    + glow("M900 760 Q1100 690 1400 700 Q1700 690 1900 668", lit.land || 0, 14);
  return s; }
// the rising water vapour's path: a dashed line (it cannot be seen) with an arrowhead; u 0..1 how far it has risen
function vapourPath512(t, x0, y0, x1, y1, u = 1, o = {}) { u = clamp(u); if (u <= .02) return ""; const x = lerp(x0, x1, u), y = lerp(y0, y1, u), mx = (x0 + x) / 2 + (o.bend || 60), my = (y0 + y) / 2;
  const a = Math.atan2(y - my, x - mx), h = 26, col = o.col || "#FFFFFF";
  return `<g opacity="${n2(o.op || .95)}"><path d="M${x0} ${y0} Q${n2(mx)} ${n2(my)} ${n2(x)} ${n2(y)}" fill="none" stroke="${INK512}" stroke-width="${(o.w || 10) + 8}" stroke-dasharray="26 18" stroke-dashoffset="${n2(-t * 30)}" stroke-linecap="round" opacity=".35"/>`
    + `<path d="M${x0} ${y0} Q${n2(mx)} ${n2(my)} ${n2(x)} ${n2(y)}" fill="none" stroke="${col}" stroke-width="${o.w || 10}" stroke-dasharray="26 18" stroke-dashoffset="${n2(-t * 30)}" stroke-linecap="round"/>`
    + `<path d="M${n2(x - h * Math.cos(a - .5))} ${n2(y - h * Math.sin(a - .5))} L${n2(x)} ${n2(y)} L${n2(x - h * Math.cos(a + .5))} ${n2(y - h * Math.sin(a + .5))}" fill="none" stroke="${col}" stroke-width="${o.w || 10}" stroke-linecap="round" stroke-linejoin="round"/></g>`; }

/* ================================================================ clouds and droplets ================================================================ */
const CLD512 = (cx, cy, s) => `M${n2(cx - s)} ${n2(cy + s * .32)} Q${n2(cx - s * 1.1)} ${n2(cy - s * .05)} ${n2(cx - s * .7)} ${n2(cy - s * .12)} Q${n2(cx - s * .7)} ${n2(cy - s * .55)} ${n2(cx - s * .25)} ${n2(cy - s * .48)} Q${n2(cx - s * .05)} ${n2(cy - s * .85)} ${n2(cx + s * .35)} ${n2(cy - s * .55)} Q${n2(cx + s * .8)} ${n2(cy - s * .6)} ${n2(cx + s * .75)} ${n2(cy - s * .15)} Q${n2(cx + s * 1.12)} ${n2(cy - s * .02)} ${n2(cx + s)} ${n2(cy + s * .32)}Z`;
function cloud512(t, cx, cy, s, o = {}) { const g = o.grey ? 1 : 0, bob = 4 * Math.sin(t * .9 + (o.ph || 0)), d = CLD512(cx, cy + bob, s);
  let out = `<path d="${d}" fill="${g ? "#B9C4D0" : "#FFFFFF"}" stroke="${g ? "#7D8A99" : "#9FB6CC"}" stroke-width="${n2(Math.max(4, s * .03))}" stroke-linejoin="round"/>`
    + `<path d="M${n2(cx - s * .8)} ${n2(cy + s * .25 + bob)} Q${n2(cx)} ${n2(cy + s * .36 + bob)} ${n2(cx + s * .85)} ${n2(cy + s * .25 + bob)}" stroke="${g ? "#98A6B6" : "#DCE8F3"}" stroke-width="${n2(s * .08)}" fill="none" stroke-linecap="round"/>`;
  if (o.drops) { const id = e18id("cd512"); out += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">` + [...Array(28)].map((_, i) => drop510(cx - s + h512(i, 31) * 2 * s, cy + bob - s * .6 + h512(i, 32) * s * .95, s * .045 + s * .02 * h512(i, 33), clamp(o.drops * 28 - i))).join("") + `</g>`; }
  return out; }
// tiny droplets appearing (u0 0..1: how many have formed) and gathering into a cloud's shape at (cx, cy, s) (u1 0..1)
function dropsGather512(t, cx, cy, s, u0, u1, n = 60) { let out = ""; const e = eio(clamp(u1));
  for (let i = 0; i < n; i++) { const a = clamp(u0 * n - i); if (a <= 0) continue; const ang = h512(i, 41) * Math.PI * 2, rr = Math.sqrt(h512(i, 42)), fx = cx + Math.cos(ang) * rr * s * 1.9, fy = cy + Math.sin(ang) * rr * s * .9 - 40,
      tx = cx + (h512(i, 43) - .5) * 1.6 * s, ty = cy + (h512(i, 44) - .55) * .65 * s, x = lerp(fx, tx, e) + 6 * Math.sin(t * 1.5 + i), y = lerp(fy, ty, e) + 6 * Math.cos(t * 1.3 + i);
    out += drop510(x, y, 10 + 5 * h512(i, 45), a); }
  return out; }
// inside the cloud (screen units): the mist, soft puffs, floating droplets of many sizes drifting
function cloudIn512(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e512Mist)"/>`;
  for (let i = 0; i < 9; i++) s += `<ellipse cx="${n2((h512(i, 51) * 2200 + t * 10 * (1 + i % 3)) % 2200 - 140)}" cy="${n2(80 + h512(i, 52) * 920)}" rx="${n2(220 + 160 * h512(i, 53))}" ry="${n2(90 + 60 * h512(i, 54))}" fill="#FFFFFF" opacity=".55"/>`;
  for (let i = 0; i < (o.n || 26); i++) { const x = (h512(i, 55) * 2100 + t * (14 + 10 * h512(i, 56))) % 2100 - 90, y = 60 + h512(i, 57) * 960 + 14 * Math.sin(t + i); if (o.clear && Math.hypot(x - o.clear[0], y - o.clear[1]) < o.clear[2]) continue;
    s += drop510(x, y, 16 + 34 * h512(i, 58), .85); }
  return s; }
// one big clear droplet (origin its centre, radius r): a sphere with a glint
const bigDrop512 = (x, y, r) => `<ellipse cx="${n2(x)}" cy="${n2(y + r * 1.02)}" rx="${n2(r * .7)}" ry="${n2(r * .08)}" fill="#5E8DB0" opacity=".25"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e512Ball)" stroke="#4E7FA6" stroke-width="${n2(Math.max(4, r * .05))}"/>`
  + `<ellipse cx="${n2(x - r * .38)}" cy="${n2(y - r * .4)}" rx="${n2(r * .2)}" ry="${n2(r * .28)}" fill="#FFFFFF" opacity=".95"/><path d="M${n2(x - r * .6)} ${n2(y + r * .45)} Q${n2(x)} ${n2(y + r * .85)} ${n2(x + r * .6)} ${n2(y + r * .45)}" stroke="#FFFFFF" stroke-width="${n2(r * .07)}" fill="none" stroke-linecap="round" opacity=".8"/>`;

/* ================================================================ the whole loop (never numbered) ================================================================ */
// screen units: the sea low left, the land and a hill low right with a river back to the sea, the cloud top middle, rain under its right side;
// curved arrows all one way: up from the sea (dashed: water vapour rising), across to the cloud, down as rain, down the hill as the river, back
// to the sea. o.u 0..1 how far the arrows have drawn; o.lab: the labels (true)
function loop512(t, o = {}) { const u = clamp(o.u === undefined ? 1 : o.u);
  let s = `<rect width="1920" height="1080" fill="#BFE6FA"/>` + sunDisc512(220, 200, 70)
    + `<rect y="820" width="1920" height="260" fill="url(#e512Sea)"/>` + [...Array(5)].map((_, i) => `<path d="M${n2(((t * 30 + i * 300) % 1000) - 100)} ${860 + i * 40} q30 -10 60 0 t60 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55"/>`).join("")
    + `<path d="M1000 1080 Q1120 760 1500 690 Q1760 660 1940 640 V1080Z" fill="url(#e512Hill)" stroke="#2F6E2A" stroke-width="6"/>`
    + `<path d="M1700 680 Q1520 760 1400 860 Q1260 960 1080 1000" stroke="#4A9BD6" stroke-width="28" fill="none" stroke-linecap="round"/><path d="M1700 680 Q1520 760 1400 860 Q1260 960 1080 1000" stroke="#9FD6F5" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="26 36" stroke-dashoffset="${n2(-t * 60)}"/>`
    + cloud512(t, 1060, 300, 250, { grey: 1 });
  // rain under the cloud's right side
  for (let i = 0; i < 14; i++) { const x = 1050 + i * 22, p = (t * 1.3 + h512(i, 61)) % 1, y = 400 + p * 250; s += `<path d="M${x} ${n2(y)} l-8 30" stroke="#3E83B5" stroke-width="6" stroke-linecap="round" opacity="${n2(.9 * (1 - p * .5))}"/>`; }
  // the arrows (curved, one way round)
  const arr = (d, a, col = "#C2410C", dash = false) => a <= .02 ? "" : `<path d="${d}" pathLength="1" stroke-dasharray="${dash ? ".02 .015" : `${n2(a)} 2`}" stroke="${INK512}" stroke-width="20" fill="none" stroke-linecap="round" opacity="${dash ? n2(a) : 1}"/><path d="${d}" pathLength="1" stroke-dasharray="${dash ? ".02 .015" : `${n2(a)} 2`}" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round" opacity="${dash ? n2(a) : 1}"/>`;
  const head = (x, y, ang, a, col = "#C2410C") => a < .98 ? "" : `<g transform="translate(${x} ${y}) rotate(${ang})"><path d="M-30 -22 L4 0 L-30 22" fill="none" stroke="${INK512}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M-30 -22 L4 0 L-30 22" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const a1 = clamp(u * 3), a2 = clamp(u * 3 - 1), a3 = clamp(u * 3 - 2);
  s += vapourPath512(t, 520, 800, 760, 360, a1, { bend: -120 })
    + arr("M1340 420 Q1420 520 1400 640", a2, "#2F6FA8") + head(1400, 640, 95, a2, "#2F6FA8")
    + arr("M1060 1010 Q860 1040 640 960", a3, "#2F6FA8") + head(640, 960, 200, a3, "#2F6FA8");
  if (o.lab !== false) { const L = (x, y, txt, tt, c = INK512, f = "#FFFDF6") => t < tt ? "" : LAB512(TF(x, y, spring(t, tt, .4), tpill(0, 0, txt, 36, f, c, { w: 700 })));
    s += L(330, 960, "THE SEA", o.t0 || 0, "#fff", "#1F5F95") + L(430, 520, "WATER VAPOUR RISING", (o.t0 || 0) + .3, "#fff", "#5A4A9A") + L(1060, 150, "CLOUD", (o.t0 || 0) + .6) + L(1530, 520, "RAIN", (o.t0 || 0) + .9, "#fff", "#2F6FA8") + L(1300, 1020, "RIVER", (o.t0 || 0) + 1.2, "#fff", "#1F7A3A"); }
  return s; }
// the NOT FOR DRINKING tag (origin its middle)
const notTag512 = (k = 1) => TF(0, 0, k, `<g transform="rotate(-6)"><g filter="url(#dropS)"><rect x="-230" y="-48" width="460" height="96" rx="22" fill="#C2410C" stroke="#fff" stroke-width="7"/></g><circle cx="-180" cy="0" r="12" fill="#fff"/>` + T(30, 17, "NOT FOR DRINKING", 44, "#fff") + `</g>`);

/* ================================================================ the cards ================================================================ */
// the three card pictures (inside the card's 440 x 320 window, origin its middle): the catcher with ice on top, small; 1 the cup low (LESS, a
// down arrow), 2 the cup fuller (MORE, an up arrow), 3 "=" (THE SAME); 0: the catcher with ice and a "?" (the lock-in ring)
function cardPic512(t, n) { const bgc = ["#E6F1FB", "#E6F1FB", "#E2F5E6", "#FFF0D8"][n];
  let s = `<rect x="-230" y="-230" width="460" height="460" fill="${bgc}"/>` + TF(0, 150, .5, catcher512(t, { drops: .8, cup: n === 1 ? .12 : n === 2 ? .7 : .35, ice: [[-200], [170]], q: n === 0 ? 1.4 : 0 }));
  const ar = (up, col) => `<g transform="translate(160 -60)"><path d="M0 ${up ? 50 : -50} V${up ? -50 : 50}" stroke="${INK512}" stroke-width="22" stroke-linecap="round"/><path d="M-34 ${up ? -16 : 16} L0 ${up ? -54 : 54} L34 ${up ? -16 : 16}" fill="none" stroke="${INK512}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 ${up ? 50 : -50} V${up ? -50 : 50}" stroke="${col}" stroke-width="12" stroke-linecap="round"/><path d="M-34 ${up ? -16 : 16} L0 ${up ? -54 : 54} L34 ${up ? -16 : 16}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if (n === 1) s += ar(false, "#C2410C");
  if (n === 2) s += ar(true, "#1F7A3A");
  if (n === 3) s += T(160, -30, "=", 110, INK512);
  return s; }

/* ================================================================ Basil's MY NOTES easel ================================================================ */
const NTS512 = 44, NX512 = -650;
function easelB512(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK512, z = NTS512) => `<text x="${n2(x)}" y="${y}" font-family="${FAM512}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (correct): two rows
  s += band(0, -826, 150) + num(1, -776) + row(NX512, -760, "Evaporation and condensation are two") + row(NX512, -702, "important processes in the water cycle.");
  // line 2 (correct): two rows
  const y2 = -654;
  s += `<path d="M-720 ${y2 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 6, 150) + num(2, y2 + 42) + row(NX512, y2 + 58, "The water cycle gives us a") + row(NX512, y2 + 116, "continuous supply of water.");
  // line 3 (the mistake): "Clouds are made of water vapour." with "water vapour." struck through; the green rewrite under it
  const y3 = y2 + 164, p0 = "Clouds are made of ", w0 = "water vapour.", X = (str) => NX512 + tw(str, NTS512, 700, FAM512), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y3 - 16} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 6, 96) + num(3, y3 + 42) + row(NX512, y3 + 58, p0) + row(xa, y3 + 58, w0, st > .5 ? "#8E86A8" : INK512);
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y3 + 43} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "Clouds are made of tiny water droplets.", w = tw(f1, 42, 700, FAM512), cid = e18id("bfx512");
    s += `<clipPath id="${cid}"><rect x="${NX512 - 40}" y="${y3 + 72}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="66"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX512 + 4} ${y3 + 88} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX512 + 40}" y="${y3 + 120}" font-family="${FAM512}" font-weight="700" font-size="42" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // the doodles (right column): 1 a small loop with curved arrows; 2 a tap with a drop; 3 a small white cloud (after the fix: tiny droplets in it)
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} -740)"><path d="M-60 20 A60 50 0 1 1 50 40" fill="none" stroke="#2F6FA8" stroke-width="9" stroke-linecap="round"/><path d="M36 22 L52 44 L70 24" fill="none" stroke="#2F6FA8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="-56" cy="-28" r="16" fill="#FFE06A" stroke="${INK512}" stroke-width="4"/></g>`
    + `<g transform="translate(${bx} ${y2 + 64})"><path d="M-70 -30 H10 Q30 -30 30 -10 V10" stroke="#8E9AA8" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="-80" y="-50" width="30" height="40" rx="8" fill="#C2410C"/>${drop510(30, 40, 14)}</g>`
    + OP(1 - sw, cloud512(t, bx, y3 + 50, 72)) + OP(sw, cloud512(t, bx, y3 + 50, 72, { drops: 1 }));
  const g = fx > .02 ? 66 : 0;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK512}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${560 + g}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE9C2"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#B0561E", { a: "start", ls: 5 }) + s; }
