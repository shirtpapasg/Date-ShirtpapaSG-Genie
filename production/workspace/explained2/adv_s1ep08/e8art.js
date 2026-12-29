// e8art.js: TheOneApp, ADVENTURE S1 EP8 "Three Rivers Rising" (the 2D build, on S1 EP7's file): THE PEOPLE (code STAND-INS: every frame with one carries
// the corner tag, advbase.js siTag), the pill and weather helpers, GLITCH's screen things. The people engine is EP6's e6art.js (joined
// two-bone arms with real hands, side-view lying heads) plus: the Gadget Seller (face always in shadow), headlamps, a cut temple, the
// strapped ankle, the poncho and the coat hem.
P.guide = "#F2C36B"; P.ayu = "#F59BB2"; P.siti = "#C7B8F5"; P.lee = "#9DB4E8"; P.climber = "#A9D58B"; P.fog = "#C9D94A"; P.glitch = P.glitch || "#9FE9D8";
const BLOOD = "#B3202A", MUD = "#6B5642", MUD2 = "#8A7358", MUDD = "#4A3B2C";
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const SI = (name) => { (window._SI = window._SI || {})[name] = 1; };
// a thick limb: ink under, colour over (two points and a bend)
const limb = (a, b, w, col, bend = 0) => { const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * bend, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend, d = `M${n2(a[0])} ${n2(a[1])} Q${n2(mx)} ${n2(my)} ${n2(b[0])} ${n2(b[1])}`;
  return `<path d="${d}" stroke="${INK4}" stroke-width="${w + 9}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
// a crepe bandage wound round an ankle and under the foot (0, 0 = the ankle): overlapping turns, a figure of eight, the loose end pinned
const bandageP = () => `<path d="M-23 -36 Q0 -42 23 -36 Q27 -14 25 2 Q34 8 34 20 Q4 28 -26 20 Q-28 6 -25 -4 Q-27 -22 -23 -36 Z" fill="#E9DCC0" ${OL(4)}/>`
  + `<path d="M-23 -28 Q0 -22 24 -31 M-25 -18 Q0 -12 25 -21 M-25 -8 Q0 -2 25 -11 M-24 0 Q4 10 30 20 M24 -2 Q2 10 -25 17 M-10 23 Q4 14 14 4" stroke="#A8946C" stroke-width="3.4" fill="none" stroke-linecap="round"/>`
  + `<path d="M-23 -33 Q0 -27 23 -35 M-24 -13 Q0 -7 24 -16" stroke="#FBF3DF" stroke-width="3" fill="none"/><path d="M8 -24 h13 M9 -20 h11" stroke="#8A949C" stroke-width="3" stroke-linecap="round"/>`;
// a stand-in's head, centred on (0, 0) (about 100 wide, 120 tall), with its face box for the checks
function head6(t, o = {}) { const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), hc = o.hair || "#2A2430", ph = o.ph || 0;
  const m = o.who ? mouthOf(o.who, t) : 0, talk = o.who && speaking(o.who, t) && speaking(o.who, t).who === o.who, bl = ((t + ph * 1.3 + 1.1) % 3.7) < .13 || o.shut;
  let h = "";
  if (o.seller) { // Dr Shortcut undercover: a wide hat, the whole face in black shadow; no features, ever
    h += `<ellipse cx="0" cy="-4" rx="52" ry="54" fill="#0C0F13" ${OL(5)}/>`
      + `<path d="M-132 -22 Q-70 -52 0 -52 Q70 -52 132 -22 Q70 -2 0 -6 Q-70 -2 -132 -22 Z" fill="#8A6B4C" ${OL(6)}/><path d="M-58 -44 Q-54 -104 0 -106 Q54 -104 58 -44 Q0 -58 -58 -44 Z" fill="#96755A" ${OL(6)}/><path d="M-57 -52 Q0 -66 57 -52" stroke="#5E4630" stroke-width="12" fill="none"/>`; }
  else if (o.hood) { // the Fog Man: hood, goggles, respirator: no face at all
    h += `<path d="M-66 14 Q-78 -70 0 -84 Q78 -70 66 14 Q40 44 0 46 Q-40 44 -66 14 Z" fill="#26332B" ${OL(6)}/><path d="M-46 4 Q-52 -54 0 -62 Q52 -54 46 4 Q28 30 0 32 Q-28 30 -46 4 Z" fill="#141A17"/>`
      + `<rect x="-42" y="-38" width="84" height="34" rx="16" fill="#1F2B33" ${OL(5)}/><rect x="-36" y="-33" width="32" height="24" rx="10" fill="#3D5563"/><rect x="4" y="-33" width="32" height="24" rx="10" fill="#3D5563"/><path d="M-30 -27 l10 -3 M10 -27 l10 -3" stroke="#BFE6FF" stroke-width="4" stroke-linecap="round" opacity=".8"/>`
      + `<path d="M-24 0 H24 L18 30 H-18 Z" fill="#8A949C" ${OL(5)}/><circle cx="-34" cy="16" r="14" fill="#5A636B" ${OL(4)}/><circle cx="34" cy="16" r="14" fill="#5A636B" ${OL(4)}/>` + (talk ? `<path d="M-8 ${14 - m * 2} H8 M-8 ${20 + m * 2} H8" stroke="${INK4}" stroke-width="3"/>` : `<path d="M-8 14 H8 M-8 20 H8" stroke="${INK4}" stroke-width="3"/>`); }
  else { const ey = -18, mood = o.mood || "calm", old = o.old;
    const H8 = o.h8 && typeof HAIR8 !== "undefined" && HAIR8[o.h8], hairBack = H8 ? (H8.fb ? H8.fb(hc, o) : "") : o.hairS === "long" ? `<path d="M-56 -30 Q-68 26 -52 60 L-30 54 Q-44 34 -40 6 L40 6 Q44 34 30 54 L52 60 Q68 26 56 -30 Z" fill="${hc}" ${OL(5)}/>` : o.hairS === "bun" ? `<circle cx="0" cy="-74" r="24" fill="${hc}" ${OL(5)}/>` : o.hairS === "tail" ? `<path d="M40 -40 Q84 -30 70 30 Q58 10 46 -10 Z" fill="${hc}" ${OL(5)}/>` : "";
    h += hairBack + `<ellipse cx="-50" cy="-8" rx="9" ry="14" fill="${sk}" ${OL(4)}/><ellipse cx="50" cy="-8" rx="9" ry="14" fill="${sk}" ${OL(4)}/><path d="M-50 -14 Q-52 -66 0 -68 Q52 -66 50 -14 Q48 34 0 44 Q-48 34 -50 -14 Z" fill="${sk}" ${OL(6)}/>`;
    if (o.flush) h += `<ellipse cx="-28" cy="6" rx="15" ry="9" fill="#D9534F" opacity=".45"/><ellipse cx="28" cy="6" rx="15" ry="9" fill="#D9534F" opacity=".45"/>`;
    // hair
    if (H8) h += H8.ft(hc, o); else if (o.hairS !== "bald") h += `<path d="M-52 -18 Q-58 -74 0 -76 Q58 -74 52 -18 Q${o.hairS === "short" || !o.hairS ? "30 -50 0 -48 Q-30 -50" : "34 -44 6 -50 Q-20 -40"} -52 -18 Z" fill="${hc}" ${OL(5)}/>`;
    else h += `<path d="M-48 -34 Q-40 -42 -30 -38 M48 -34 Q40 -42 30 -38" stroke="${hc}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    // brows, eyes
    const bi = mood === "pain" ? -11 : mood === "alarm" ? -8 : mood === "worry" || mood === "ill" ? -5 : mood === "stern" ? 5 : 0;
    h += `<path d="M-30 ${ey - 14 - bi * .2} L-10 ${ey - 14 + bi} M30 ${ey - 14 - bi * .2} L10 ${ey - 14 + bi}" stroke="${old ? "#8C8C8C" : INK4}" stroke-width="5" stroke-linecap="round"/>`;
    if (mood === "pain") h += `<path d="M-28 ${ey - 6} L-13 ${ey + 1} L-28 ${ey + 7} M28 ${ey - 6} L13 ${ey + 1} L28 ${ey + 7}" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5 ${ey - 16} v9 M5 ${ey - 16} v9" stroke="${INK4}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;   // eyes screwed shut, the brow knotted
    else if (mood === "alarm" && !bl) h += [-19, 19].map((x) => `<ellipse cx="${x + (o.look || 0) * .5}" cy="${ey}" rx="11" ry="13" fill="#fff" stroke="${INK4}" stroke-width="3.5"/><circle cx="${x + (o.look || 0)}" cy="${ey + 1}" r="5.5" fill="${INK4}"/><circle cx="${x + 2 + (o.look || 0)}" cy="${ey - 2}" r="1.8" fill="#fff"/>`).join("");   // eyes wide, the whites showing
    else if (bl) h += `<path d="M-27 ${ey} q8 5 16 0 M11 ${ey} q8 5 16 0" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    else h += `<ellipse cx="${-19 + (o.look || 0)}" cy="${ey}" rx="6" ry="${mood === "ill" ? 5 : 8}" fill="${INK4}"/><ellipse cx="${19 + (o.look || 0)}" cy="${ey}" rx="6" ry="${mood === "ill" ? 5 : 8}" fill="${INK4}"/><circle cx="${-17 + (o.look || 0)}" cy="${ey - 3}" r="2" fill="#fff"/><circle cx="${21 + (o.look || 0)}" cy="${ey - 3}" r="2" fill="#fff"/>`;
    if (mood === "ill" || old) h += `<path d="M-30 ${ey + 13} q10 5 20 0 M10 ${ey + 13} q10 5 20 0" stroke="${INK4}" stroke-width="3" fill="none" opacity=".4"/>`;
    h += `<path d="M-3 -4 q-6 10 4 12" stroke="${INK4}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`;
    if (old) h += `<path d="M-22 12 q-6 8 -2 16 M22 12 q6 8 2 16" stroke="${INK4}" stroke-width="3" fill="none" opacity=".45"/>`;
    // mouth
    const my = 24;
    if (o.woman && !bl && mood !== "pain" && mood !== "alarm") h += `<path d="M-25 ${ey - 5} l-8 -5 M25 ${ey - 5} l8 -5" stroke="${INK4}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (mood === "pain" && talk && m > 0) h += `<path d="M-15 ${my - 5} Q0 ${my - 10} 15 ${my - 5} Q${n2(17 + m)} ${n2(my + 6 + m * 3)} 0 ${n2(my + 9 + m * 3)} Q${n2(-17 - m)} ${n2(my + 6 + m * 3)} -15 ${my - 5} Z" fill="#6B2B30" ${OL(3)}/><path d="M-11 ${my - 5} Q0 ${my - 8} 11 ${my - 5} L10 ${my - 1} H-10 Z" fill="#fff"/>`;   // a cry
    else if (mood === "pain") h += `<path d="M-15 ${my - 5} Q0 ${my - 9} 15 ${my - 5} L14 ${my + 5} Q0 ${my + 8} -14 ${my + 5} Z" fill="#fff" ${OL(3)}/><path d="M-14 ${my} H14 M-7 ${my - 6} v12 M0 ${my - 7} v13 M7 ${my - 6} v12" stroke="${INK4}" stroke-width="2"/>`;   // teeth gritted
    else if (mood === "alarm" && !(talk && m > 0)) h += `<ellipse cx="0" cy="${my + 1}" rx="7" ry="6" fill="#6B2B30" ${OL(3)}/>`;
    else if (talk && m > 0) h += `<ellipse cx="0" cy="${my}" rx="${n2(9 + Math.min(m, 2) * 1.6)}" ry="${n2(2 + Math.min(m, 2) * 2.4)}" fill="#6B2B30" ${OL(3)}/>` + (o.gums ? `<path d="M-8 ${my - 2} h16" stroke="${BLOOD}" stroke-width="4"/>` : "");
    else if (o.grin) h += `<path d="M-16 ${my - 4} Q0 ${my + 12} 16 ${my - 4} Z" fill="#fff" ${OL(4)}/>` + (o.gums ? `<path d="M-13 ${my - 3} H13" stroke="${BLOOD}" stroke-width="5"/>` : "");
    else if (o.smile) h += `<path d="M-15 ${my - 2} Q0 ${my + 9} 15 ${my - 2}" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    else h += `<path d="M-13 ${my} Q0 ${my + (mood === "calm" ? 3 : mood === "stern" ? 0 : -5)} 13 ${my}" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.beard) h += `<path d="M-47 2 Q-46 36 0 46 Q46 36 47 2 Q34 26 14 28 Q0 22 -14 28 Q-34 26 -47 2 Z" fill="${hc}" opacity=".6"/><path d="M-15 17 Q0 9 15 17" stroke="${hc}" stroke-width="6" fill="none" stroke-linecap="round"/>`;   // QA round 1: a man (stubble and a moustache)
    if (o.tache) h += tacheF8(o.tache); if (H8 && H8.fa) h += H8.fa(hc, o);
    if (o.nose) { const k = clamp(o.nose); h += `<path d="M3 6 Q9 ${6 + 10 * k} 6 ${6 + 24 * k}" stroke="${INK4}" stroke-width="11" fill="none" stroke-linecap="round" opacity=".55"/><path d="M3 6 Q9 ${6 + 10 * k} 6 ${6 + 24 * k}" stroke="${BLOOD}" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
    if (o.lipBlood) h += `<path d="M12 ${my} q5 6 4 ${14 * clamp(o.lipBlood)}" stroke="${BLOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.tube) h += `<path d="M-50 -2 Q-20 10 -4 6 M50 -2 Q20 10 4 6" stroke="#BFE6FF" stroke-width="4" fill="none"/><path d="M-4 6 v6 M4 6 v6" stroke="#BFE6FF" stroke-width="4"/>`;
    if (o.bandage) h += `<path d="M-52 -40 Q0 -56 52 -40 L52 -24 Q0 -40 -52 -24 Z" fill="#F4F1EA" ${OL(4)}/><path d="M-40 -42 l8 18 M-10 -47 l4 18 M24 -46 l-2 18" stroke="#C9C3B5" stroke-width="3"/><ellipse cx="${o.bandage === 2 ? -26 : 28}" cy="-36" rx="10" ry="7" fill="${BLOOD}" opacity=".8"/>`;
    if (o.helmet) h += `<path d="M-58 -34 Q-56 -92 0 -92 Q56 -92 58 -34 Z" fill="#F2F4F7" ${OL(6)}/><rect x="-68" y="-40" width="136" height="14" rx="7" fill="#F2F4F7" ${OL(5)}/><rect x="-8" y="-90" width="16" height="52" rx="6" fill="#D5DAE0"/>`;
    if (o.capm) h += `<path d="M-54 -40 Q-52 -80 0 -80 Q52 -80 54 -40 Z" fill="${o.capm}" ${OL(5)}/><path d="M-54 -40 H70 Q72 -30 54 -30 H-54 Z" fill="${o.capm}" ${OL(5)}/>`;
    if (o.blueLip) h += `<ellipse cx="0" cy="${my + 1}" rx="17" ry="8" fill="#7E8AAE" opacity=".85"/><path d="M-12 ${my + 1} H12" stroke="#3A4266" stroke-width="3"/>`;
    if (o.temple) h += `<path d="M26 -46 l20 12" stroke="${BLOOD}" stroke-width="7" stroke-linecap="round"/><path d="M42 -36 q5 10 2 22" stroke="${BLOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    if (o.beanie) h += `<path d="M-55 -32 Q-58 -90 0 -90 Q58 -90 55 -32 Q0 -52 -55 -32 Z" fill="${o.beanie}" ${OL(5)}/><path d="M-55 -34 Q0 -56 55 -34" stroke="#000" stroke-opacity=".25" stroke-width="10" fill="none"/>`;
    if (o.lamp !== undefined) h += `<path d="M-54 -40 Q0 -58 54 -40" stroke="#1F2228" stroke-width="11" fill="none"/><rect x="-18" y="-66" width="36" height="26" rx="8" fill="#3A3F45" ${OL(4)}/><circle cx="0" cy="-53" r="8" fill="${o.lamp ? "#FFF3B0" : "#4A5058"}"/>` + (o.lamp ? `<circle cx="0" cy="-53" r="26" fill="#FFF3B0" opacity=".28" filter="url(#b4)"/>` : "");
    if (o.mask) h += `<path d="M-40 2 Q0 -8 40 2 L34 34 Q0 46 -34 34 Z" fill="#DCEAF2" ${OL(4)}/><path d="M-40 6 L-50 -6 M40 6 L50 -6" stroke="#fff" stroke-width="3"/>`; }
  return `<g data-qaface="${o.name || "the climbers"}">${h}<rect data-face="${o.who || o.fid || "evacuee"}" x="-50" y="-66" width="100" height="108" fill="none" stroke="none"/></g>`; }
/* ================================================================ THE PEOPLE (stand-ins) ================================================================
   Round 7 (23 Dec, the teacher: "fix the hands", "always a circular on the shoulder joint", "the legs are sticking out of a missing hip",
   "weird hand joint", "the hikers are all walking backwards"). The figure is rebuilt:
   - ONE sleeve from shoulder to cuff: a single path bent at the elbow with one outline; it starts open inside the shirt, on the shirt's own
     rounded shoulder, so no ring or seam shows where it joins. A cuff, a narrow wrist, then a hand in line with the forearm.
   - hands: open / flat / fist / pinch / point; handG() draws one, HANDW() places one in the picture over a thing it holds.
   - a PELVIS in the trouser colour that the shirt hem overlaps and both thighs grow out of (one joined shape) in every pose.
   - personSide(): a true side view for anyone who TRAVELS: profile head, stepping two-bone legs, swinging arms, a pack; it faces the way it goes.
   person(t, o): feet at (0, 0), about 440 tall standing, facing the camera (o.flip mirrors). o.pose stand / kneel / sit (on the ground, knees up).
   o.aL, o.aR = the hands' targets; o.gripL / o.gripR = the hand's shape; o.mood calm / worry / stern / pain / alarm / ill. o.side = side view. */
const p7dk = (hex, f = .8) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, "0")).join("");
// a hand in its own frame: the wrist at (0, 0), the fingers along +x, about 28 across; up = the thumb's side (-1 = towards -y)
function handG(col, kind = "open", up = -1) { const o4 = `stroke="${INK4}" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"`, ln = `stroke="${INK4}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".7"`;
  const saus = (d, w = 8.5) => `<path d="${d}" stroke="${INK4}" stroke-width="${w + 5.6}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fistB = `<path d="M-3 -7.5 C2 -13 9 -14.5 17 -14.5 C26 -14.5 30 -8 30 0 C30 8 26 14.5 17 14.5 C9 14.5 2 13 -3 7.5 Z" fill="${col}" ${o4}/>`;
  let g = "";
  if (kind === "fist") g = fistB + `<path d="M21 -8 q5 -.5 8 -1.5 M22 -1 q5 0 8 0 M21 6.5 q5 .5 7.5 1.5" ${ln}/>` + saus(`M7 ${up * 9} Q16 ${up * 11} 23 ${up * 4}`, 7.5);
  else if (kind === "point") g = saus(`M20 ${up * 7} L48 ${up * 6.5}`, 8) + fistB + `<path d="M22 ${-up * 1} q5 0 8 0 M21 ${-up * 7.5} q5 -.5 7.5 -1.5" ${ln}/>` + saus(`M6 ${up * 8} Q13 ${up * 1} 21 ${-up * 1}`, 7);
  else if (kind === "pinch") g = fistB + saus(`M19 ${up * 9} Q35 ${up * 12} 38 ${up * 1.5}`, 7.5) + saus(`M10 ${-up * 8} Q30 ${-up * 13} 37 ${-up * 2.5}`, 7.5) + `<path d="M22 -3 q4 0 6 0 M21 4 q4 .5 6 1" ${ln}/>`;
  else { const f = kind === "flat" ? .78 : 1;
    g = `<g transform="scale(1 ${f})">` + `<path d="M6 ${up * 10} C6 ${up * 21} 16 ${up * 25} 23 ${up * 19} C24 ${up * 15} 19 ${up * 12} 15 ${up * 11} Z" fill="${col}" ${o4}/>`
      + [[-9.6, 13], [-3.3, 17], [3.2, 16], [9.5, 11]].map(([y, l]) => `<rect x="18" y="${y - 3.4}" width="${l + 8}" height="6.8" rx="3.4" fill="${col}" stroke="${INK4}" stroke-width="2.8"/>`).join("")
      + `<path d="M-3 -7.5 C3 -13 11 -14 20 -13.5 C26 -13.5 28 -8 28 0 C28 8 26 13.5 20 13.5 C11 14 3 13 -3 7.5 Z" fill="${col}" ${o4}/><path d="M24 -10 h6 M24 -3.5 h7 M24 3 h7 M24 9.5 h6" stroke="${col}" stroke-width="4.6"/></g>`; }
  return g; }
// a hand placed in the picture (x, y = the wrist; ang = the way the fingers point, degrees; k = the figure's scale): for a fist drawn OVER a held rope
const HANDW = (x, y, ang, k, col, kind = "fist", up = -1, cuff) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(ang)}) scale(${n2(k * 1.18)})">` + (cuff ? `<rect x="-10" y="-14.5" width="11" height="29" rx="4" fill="${cuff}" stroke="${INK4}" stroke-width="3.2"/>` : "") + handG(col, kind, up) + `</g>`;
// two-bone reach from S to the target: the elbow E and the wrist H (clamped to the arm's length); pick = scores an elbow (the higher wins)
const ik7 = (S, Hn, L1, L2, pick) => { let dx = Hn[0] - S[0], dy = Hn[1] - S[1], d = Math.hypot(dx, dy) || 1; const mx = L1 + L2 - 2, mn = Math.abs(L1 - L2) + 30; if (d > mx) { if (window.__clamp) window.__clamp(d - mx); dx *= mx / d; dy *= mx / d; d = mx; } if (d < mn) { dx *= mn / d; dy *= mn / d; d = mn; }
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a)), ux = dx / d, uy = dy / d, bx = S[0] + ux * a, by = S[1] + uy * a, c1 = [bx - uy * hh, by + ux * hh], c2 = [bx + uy * hh, by - ux * hh];
  return { E: pick(c1) >= pick(c2) ? c1 : c2, H: [S[0] + dx, S[1] + dy] }; };
// one limb as ONE path through a joint (a soft bend), outlined once; open (butt) ends: the root sits inside the body, the far end under a cuff or a shoe
const bent = (A, J, B, w, col, r = 16) => { const pt = (P, Q, d) => { const l = Math.hypot(Q[0] - P[0], Q[1] - P[1]) || 1, k = Math.min(.45, d / l); return [P[0] + (Q[0] - P[0]) * k, P[1] + (Q[1] - P[1]) * k]; }, j1 = pt(J, A, r), j2 = pt(J, B, r);
  const d = `M${n2(A[0])} ${n2(A[1])} L${n2(j1[0])} ${n2(j1[1])} Q${n2(J[0])} ${n2(J[1])} ${n2(j2[0])} ${n2(j2[1])} L${n2(B[0])} ${n2(B[1])}`;
  return { ink: `<path d="${d}" stroke="${INK4}" stroke-width="${w + 9}" fill="none" stroke-linejoin="round"/>`, fill: `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>` }; };
// a sleeve with its cuff and hand; returns { svg, hand (the hand alone, to lay over a held thing), H, ang }
function armG(S, Hn, o) { const K = o.armK || 1, r = ik7(S, Hn, 86 * K, 80 * K, o.pick), b = bent(S, r.E, r.H, 28, o.sh, 18), ang = Math.atan2(r.H[1] - r.E[1], r.H[0] - r.E[0]) * 180 / Math.PI;
  const up = o.up !== undefined ? o.up : (Math.cos(ang * Math.PI / 180) >= 0 ? -1 : 1);
  const hand = `<g transform="translate(${n2(r.H[0])} ${n2(r.H[1])}) rotate(${n2(ang)}) scale(1.18)">` + (o.labcoat ? `<rect x="-22" y="-16" width="14" height="32" rx="4" fill="#F7F8F4" stroke="${INK4}" stroke-width="3"/>` : "") + `<rect x="-10" y="-14.5" width="11" height="29" rx="4" fill="${o.cuff}" stroke="${INK4}" stroke-width="3.2"/>` + handG(o.hand, o.grip || "open", up) + `</g>`;
  return { H: r.H, E: r.E, ang, hand, svg: b.ink + b.fill + (o.noHand ? "" : hand) }; }
const shoeF = (x, dir, col, y = 0) => `<path d="M${n2(x - 16 * dir)} ${n2(y)} v-21 h${14 * dir} q${30 * dir} 0 ${30 * dir} 21 Z" fill="${col}" ${OL(5)}/>`;
function person(t, o = {}) { if (o.side) return personSide(t, o); SI(o.name || "the climbers");
  const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), sh = o.shirt || "#5B7C99", pa = o.pants || "#3B4658", ph = o.ph || 0, shoe = o.shoe || "#2A2430";
  const pose = o.pose || "stand", bob = o.still ? 0 : 1.6 * Math.sin(t * 1.7 + ph), hipY = pose === "kneel" ? -128 : pose === "sit" ? -42 : pose === "crouch" ? -100 : -212, shY = hipY - 150 + bob + (o.slump ? 14 : 0) + (o.bow || 0), hy = shY - 56, lean = o.lean || 0, turn = o.turn || 0;
  const talk = o.who && speaking(o.who, t) && speaking(o.who, t).who === o.who;
  let s = o.noShadow ? "" : `<ellipse cx="0" cy="2" rx="${pose === "stand" ? 92 : 130}" ry="14" fill="#120E1C" opacity=".28"/>`, ink = "", fill = "", back = "", shoes = "", front = "";
  const add = (b) => { ink += b.ink; fill += b.fill; }, pel = (d) => { ink += `<path d="${d}" fill="${pa}" ${OL(9)}/>`; fill += `<path d="${d}" fill="${pa}"/>`; };
  // the pelvis and the legs: one joined trouser shape (all the outlines first, then all the colour), so the thighs grow out of the hips
  if (pose === "stand") { const f = o.foot || 0;
    pel(`M-46 ${hipY - 16} H46 L48 ${hipY + 26} Q24 ${hipY + 40} 0 ${hipY + 34} Q-24 ${hipY + 40} -48 ${hipY + 26} Z`);
    add(bent([-23, hipY + 10], [-25, hipY + 108], [-27, -16], 40, pa));
    if (f) add(bent([23, hipY + 10], [52, hipY + 100 - f * .4], [36, -16 - f], 40, pa)); else add(bent([23, hipY + 10], [25, hipY + 108], [27, -16], 40, pa));
    shoes = shoeF(turn > 0 ? -22 : -30, turn > 0 ? 1 : -1, shoe) + shoeF(f ? 40 : turn < 0 ? 22 : 30, turn < 0 ? -1 : 1, shoe, -f); fill += `<path d="M0 ${hipY + 30} v16" stroke="${INK4}" stroke-width="4" stroke-linecap="round" opacity=".55"/>`; }
  else if (pose === "kneel") { const b0 = bent([-20, hipY + 6], [-46, -22], [-124, -20], 40, pa, 10); back = b0.ink + b0.fill + `<path d="M-132 -2 h-6 q-8 0 -8 -14 v-16 h14 Z" fill="${shoe}" ${OL(4)}/>`;
    pel(`M-46 ${hipY - 16} H46 L50 ${hipY + 20} Q10 ${hipY + 44} -44 ${hipY + 28} Z`); add(bent([20, hipY + 8], [92, -98], [90, -16], 40, pa, 14)); shoes = shoeF(84, 1, shoe); }
  else if (pose === "crouch") { pel(`M-46 ${hipY - 16} H46 L52 ${hipY + 26} Q0 ${hipY + 44} -52 ${hipY + 26} Z`); add(bent([-26, hipY + 12], [-84, -116], [-52, -16], 40, pa, 14)); add(bent([26, hipY + 12], [84, -116], [52, -16], 40, pa, 14)); shoes = shoeF(-56, -1, shoe) + shoeF(56, 1, shoe); }   // a low squat, both feet flat, the knees out
  else {   // sitting, FACING US: the hips rest on the ground (a wide pelvis under a shorter shirt); the thighs come forward out of the hips to the raised knees,
    // the shins drop to the boots. The legs are nearer to us than the body, so they are drawn OVER the shirt (after it, before the arms). o.hang: carried on a seat, the shins hang down.
    // (the rule: front view, legs over the body; side view (personSide), near leg over, far leg behind; a figure seen from behind would have its body over its legs)
    pel(`M-56 ${hipY - 20} H56 Q68 ${hipY + 12} 54 -2 H-54 Q-68 ${hipY + 12} -56 ${hipY - 20} Z`);
    const kx = o.hang ? 34 : 50, ky = o.hang ? hipY - 10 : -106, fx = o.hang ? 36 : 60, fy = o.hang ? 74 : -16; let fi = "", ff = "";
    for (const g of [-1, 1]) { const b = bent([g * 26, hipY + 2], [g * kx, ky], [g * fx, fy], 40, pa, 14); fi += b.ink; ff += b.fill; }
    if (!o.hang) for (const g of [-1, 1]) ff += `<path d="M${g * kx - 15} ${ky - 2} q15 -15 30 0" stroke="#fff" stroke-opacity=".3" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${g * (kx - 22)} ${ky + 26} L${g * (fx - 21)} ${fy - 4}" stroke="#fff" stroke-opacity=".16" stroke-width="4" fill="none" stroke-linecap="round"/>`;   // a light on each knee and down the inside of each shin, so dark trousers still read as two legs
    front = `<path d="M-30 ${hipY - 12} H30 L${fx - 22} -2 H${22 - fx} Z" fill="${pa}"/>` + fi + ff + shoeF(-fx - 4, -1, shoe, fy + 16) + shoeF(fx + 4, 1, shoe, fy + 16);
    if (window._SEATS) window._SEATS.push({ name: o.name || "climber", pelvis: 1, thighs: 2, legsOver: 1 }); }
  if (!o.noLegs) s += back + ink + fill + shoes; else { s = ""; front = ""; }
  if (o.labcoat && pose === "stand") { const sw = 7 * Math.sin(t * 1.9 + ph), sw2 = 6 * Math.sin(t * 2.3 + ph + 1.4), y0 = hipY - 16, hemY = -54, dk2 = o.dkcoat || "#26332B", W = "#F7F8F4";
    s += `<path d="M${-60 + lean * .5} ${y0} L${-5 + lean * .5} ${y0} L${-3 + sw * .5} ${hemY - 6} L${-8 + sw} ${hemY + 4} L${-74 + sw2} ${hemY + 8} Q${-66} ${hipY + 60} ${-60 + lean * .5} ${y0} Z" fill="${W}" ${OL(5)}/>`
      + `<path d="M${60 + lean * .5} ${y0} L${5 + lean * .5} ${y0} L${3 + sw * .5} ${hemY - 12} L${10 + sw} ${hemY - 2} L${76 + sw2} ${hemY + 2} Q${68} ${hipY + 60} ${60 + lean * .5} ${y0} Z" fill="${W}" ${OL(5)}/>`
      + `<path d="M${-66 + lean * .5} ${hipY + 4} Q${lean * .5} ${hipY + 70} ${66 + lean * .5} ${hipY + 4} L${60 + lean * .5} ${hipY + 56} Q${lean * .5} ${hipY + 84} ${-60 + lean * .5} ${hipY + 56} Z" fill="${dk2}" ${OL(5)}/>`; }
  if (o.strap && !o.noLegs) { const [ax, ay] = o.foot ? [40, -36 - o.foot] : pose === "stand" ? [30, -36] : pose === "kneel" ? [90, -36] : pose === "crouch" ? [54, -36] : o.hang ? [38, 54] : [62, -36], sw = o.strap > 1 ? 1.35 : 1, bd = `<g transform="translate(${ax} ${ay}) scale(${sw} 1)">` + bandageP() + `</g>`; if (pose === "sit") front += bd; else s += bd; }
  // the hands' targets (a sitting figure's old targets were given for a higher seat: the upper ones come down with the body)
  const fixT = (p) => p && pose === "sit" && !o.newT && p[1] < -100 ? [p[0], p[1] + 108] : p;
  const sL = [(turn < 0 ? -36 : -50) + lean, shY + 22], sR = [(turn > 0 ? 36 : 50) + lean, shY + 22]; let hL = fixT(o.aL) || (pose === "crouch" ? [-82, -124] : pose === "sit" ? [-52, -118] : [-64 + lean * .6, hipY + 8]), hR = fixT(o.aR) || (pose === "crouch" ? [82, -124] : pose === "sit" ? [52, -118] : [64 + lean * .6, hipY + 8]);
  const cuff = o.cuff || p7dk(sh, .82), hand = o.glove || sk, mk = (S, Hn, sgn, grip, noH, up) => armG(S, Hn, { armK: o.armK, sh, cuff, hand, grip, noHand: noH, labcoat: o.labcoat, up, pick: (c) => c[1] * .6 + sgn * c[0] * .5 });
  const none = (h) => ({ H: h, svg: "", hand: "", ang: 0 });
  const aLr = o.noArms ? none(hL) : mk(sL, hL, -1, o.pointL ? "point" : o.gripL, o.noHandL, o.upL), aRr = o.noArms ? none(hR) : mk(sR, hR, 1, o.pointR ? "point" : o.gripR, o.noHandR, o.upR); hL = aLr.H; hR = aRr.H;
  const hx = lean * 1.25 + turn * 9 + (talk ? .8 * Math.sin(t * 8) : 0), tilt = (o.tilt || 0) + (talk ? 1.2 * Math.sin(t * 5.3) : 0);
  s += `<rect x="${n2(hx - 15)}" y="${n2(shY - 30)}" width="30" height="46" rx="10" fill="${o.hood || o.seller ? "#1A2024" : sk}" ${OL(5)}/>`;
  // the shirt: its shoulders are rounded on the arms' roots, so a sleeve leaves it in any direction without a seam; the hem overlaps the trousers
  const R = 18.5, wy = hipY - 4, hw = pose === "sit" ? 44 : 47;
  s += `<path d="M${n2(-24 + lean)} ${n2(shY - 10)} Q${n2(lean)} ${n2(shY + 2)} ${n2(24 + lean)} ${n2(shY - 10)} L${n2(sR[0] - 4)} ${n2(sR[1] - R)} A${R} ${R} 0 0 1 ${n2(sR[0] + 6)} ${n2(sR[1] + R - 1)} Q${n2(48 + lean * .7)} ${n2((shY + wy) / 2)} ${hw} ${wy} Q${hw + 2} ${hipY + 8} ${hw - 2} ${hipY + 12} Q0 ${hipY + 22} ${-hw + 2} ${hipY + 12} Q${-hw - 2} ${hipY + 8} ${-hw} ${wy} Q${n2(-48 + lean * .7)} ${n2((shY + wy) / 2)} ${n2(sL[0] - 6)} ${n2(sL[1] + R - 1)} A${R} ${R} 0 0 1 ${n2(sL[0] + 4)} ${n2(sL[1] - R)} Z" fill="${sh}" ${OL(5.5)}/>`;
  s += `<path d="M${n2(-17 + lean)} ${n2(shY - 9)} Q${n2(lean)} ${n2(shY + 12)} ${n2(17 + lean)} ${n2(shY - 9)}" stroke="${INK4}" stroke-width="4" fill="none" opacity=".45"/>`;
  if (o.scrubs) s += `<path d="M${-18 + lean} ${shY - 6} L${lean} ${shY + 30} L${18 + lean} ${shY - 6}" fill="${sk}" ${OL(5)}/>`;
  if (o.print) for (let i = 0; i < 9; i++) s += `<circle cx="${n2(-38 + 76 * rnd(i, 3) + lean * .6)}" cy="${n2(shY + 26 + 104 * rnd(i, 5))}" r="6" fill="${o.print}" opacity=".85"/>`;
  if (o.vest) s += `<path d="M${-44 + lean} ${shY + 4} Q${lean} ${shY - 14} ${44 + lean} ${shY + 4} L46 ${hipY + 8} L-46 ${hipY + 8} Z" fill="#D9F03C" ${OL(5)}/><path d="M${-44 + lean * .7} ${shY + 62} H${44 + lean * .7} M${-45 + lean * .4} ${shY + 104} H${45 + lean * .4}" stroke="#C9D3DC" stroke-width="14"/><path d="M${lean} ${shY - 6} V${hipY + 8}" stroke="${INK4}" stroke-width="4"/>`;
  if (o.labcoat) s += `<path d="M${-34 + lean} ${shY - 8} L${-10 + lean} ${shY + 4} L${-26 + lean} ${shY + 30} L${-48 + lean} ${shY + 8} Z M${34 + lean} ${shY - 8} L${10 + lean} ${shY + 4} L${26 + lean} ${shY + 30} L${48 + lean} ${shY + 8} Z" fill="#F7F8F4" ${OL(4)}/>`;
  if (o.lanyard) s += `<path d="M${-20 + lean} ${shY} L${lean} ${shY + 70} L${20 + lean} ${shY}" stroke="#C2410C" stroke-width="5" fill="none"/><rect x="${-16 + lean}" y="${shY + 66}" width="32" height="42" rx="5" fill="#fff" ${OL(4)}/>`;
  if (o.harness) s += `<path d="M${-36 + lean} ${shY + 2} L${30} ${hipY + 4} M${36 + lean} ${shY + 2} L${-30} ${hipY + 4}" stroke="#E0812A" stroke-width="9" fill="none"/><path d="M-46 ${hipY - 2} H46" stroke="#E0812A" stroke-width="11" fill="none"/>`;
  if (o.hem) s += `<path d="M-50 ${hipY + 96} L50 ${hipY + 96} L58 ${hipY + 172} L4 ${hipY + 168} L0 ${hipY + 120} L-6 ${hipY + 170} L-60 ${hipY + 166} Z" fill="#FBFCF8" ${OL(5)}/>`;
  // the poncho: a cape over the shoulders; the two arms come out from under its edge (the sleeves are the poncho's own colour)
  if (o.poncho) s += `<path d="M${-30 + lean} ${shY - 12} Q${lean} ${shY + 8} ${30 + lean} ${shY - 12} Q${66 + lean} ${shY - 4} ${76 + lean * .7} ${shY + 60} L${88 + lean * .3} ${hipY + 96} Q${50} ${hipY + 80} ${26} ${hipY + 104} Q0 ${hipY + 84} ${-30} ${hipY + 106} Q${-58} ${hipY + 84} ${-88 + lean * .3} ${hipY + 96} L${-76 + lean * .7} ${shY + 60} Q${-66 + lean} ${shY - 4} ${-30 + lean} ${shY - 12} Z" fill="${o.poncho}" ${OL(6)}/><path d="M${-44 + lean * .6} ${shY + 56} L${-58} ${hipY + 70} M${40 + lean * .6} ${shY + 60} L${52} ${hipY + 72}" stroke="#000" stroke-opacity=".22" stroke-width="6" fill="none"/>`;
  s += front;   // a seated figure's legs, over the body
  s += aLr.svg + aRr.svg + (o.band ? `<g transform="translate(${n2(sR[0] + 6)} ${n2(sR[1] + 34)})"><rect x="-20" y="-16" width="40" height="32" rx="5" fill="#2E9C62" ${OL(4)}/><path d="M0 -9 V9 M-9 0 H9" stroke="#fff" stroke-width="6"/></g>` : "");
  // held things sit in the hand: the thing first, then the hand again over it, so the fingers close round it
  if (o.heldR) s += `<g transform="translate(${n2(hR[0])} ${n2(hR[1])})">${o.heldR}</g>` + aRr.hand; if (o.heldL) s += `<g transform="translate(${n2(hL[0])} ${n2(hL[1])})">${o.heldL}</g>` + aLr.hand;
  s += `<g transform="translate(${n2(hx)} ${n2(hy)}) rotate(${n2(tilt)})">${head6(t, turn ? { ...o, look: (o.look || 0) + 5 * turn } : o)}</g>`;
  return `<g transform="scale(${o.flip ? -1 : 1} 1)">${s}</g>`; }
// where a person's hand ends up, in the person's own coordinates (for laying a rope or a held thing into it): { H, ang }
function handOf(o, side) { const pose = o.pose || "stand", hipY = pose === "kneel" ? -128 : pose === "sit" ? -42 : pose === "crouch" ? -100 : -212, shY = hipY - 150 + (o.slump ? 14 : 0) + (o.bow || 0), lean = o.lean || 0, sgn = side === "L" ? -1 : 1, turn = o.turn || 0, S = [sgn * (turn * sgn > 0 ? 36 : 50) + lean, shY + 22];
  let T = side === "L" ? o.aL : o.aR; if (T && pose === "sit" && !o.newT && T[1] < -100) T = [T[0], T[1] + 108]; if (!T) T = pose === "sit" ? [sgn * 52, -118] : [sgn * 64 + lean * .6, hipY + 8];
  const K = o.armK || 1, r = ik7(S, T, 86 * K, 80 * K, (c) => c[1] * .6 + sgn * c[0] * .5); return { H: r.H, ang: Math.atan2(r.H[1] - r.E[1], r.H[0] - r.E[0]) * 180 / Math.PI }; }
/* ---- the side view: someone travelling, facing +x (o.flip: facing -x). o.walkPh = the stride's phase (radians): 2 pi = two steps = 256 units of
   ground, so a shot that moves a walker by d (in the figure's own units) passes walkPh = d / 256 * 2 pi and the feet do not slide. o.slope = the
   ground's rise per unit forward (the feet follow it). o.aR / o.aL = the near / far hand's target (a rope); o.pack = a rucksack's colour. */
function headSide(t, o = {}) { const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), hc = o.hair || "#2A2430", m = o.who ? mouthOf(o.who, t) : 0, talk = o.who && speaking(o.who, t) && speaking(o.who, t).who === o.who, ph = o.ph || 0, bl = ((t + ph * 1.3 + 1.1) % 3.7) < .13 || o.shut, mood = o.mood || "calm";
  const skull = "M-34 44 Q-52 24 -50 -6 Q-50 -46 -12 -54 Q24 -58 38 -38 Q44 -30 42 -22 Q41 -16 41 -12 L56 4 Q58 9 48 10 Q47 15 50 18 Q51 22 46 24 Q49 27 46 31 Q48 40 42 46 Q36 54 22 54 Q2 52 -14 50 Z"; let h = "";
  if (o.seller) return `<g data-qaface="${o.name || "the climbers"}"><path d="${skull}" fill="#0C0F13" ${OL(5)}/><path d="M-118 -30 Q-40 -56 20 -52 Q90 -46 128 -20 Q60 -12 0 -16 Q-60 -12 -118 -30 Z" fill="#8A6B4C" ${OL(6)}/><path d="M-52 -46 Q-50 -104 0 -106 Q50 -104 54 -44 Q0 -58 -52 -46 Z" fill="#96755A" ${OL(6)}/><path d="M-51 -54 Q0 -68 53 -52" stroke="#5E4630" stroke-width="12" fill="none"/><rect data-face="${o.who || "evacuee"}" x="-50" y="-66" width="100" height="108" fill="none" stroke="none"/></g>`;
  const H8 = o.h8 && typeof HAIR8 !== "undefined" && HAIR8[o.h8]; if (H8) h += H8.sb ? H8.sb(hc, o) : ""; else if (o.hairS === "long") h += `<path d="M-50 -20 Q-66 30 -48 66 L-18 60 Q-30 30 -24 0 Z" fill="${hc}" ${OL(5)}/>`; else if (o.hairS === "bun") h += `<circle cx="-46" cy="-34" r="22" fill="${hc}" ${OL(5)}/>`; else if (o.hairS === "tail") h += `<path d="M-44 -30 Q-92 -20 -78 40 Q-64 16 -48 -4 Z" fill="${hc}" ${OL(5)}/>`;
  h += `<path d="${skull}" fill="${sk}" ${OL(6)}/>`;
  if (o.beard) h += `<path d="M42 24 Q50 36 42 48 Q36 54 22 54 Q2 52 -14 50 Q10 40 24 24 Z" fill="${hc}" opacity=".55"/>`;
  if (H8) h += H8.st(hc, o); else if (o.hairS !== "bald") h += `<path d="M-50 -6 Q-50 -46 -12 -54 Q24 -58 38 -38 Q30 -32 24 -38 Q0 -40 -14 -24 Q-28 -6 -28 18 Q-40 20 -50 -6 Z" fill="${hc}" ${OL(4)}/>`;
  if (!(H8 && H8.noEar)) h += `<path d="M-12 2 Q-20 10 -12 20 Q-4 14 -8 4" fill="${p7dk(sk, .86)}" stroke="${INK4}" stroke-width="2.5"/>`;
  const bi = mood === "worry" || mood === "pain" || mood === "alarm" ? -5 : mood === "stern" ? 4 : 0;
  h += `<path d="M19 ${-25 + bi} L38 ${-27 - bi * .6}" stroke="${INK4}" stroke-width="4.5" stroke-linecap="round"/>`;
  h += bl || mood === "pain" ? `<path d="M22 -13 q8 5 15 0" stroke="${INK4}" stroke-width="4" fill="none" stroke-linecap="round"/>` : `<ellipse cx="30" cy="-13" rx="5" ry="7" fill="${INK4}"/><circle cx="31.5" cy="-16" r="1.8" fill="#fff"/>`;
  h += talk && m > 0 ? `<ellipse cx="44" cy="28" rx="${n2(3.5 + Math.min(m, 2) * 1.2)}" ry="${n2(3 + Math.min(m, 2) * 2.2)}" fill="#6B2B30" ${OL(2.5)}/>` : `<path d="M${o.smile ? 49 : 48} ${o.smile ? 25 : mood === "calm" ? 27 : 29} Q41 ${o.smile ? 34 : mood === "calm" ? 30 : 27} 34 ${o.smile ? 27 : 28}" stroke="${INK4}" stroke-width="${o.smile ? 4.2 : 3.6}" fill="none" stroke-linecap="round"/>`;
  if (o.tache) h += tacheS8(o.tache); if (H8 && H8.sa) h += H8.sa(hc, o);
  if (o.temple) h += `<path d="M10 -44 l16 10" stroke="${BLOOD}" stroke-width="6" stroke-linecap="round"/>`;
  if (o.capm) h += `<path d="M-52 -18 Q-54 -62 -8 -64 Q34 -64 42 -30 L72 -22 Q74 -14 60 -14 L-52 -18 Z" fill="${o.capm}" ${OL(5)}/>`;
  if (o.beanie) h += `<path d="M-53 -12 Q-58 -66 -8 -68 Q38 -68 44 -28 Q0 -38 -53 -12 Z" fill="${o.beanie}" ${OL(5)}/><path d="M-52 -16 Q0 -40 43 -31" stroke="#000" stroke-opacity=".25" stroke-width="9" fill="none"/>`;
  if (o.helmet) h += `<path d="M-56 -14 Q-58 -72 -6 -74 Q44 -74 50 -26 Z" fill="#F2F4F7" ${OL(6)}/>`;
  if (o.lamp !== undefined) h += `<path d="M-52 -18 Q0 -42 42 -34" stroke="#1F2228" stroke-width="10" fill="none"/><rect x="30" y="-52" width="24" height="24" rx="6" fill="#3A3F45" ${OL(4)}/><circle cx="54" cy="-40" r="7" fill="${o.lamp ? "#FFF3B0" : "#4A5058"}"/>` + (o.lamp ? `<circle cx="62" cy="-40" r="26" fill="#FFF3B0" opacity=".3" filter="url(#b4)"/>` : "");
  return `<g data-qaface="${o.name || "the climbers"}">${h}<rect data-face="${o.who || o.fid || "evacuee"}" x="-50" y="-66" width="100" height="108" fill="none" stroke="none"/></g>`; }
function personSide(t, o = {}) { SI(o.name || "the climbers");
  const sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), sh = o.shirt || "#5B7C99", pa = o.pants || "#3B4658", ph = o.ph || 0, shoe = o.shoe || "#2A2430", glove = o.glove || sk, cuff = o.cuff || p7dk(sh, .82);
  const moving = o.walkPh !== undefined || o.walk, f = o.walkPh !== undefined ? o.walkPh + ph : o.walk ? t * 7.5 * o.walk + ph : 0, sl = o.slope || 0, lim = o.limp || 0;
  const hipY = -204 + (moving ? 8 * Math.abs(Math.sin(f)) : 0), lean = (o.lean === undefined ? (moving ? 10 : 2) : o.lean), shY = hipY - 150, hy = shY - 54, st = o.stride || 64;
  const legT = (p, k = 1) => { if (!moving) return [k > 0 ? 14 : -12, -16]; const fx = st * Math.sin(p) * (k < 0 ? 1 - lim * .5 : 1), lift = 24 * Math.max(0, Math.cos(p)) * (k < 0 ? 1 - lim * .6 : 1); return [fx, -16 - lift - sl * fx]; };
  const leg = (p, col, k) => { const A = legT(p, k), H0 = [k > 0 ? 3 : -3, hipY + 8], r = ik7(H0, A, 97, 97, (c) => c[0]); const b = bent(H0, r.E, r.H, 34, col, 14); return { b, shoe: `<g transform="translate(${n2(r.H[0])} ${n2(r.H[1] + 16)}) rotate(${n2(-Math.atan(sl) * 180 / Math.PI * .7 - (moving ? 12 * Math.max(0, Math.cos(p)) : 0))})">${shoeF(4, 1, k > 0 ? shoe : p7dk(shoe, .8))}</g>` }; };
  const S = [4 + lean, shY + 26], pick = (c) => -c[0] + c[1] * .25;
  const arm = (T, col, cf, hd, grip, up) => armG(S, T, { armK: o.armK, sh: col, cuff: cf, hand: hd, grip, up, pick });
  const sw = moving ? 52 * Math.sin(f) : 0, tN = o.aR || [S[0] + 8 - sw, S[1] + 148 - Math.abs(sw) * .25], tF = o.aL || [S[0] + 8 + sw, S[1] + 148 - Math.abs(sw) * .25];
  const far = leg(f + Math.PI, p7dk(pa, .8), -1), near = leg(f, pa, 1), aF = arm(tF, p7dk(sh, .8), p7dk(cuff, .8), p7dk(glove, .85), o.gripL, o.upL), aN = arm(tN, sh, cuff, glove, o.gripR, o.upR);
  let s = `<ellipse cx="0" cy="2" rx="80" ry="12" fill="#120E1C" opacity=".28"/>`;
  s += far.b.ink + far.b.fill + far.shoe + aF.svg;
  if (o.pack) s += `<path d="M${-30 + lean * .8} ${shY + 6} Q${-70 + lean * .8} ${shY + 2} ${-72 + lean * .5} ${shY + 50} L${-66 + lean * .2} ${hipY - 14} Q${-64} ${hipY + 4} ${-30} ${hipY - 2} Z" fill="${o.pack}" ${OL(5)}/><path d="M${-66 + lean * .5} ${shY + 64} H${-34 + lean * .5}" stroke="${INK4}" stroke-width="4" opacity=".5"/>`;
  // the hips and the near leg: one trouser shape
  const pd = `M-30 ${hipY - 18} H28 Q36 ${hipY + 6} 26 ${hipY + 32} Q0 ${hipY + 40} -26 ${hipY + 30} Q-38 ${hipY + 4} -30 ${hipY - 18} Z`;
  s += `<path d="${pd}" fill="${pa}" ${OL(9)}/>` + near.b.ink + `<path d="${pd}" fill="${pa}"/>` + near.b.fill + near.shoe;
  if (o.strap) s += `<g transform="translate(${n2(legT(f, 1)[0])} ${n2(legT(f, 1)[1] - 20)}) scale(.9 1)">${bandageP()}</g>`;
  s += `<path d="M${n2(lean * 1.2 - 4)} ${n2(shY - 26)} l16 -2 l6 40 l-30 2 Z" fill="${o.seller ? "#1A2024" : sk}" ${OL(5)}/>`;
  s += `<path d="M${n2(-24 + lean)} ${n2(shY + 2)} Q${n2(-22 + lean)} ${n2(shY - 14)} ${n2(4 + lean)} ${n2(shY - 14)} Q${n2(30 + lean)} ${n2(shY - 10)} ${n2(34 + lean)} ${n2(shY + 26)} Q${n2(36 + lean * .5)} ${n2(shY + 90)} 31 ${hipY - 4} Q31 ${hipY + 10} 26 ${hipY + 12} L-28 ${hipY + 12} Q-34 ${hipY} -33 ${hipY - 30} Q${n2(-36 + lean * .6)} ${n2(shY + 60)} ${n2(-24 + lean)} ${n2(shY + 2)} Z" fill="${sh}" ${OL(5.5)}/>`;
  if (o.pack) s += `<path d="M${n2(-18 + lean)} ${n2(shY)} Q${n2(22 + lean)} ${n2(shY + 30)} ${n2(-22 + lean * .6)} ${n2(shY + 84)}" stroke="${p7dk(o.pack, .75)}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  if (o.harness) s += `<path d="M-33 ${hipY - 4} H31" stroke="#E0812A" stroke-width="11"/>`;
  if (o.poncho) s += `<path d="M${n2(-20 + lean)} ${n2(shY - 12)} Q${n2(30 + lean)} ${n2(shY - 12)} ${n2(50 + lean * .6)} ${n2(shY + 60)} L58 ${hipY + 70} Q20 ${hipY + 60} -10 ${hipY + 84} Q-34 ${hipY + 64} -62 ${hipY + 74} L${n2(-52 + lean * .6)} ${n2(shY + 60)} Q${n2(-48 + lean)} ${n2(shY - 4)} ${n2(-20 + lean)} ${n2(shY - 12)} Z" fill="${o.poncho}" ${OL(6)}/>`;
  s += aN.svg; if (o.heldR) s += `<g transform="translate(${n2(aN.H[0])} ${n2(aN.H[1])})">${o.heldR}</g>` + aN.hand;
  s += `<g transform="translate(${n2(lean * 1.25 + 6)} ${n2(hy)}) rotate(${n2(o.tilt || 0)})">${headSide(t, o)}</g>`;
  return `<g transform="scale(${o.flip ? -1 : 1} 1)">${s}</g>`; }
const strideP = (dist, K) => dist / (256 * K) * 2 * Math.PI;
// the cast (each a plain code stand-in)
const PPL = {
  guide: { name: "Guide Joanis", who: "guide", skin: "#B98058", hair: "#1F1B26", hairS: "long", woman: 1, shirt: "#B5452E", pants: "#2E3440", sleeve: "long", glove: "#3A3F45", beanie: "#27406B", lamp: 1, mood: "stern", harness: 1, shoe: "#4A3628", armK: .9 },
  ayu: { name: "Ayu", who: "ayu", skin: "#C98F68", hair: "#1F1B26", hairS: "tail", shirt: "#D8527A", pants: "#34394A", sleeve: "long", lamp: 1, armK: .85, shoe: "#4A3628" },
  siti: { name: "Siti", who: "siti", skin: "#D9A679", hair: "#2A2430", hairS: "long", shirt: "#7A6AB8", pants: "#3B4658", sleeve: "long", glove: "#59616B", beanie: "#5B4A8C", mood: "ill", armK: .82 },
  lee: { name: "Mr Lee", who: "lee", skin: "#E6BE98", hair: "#4A464E", hairS: "short", shirt: "#3F6E9E", pants: "#2F3A33", sleeve: "long", glove: "#3A3F45", lamp: 1, mood: "worry", armK: .85 },
  climber: { name: "a climber", who: "climber", skin: "#E2B48C", hair: "#2A2430", hairS: "short", shirt: "#5F8C4A", pants: "#4A4038", sleeve: "long", glove: "#3A3F45", lamp: 1, mood: "worry", beard: 1, armK: .85 },
  fog: { name: "the Stranger", who: "stranger", seller: 1, poncho: "#4F6252", shirt: "#3E4E42", pants: "#22272B", sleeve: "long", glove: "#26292E", shoe: "#15181A", armK: .9 },
  // ---- EP8 guests: Kuttanad. THESE PLAIN ENTRIES ARE REPLACED in e8look.js (SET8) by the looks of the teacher's reference pictures; only name / who / mood are kept from here
  arun: { name: "Arun", who: "arun", skin: "#9C6B48", hair: "#1B1820", hairS: "short", shirt: "#F2F0E6", pants: "#2E3A5A", shoe: "#3A2C2A", mood: "worry" },
  lakshmi: { name: "Ms Lakshmi", who: "lakshmi", skin: "#A87550", hair: "#1B1820", hairS: "bun", woman: 1, shirt: "#C2456E", pants: "#7E2E52", shoe: "#4A3628", mood: "worry" },
  kidA: { name: "the pupils", who: "kidA", skin: "#9C6B48", hair: "#1B1820", hairS: "tail", shirt: "#F2F0E6", pants: "#2E3A5A", shoe: "#3A2C2A", mood: "worry", uid: "kidA" },
  kidB: { name: "the pupils", who: "kidB", skin: "#B07A55", hair: "#1B1820", hairS: "short", shirt: "#F2F0E6", pants: "#2E3A5A", shoe: "#3A2C2A", mood: "worry", uid: "kidB" },
  kidC: { name: "the pupils", who: "kidC", skin: "#8F5F45", hair: "#1B1820", hairS: "bun", shirt: "#F2F0E6", pants: "#2E3A5A", shoe: "#3A2C2A", mood: "worry", uid: "kidC" },
  kidD: { name: "the pupils", who: "kidD", skin: "#A87550", hair: "#2A2430", hairS: "short", shirt: "#F2F0E6", pants: "#2E3A5A", shoe: "#3A2C2A", mood: "worry", uid: "kidD" },
  fisher: { name: "the fishermen", who: "fisher", skin: "#8F5F45", hair: "#2A2430", hairS: "short", shirt: "#3F7A8A", pants: "#E9E4D8", shoe: "#6B4A2A", beard: 1, mood: "calm", uid: "fisher" },
  fisher2: { name: "the fishermen", who: "fisher2", skin: "#9C6B48", hair: "#6E6A70", hairS: "short", shirt: "#B5652E", pants: "#E9E4D8", shoe: "#6B4A2A", mood: "calm", uid: "fisher2" },
  // ---- Marikina
  jun: { name: "Kuya Jun", who: "jun", skin: "#B98058", hair: "#1F1B26", hairS: "short", shirt: "#F07A1E", pants: "#2E3440", shoe: "#3A2C2A", harness: 0, vest: 1, mood: "worry" },
  lola: { name: "Lola Nena", who: "lola", skin: "#C2906A", hair: "#C9C6C2", hairS: "bun", woman: 1, old: 1, shirt: "#7A9A8A", pants: "#5E4A6A", shoe: "#4A3628", mood: "worry" },
  bea: { name: "Bea", who: "bea", skin: "#C2906A", hair: "#1F1B26", hairS: "tail", shirt: "#F2B5C8", pants: "#4A6A9A", shoe: "#D9534F", mood: "worry" },
  paolo: { name: "Paolo", who: "paolo", skin: "#B98058", hair: "#1F1B26", hairS: "short", shirt: "#F2C230", pants: "#3F7A5A", shoe: "#3A4E8A", mood: "worry" },
  // ---- Houston
  okafor: { name: "Ms Okafor", who: "okafor", skin: "#6B4630", hair: "#15121A", hairS: "bun", woman: 1, shirt: "#3F8A6A", pants: "#2E3440", shoe: "#2A2430", mood: "worry" },
  diaz: { name: "Mrs Diaz", who: "diaz", skin: "#C99672", hair: "#3A2A20", hairS: "tail", woman: 1, shirt: "#7A5AA8", pants: "#3B4658", shoe: "#2A2430", mood: "alarm" },
  leo: { name: "Leo", who: "leo", skin: "#C99672", hair: "#3A2A20", hairS: "short", shirt: "#D9483A", pants: "#4A525C", shoe: "#F4F1EA", mood: "alarm" },
  ranger: { name: "the rangers", skin: "#B07A55", hair: "#1F1B26", hairS: "short", shirt: "#4E6B3A", pants: "#33402A", sleeve: "long", capm: "#3C5230", armK: .85 },
};
const cast6 = (t, who, x, y, h, o = {}) => TF(x, y, h / 440, person(t, { ...PPL[who], ...o }));
// an evacuee by number (clothes, skin and hair from the number), o as person()
function evac(t, i, x, y, h, o = {}) { const SK = ["#E2B48C", "#C98F68", "#8F5F45", "#EBC9A6", "#B07A55"], SHc = ["#6C7F8F", "#8F6C6C", "#6F8C6A", "#8C7F5A", "#5F6C8F", "#7A6A86", "#9A8F84"], HS = ["short", "long", "bun", "tail", "short", "bald"];
  return TF(x, y, h / 440, person(t, { name: "the climbers", skin: SK[i % 5], shirt: SHc[(i * 3 + 1) % 7], pants: ["#3B4658", "#4A4038", "#2F3A33"][i % 3], hair: ["#2A2430", "#3A2A20", "#1F1B26", "#6E6A70"][(i * 5 + 2) % 4], hairS: HS[(i * 7 + 1) % 6], ph: i * 1.7, mood: "worry", fid: "evac" + i, lamp: 1, sleeve: "long", glove: "#3A3F45", ...o })); }
/* ---------------- someone lying on their back, seen from the side (QA round 5, 18 Dec 2026) ----------------
   The teacher: "The lying down body looks really weird. why not use a side view head, facing the ceiling with eyes closed." The head is a true
   PROFILE head lying on the pillow, the face up (the standard right-facing profile turned 90 degrees): forehead, nose, lips and chin in profile, one
   closed eye (a curved lash line), an ear, the hair at the back of the head on the pillow; a bandage wraps round the profile head with a little red
   spot. The neck runs straight into the shoulder (one shirt shape); the blanket's top edge is tucked under the chin and the body is one smooth
   shape under it (a slow small breath). o.arm: an arm lies outside the blanket along the body; o.armUp: the arm stretched up (the Officer on the
   roof). L.who speaking: the eyes open (still in profile, still facing the ceiling) and the mouth opens. o.by = the lying surface (-84 the camp bed). */
function lyingFig(t, L, o = {}) { const by = o.by === undefined ? -84 : o.by, sk = L.grey ? "#B9AFA4" : (L.skin || "#E2B48C"), hc = L.hair || "#2A2430", sh = L.shirt || "#C9C3B5", br = 1 + .03 * Math.sin(t * 1.4 + (L.ph || 0)), ph = L.ph || 0;
  SI(L.name || "the climbers"); const talk = L.who && speaking(L.who, t) && speaking(L.who, t).who === L.who, m = L.who ? mouthOf(L.who, t) : 0, open = talk || L.open, cid = "lyC" + Math.round(by + 200) + Math.round(ph * 10);
  const hx = -148, hy = by - 72, S = .82;
  let s = "";
  if (o.pillow) s += `<rect x="-218" y="${by - 34}" width="130" height="36" rx="15" fill="#F4F1EA" ${OL(4)}/><path d="M-200 ${by - 20} Q-150 ${by - 12} -104 ${by - 20}" stroke="#C9C3B5" stroke-width="3" fill="none"/>`;
  // the neck and the shoulder: one shape from the jaw into the shirt, then the blanket tucked under the chin
  s += `<path d="M${hx + 40} ${hy - 14} Q${hx + 62} ${hy + 6} ${hx + 84} ${hy + 14} L${hx + 90} ${by} L${hx + 34} ${by} Q${hx + 36} ${hy + 30} ${hx + 20} ${hy + 30} Z" fill="${sk}" ${OL(5)}/>`;
  s += `<path d="M${hx + 50} ${by} Q${hx + 48} ${hy + 18} ${hx + 82} ${hy + 22} Q${hx + 130} ${hy + 18} ${hx + 156} ${by - 14} L${hx + 166} ${by} Z" fill="${sh}" ${OL(5)}/>`;
  s += `<path d="M${hx + 44} ${hy + 8} Q${hx + 62} ${hy + 24} ${hx + 84} ${hy + 22}" stroke="${INK4}" stroke-width="4" fill="none" opacity=".4"/>`;   // the collar
  // the head, in profile, face up (a right-facing profile turned 90 degrees)
  const skull = "M-34 44 Q-52 24 -50 -6 Q-50 -46 -12 -54 Q24 -58 38 -38 Q44 -30 42 -22 Q41 -16 41 -12 L62 2 Q64 8 50 10 Q49 15 52 18 Q53 22 48 24 Q51 27 48 31 Q50 40 44 46 Q38 54 22 54 Q2 52 -14 50 Z";
  s += `<g transform="translate(${hx} ${hy}) rotate(-80) scale(${S})">`;
  if (L.hairS === "long" || L.hairS === "bun") s += `<ellipse cx="-44" cy="8" rx="${L.hairS === "bun" ? 20 : 26}" ry="${L.hairS === "bun" ? 18 : 34}" fill="${hc}" ${OL(4)}/>`;
  s += `<path d="${skull}" fill="${sk}" ${OL(6)}/>`;
  if (L.flush) s += `<ellipse cx="28" cy="22" rx="12" ry="9" fill="#D9534F" opacity=".45"/>`;
  if (L.beard) s += `<path d="M44 22 Q52 36 44 48 Q38 54 22 54 Q2 52 -14 50 Q10 40 24 24 Z" fill="${hc}" opacity=".55"/><path d="M50 21 Q44 20 38 22" stroke="${hc}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (L.hairS !== "bald") s += `<path d="M-50 -6 Q-50 -46 -12 -54 Q24 -58 38 -38 Q30 -32 24 -38 Q0 -40 -14 -24 Q-28 -6 -28 18 Q-40 20 -50 -6 Z" fill="${hc}" ${OL(4)}/>`;
  s += `<ellipse cx="-6" cy="10" rx="8" ry="13" fill="#000" opacity=".14"/><path d="M-9 2 Q-14 10 -9 19" stroke="${INK4}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".4"/>`;   // the ear: a soft darker oval on the side of the head (a heavy outline read as a mouth)
  if (L.bandage) s += `<clipPath id="${cid}"><path d="${skull}"/></clipPath><g clip-path="url(#${cid})"><path d="M-54 -34 L46 -42 L48 -24 L-54 -16 Z" fill="#F4F1EA"/><path d="M-30 -32 l4 16 M-6 -36 l4 16 M20 -40 l3 15" stroke="#C9C3B5" stroke-width="3"/><ellipse cx="${L.bandage === 2 ? -24 : 14}" cy="-30" rx="9" ry="6" fill="${BLOOD}" opacity=".85"/></g><path d="M-52 -34 L40 -41 M-52 -16 L42 -23" stroke="${INK4}" stroke-width="4"/>`;
  s += `<path d="M18 -32 Q30 -38 41 -30" stroke="${L.hairS === "bald" ? "#8C8C8C" : hc}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (open) s += `<ellipse cx="30" cy="-12" rx="5.5" ry="7.5" fill="${INK4}"/><circle cx="31.5" cy="-15" r="2" fill="#fff"/>`;
  else s += `<path d="M18 -12 Q30 -1 41 -13" stroke="${INK4}" stroke-width="4.2" fill="none" stroke-linecap="round"/><path d="M22 -6 l-3 5 M30 -3 l0 6 M38 -7 l4 4" stroke="${INK4}" stroke-width="2.8" stroke-linecap="round"/>`;
  s += talk && m > 0 ? `<ellipse cx="46" cy="27" rx="${n2(3.5 + Math.min(m, 2) * 1.2)}" ry="${n2(3 + Math.min(m, 2) * 2.2)}" fill="#6B2B30" ${OL(2.5)}/>` : `<path d="M49 27 Q42 30 34 27" stroke="${INK4}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  if (L.lipBlood) s += `<path d="M48 29 q6 4 4 18" stroke="${BLOOD}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  s += `</g>`;
  // the blanket: one smooth shape, its top edge tucked under the chin; a slow breath
  if (o.bc || o.bc === undefined && o.pillow) { const bc = o.bc || "#7C8FA3"; s += `<g transform="translate(0 ${by}) scale(1 ${n2(br)})"><path d="M-92 0 Q-96 -38 -76 -46 Q-30 -56 40 -50 Q120 -44 160 -38 Q204 -30 208 0 Z" fill="${bc}" ${OL(5)}/><path d="M-70 -24 Q20 -40 150 -22" stroke="${INK4}" stroke-width="3" fill="none" opacity=".3"/></g>`; }
  // no blanket (the Officer on the roof): the body is one smooth shape, the shoulder joined to the neck, the arm stretched straight up from the shoulder
  if (!o.pillow && o.bc === undefined) { s += `<path d="M${hx + 50} ${by} Q${hx + 52} ${by - 46} ${hx + 96} ${by - 50} L${hx + 330} ${by - 40} Q${hx + 380} ${by - 30} ${hx + 392} ${by} Z" fill="${sh}" ${OL(6)}/><path d="M${hx + 110} ${by - 4} L${hx + 360} ${by - 4}" stroke="#E0812A" stroke-width="12" opacity=".9"/><path d="M${hx + 300} ${by} Q${hx + 360} ${by - 34} ${hx + 470} ${by - 28} L${hx + 520} ${by} Z" fill="${L.pants || "#1E2C47"}" ${OL(6)}/>`; }
  if (o.armUp) { const S1 = [hx + 100, by - 34], E1 = [hx + 114, by - 96], H1 = [hx + 124, by - 150]; s += limb(S1, E1, 19, sh, 0) + limb(E1, H1, 16, sh, 0) + `<circle cx="${H1[0]}" cy="${H1[1]}" r="13" fill="${sk}" ${OL(5)}/>`; }
  // an arm lying outside the blanket, from the shoulder along the body (a hand at its end)
  if (o.arm) { const S0 = [hx + 118, by - 58], E0 = [hx + 176, by - 56], H0 = [hx + 232, by - 52]; s += limb(S0, E0, 26, sh, 0) + limb(E0, H0, 22, sk, 0) + `<ellipse cx="${H0[0] + 8}" cy="${H0[1]}" rx="14" ry="10" fill="${sk}" ${OL(4)}/>`; }
  return s; }
// QA round 2: every box is sized from the text's measured width INCLUDING its letter-spacing (twl), plus padding
const twl = (s, z, ls = 1, w = 700) => tw(s, z, w, "Fredoka", ls);
const dayPill = (t, txt, sick) => DHUD(`<g data-lab="1" transform="translate(1884 44)"><rect x="${n2(-twl(txt, 30) - (sick ? twl(sick, 30) + 92 : 48))}" y="-26" width="${n2(twl(txt, 30) + (sick ? twl(sick, 30) + 92 : 48))}" height="52" rx="12" fill="#12161F" stroke="#F0E6D2" stroke-width="3" opacity=".92"/>${sick ? T(-22, 11, sick, 30, "#FF6B5E", { a: "end", ls: 1 }) + T(-twl(sick, 30) - 44, 11, "·", 30, "#C9D3DC", { a: "end" }) : ""}${T(sick ? -twl(sick, 30) - 64 : -22, 11, txt, 30, "#FFB52E", { a: "end", ls: 1 })}</g>`);
const wordCard6 = (t, t0, lines, o = {}) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(o.x || 960, o.y || 540, spring(t, t0, .45) * (o.k || 1), (() => { const z = o.size || 76, w = Math.max(...lines.map((l) => tw(l, z, 700))) + 150, h = lines.length * z * 1.25 + 90; return `<g filter="url(#drop)"><rect x="${n2(-w / 2)}" y="${n2(-h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="26" fill="#12161F" stroke="#F0E6D2" stroke-width="7"/></g>` + lines.map((l, i) => T(0, -h / 2 + 45 + z * .82 + i * z * 1.25, l, z, i === lines.length - 1 && lines.length > 1 ? (o.c2 || "#FFB52E") : "#F0E6D2", { ls: 2 })).join(""); })())}</g>`;
// drawn in GLITCH's own picture space (g3's o.held: 500 x 600, the screen at 144..356 x 218..370): the small UPGRADE 2 icon (mode 1 lit,
// 2 pulsing, 3 CANNOT CANCEL), the crack, the bolt
const gIcon = (t, mode = 1) => `<g transform="translate(330 352) G3NOFLIP"><rect x="-22" y="-14" width="44" height="28" rx="6" fill="${mode === 2 ? (Math.sin(t * 8) > 0 ? "#FF6B5E" : "#FFD23A") : "#FFD23A"}" stroke="#203047" stroke-width="3"/><text x="0" y="7" font-family="Fredoka" font-weight="700" font-size="17" text-anchor="middle" fill="#203047">UP2</text></g>`;
const gCrack = () => `<path d="M160 236 L214 276 L200 306 L262 330 L250 362 M214 276 L250 262 M262 330 L310 318" stroke="#0B1A1F" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M160 236 L214 276 L200 306 L262 330 L250 362 M214 276 L250 262 M262 330 L310 318" stroke="#E8FFF9" stroke-width="2.5" fill="none" stroke-linejoin="round"/>`;
const gBolt = () => `<path d="M204 218 H296 A60 60 0 0 1 356 278 V310 A60 60 0 0 1 296 370 H204 A60 60 0 0 1 144 310 V278 A60 60 0 0 1 204 218 Z" fill="#14363F"/><g transform="translate(250 294) scale(.82)">${bolt()}</g>`;
// rain (slanted streaks), a lightning wash (one soft flash at t0, never a strobe), night
const rainFX = (t, n = 70, op = .5) => { let s = ""; for (let i = 0; i < n; i++) { const sp = 1500 + 700 * rnd(i, 1), x = rnd(i, 2) * 2300 - 200, y = ((rnd(i, 3) * 1300 + t * sp) % 1300) - 110; s += `<path d="M${n2(x - (y + 110) * .18)} ${n2(y)} l-14 76" stroke="#DCEAF2" stroke-width="${i % 5 ? 2.5 : 4}" opacity="${n2(op * (.4 + .6 * rnd(i, 4)))}" stroke-linecap="round"/>`; } return s; };
const flashFX = (t, t0, op = .5) => { const u = t - t0; return u < 0 || u > .9 ? "" : `<rect width="1920" height="1080" fill="#E8F1FF" opacity="${n2(op * Math.exp(-u * 5) * (u < .06 ? u / .06 : 1))}"/>`; };
const nightFX = (op = .5, col = "#0B1024") => `<rect width="1920" height="1080" fill="${col}" opacity="${op}"/>`;
const blueLight = (t, op = .22) => `<rect width="1920" height="1080" fill="#2F6BFF" opacity="${n2(op * (.5 + .5 * Math.sin(t * 5)))}"/>`;
// a soft torch beam on a dark frame: everything outside the beam (cx, cy, r) is dark
const torchFX = (cx, cy, r, op = .88) => `<defs><radialGradient id="tch${Math.round(cx)}" gradientUnits="userSpaceOnUse" cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}"><stop offset="0" stop-color="#05070D" stop-opacity="0"/><stop offset=".62" stop-color="#05070D" stop-opacity=".1"/><stop offset="1" stop-color="#05070D" stop-opacity="${op}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#tch${Math.round(cx)})"/>`;
// the small print (a safety line): a box at the bottom right, wrapped to two or three lines
const smallPrint6 = (txt) => { const L = wrap(txt, 27, 900, 600), w = Math.max(...L.map((l) => tw(l, 27, 600))) + 44, h = L.length * 34 + 22; return DHUD(`<g data-lab="1" transform="translate(${n2(1890 - w)} ${n2(1062 - h)})"><rect width="${n2(w)}" height="${h}" rx="14" fill="#FFF8EA" stroke="${INK4}" stroke-width="3" opacity=".95"/>${L.map((l, i) => T(22, 36 + i * 34, l, 27, INK4, { a: "start", w: 600 })).join("")}</g>`); };
