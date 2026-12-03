// adv1v2.js: TheOneApp, ADVENTURE S1 EP1 "The Great Void Deck Sort", the art the full script v2 adds (1 Dec 2026): Uncle Lim's B-plot
// places (his corridor plant rack with the empty spot, the lift lobby with the letterboxes and a dustbin, the kerb by the road), the two
// shrink rides' worlds (inside Momo's sunflower leaf: light streaming down, the glow where it lands, a food-star, air bubbles, a passing
// cloud; on a mimosa leaf: leaflets towering like green walls that fold inwards one by one and close over the riders like a roof, then
// re-open), and a small wrapper so little GLITCH v0.3 rides the SHRINK / POP! transitions with the buddies (../transitions.js lifts the
// painted buddies out of a picture by wrapping buddy(); buddy("glitch3", ...) draws him through g3, so he is lifted out too).
// Loaded after adv1art.js and BEFORE ../transitions.js. Everything moves a little (sway, drift, bob): nothing frozen.

/* ---------------- GLITCH v0.3 as a "buddy" (for the transitions only) ---------------- */
{ const _b = buddy; buddy = function (who, x, y, h, t, o) { return who === "glitch3" ? g3(t, x, y, h, o || {}) : _b(who, x, y, h, t, o); }; }

/* ---------------- Uncle Lim's places (the B-plot cutaways) ---------------- */
// a green metal plant rack (two shelves) with two potted plants and the EMPTY SPOT where his money plant stood (a dusty ring, a "?")
function limRack(t) { const leg = (x) => `<rect x="${x - 8}" y="-300" width="16" height="300" rx="6" fill="#3F8A5A" ${OL(5)}/>`;
  const shelf = (y) => `<rect x="-230" y="${y - 14}" width="460" height="28" rx="8" fill="#56A874" ${OL(6)}/>`;
  const pot = (x, y, plant) => `<g transform="translate(${x} ${y})">${plant}<path d="M-46 -60 L46 -60 L36 0 L-36 0 Z" fill="#C9683A" ${OL(5)}/><rect x="-52" y="-72" width="104" height="18" rx="6" fill="#D97A48" ${OL(5)}/></g>`;
  const leafy = (s) => [...Array(5)].map((_, i) => { const a = -150 + i * 30 + 4 * Math.sin(t * 1.4 + i + s); return `<g transform="rotate(${n2(a + 90)} 0 -70) translate(0 -70)"><path d="M0 0 C 18 -30 18 -70 0 -100 C -18 -70 -18 -30 0 0 Z" fill="${LEAFG}" stroke="${LEAFD}" stroke-width="4"/></g>`; }).join("");
  const q = .5 + .5 * Math.sin(t * 3);
  return shadowE(250, 14) + leg(-210) + leg(210) + shelf(-290) + shelf(-120)
    + pot(-130, -306, leafy(0)) + pot(130, -134, leafy(2))
    + `<ellipse cx="80" cy="-300" rx="56" ry="12" fill="none" stroke="#8A7A5A" stroke-width="7" stroke-dasharray="10 8" opacity=".85"/>`
    + `<g transform="translate(80 ${n2(-360 - 8 * q)})">${T(0, 0, "?", 64, "#FFE27A", { x: `stroke="${INK4}" stroke-width="10" paint-order="stroke"` })}</g>`; }
// the corridor (the void deck by the letterboxes), Uncle Lim's rack in front; o.lim: draw him (sipping his kopi, stooping to look under
// the rack half way); o.cam: the closer framing (blurred set) for his second line
function corridor(t, o = {}) { const c = o.cam ? cam([760, 720], 2.0, [960, 560]) : cam([700, 650], 1.45, [960, 540]);
  let s = setBG(t, "vd", c, { blur: o.cam ? 6 : 0, props: () => "" }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".06"/>`;
  s += o.cam ? TF(520, 1180, 1.7, limRack(t)) : TF(...camPt(c, [520, 930]), 1.25, limRack(t));
  if (o.lim) { const L = LA("l01"), look = t >= L + 2.1; s += limAt(t, 1230, 1150 + (look ? 30 : 0), .95, { sip: !look }); }
  return s; }
// the lift lobby: steel lift doors (a call button), the letterboxes behind, a dustbin; Uncle Lim peering about (o.lim: x, key)
function liftDoors(t) { return `<rect x="-260" y="-620" width="520" height="620" fill="#B8C2CC" ${OL(8)}/><rect x="-236" y="-596" width="232" height="596" fill="#D7DEE5" ${OL(5)}/><rect x="4" y="-596" width="232" height="596" fill="#D7DEE5" ${OL(5)}/>`
  + `<path d="M-200 -560 L-60 -60 M40 -560 L180 -60" stroke="#fff" stroke-width="10" opacity=".45"/><rect x="300" y="-360" width="56" height="120" rx="12" fill="#8C96A2" ${OL(5)}/><circle cx="328" cy="-300" r="16" fill="#FFC83A" ${OL(4)}/>`
  + `<rect x="-120" y="-690" width="240" height="56" rx="10" fill="#1E2A3A" ${OL(5)}/>${T(0, -650, "LIFT", 38, "#FFE27A", { ls: 4 })}`; }
const dustbin = (t) => shadowE(90, 10) + `<path d="M-80 -220 L80 -220 L66 0 L-66 0 Z" fill="#2F8F5B" ${OL(7)}/><rect x="-92" y="-246" width="184" height="34" rx="10" fill="#3DAA6E" ${OL(6)}/><path d="M-40 -180 V-30 M0 -180 V-30 M40 -180 V-30" stroke="#22704A" stroke-width="8"/>`;
function lobby(t, o = {}) { const c = o.cam ? cam([1250, 700], 1.9, [960, 560]) : cam([1100, 640], 1.4, [960, 540]);
  let s = setBG(t, "vd", c, { blur: o.cam ? 5 : 0, props: () => "" }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".06"/>`;
  if (o.cam) s += TF(560, 1120, 1.9, dustbin(t)); else s += TF(...camPt(c, [1500, 905]), 1.4, liftDoors(t)) + TF(...camPt(c, [700, 905]), 1.25, dustbin(t));
  return s; }
// the kerb by the road (Uncle Lim waves at the street): the estate garden, a grey road with white dashes, a kerb
function kerb(t) { return setBG(t, "gd", cam([1200, 700], 1.5, [960, 540]), { blur: 3, props: () => "" })
  + `<rect y="930" width="1920" height="150" fill="#6C7380"/><rect y="912" width="1920" height="26" fill="#C9CED6" ${OL(4)}/>` + [...Array(6)].map((_, i) => `<rect x="${n2(((i * 380 - t * 60) % 2280 + 2280) % 2280 - 180)}" y="1000" width="200" height="16" rx="8" fill="#fff" opacity=".85"/>`).join(""); }

/* ---------------- RIDE 1: inside Momo's sunflower leaf ---------------- */
// o.light (0..1) the shafts of sunlight pouring down; o.glow (0..1) the soft glow where the light lands; o.star the food-star (t0);
// o.bubbles (t0) tiny air bubbles drifting through; o.dim (0..1) a cloud passes over (the light dims, the glow fades). The floor: a big
// leaf vein across the bottom (the riders stand on it at y 960). Only "food made when there is light": no P5/P6 words, no labels here.
function leafWorld(t, o = {}) { const L = o.light === undefined ? 1 : o.light, G = o.glow || 0, D = o.dim || 0;
  let s = `<defs><linearGradient id="lwG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9BE37E"/><stop offset=".55" stop-color="#4FB860"/><stop offset="1" stop-color="#2E8A44"/></linearGradient>`
    + `<radialGradient id="lwGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6A8" stop-opacity="1"/><stop offset="1" stop-color="#FFF6A8" stop-opacity="0"/></radialGradient></defs>`
    + `<rect width="1920" height="1080" fill="url(#lwG)"/>`;
  // soft rounded cells drifting slowly (texture only)
  for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const x = ((i * 250 + r * 125 + t * 8 * (r + 1)) % 2300) - 190, y = 120 + r * 190 + 10 * Math.sin(t * .6 + i + r);
    s += `<rect x="${n2(x)}" y="${n2(y)}" width="210" height="150" rx="70" fill="#B9F09A" opacity="${n2(.12 + .05 * r)}" stroke="#E8FFD0" stroke-width="5" stroke-opacity=".25"/>`; }
  // the leaf's top surface, where the light comes in
  s += `<path d="M0 0 H1920 V90 Q1440 130 960 100 Q480 70 0 110 Z" fill="#DFFFC2" opacity=".55"/>`;
  // the shafts of light
  for (let i = 0; i < 5; i++) { const x = 260 + i * 350 + 40 * Math.sin(t * .5 + i * 1.7), w = 120 + 30 * Math.sin(t * .8 + i);
    s += `<path d="M${n2(x - w / 2)} 60 L${n2(x + w / 2)} 60 L${n2(x + w * 1.4 + 160)} 980 L${n2(x - w * .6 + 120)} 980 Z" fill="#FFF8C8" opacity="${n2(L * (1 - .8 * D) * (.24 + .08 * Math.sin(t * 1.3 + i)))}"/>`;
    if (G > 0) s += `<ellipse cx="${n2(x + 160)}" cy="900" rx="${n2(300 + 30 * Math.sin(t * 2 + i))}" ry="150" fill="url(#lwGlow)" opacity="${n2(Math.min(1, 1.3 * G) * (1 - .85 * D) * (.8 + .2 * Math.sin(t * 2.4 + i)))}"/>`; }
  if (G > 0) s += `<rect width="1920" height="1080" fill="#FFF6A8" opacity="${n2(.12 * G * (1 - D))}"/>`;
  // the vein floor
  s += `<path d="M-40 1000 Q960 900 1960 1000 L1960 1120 L-40 1120 Z" fill="#7ED46F" stroke="#2E8A44" stroke-width="10"/><path d="M-40 1040 Q960 950 1960 1040" stroke="#B9F09A" stroke-width="12" fill="none" opacity=".7"/>`;
  // floating specks of light (life)
  for (let i = 0; i < 18; i++) { const u = (t * .07 + hash(i, 2)) % 1; s += `<circle cx="${n2(100 + hash(i, 5) * 1720 + 30 * Math.sin(t + i))}" cy="${n2(900 - u * 800)}" r="${n2(3 + 4 * hash(i, 9))}" fill="#FFFDE0" opacity="${n2(.5 * Math.sin(Math.PI * u) * L * (1 - D))}"/>`; }
  s += "<!--B-->";   // (a marker: what follows is the bubbles layer alone, for the air insert)
  // air bubbles drifting through (from o.bubbles)
  if (o.bubbles !== undefined && t >= o.bubbles) for (let i = 0; i < 30; i++) { const u = ((t - o.bubbles) * .16 + hash(i, 4)) % 1, a = clamp((t - o.bubbles) / .6), x = 80 + hash(i, 7) * 1760 + 40 * Math.sin(t * 1.2 + i * 2), y = 1040 - u * 1000, r = 16 + 26 * hash(i, 3);
    s += `<g opacity="${n2(a * Math.sin(Math.PI * u) * .9)}"><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#E8FBFF" fill-opacity=".35" stroke="#fff" stroke-width="4"/><circle cx="${n2(x - r * .35)}" cy="${n2(y - r * .35)}" r="${n2(r * .25)}" fill="#fff"/></g>`; }
  // the cloud passing over (dims the light)
  if (D > 0) s += `<rect width="1920" height="1080" fill="#1E3A4A" opacity="${n2(.42 * D)}"/>` + TF(960 + 500 * (1 - D) * Math.sign(D), 80, 1, `<g opacity="${n2(.95 * D)}"><ellipse cx="-160" cy="0" rx="230" ry="110" fill="#E9EEF5" ${OL(8)}/><ellipse cx="120" cy="-30" rx="260" ry="140" fill="#F4F7FB" ${OL(8)}/><ellipse cx="360" cy="10" rx="190" ry="100" fill="#E9EEF5" ${OL(8)}/></g>`);
  // the food-star (plants make their own food when there is light): a small star that pops in and twinkles
  if (o.star !== undefined && t >= o.star) { const k = spring(t, o.star, .4), tw2 = 1 + .08 * Math.sin((t - o.star) * 6);
    s += TF(o.sx || 1460, o.sy || 760, k * tw2 * (1 - .4 * D), `<circle r="78" fill="#FFF6A8" opacity=".55"/><path d="M0 -62 L16 -20 L60 -18 L26 10 L38 54 L0 30 L-38 54 L-26 10 L-60 -18 L-16 -20 Z" fill="#FFC83A" stroke="${INK4}" stroke-width="7" stroke-linejoin="round"/><circle cx="-12" cy="-4" r="5" fill="${INK4}"/><circle cx="12" cy="-4" r="5" fill="${INK4}"/><path d="M-12 12 Q0 22 12 12" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`); }
  return s; }

/* ---------------- RIDE 2: on a mimosa leaf ---------------- */
// looking along the leaf's midrib into the distance; leaflet pairs stand up on both sides like green walls. o.fold(i) -> 0 (open) .. 1
// (folded in over the riders like a roof) for pair i (0 = nearest); o.dark (0..1) the green shade under the closed roof.
const MIMZ = [1.25, 1.65, 2.2, 3.0, 4.2, 6.0];
function mimWorld(t, o = {}) { const fold = o.fold || (() => 0), VX = 960, VY = 520;
  let s = `<defs><linearGradient id="mwSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3FF"/><stop offset="1" stop-color="#DDF4FF"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#mwSky)"/>`
    + [0, 1, 2].map((i) => `<ellipse cx="${n2(((300 + i * 700 + t * 14) % 2300) - 200)}" cy="${150 + i * 50}" rx="150" ry="46" fill="#fff" opacity=".8"/>`).join("")
    + `<rect y="${VY}" width="1920" height="${1080 - VY}" fill="#A7DB8E"/>`;
  // the midrib: from the near edge (wide) to the vanishing point
  s += `<path d="M${VX - 420} 1080 L${VX - 8} ${VY} L${VX + 8} ${VY} L${VX + 420} 1080 Z" fill="#6FBF5E" stroke="#2E8A44" stroke-width="8"/><path d="M${VX - 140} 1080 L${VX} ${VY} L${VX + 140} 1080" stroke="#A8E58F" stroke-width="10" fill="none" opacity=".7"/>`;
  // leaflet pairs, far to near
  const leaflet = (L, w, col) => `<path d="M0 0 C ${n2(L * .25)} ${n2(-w)} ${n2(L * .8)} ${n2(-w * .9)} ${n2(L)} 0 C ${n2(L * .8)} ${n2(w * .9)} ${n2(L * .25)} ${n2(w)} 0 0 Z" fill="${col}" stroke="#2E8A44" stroke-width="${n2(Math.max(3, w * .05))}"/><path d="M0 0 L${n2(L * .95)} 0" stroke="#2E8A44" stroke-width="${n2(Math.max(2, w * .04))}"/>`;
  for (let i = MIMZ.length - 1; i >= 0; i--) { const z = MIMZ[i], y = VY + 560 / z, hw = 420 / z, L = 900 / z, w = 190 / z, f = clamp(fold(i)), sway = 2 * Math.sin(t * 1.3 + i);
    for (const sg of [-1, 1]) { const a = sg < 0 ? lerp(-158, -62, eio(f)) + sway : lerp(-22, -118, eio(f)) - sway; s += `<g transform="translate(${n2(VX + sg * hw)} ${n2(y)}) rotate(${n2(a)})">${leaflet(L, w, f > .5 ? "#4FA65A" : "#7ED46F")}</g>`; } }
  if (o.dark) s += `<rect width="1920" height="1080" fill="#14402A" opacity="${n2(.38 * o.dark)}"/>`;
  return s; }
// the leaflets fold one pair after another from tf (FWIP! FWIP! FWIP!) and re-open from to (FWOOP!)
const mimFoldAt = (tf, to) => (t) => (i) => { const c = t < to ? clamp((t - tf - .32 * (MIMZ.length - 1 - i)) / .45) : 1 - clamp((t - to - .12 * i) / .6); return c; };
// a potted plant by the window that has grown towards the light (lean 0..1: its stem bends to the picture's left, its leaves face that way)
function leanPlant(t, lean = 1) { const sw = Math.sin(t * 1.2) * 1.5; let s = shadowE(80, 10);
  const pts = [...Array(7)].map((_, i) => { const u = i / 6; return [-lean * 230 * u * u, -110 - u * 300]; });
  s += `<path d="M${pts.map((p) => `${n2(p[0])} ${n2(p[1])}`).join(" L")}" stroke="${LEAFD}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  pts.slice(1).forEach((p, i) => { const sg = i % 2 ? 1 : -1; s += `<g transform="translate(${n2(p[0])} ${n2(p[1])}) rotate(${n2(-150 + sg * 30 + sw)})"><path d="M0 0 C 24 -34 86 -28 96 0 C 86 28 24 34 0 0 Z" fill="${LEAFG}" stroke="${LEAFD}" stroke-width="4"/><path d="M4 0 H88" stroke="${LEAFD}" stroke-width="3"/></g>`; });
  return s + `<path d="M-74 -120 L74 -120 L58 0 L-58 0 Z" fill="#3A8DFF" ${OL(7)}/><rect x="-84" y="-138" width="168" height="26" rx="8" fill="#5BA4FF" ${OL(6)}/>`; }
// a close-up's background: the same world seen closer and out of focus (zoom k about (cx, cy), blur b px), so a cut from the WIDE to a
// close-up changes the picture clearly (qa/shot_rules.py --video: more than 35 % of the frame must change at a cut)
const zoomBlur = (svg, cx, cy, k = 2, b = 6) => `<g filter="url(#stB${b})"><g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${svg}</g></g>`;
const leafCU = (t, o = {}, cx = 960, cy = 760, k = 2.2) => zoomBlur(leafWorld(t, o), cx, cy, k, 6);
const mimCU = (t, o = {}, cx = 960, cy = 700, k = 2.4) => zoomBlur(mimWorld(t, o), cx, cy, k, 6);
const storeCU = (t, o = {}, cx = 1500, cy = 620, k = 1.9) => zoomBlur(storeroom(t, o), cx, cy, k, 6) + `<rect width="1920" height="1080" fill="#FFE9A8" opacity=".10"/>`;
