// ep4art.js: P4 EP4 "The Prickly Patient": the new art for the SAMPLE (the cold open and the title). Drawn in code, in the series' style
// (soft fills, dark rounded ink lines, a white catch-light), on the P4 EP3 engine (lib.js, ep2art.js, ep3art.js).
//  * SPIKE, A CODE STAND-IN until the teacher's paintings arrive (script 6b: six paintings; "Stand-in until painted: EP3's code-drawn
//    cactus with a code face on the pot"): a round, ribbed barrel cactus in a GLOSSY BLUE pot with no hole, the soil dark and wet; spines
//    in clusters from small round pads (areoles) along the ribs; the top a little pale and stretched, leaning; the base soft and brown;
//    three bright, obviously fake plastic leaves taped on with clear tape; HIS FACE ON THE POT (never on the cactus). His mouth follows his
//    voice (mouthOf), he blinks; moods: fed (fed up: heavy lids), indignant (brows down, a hop), surprised.
//  * the PLANT CLINIC banner (dark ink on white paper, thick strokes, taped to the void deck wall above the desk; on the set: never mirrored)
//  * the c104 insets (a watering can over a pot with a calendar: EVERY DAY; a dim bathroom shelf with a tiny frosted window; no people)
//  * GLITCH's chest panel for c108 (USING LOG · ENTRY 2 and the parts check) and the lift-lobby flashback (the plastic plant, three bald
//    patches, SKRITCH!)
//  * the title's clinic clipboard chart; the corner tag "Spike: stand-in until the paintings arrive"
const INK4 = "#2B2147";
const XDEFSE4 = () => lg("spkPot", [[0, "#5FB2F2"], [.55, "#2C7FD4"], [1, "#1D5FA8"]], 1, .2) + lg("spkBody", [[0, "#B9DD86"], [.28, "#7CC45A"], [.6, "#4FA23A"], [.86, "#4A8F36"], [1, "#8A6B3A"]])
  + lg("spkPlastic", [[0, "#7BF59A"], [1, "#19C45A"]], 1, 1) + lg("liftDoor", [[0, "#D9DEE4"], [.5, "#B5BEC8"], [1, "#D2D8DE"]], 1, 0)
  + `<filter id="b14" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="14"/></filter>`;

/* ================================================================ SPIKE (stand-in) ================================================================ */
// origin = the middle of the pot's base; about 400 px tall at scale 1. o.mood fed | indignant | surprised | dry; o.lean (deg, the cactus
// over the pot); o.hop 0..1 (a little hop: the pot leads); o.leaves (the taped plastic leaves, default on); o.flap (a tape end flapping);
// o.look (-1..1 eyes sideways). FACES: front (the face is on the pot, so it never mirrors)
const SPIKE_RIBS = [-78, -52, -26, 0, 26, 52, 78];
function spikeCactus(o = {}) {
  const lean = o.lean === undefined ? 9 : o.lean, body = "M-96 -170 C-122 -250 -100 -338 -46 -380 Q0 -406 46 -380 C100 -338 122 -250 96 -170 Z";
  let s = `<g transform="rotate(${n2(lean)} 0 -172)"><clipPath id="spkClip"><path d="${body}"/></clipPath><path d="${body}" fill="url(#spkBody)" stroke="${INK4}" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<g clip-path="url(#spkClip)">`;
  // the ribs (they bunch together at the stretched, pale top)
  for (const x of SPIKE_RIBS) s += `<path d="M${n2(x * 1.25)} -160 C${n2(x * 1.45)} -250 ${n2(x * 1.05)} -340 ${n2(x * .18)} -396" stroke="#357A2C" stroke-width="5" fill="none" opacity=".75"/>`;
  // a soft highlight on the left; the soft, brown base (rot from too much water)
  s += `<path d="M-70 -200 C-86 -260 -70 -320 -40 -352" stroke="#E4F7C8" stroke-width="12" fill="none" opacity=".45" stroke-linecap="round"/>`;
  s += `<path d="M-110 -168 Q-60 -204 0 -196 Q60 -206 110 -168 V-150 H-110Z" fill="#7A5A30" opacity=".7"/><path d="M-80 -186 q8 -6 14 0 M30 -190 q8 -6 16 0 M-20 -182 q6 -5 12 0" stroke="#5A3E1E" stroke-width="3" fill="none" opacity=".7"/>`;
  s += `</g>`;
  // the areoles (small round pads on the ribs) with their clusters of spines (the spines ARE his leaves)
  const pads = []; SPIKE_RIBS.forEach((x, i) => { for (let j = 0; j < 4; j++) { const v = .14 + j * .22 + (i % 2) * .1; if (v > .92) continue; const y = -172 - v * 210, xx = x * (1.3 - .9 * v * v) * (Math.abs(x) > 70 && v > .6 ? .9 : 1);
    if (Math.abs(xx) < 105 - v * 40) pads.push([xx, y]); } });
  for (const [x, y] of pads) { s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="5" fill="#F4ECD0" stroke="#B9AE88" stroke-width="1.5"/>`;
    for (const a of [-130, -90, -50, 200, -20]) { const r = a === -90 ? 22 : 16, ar = a * Math.PI / 180; s += `<path d="M${n2(x)} ${n2(y)} L${n2(x + Math.cos(ar) * r)} ${n2(y + Math.sin(ar) * r)}" stroke="#FFF8E2" stroke-width="2.6" stroke-linecap="round"/>`; } }
  // the three plastic leaves, sticky-taped on (bright, shiny, a moulded vein, a stiff edge: obviously fake)
  if (o.leaves !== false) for (const [x, y, r, k, i] of [[-92, -262, -128, 1, 0], [96, -300, -38, .95, 1], [-6, -392, -84, .9, 2]]) s += TF(x, y, k, plasticLeaf(i, i === 1 ? o.flap || 0 : 0), r);
  return s + `</g>`; }
// one plastic leaf (base at 0,0, pointing along +x), with its strip of clear tape across the base; flap 0..1 = the tape end lifting
function plasticLeaf(i = 0, flap = 0) { const L = 118, W = 46;
  return `<path d="M0 0 C${L * .25} ${-W} ${L * .78} ${-W * .9} ${L} 0 C${L * .78} ${W * .9} ${L * .25} ${W} 0 0Z" fill="url(#spkPlastic)" stroke="#0F6B33" stroke-width="5" stroke-linejoin="round"/>`
    + `<path d="M4 0 L${L - 6} 0" stroke="#0F8A40" stroke-width="5" stroke-linecap="round"/>` + [.25, .45, .65].map((u) => `<path d="M${L * u} 0 l${L * .12} ${-W * .55} M${L * u} 0 l${L * .12} ${W * .55}" stroke="#0F8A40" stroke-width="3" stroke-linecap="round"/>`).join("")
    + `<path d="M${L * .2} ${-W * .45} Q${L * .5} ${-W * .7} ${L * .8} ${-W * .38}" stroke="#fff" stroke-width="6" fill="none" opacity=".75" stroke-linecap="round"/>`
    + `<g transform="rotate(${n2(80 - 14 * flap)})"><rect x="-34" y="-12" width="${n2(68 + 10 * flap)}" height="24" rx="3" fill="#EAF4FF" opacity=".72" stroke="#A9B8C8" stroke-width="2.5"/><path d="M-28 -6 H30" stroke="#fff" stroke-width="3" opacity=".8"/></g>`; }
// the glossy blue pot (no drainage hole) with the dark, wet soil; his face is painted on its front
function spikePot(t, o = {}) { const mood = o.mood || "fed", mo = o.talk === false ? 0 : mouthOf("spike", t), bl = o.mood !== "surprised" && ((t + 1.3) % 4.1) < .12, lk = (o.look || 0) * 7;
  let s = `<ellipse cx="0" cy="-168" rx="104" ry="17" fill="#2E1E12"/><ellipse cx="-30" cy="-170" rx="20" ry="4" fill="#6B5A4A" opacity=".7"/><ellipse cx="34" cy="-166" rx="14" ry="3" fill="#6B5A4A" opacity=".6"/>`;   // wet, shiny soil
  s += `<path d="M-100 -150 L-78 -6 Q-76 0 -70 0 H70 Q76 0 78 -6 L100 -150Z" fill="url(#spkPot)" stroke="${INK4}" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="-114" y="-186" width="228" height="38" rx="14" fill="#3A8FE0" stroke="${INK4}" stroke-width="7"/><path d="M-100 -177 H60" stroke="#fff" stroke-width="7" opacity=".55" stroke-linecap="round"/>`
    + `<path d="M-78 -134 L-62 -24" stroke="#fff" stroke-width="12" opacity=".5" stroke-linecap="round"/><path d="M-58 -138 L-50 -100" stroke="#fff" stroke-width="6" opacity=".45" stroke-linecap="round"/>`;   // the glaze shine
  // the face (on the pot): eyes, brows, cheeks, mouth
  const ey = -98, ex = 34, er = 14;
  const eye = (x) => { if (bl) return `<path d="M${x - er} ${ey} Q${x} ${ey + 8} ${x + er} ${ey}" stroke="${INK4}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const big = mood === "surprised" || mood === "indignant" ? 1.18 : 1;
    let e = `<ellipse cx="${x}" cy="${ey}" rx="${n2(er * big)}" ry="${n2(er * 1.2 * big)}" fill="#fff" stroke="${INK4}" stroke-width="5"/><circle cx="${n2(x + lk)}" cy="${ey + 3}" r="${n2(8 * big)}" fill="${INK4}"/><circle cx="${n2(x + lk + 3)}" cy="${ey - 1}" r="3" fill="#fff"/>`;
    if (mood === "fed" || mood === "dry") e += `<path d="M${x - er - 3} ${ey - er * 1.25} H${x + er + 3} V${ey - (mood === "dry" ? 2 : 4)} Q${x} ${ey + 1} ${x - er - 3} ${ey - (mood === "dry" ? 2 : 4)}Z" fill="#2C7FD4" stroke="${INK4}" stroke-width="5" stroke-linejoin="round"/>`;
    return e; };
  const brow = (x) => { const tilt = mood === "indignant" ? 12 : mood === "surprised" ? -6 : mood === "fed" ? 4 : 0, y = ey - (mood === "surprised" ? 36 : 29), xi = x < 0 ? x + 17 : x - 17, xo = x < 0 ? x - 17 : x + 17;
    const yi = mood === "dry" && x > 0 ? y - 12 : y + tilt / 2, yo = mood === "dry" && x > 0 ? y - 16 : y - tilt / 2; return `<path d="M${xo} ${n2(yo)} L${xi} ${n2(yi)}" stroke="${INK4}" stroke-width="7" stroke-linecap="round"/>`; };
  s += eye(-ex) + eye(ex) + brow(-ex) + brow(ex) + `<ellipse cx="-62" cy="-66" rx="13" ry="7" fill="#FF9BB0" opacity=".55"/><ellipse cx="62" cy="-66" rx="13" ry="7" fill="#FF9BB0" opacity=".55"/>`;
  const my = -58; if (mo > 0) { const h = 7 + 7 * mo; s += `<path d="M-18 ${my - 3} Q0 ${my + h * 1.6} 18 ${my - 3} Q0 ${my - 6} -18 ${my - 3}Z" fill="#5A2230" stroke="${INK4}" stroke-width="5" stroke-linejoin="round"/>`; }
  else s += mood === "fed" || mood === "dry" ? `<path d="M-16 ${my} Q0 ${my - 3} 16 ${my + 2}" stroke="${INK4}" stroke-width="6" fill="none" stroke-linecap="round"/>` : mood === "surprised" ? `<ellipse cx="0" cy="${my + 2}" rx="8" ry="10" fill="#5A2230" stroke="${INK4}" stroke-width="5"/>` : `<path d="M-16 ${my + 4} Q0 ${my - 6} 16 ${my + 4}" stroke="${INK4}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  return s + `<g data-qaface="spike"><rect data-face="spike" x="-66" y="-130" width="132" height="92" fill="none" stroke="none"/></g>`; }
function spikeV4(t, o = {}) { const hp = o.hop || 0, up = 46 * Math.sin(Math.PI * clamp(hp)), sq = hp > 0 && hp < .12 ? (1 - hp / .12) : hp > .88 && hp < 1 ? (hp - .88) / .12 : 0;
  const body = spikeCactus(o) + spikePot(t, o);
  return `<ellipse cx="0" cy="4" rx="${n2(100 - up * .6)}" ry="13" fill="${INK4}" opacity=".22"/><g transform="translate(0 ${n2(-up)}) scale(${n2(1 + .06 * sq)} ${n2(1 - .08 * sq)})">${body}</g>`; }
// the small corner tag (the teacher's paintings of Spike have not arrived): screen-fixed, bottom left
const standInTag = () => DHUD(`<g transform="translate(36 1030)"><rect x="0" y="-24" width="${n2(tw("Spike: stand-in until the paintings arrive", 25, 600) + 40)}" height="44" rx="22" fill="#FFF8EA" stroke="${INK4}" stroke-width="3" opacity=".94"/>${T(20, 7, "Spike: stand-in until the paintings arrive", 25, INK4, { w: 600, a: "start" })}</g>`);

/* ================================================================ the set dressing ================================================================ */
// PLANT CLINIC · THE DOCTORS ARE IN! (Basil's big letters, dark ink on white paper, taped to the wall above the desk; a leaf in a pot)
function clinicBanner() { const W = 760, H = 150;
  return `<g filter="url(#dropS)"><path d="M${-W / 2} ${-H / 2} L${W / 2} ${-H / 2 + 6} L${W / 2 - 4} ${H / 2} L${-W / 2 + 4} ${H / 2 - 4}Z" fill="#FFFDF6" stroke="#CFC6B2" stroke-width="3"/></g>`
    + [[-W / 2 + 6, -H / 2 + 4, -35], [W / 2 - 8, -H / 2 + 10, 35], [W / 2 - 10, H / 2 - 6, -35], [-W / 2 + 8, H / 2 - 8, 35]].map(([x, y, r]) => tapeX(x, y, .8, r)).join("")
    + `<g transform="translate(${-W / 2 + 72} 4)"><path d="M-30 30 L-24 56 H24 L30 30Z" fill="#E86A4A" stroke="${INK4}" stroke-width="5"/><path d="M0 30 V-6" stroke="#2F7A2A" stroke-width="6"/><path d="M0 4 Q-34 -8 -30 -40 Q2 -32 0 4Z M0 -4 Q30 -20 32 -50 Q0 -44 0 -4Z" fill="#5FB84A" stroke="${INK4}" stroke-width="5"/></g>`
    + T(40, -6, "PLANT CLINIC", 74, INK4, { ls: 3 }) + T(40, 50, "THE DOCTORS ARE IN!", 40, "#0F7F74", { ls: 2 }); }

/* ================================================================ the c104 insets (pictures; no people) ================================================================ */
// a watering can tipping over a pot, a wall calendar whose day ticks on: EVERY DAY (dark ink on cream)
const picEveryDay = (t, t0) => { const d = Math.floor(clamp((t - t0) / .45, 0, 6)), tl = -28 + 6 * Math.sin(t * 5);
  return `<rect x="-200" y="-140" width="400" height="230" fill="#EAF6FF"/>` + TF(-80, 60, .55, `<path d="M-80 -70 L80 -70 L64 0 L-64 0Z" fill="#3A8FE0" stroke="${INK4}" stroke-width="7"/><ellipse cx="0" cy="-72" rx="80" ry="12" fill="#2E1E12"/>`)
    + TF(-30, -40, .5, canV3(t, { tilt: tl }), 0) + `<path d="M24 -62 q-6 30 -40 60" stroke="#5CB8F0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`
    + `<g transform="translate(110 -20)"><rect x="-62" y="-70" width="124" height="130" rx="8" fill="#fff" stroke="${INK4}" stroke-width="5"/><rect x="-62" y="-70" width="124" height="34" rx="8" fill="#E5484D"/>${T(0, 34, String(1 + d), 64, INK4)}</g>`; };
// a dim bathroom: tiles, a shelf with a shampoo bottle, a tiny frosted window high up (almost no light)
const picDarkBath = () => `<rect x="-200" y="-140" width="400" height="230" fill="#5A6273"/>` + [...Array(9)].map((_, i) => `<path d="M${-200 + i * 50} -140 V90" stroke="#4A5060" stroke-width="3"/>`).join("") + [...Array(5)].map((_, i) => `<path d="M-200 ${-140 + i * 50} H200" stroke="#4A5060" stroke-width="3"/>`).join("")
  + `<rect x="90" y="-122" width="56" height="44" rx="4" fill="#C9D6E2" stroke="#3A4050" stroke-width="5" opacity=".75"/><path d="M118 -122 V-78" stroke="#3A4050" stroke-width="3"/>`
  + `<rect x="-170" y="20" width="230" height="16" fill="#8A7A66" stroke="#3A3028" stroke-width="4"/><rect x="-140" y="-34" width="34" height="54" rx="8" fill="#B07FC8" stroke="#2A2030" stroke-width="4"/><rect x="-90" y="-20" width="44" height="40" rx="6" fill="#E0C080" stroke="#2A2030" stroke-width="4"/>`
  + `<rect x="-200" y="-140" width="400" height="230" fill="#0E1424" opacity=".35"/>`;

/* ================================================================ GLITCH's chest panel (c108): he reads plants by their PARTS now (lesson 2, used) ================================================================ */
// dark ink on pale cards (the 28 Nov contrast rule); u: 0..1 the scan; rows appear at their words
function panelEntry2(t, tB, tS, tN, tI) { const row = (t0, y, a, b, col) => t < t0 - .05 ? "" : OP(ramp(t, t0, .25), `<g transform="translate(0 ${y})"><rect x="-6" y="-30" width="390" height="54" rx="12" fill="#fff" stroke="${INKG}" stroke-width="4"/>${T(8, 8, a, 27, INKG, { a: "start" })}${T(376, 8, b, 27, col, { a: "end" })}</g>`);
  const u = clamp((t - tB + .8) / 2.4), sy = -150 + 300 * (.5 - .5 * Math.cos(Math.PI * 2 * u));
  return `<rect x="-280" y="-190" width="560" height="380" fill="#DDF5EC"/><rect x="-280" y="-190" width="560" height="62" fill="#0E3A3A"/>` + T(0, -146, "USING LOG · ENTRY 2", 34, "#9FFFE0", { ls: 2 })
    + T(0, -96, "READ A LEAF BY ITS PARTS", 26, INKG, { ls: 1 })
    + `<g transform="translate(-200 160) scale(.42)">${spikeCactus({ lean: 9 })}${spikePot(t, { talk: false })}</g>` + `<rect x="-262" y="${n2(sy * .55 + 40 - 3)}" width="124" height="6" fill="#3FE0B0" opacity=".85"/>`
    + `<g transform="translate(-118 -44)">${row(tB, 0, "LEAF BLADE", "NOT FOUND", "#C0303A")}${row(tS, 64, "LEAF STALK", "NOT FOUND", "#C0303A")}${row(tN, 128, "NO LEAVES:", "NO FOOD", "#C0303A")}${row(tI, 192, "INSTALLED:", "3 LEAVES", "#0F7F74")}</g>`; }

/* ================================================================ the flashback (c108 "So I installed some."): the lift lobby this morning ================================================================ */
// the lift lobby's plastic plant (a tall pot by the lift doors), three bald patches where GLITCH took leaves; o.peel 0..1 the leaf coming off
function liftLobby(t, t0) { const pe = clamp((t - t0 - .35) / .6);
  let s = `<rect width="1920" height="1080" fill="#E9E1D2"/><rect y="0" width="1920" height="120" fill="#D8CDBA"/><rect y="860" width="1920" height="220" fill="#B9B1A3"/>`
    + [...Array(12)].map((_, i) => `<path d="M${i * 170} 860 L${i * 170 - 240} 1080" stroke="#A39B8C" stroke-width="4"/>`).join("") + `<path d="M0 940 H1920 M0 1020 H1920" stroke="#A39B8C" stroke-width="4"/>`
    + `<rect x="1050" y="170" width="620" height="690" fill="#8C939C" stroke="${INK4}" stroke-width="8"/><rect x="1070" y="190" width="285" height="670" fill="url(#liftDoor)" stroke="#6B737D" stroke-width="5"/><rect x="1365" y="190" width="285" height="670" fill="url(#liftDoor)" stroke="#6B737D" stroke-width="5"/>`
    + `<rect x="1720" y="470" width="70" height="120" rx="12" fill="#C9CFD6" stroke="${INK4}" stroke-width="5"/><circle cx="1755" cy="505" r="16" fill="#FFE08A" stroke="${INK4}" stroke-width="4"/><circle cx="1755" cy="555" r="16" fill="#fff" stroke="${INK4}" stroke-width="4"/>`
    + `<rect x="1210" y="90" width="300" height="64" rx="10" fill="#2B2147"/>` + T(1360, 136, "LIFT LOBBY", 40, "#fff", { ls: 3 });
  // the plastic plant: a stiff stem, bright shiny leaves, three bald stubs (with tape marks)
  const pl = [[-1, 120, 20, 1], [1, 170, -30, 1], [-1, 230, 30, 0], [1, 280, -20, 1], [-1, 330, 25, 1], [1, 390, -35, 0], [-1, 440, 15, 1], [1, 500, -25, 2], [-1, 560, 20, 1], [1, 610, -10, 1]];
  let p = `<path d="M0 0 C-6 -200 8 -420 0 -660" stroke="#2F6B2A" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  for (const [sd, h, r, k] of pl) { if (k === 0) { p += `<g transform="translate(0 ${-h})"><path d="M0 0 l${sd * 26} -10" stroke="#2F6B2A" stroke-width="8" stroke-linecap="round"/><rect x="${sd > 0 ? 18 : -42}" y="-22" width="24" height="16" fill="#EAF4FF" opacity=".7" stroke="#A9B8C8" stroke-width="2"/></g>`; continue; }
    if (k === 2) { const dx = lerp(0, -330, eio(pe)), dy = lerp(0, 120, eio(pe)); p += `<g transform="translate(${n2(dx)} ${n2(-h + dy)}) rotate(${n2(sd > 0 ? -10 + r - 40 * pe : 180 - r)})">${plasticLeaf(1, pe)}</g>`; continue; }
    p += `<g transform="translate(0 ${-h}) rotate(${sd > 0 ? -10 + r : 190 - r})">${plasticLeaf(0)}</g>`; }
  s += `<g transform="translate(760 860)"><path d="M-110 -150 L-90 0 H90 L110 -150Z" fill="#F4F1EA" stroke="${INK4}" stroke-width="7"/><rect x="-124" y="-170" width="248" height="34" rx="10" fill="#fff" stroke="${INK4}" stroke-width="7"/><g transform="translate(0 -160)">${p}</g></g>`;
  s += `<g transform="translate(1050 1000)">${T(0, 0, "", 10)}</g>`;
  return s; }

/* ================================================================ the title: a clinic clipboard chart ================================================================ */
function clipChart() { return `<g filter="url(#drop)"><rect x="-560" y="-330" width="1120" height="690" rx="34" fill="#C99A5B" stroke="#7A5226" stroke-width="10"/></g><rect x="-520" y="-290" width="1040" height="620" rx="10" fill="#FFFDF6"/>`
  + [...Array(9)].map((_, i) => `<path d="M-480 ${-120 + i * 52} H480" stroke="#BFE0EE" stroke-width="4"/>`).join("") + `<path d="M-430 -290 V330" stroke="#F2A0A0" stroke-width="4"/>`
  + `<g transform="translate(0 -330)"><rect x="-160" y="-36" width="320" height="76" rx="16" fill="#B9C1CB" stroke="${INK4}" stroke-width="7"/><rect x="-90" y="-10" width="180" height="22" rx="8" fill="#59616B"/></g>`
  + T(-400, -220, "PATIENT CHART", 34, "#0F7F74", { a: "start", ls: 3 }); }
