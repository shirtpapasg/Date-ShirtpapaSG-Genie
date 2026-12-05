// ep13art.js: P4 EP13 Explained "Sources of Light: Natural and Man-Made" (30 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep12art.js (it reuses redTrace / TRACE_RED from kit/stage.js). Every object is a plain thing drawn in code, true to life
// at P4 level (no faces, no voices):
//   fireflyP   a firefly, SIDE VIEW, facing right: a small beetle (dark wing covers with pale edges, an orange-pink head shield with a dark
//              spot, a black head, two antennae, six legs) with its light organ at the tail (the last segments under the body); o.lit 0..1
//              glows it (a living light), o.fly opens the hind wings (blurred, flapping). fireflyTopY(x) = the top of the wing covers
//   moonP      the full Moon (pale grey, craters); sunP the Sun (rays turning); starP a star (twinkles); boltP lightning from a storm cloud
//   torchP     a hand torch (body, grip rings, a switch, the head and its bulb behind the lens); o.on lights the bulb, o.beam a beam
//   lampP      a table lamp (base, stem, shade, a bulb under the shade; o.on: the bulb lit, light below)
//   candleP    a candle and its flame (it flickers)
//   mirrorP    a hand mirror (o.shine: a bright glint where light falls on it; o.dark: in the dark, nothing shows)
//   spoonP     a shiny steel spoon (a sparkle)
//   anglerP      a deep-sea fish (an anglerfish) with its own glowing lure, in dark water
//   mangroveW  the ride's world: a mangrove at night (prop roots in the water, dark leaves), fireflies flashing in the trees
//   darkBox    a closed box with a peep hole; peepView: what you see through the hole (the firefly glows; the mirror: nothing)
//   easelE13   Pip's MY NOTES easel (line 1 "Light is a form of energy." + a torch with rays; line 2 "A shiny spoon is a source of
//              light." + a spoon with a sparkle; o.strike: "is" struck through in red, o.fix: "is not" written above it in green)
//   cardPic13  the three card pictures: 1 THE MOON, 2 A MIRROR, 3 A FIREFLY (each on a night-blue square)
//   nightBG    the void deck at NIGHT: the baked set through a night filter, the ceiling lamps glowing
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<filter id="e13Night" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".30 0 0 0 0  0 .34 0 0 .02  0 0 .50 0 .09  0 0 0 1 0"/></filter>`
  + `<radialGradient id="e13Glow"><stop offset="0" stop-color="#F7FF9E" stop-opacity="1"/><stop offset=".35" stop-color="#D8FF6A" stop-opacity=".55"/><stop offset="1" stop-color="#C6FF4D" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e13Warm"><stop offset="0" stop-color="#FFF6CF" stop-opacity=".95"/><stop offset=".4" stop-color="#FFE08A" stop-opacity=".45"/><stop offset="1" stop-color="#FFD15A" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e13Lure"><stop offset="0" stop-color="#E9FFFF"/><stop offset=".3" stop-color="#7FF3FF" stop-opacity=".7"/><stop offset="1" stop-color="#3BD6FF" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e13Moon" cx=".42" cy=".4" r=".65"><stop offset="0" stop-color="#FFFDF2"/><stop offset=".7" stop-color="#ECE6D2"/><stop offset="1" stop-color="#CFC7AE"/></radialGradient>`
  + `<radialGradient id="e13Sun" cx=".45" cy=".42" r=".6"><stop offset="0" stop-color="#FFF7C2"/><stop offset=".55" stop-color="#FFD23F"/><stop offset="1" stop-color="#FFA31A"/></radialGradient>`
  + `<linearGradient id="e13Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1238"/><stop offset=".65" stop-color="#1D2C6B"/><stop offset="1" stop-color="#34407E"/></linearGradient>`
  + `<linearGradient id="e13Sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0C2A4A"/><stop offset="1" stop-color="#02091A"/></linearGradient>`
  + `<linearGradient id="e13Water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B2A5C"/><stop offset="1" stop-color="#0A1232"/></linearGradient>`
  + `<linearGradient id="e13Steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F7FA"/><stop offset=".45" stop-color="#B9C3CE"/><stop offset=".6" stop-color="#E9EEF3"/><stop offset="1" stop-color="#8E99A6"/></linearGradient>`
  + `<linearGradient id="e13Glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E8F6FF"/><stop offset=".5" stop-color="#A9CFE6"/><stop offset="1" stop-color="#6F9DBB"/></linearGradient>`
  + `<linearGradient id="e13Torch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B6BD6"/><stop offset=".5" stop-color="#3A47A8"/><stop offset="1" stop-color="#232C72"/></linearGradient>`
  + `<linearGradient id="e13Beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".85"/><stop offset="1" stop-color="#FFF6C8" stop-opacity="0"/></linearGradient>`
  + `<linearGradient id="e13Flame" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5A8BFF"/><stop offset=".18" stop-color="#FFB02E"/><stop offset=".55" stop-color="#FFE27A"/><stop offset="1" stop-color="#FFF9D6"/></linearGradient>`
  + `<linearGradient id="e13Box" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D8A86A"/><stop offset="1" stop-color="#A9743C"/></linearGradient>`)(window.XDEFSE4C);

/* ---------------------------------------------------------------- the firefly ---------------------------------------------------------------- */
// side view, facing right, origin = the middle of the body; about 340 wide. o.lit 0..1 (the tail glows), o.fly (hind wings open, flapping),
// o.legs false (tucked in flight). Real: a beetle; the light organ is on the underside of the tail end.
const FFG = { cx: -10, cy: -18, rx: 150, ry: 44 };
const fireflyTopY = (x) => { const u = clamp(Math.abs(x - FFG.cx) / FFG.rx, 0, .999); return FFG.cy - FFG.ry * Math.sqrt(1 - u * u); };
function fireflyP(t, o = {}) { const lit = clamp(o.lit === undefined ? 1 : o.lit), ink = "#1A1426", fly = o.fly ? 1 : 0;
  let s = "";
  if (lit > .02) s += `<circle cx="-118" cy="22" r="${n2(120 + 30 * lit)}" fill="url(#e13Glow)" opacity="${n2(.85 * lit)}"/>`;
  if (fly) { const fl = 14 * Math.sin(t * 2 * Math.PI * 7);   // the hind wings: a fast blur
    for (const [r0, a] of [[4, .3], [14, .2]]) s += `<g transform="rotate(${n2(r0 + .7 * fl)} 60 -60)"><ellipse cx="-70" cy="-92" rx="150" ry="36" fill="#E8F1FF" opacity="${a}" stroke="#B7C7E6" stroke-width="3"/></g>`; }
  if (o.legs !== false) [[60, 30], [15, 36], [-35, 36]].forEach(([x, y], i) => { s += `<path d="M${x} ${y} l${-14 + i * 2} 34 l${-16} 26" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; });
  // the abdomen (underside, segments) and the light organ at the tail
  s += `<ellipse cx="-30" cy="14" rx="140" ry="36" fill="#4A3A26" stroke="${ink}" stroke-width="7"/>`
    + [-60, -20, 20].map((x) => `<path d="M${x} -6 q6 22 0 44" stroke="#2A2018" stroke-width="4" fill="none"/>`).join("")
    + `<ellipse cx="-122" cy="18" rx="54" ry="30" fill="${lit > .3 ? "#F9FF9A" : "#D6D49C"}" stroke="${ink}" stroke-width="7"/>`
    + (lit > .02 ? `<ellipse cx="-122" cy="18" rx="${n2(40 + 8 * lit)}" ry="${n2(20 + 5 * lit)}" fill="#FFFFE0" opacity="${n2(.9 * lit)}"/>` : "")
    + `<path d="M-100 -4 q6 22 0 44 M-144 0 q6 18 0 36" stroke="#9C9A62" stroke-width="4" fill="none" opacity="${n2(1 - .7 * lit)}"/>`;
  // the wing covers (elytra): dark brown, pale yellow edges, a shine
  s += `<ellipse cx="${FFG.cx}" cy="${FFG.cy}" rx="${FFG.rx}" ry="${FFG.ry}" fill="#2F2519" stroke="${ink}" stroke-width="7"/>`
    + `<path d="M${FFG.cx - FFG.rx + 14} ${FFG.cy + 18} Q${FFG.cx} ${FFG.cy + 34} ${FFG.cx + FFG.rx - 18} ${FFG.cy + 14}" stroke="#E8C25A" stroke-width="7" fill="none" stroke-linecap="round"/>`
    + `<path d="M${FFG.cx - 100} ${FFG.cy - 22} Q${FFG.cx - 20} ${FFG.cy - 44} ${FFG.cx + 70} ${FFG.cy - 28}" stroke="#fff" stroke-width="8" fill="none" opacity=".22" stroke-linecap="round"/>`;
  // the head shield (pronotum), orange-pink with a dark spot; the head under it, an eye; two antennae
  s += `<path d="M196 18 C210 -14 200 -8 186 -12" stroke="${ink}" stroke-width="6" fill="none"/>`
    + `<path d="M178 -6 C210 -40 236 -58 262 -62 M172 -10 C196 -52 214 -70 238 -82" stroke="${ink}" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + `<circle cx="172" cy="6" r="24" fill="${ink}"/><circle cx="180" cy="0" r="10" fill="#4C4A58"/><circle cx="183" cy="-3" r="3.5" fill="#fff"/>`
    + `<path d="M108 -50 C150 -58 182 -34 186 -6 C170 6 130 8 104 4 Z" fill="#F2876A" stroke="${ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<ellipse cx="146" cy="-28" rx="16" ry="11" fill="#2F2519"/>`;
  return s; }
// a firefly sitting on a leaf (the hedge): the leaf, the firefly on it (k = its size)
const leafP = (w = 420, col = "#2E8B3E") => `<path d="M${-w / 2} 0 Q0 ${-w * .36} ${w / 2} 0 Q0 ${w * .3} ${-w / 2} 0Z" fill="${col}" stroke="#123E1E" stroke-width="8"/><path d="M${-w / 2 + 20} 0 Q0 -6 ${w / 2 - 10} 0" stroke="#7CCB6A" stroke-width="6" fill="none"/>`;

/* ---------------------------------------------------------------- the sky things ---------------------------------------------------------------- */
function moonP(r = 100, o = {}) { const g = o.glow === undefined ? 1 : o.glow;
  return (g ? `<circle r="${n2(r * 1.6)}" fill="#FFFBE6" opacity="${n2(.12 * g)}"/><circle r="${n2(r * 1.25)}" fill="#FFFBE6" opacity="${n2(.16 * g)}"/>` : "")
    + `<circle r="${r}" fill="url(#e13Moon)" stroke="#8C8470" stroke-width="${n2(Math.max(3, r * .04))}"/>`
    + [[-.35, -.25, .22], [.3, .1, .18], [-.05, .42, .14], [.35, -.42, .1], [-.5, .22, .09]].map(([x, y, k]) => `<circle cx="${n2(r * x)}" cy="${n2(r * y)}" r="${n2(r * k)}" fill="#D4CCB2" opacity=".75"/>`).join(""); }
function sunP(t, r = 100) { let rays = ""; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * .25, a1 = a - .09, a2 = a + .09;
    rays += `<path d="M${n2(Math.cos(a1) * r * 1.15)} ${n2(Math.sin(a1) * r * 1.15)} L${n2(Math.cos(a) * r * 1.62)} ${n2(Math.sin(a) * r * 1.62)} L${n2(Math.cos(a2) * r * 1.15)} ${n2(Math.sin(a2) * r * 1.15)}Z" fill="#FFB21E" stroke="#C26A00" stroke-width="4" stroke-linejoin="round"/>`; }
  return `<circle r="${n2(r * 1.9)}" fill="#FFE27A" opacity=".22"/>` + rays + `<circle r="${r}" fill="url(#e13Sun)" stroke="#C26A00" stroke-width="${n2(Math.max(4, r * .05))}"/>`; }
const starPath = (r) => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .42 : r; d += `${i ? "L" : "M"}${n2(Math.cos(a) * rr)} ${n2(Math.sin(a) * rr)}`; } return d + "Z"; };
const starP = (t, r = 30, ph = 0) => { const k = 1 + .14 * Math.sin(t * 4 + ph); return `<g transform="scale(${n2(k)})"><circle r="${n2(r * 1.4)}" fill="#FFF7C8" opacity=".18"/><path d="${starPath(r)}" fill="#FFF3A8" stroke="#E0A800" stroke-width="${n2(Math.max(2, r * .1))}" stroke-linejoin="round"/></g>`; };
// lightning: a dark storm cloud and a jagged bolt below it (white-yellow, glowing); o.flash 0..1
function boltP(t, o = {}) { const fl = o.flash === undefined ? 1 : o.flash;
  const cloud = `<g fill="#56607A" stroke="#2A3042" stroke-width="7"><circle cx="-90" cy="-150" r="70"/><circle cx="0" cy="-185" r="90"/><circle cx="100" cy="-150" r="70"/><rect x="-150" y="-160" width="300" height="70" rx="35"/></g><path d="M-140 -105 H140" stroke="#3A4258" stroke-width="10" opacity=".5"/>`;
  const d = "M10 -95 L-40 20 L10 20 L-30 150 L70 -10 L20 -10 L55 -95Z";
  return cloud + `<path d="${d}" fill="#FFF7B0" opacity="${n2(.35 * fl)}" transform="scale(1.25) translate(-3 6)" filter="url(#b10)"/>` + `<path d="${d}" fill="${fl > .5 ? "#FFFBE0" : "#F2E59A"}" stroke="#C99A00" stroke-width="7" stroke-linejoin="round"/>`; }
const TORCH_D = "M-150 -30 H58 L112 -56 H150 V56 H112 L58 32 V30 H-150Z", LAMP_D = "M-80 -392 H80 L122 -250 H12 V-16 H92 V4 H-92 V-16 H-12 V-250 H-122Z", CANDLE_D = "M-44 -2 V-250 H-8 C-38 -280 -34 -330 0 -388 C34 -330 38 -280 8 -250 H44 V-2Z";
const BOLT_D = "M10 -95 L-40 20 L10 20 L-30 150 L70 -10 L20 -10 L55 -95Z";

/* ---------------------------------------------------------------- man-made sources ---------------------------------------------------------------- */
// a hand torch lying on its side, the head to the right; origin = the middle of the body; length about 300. o.on, o.beam (px), o.beamA
function torchP(t, o = {}) { const on = o.on ? 1 : 0; let s = "";
  if (on && o.beam) { const L = o.beam, a = o.beamA === undefined ? 1 : o.beamA; s += `<path d="M150 -40 L${150 + L} ${n2(-40 - L * .32)} L${150 + L} ${n2(40 + L * .32)} L150 40Z" fill="url(#e13Beam)" opacity="${n2(.9 * a)}"/>`; }
  s += `<rect x="-150" y="-30" width="210" height="60" rx="18" fill="url(#e13Torch)" stroke="${P.ink}" stroke-width="7"/>`
    + [-120, -100, -80].map((x) => `<path d="M${x} -26 V26" stroke="#1A2058" stroke-width="5"/>`).join("")
    + `<rect x="-30" y="-44" width="44" height="18" rx="8" fill="${on ? "#4FD16B" : "#E0473A"}" stroke="${P.ink}" stroke-width="5"/>`
    + `<path d="M58 -32 L118 -50 V50 L58 32Z" fill="url(#e13Torch)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<rect x="112" y="-54" width="34" height="108" rx="10" fill="#C9D2DC" stroke="${P.ink}" stroke-width="7"/>`
    + `<ellipse cx="146" cy="0" rx="12" ry="46" fill="${on ? "#FFFBE0" : "#DCE6EE"}" stroke="${P.ink}" stroke-width="6"/>`
    + (on ? `<circle cx="150" cy="0" r="70" fill="url(#e13Warm)"/><circle cx="146" cy="0" r="18" fill="#fff"/>` : `<circle cx="146" cy="0" r="12" fill="#B8C2CC"/>`);
  return s; }
// a table lamp standing on y = 0; o.on: the bulb under the shade glows and lights the table
function lampP(t, o = {}) { const on = o.on === undefined ? 1 : o.on;
  return (on ? `<ellipse cx="0" cy="-10" rx="190" ry="40" fill="#FFE9A0" opacity=".45"/><path d="M-110 -250 L-190 -10 H190 L110 -250Z" fill="#FFF3C0" opacity=".35"/>` : "")
    + `<ellipse cx="0" cy="-8" rx="90" ry="20" fill="#B5884E" stroke="${P.ink}" stroke-width="6"/><rect x="-10" y="-210" width="20" height="200" rx="8" fill="#8E6A3E" stroke="${P.ink}" stroke-width="5"/>`
    + `<circle cx="0" cy="-232" r="34" fill="${on ? "#FFFBE0" : "#E9EEF3"}" stroke="${P.ink}" stroke-width="5"/>` + (on ? `<circle cx="0" cy="-232" r="80" fill="url(#e13Warm)"/>` : "")
    + `<path d="M-80 -390 H80 L120 -250 H-120Z" fill="#F7C873" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-70 -370 H70" stroke="#fff" stroke-width="6" opacity=".45"/>`; }
// a candle standing on y = 0 (a white candle on a little saucer), its flame flickering
function candleP(t, o = {}) { const fk = 1 + .06 * Math.sin(t * 17) + .04 * Math.sin(t * 29), sw = 3 * Math.sin(t * 11);
  return `<ellipse cx="0" cy="-6" rx="100" ry="20" fill="#C9D2DC" stroke="${P.ink}" stroke-width="6"/>`
    + `<rect x="-42" y="-250" width="84" height="240" rx="10" fill="#FFFDF4" stroke="${P.ink}" stroke-width="7"/><path d="M-42 -230 q14 30 4 60" stroke="#E9E2CC" stroke-width="10" fill="none" stroke-linecap="round"/>`
    + `<path d="M0 -250 V-276" stroke="${P.ink}" stroke-width="6"/>`
    + `<circle cx="0" cy="-320" r="${n2(90 * fk)}" fill="url(#e13Warm)"/>`
    + `<g transform="translate(0 -272) scale(${n2(fk)} ${n2(fk)}) rotate(${n2(sw)})"><path d="M0 0 C-30 -10 -30 -60 0 -110 C30 -60 30 -10 0 0Z" fill="url(#e13Flame)" stroke="#E07A00" stroke-width="4"/><path d="M0 -10 C-12 -20 -12 -45 0 -64 C12 -45 12 -20 0 -10Z" fill="#FFFDF0"/></g>`; }
const FLAME_D = "M0 -272 C-32 -282 -32 -335 0 -386 C32 -335 32 -282 0 -272Z";
// a hand mirror standing upright (origin = the bottom of its handle); o.shine 0..1 (light falls on it: a bright glint), o.dark (unseen)
function mirrorP(t, o = {}) { const sh = clamp(o.shine || 0);
  if (o.dark) return `<ellipse cx="0" cy="-260" rx="110" ry="140" fill="#05040C"/><rect x="-22" y="-130" width="44" height="130" rx="16" fill="#05040C"/>`;
  return `<rect x="-22" y="-130" width="44" height="130" rx="16" fill="#E7739A" stroke="${P.ink}" stroke-width="7"/>`
    + `<ellipse cx="0" cy="-260" rx="110" ry="140" fill="#E7739A" stroke="${P.ink}" stroke-width="7"/><ellipse cx="0" cy="-260" rx="88" ry="118" fill="url(#e13Glass)" stroke="${P.ink}" stroke-width="4"/>`
    + `<path d="M-50 -300 L-10 -350 M-56 -250 L20 -340 M-40 -200 L30 -290" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".55"/>`
    + (sh > .02 ? `<circle cx="0" cy="-260" r="${n2(170 * sh)}" fill="url(#e13Warm)" opacity="${n2(sh)}"/>` + TF(30, -290, .7 + .6 * sh, `<path d="M0 -60 Q8 -8 60 0 Q8 8 0 60 Q-8 8 -60 0 Q-8 -8 0 -60Z" fill="#fff" opacity="${n2(sh)}"/>`, 20 * t) : ""); }
// a steel spoon lying at an angle, the bowl up-left (origin = its middle); a sparkle on the bowl
function spoonP(t, o = {}) { const sp = o.sparkle === undefined ? 1 : o.sparkle;
  return `<g transform="rotate(-30)"><rect x="-10" y="-14" width="230" height="28" rx="14" fill="url(#e13Steel)" stroke="${P.ink}" stroke-width="6"/><ellipse cx="-70" cy="0" rx="90" ry="58" fill="url(#e13Steel)" stroke="${P.ink}" stroke-width="7"/><ellipse cx="-80" cy="-14" rx="44" ry="18" fill="#fff" opacity=".7"/></g>`
    + (sp ? TF(-80, -70, .6 + .15 * Math.sin(t * 5), `<path d="M0 -60 Q8 -8 60 0 Q8 8 0 60 Q-8 8 -60 0 Q-8 -8 0 -60Z" fill="#fff" stroke="#C9D2DC" stroke-width="4"/>`, 15 * t) : ""); }

/* ---------------------------------------------------------------- the deep sea ---------------------------------------------------------------- */
// an anglerfish (facing right) with the glowing lure on its rod; origin = the body's middle; about 520 wide
function anglerP(t, o = {}) { const g = .8 + .2 * Math.sin(t * 3), lx = 250, ly = -230 + 8 * Math.sin(t * 2);
  return `<circle cx="${lx}" cy="${n2(ly)}" r="${n2(150 * g)}" fill="url(#e13Lure)" opacity=".9"/>`
    + `<path d="M-250 -10 L-360 -90 L-340 0 L-360 90Z" fill="#3C3A5A" stroke="#0E0D1C" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-260 0 C-240 -150 120 -190 220 -60 C250 -20 250 40 220 70 C120 170 -240 150 -260 0Z" fill="#4A4870" stroke="#0E0D1C" stroke-width="8"/>`
    + `<path d="M-60 -120 L-30 -170 L0 -122 M40 -128 L70 -168 L90 -118" fill="#3C3A5A" stroke="#0E0D1C" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M120 30 C160 70 220 70 248 30" fill="#15132A" stroke="#0E0D1C" stroke-width="7"/>` + [140, 170, 200, 228].map((x) => `<path d="M${x} 38 l7 18 l7 -18" fill="#F4F1E4"/>`).join("")
    + `<circle cx="150" cy="-40" r="26" fill="#F4F1E4" stroke="#0E0D1C" stroke-width="6"/><circle cx="156" cy="-40" r="12" fill="#0E0D1C"/>`
    + `<path d="M80 -150 C120 -260 210 -280 ${lx} ${n2(ly + 20)}" stroke="#6A6898" stroke-width="10" fill="none" stroke-linecap="round"/>`
    + `<circle cx="${lx}" cy="${n2(ly)}" r="30" fill="#E9FFFF" stroke="#7FE9F5" stroke-width="6"/>`
    + `<path d="M-120 60 C-80 90 -40 90 0 80" stroke="#6A6898" stroke-width="6" fill="none" opacity=".6"/>`; }
// the dark water around it (screen units): a deep blue going to black, a few drifting specks
function deepSea(t) { let s = `<rect width="1920" height="1080" fill="url(#e13Sea)"/>`;
  for (let i = 0; i < 40; i++) { const x = (hash(i, 3) * 1920 + t * 12 * (hash(i, 5) - .3)) % 1920, y = (hash(i, 7) * 1080 - t * 10 * hash(i, 9) + 1080) % 1080; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(2 + 3 * hash(i, 4))}" fill="#9FB8D8" opacity=".35"/>`; }
  return s; }

/* ---------------------------------------------------------------- the mangrove at night (the ride) ---------------------------------------------------------------- */
// one mangrove tree (screen units at k): a trunk on arching prop roots standing in the water, a broad dark canopy; its fireflies flash
// (the many fireflies in a mangrove tree light up and go dark together, as in Singapore's mangroves)
function mangroveTree(t, x, y, k, o = {}) { let roots = "";
  for (let i = -3; i <= 3; i++) roots += `<path d="M${i * 8} -120 C${i * 26} -60 ${i * 50} -40 ${i * 62} 20" stroke="#3B2A22" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  let s = roots + `<path d="M-22 -120 L-16 -330 H16 L22 -120Z" fill="#4A3428" stroke="#1E1410" stroke-width="6"/>`
    + `<g fill="#173D2A" stroke="#0B2016" stroke-width="6">${[[-150, -380, 130], [0, -440, 160], [150, -380, 130], [-70, -330, 120], [80, -320, 120]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`).join("")}</g>`;
  if (o.ff) { const n = o.ff, on = .5 + .5 * Math.sin(t * 2 * Math.PI / 1.3 + (o.ph || 0));
    for (let i = 0; i < n; i++) { const px = (hash(i, 11 + (o.seed || 0)) - .5) * 400, py = -320 - (hash(i, 13 + (o.seed || 0)) - .4) * 260, a = clamp(on * (.7 + .5 * hash(i, 17)));
      s += `<circle cx="${n2(px)}" cy="${n2(py)}" r="22" fill="url(#e13Glow)" opacity="${n2(a)}"/><circle cx="${n2(px)}" cy="${n2(py)}" r="5" fill="#FBFFB0" opacity="${n2(.3 + .7 * a)}"/>`; } }
  return TF(x, y, k, s); }
// the night sky, the far bank, the water with its ripples (screen units); o.drift scrolls the trees (flying forwards: to the left)
function mangroveW(t, o = {}) { const dr = o.drift || 0;
  let s = `<rect width="1920" height="1080" fill="url(#e13Sky)"/>`;
  for (let i = 0; i < 60; i++) { const x = hash(i, 21) * 1920, y = hash(i, 23) * 560; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(1.5 + 2.5 * hash(i, 25))}" fill="#fff" opacity="${n2(.35 + .4 * (.5 + .5 * Math.sin(t * 2 + i)))}"/>`; }
  s += `<path d="M0 620 Q300 590 600 615 T1200 605 T1920 612 V700 H0Z" fill="#0E1E1A"/>`;
  const wy = o.water === undefined ? 760 : o.water;
  s += `<rect x="0" y="${wy}" width="1920" height="${1080 - wy}" fill="url(#e13Water)"/>`;
  for (let i = 0; i < 14; i++) { const y = wy + 30 + i * 22, x = ((i * 271 + t * 60 * (o.flow || 1)) % 2200) - 140; s += `<path d="M${n2(x)} ${y} h${80 + 40 * (i % 3)}" stroke="#4E66A8" stroke-width="4" opacity=".45" stroke-linecap="round"/>`; }
  for (const [x0, sc, ph, n] of o.trees || [[200, .9, 0, 10], [760, 1.15, .7, 14], [1400, 1.0, 1.4, 12], [1950, .95, 2.1, 10]]) {
    const x = ((x0 - dr) % 2400 + 2400) % 2400 - 240; s += mangroveTree(t, x, wy + 20, sc, { ff: n, ph, seed: Math.round(x0) }); }
  return s; }

/* ---------------------------------------------------------------- the dark-box test ---------------------------------------------------------------- */
// a closed cardboard box (origin = the middle of its front face, about 420 wide), a round peep hole in the front
function darkBox(t, o = {}) { return `<path d="M-210 -150 L-150 -220 H270 L210 -150Z" fill="#C9955A" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M210 -150 L270 -220 V120 L210 190Z" fill="#9C6A34" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<rect x="-210" y="-150" width="420" height="340" fill="url(#e13Box)" stroke="${P.ink}" stroke-width="7"/><path d="M-210 -40 H210" stroke="#8C5A28" stroke-width="5" opacity=".5"/>`
  + `<circle cx="0" cy="20" r="34" fill="#0A0814" stroke="${P.ink}" stroke-width="7"/>` + (o.tag ? T(0, 150, o.tag, 44, P.ink) : ""); }
// what you see through the peep hole (a round view, radius R): pitch dark; the firefly's light shows, the mirror shows nothing at all
function peepView(t, what, R = 230, o = {}) { const id = "pv" + what;
  let inner = `<rect x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" fill="#030208"/>`;
  if (what === "ff") inner += TF(0, 20, .7, fireflyP(t, { lit: .75 + .25 * Math.sin(t * 3) }));
  return `<clipPath id="${id}"><circle r="${R}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle r="${R}" fill="none" stroke="#C9955A" stroke-width="22"/><circle r="${R + 11}" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }

/* ---------------------------------------------------------------- Pip's MY NOTES easel ---------------------------------------------------------------- */
// origin = between the easel's feet on the floor. Two ruled lines in Pip's hand: 1 "Light is a form of energy." (a small torch with rays)
// · 2 "A shiny spoon is a source of light." (a shiny spoon, a sparkle). Line 2 is the mistake. o.lit [2], o.strike 0..1 (a red line
// through "is"), o.fix 0..1 ("is not" written above it in green, a caret under it, wiping in as if by hand)
const NOTES13 = [["Light is a form of energy.", "", ""], ["A shiny spoon ", "is", " a source of light."]];
const NTS13 = 50, NX13 = -590, NY13 = -600, NDY13 = 270;
function easelE13(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0), fam = "Atkinson Hyperlegible"; let s = "";
  NOTES13.forEach(([a, b, c], i) => { const y = NY13 + i * NDY13, wa = tw(a, NTS13, 700, fam), wb = tw(b, NTS13, 700, fam);
    if (lit[i] > .02) s += `<rect x="-672" y="${y - 62}" width="1170" height="104" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>`;
    s += `<path d="M-650 ${y + 44} H480" stroke="#D9C9A8" stroke-width="3"/><circle cx="-636" cy="${y - 14}" r="30" fill="#7C5CE0"/>` + T(-636, y + 1, String(i + 1), 40, "#fff")
      + `<text x="${NX13}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS13}" fill="${P.ink}">${esc(a)}</text>`;
    if (b) { const bx = NX13 + wa; s += `<text x="${n2(bx)}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS13}" fill="${st > .5 ? "#8E86A8" : P.ink}">${esc(b)}</text>`
        + `<text x="${n2(bx + wb + tw(" ", NTS13, 700, fam))}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS13}" fill="${P.ink}">${esc(c.trim())}</text>`;
      if (st > .02) s += `<path d="M${n2(bx - 6)} ${y - 14} H${n2(bx - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
      if (fx > .02) { const fsz = NTS13, wf = tw("is not", fsz, 700, fam), cx = bx + wb / 2, u = fx * (wf + 40);
        s += `<defs><clipPath id="nfx13"><rect x="${n2(cx - wf / 2 - 20)}" y="${y - 150}" width="${n2(u)}" height="110"/></clipPath></defs>`
          + `<g clip-path="url(#nfx13)"><text x="${n2(cx)}" y="${y - 72}" text-anchor="middle" font-family="${fam}" font-weight="700" font-size="${fsz}" fill="#1F8A4C">is not</text>`
          + `<path d="M${n2(cx - 16)} ${y - 40} L${n2(cx)} ${y - 58} L${n2(cx + 16)} ${y - 40}" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; } }
    // the small drawings: a torch with rays · a shiny spoon with a sparkle
    if (i === 0) s += TF(520, y - 12, .42, torchP(t, { on: 1 })) + [-.5, 0, .5].map((a) => `<path d="M${n2(520 + 80 + Math.cos(a) * 30)} ${n2(y - 12 + Math.sin(a) * 30)} l${n2(Math.cos(a) * 36)} ${n2(Math.sin(a) * 36)}" stroke="#E0A800" stroke-width="6" stroke-linecap="round"/>`).join("");
    else s += TF(560, y + 4, .42, spoonP(t, {})); });
  return `<ellipse cx="0" cy="2" rx="470" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-280 -740 L-440 0 M280 -740 L440 0 M0 -760 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-470" y="-196" width="940" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-710" y="-820" width="1420" height="630" rx="18" fill="#FFFDF6"/></g><rect x="-710" y="-820" width="1420" height="100" rx="18" fill="#E6DEFF"/><circle cx="-650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-650, -746, "MY NOTES", 58, "#5B3FC4", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// 1 THE MOON · 2 A MIRROR · 3 A FIREFLY, each on a night-blue square (the card's picture box: x -220..220, y -180..140)
function cardPic13(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#16205A"/>`;
  for (let i = 0; i < 12; i++) s += `<circle cx="${n2(-210 + hash(i + n * 20, 3) * 420)}" cy="${n2(-180 + hash(i + n * 20, 5) * 300)}" r="${n2(2 + 2 * hash(i, 7))}" fill="#fff" opacity=".6"/>`;
  if (n === 1) s += TF(0, -20, 1, moonP(110));
  else if (n === 2) s += TF(0, 150, .62, mirrorP(t, {}));
  else s += TF(0, 70, 1, `<g transform="rotate(-8)">${leafP(400)}</g>`) + TF(10, -10, .62, fireflyP(t, { lit: .9 + .1 * Math.sin(t * 3) }));
  return s; }

/* ---------------------------------------------------------------- the void deck at night ---------------------------------------------------------------- */
// the baked void deck through a night filter (dark blue), the four ceiling lamp strips glowing; wp/z/sp as stageBG; o.blur
const LAMPS13 = [[54, -14], [534, -14], [1015, -14], [1494, -14]];
function nightBG(wp, z, sp, o = {}) { const c = stageCam(wp, z, sp);
  const glow = LAMPS13.map(([x, y]) => `<rect x="${x - 114}" y="${y - 8}" width="228" height="18" rx="9" fill="#FFF8DC"/><ellipse cx="${x}" cy="${y + 40}" rx="300" ry="120" fill="url(#e13Warm)" opacity=".55"/>`).join("");
  return `<g filter="url(#e13Night)">${stageBG("vd3", wp, z, sp, { blur: o.blur })}</g>` + `<g${o.blur ? ` filter="url(#stB${o.blur})"` : ""}>${CAM(glow, c[0], c[1], c[2])}</g>`; }
