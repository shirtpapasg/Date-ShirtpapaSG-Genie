// ep14art.js: P4 EP14 Explained "How Do We See? Light Enters Our Eyes Directly or by Reflection" (30 Nov 2026): the code art of the
// episode (no new paintings). Loaded after ep13art.js (it reuses moonP, sunP, lampP / LAMP_D, torchP, darkBox, peepView, nightBG,
// e13Sky, e13Warm from there and redTrace / TRACE_RED from kit/stage.js). Every object is a plain thing drawn in code, true to life at
// P4 level (no faces, no voices). The science (the syllabus 2023, P4 Light): we see an object when light from it ENTERS OUR EYES, directly
// from a source of light or reflected off the object; every light ray is a straight red line with its arrowheads pointing the way the
// light travels (FROM the source or the object INTO the eye, never out of it); the eye is drawn simply (no part named).
//   bookP      a storybook standing up (its cover facing us: a sailing boat on the sea); o.dark 0..1 (in the dark), o.glow (option 3 only)
//   eyeP       a simple eye looking left (lashes, the coloured part, a shine; it blinks); o.lit 0..1: light has just entered it
//   rayP       a light ray: a straight red line through points, drawn from the start (u 0..1), arrowheads on each leg pointing onwards
//   spaceBG    dark space with twinkling stars; earthP the Earth (seas, land, clouds)
//   beamP      a beam of sunlight you can ride (a glowing band, streaks running forwards = to the right)
//   bagP       a school bag (backpack) at night: dull navy cloth, a shiny reflective strip; o.lit 0..1 (a torch shines on it)
//   clockP     a stopwatch whose hand goes round (however long we wait)
//   kid14      a pupil (hotel.js kid(), a code stand-in, as earlier P4 episodes) looking up at the Moon
//   easelE14   Momo's MY NOTES easel (line 1 "The Moon reflects light from the Sun." + the Moon lit by a sunbeam from the side; line 2 "The
//              dull cloth reflects no light at all." + a swatch of the bag's dull cloth; o.strike: "no light at all" struck through in red,
//              o.fix: "less light" written above it in green)
//   cardPic14  the three card pictures: 1 EYES SHINE OUT, 2 LIGHT BOUNCES INTO EYES, 3 THE BOOK GLOWS
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="hShirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E3E9F4"/></linearGradient>`
  + `<linearGradient id="e14Cover" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3CC7B4"/><stop offset="1" stop-color="#1F8C86"/></linearGradient>`
  + `<linearGradient id="e14Beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A" stop-opacity="0"/><stop offset=".3" stop-color="#FFE27A" stop-opacity=".75"/><stop offset=".5" stop-color="#FFFBE0" stop-opacity="1"/><stop offset=".7" stop-color="#FFE27A" stop-opacity=".75"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></linearGradient>`
  + `<linearGradient id="e14Strip" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7FAFC"/><stop offset=".45" stop-color="#AEB8C4"/><stop offset=".6" stop-color="#EEF2F6"/><stop offset="1" stop-color="#8E99A6"/></linearGradient>`
  + `<radialGradient id="e14Earth" cx=".38" cy=".36" r=".7"><stop offset="0" stop-color="#5FB7FF"/><stop offset=".7" stop-color="#2A6FD0"/><stop offset="1" stop-color="#173F8A"/></radialGradient>`
  + `<radialGradient id="e14Space" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#1A1F4E"/><stop offset="1" stop-color="#05071A"/></radialGradient>`
  + `<radialGradient id="e14Room" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset=".5" stop-color="#E9B860" stop-opacity=".35"/><stop offset="1" stop-color="#3A2A18" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);

/* ---------------------------------------------------------------- the storybook ---------------------------------------------------------------- */
// standing up, its cover facing us, origin = the middle of its bottom edge; about 240 wide, 320 tall at k = 1. The cover: a sailing boat on
// the sea under a sun (no words). o.dark 0..1 hides it in the dark; o.glow 0..1 a halo (only for the WRONG option 3, "the book glows")
function bookP(t, o = {}) { const dk = clamp(o.dark || 0), gl = clamp(o.glow || 0);
  let s = gl > .02 ? `<circle cx="0" cy="-160" r="${n2(250 + 12 * Math.sin(t * 4))}" fill="url(#e13Warm)" opacity="${n2(gl)}"/>` + [...Array(10)].map((_, i) => { const a = i * Math.PI / 5 + t * .4;
      return `<path d="M${n2(Math.cos(a) * 190)} ${n2(-160 + Math.sin(a) * 220)} L${n2(Math.cos(a) * 250)} ${n2(-160 + Math.sin(a) * 290)}" stroke="#FFD34D" stroke-width="10" stroke-linecap="round" opacity="${n2(gl)}"/>`; }).join("") : "";
  s += `<path d="M118 -318 L138 -306 V8 L118 0Z" fill="#F4EBD6" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>` + [-280, -200, -120, -40].map((y) => `<path d="M122 ${y} L134 ${y + 8}" stroke="#C9BC9C" stroke-width="3"/>`).join("")
    + `<rect x="-120" y="-320" width="240" height="320" rx="12" fill="url(#e14Cover)" stroke="${P.ink}" stroke-width="7"/><rect x="-120" y="-320" width="30" height="320" rx="10" fill="#17706B" stroke="${P.ink}" stroke-width="5"/>`
    + `<rect x="-76" y="-290" width="172" height="190" rx="10" fill="#BFE6FF" stroke="${P.ink}" stroke-width="4"/>`
    + `<circle cx="56" cy="-252" r="22" fill="#FFD34D" stroke="#C99A00" stroke-width="4"/>`
    + `<path d="M-76 -150 q22 -14 43 0 t43 0 t43 0 t43 0 V-100 H-76Z" fill="#3A8DFF" stroke="${P.ink}" stroke-width="4"/>`
    + `<path d="M-34 -160 H46 L34 -140 H-22Z" fill="#B5733C" stroke="${P.ink}" stroke-width="4"/><path d="M6 -160 V-236 L44 -168Z" fill="#fff" stroke="${P.ink}" stroke-width="4"/><path d="M2 -160 V-226 L-28 -168Z" fill="#FF8A65" stroke="${P.ink}" stroke-width="4"/>`
    + `<rect x="-62" y="-80" width="144" height="16" rx="8" fill="#FFF3C0"/><rect x="-40" y="-52" width="100" height="12" rx="6" fill="#FFF3C0" opacity=".8"/>`;
  if (dk > .02) s += `<rect x="-130" y="-330" width="280" height="345" rx="14" fill="#05040C" opacity="${n2(dk)}"/>`;
  return s; }
const BOOK_D = "M-120 -320 H138 V8 H-120Z";

/* ---------------------------------------------------------------- the eye ---------------------------------------------------------------- */
// a simple eye looking LEFT (towards the light coming in), origin its centre; about 260 x 150 at k = 1. It blinks now and then (small life);
// o.lit 0..1: light has just entered it (a soft glow round it). No part is named (P4).
function eyeP(t, o = {}) { const bl = ((t + (o.ph || 0)) % 3.9) < .12 ? .12 : 1, lk = o.look === undefined ? -26 : o.look, lit = clamp(o.lit || 0);
  return (lit > .02 ? `<ellipse cx="0" cy="0" rx="${n2(190 + 20 * lit)}" ry="${n2(130 + 14 * lit)}" fill="url(#e13Warm)" opacity="${n2(.8 * lit)}"/>` : "")
    + `<path d="M-160 4 Q-60 -130 120 -40 Q160 -20 170 0 Q60 110 -160 4Z" fill="#F9D7BE" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + `<g transform="scale(1 ${bl})"><path d="M-120 0 Q-10 -90 120 0 Q-10 90 -120 0Z" fill="#fff" stroke="${P.ink}" stroke-width="6"/>`
    + `<clipPath id="eyC"><path d="M-120 0 Q-10 -90 120 0 Q-10 90 -120 0Z"/></clipPath><g clip-path="url(#eyC)"><circle cx="${lk}" cy="0" r="44" fill="#7A4E2A" stroke="${P.ink}" stroke-width="4"/><circle cx="${lk}" cy="0" r="20" fill="#1E1638"/><circle cx="${lk - 14}" cy="-14" r="10" fill="#fff"/></g></g>`
    + `<path d="M-120 0 Q-10 -90 120 0" stroke="${P.ink}" stroke-width="10" fill="none" stroke-linecap="round"/>`
    + [-70, -30, 10, 50].map((x, i) => `<path d="M${x} ${n2(-46 - (i === 1 || i === 2 ? 14 : 4))} l${-10 + i * 4} -24" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/>`).join("")
    + `<path d="M-110 -100 Q0 -150 110 -96" stroke="#7A5232" stroke-width="16" fill="none" stroke-linecap="round"/>`; }
// where the light goes in (screen units, for an eye drawn with TF(x, y, k, eyeP())): the middle of its left side
const eyeIn = (x, y, k) => [x - 100 * k, y];

/* ---------------------------------------------------------------- a light ray ---------------------------------------------------------------- */
// a straight red line through the points pts ([[x, y], ...], screen units), drawn from the first point (u 0..1 of its length); an
// arrowhead in the middle of each leg once that much is drawn, pointing the way the light travels, and one at the end when it is whole.
// o.w the width, o.col (default the trace red), o.op the opacity. Light FROM a source or an object INTO an eye: always that way.
function rayP(pts, u, o = {}) { if (u <= 0) return ""; const w = o.w || 12, col = o.col || TRACE_RED, legs = [];
  let L = 0; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], l = Math.hypot(x1 - x0, y1 - y0); legs.push([x0, y0, x1, y1, l, L]); L += l; }
  const d = clamp(u) * L; let s = "", a = "";
  const head = (x, y, ang, k = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(ang * 180 / Math.PI)})"><path d="M${n2(18 * k)} 0 L${n2(-20 * k)} ${n2(-17 * k)} L${n2(-12 * k)} 0 L${n2(-20 * k)} ${n2(17 * k)}Z" fill="${col}" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>`;
  for (const [x0, y0, x1, y1, l, l0] of legs) { if (d <= l0) break; const f = Math.min(1, (d - l0) / l), xe = x0 + (x1 - x0) * f, ye = y0 + (y1 - y0) * f, ang = Math.atan2(y1 - y0, x1 - x0);
    s += `<path d="M${n2(x0)} ${n2(y0)} L${n2(xe)} ${n2(ye)}" stroke="#fff" stroke-width="${w + 8}" stroke-linecap="round"/>`; a += `<path d="M${n2(x0)} ${n2(y0)} L${n2(xe)} ${n2(ye)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    if (f > .55) a += head(x0 + (x1 - x0) * .5, y0 + (y1 - y0) * .5, ang, o.hk || 1.2); }
  if (u >= 1) { const [x0, y0, x1, y1] = legs[legs.length - 1], ang = Math.atan2(y1 - y0, x1 - x0); a += head(x1 - Math.cos(ang) * 10, y1 - Math.sin(ang) * 10, ang, o.hk || 1.2); }
  return `<g opacity="${o.op === undefined ? 1 : o.op}">${s}${a}</g>`; }

/* ---------------------------------------------------------------- space, the Earth, the beam ---------------------------------------------------------------- */
function spaceBG(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e14Space)"/>`; const dr = o.drift || 0;
  for (let i = 0; i < 90; i++) { const x = ((hash(i, 81) * 2200 - dr * (.3 + hash(i, 85))) % 2200 + 2200) % 2200 - 140, y = hash(i, 83) * 1080; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(1.2 + 2.6 * hash(i, 87))}" fill="#fff" opacity="${n2(.3 + .5 * (.5 + .5 * Math.sin(t * 2.2 + i)))}"/>`; }
  return s; }
function earthP(t, r = 200) { const sp = (t * 6) % 360;
  return `<circle r="${n2(r * 1.12)}" fill="#7EC8FF" opacity=".18"/><circle r="${r}" fill="url(#e14Earth)" stroke="#123270" stroke-width="${n2(r * .03)}"/>`
    + `<clipPath id="eaC"><circle r="${r}"/></clipPath><g clip-path="url(#eaC)"><g transform="rotate(${n2(sp * .15)})">`
    + `<path d="M${n2(-r * .6)} ${n2(-r * .5)} q${n2(r * .3)} ${n2(-r * .2)} ${n2(r * .5)} 0 q${n2(r * .1)} ${n2(r * .3)} ${n2(-r * .1)} ${n2(r * .5)} q${n2(-r * .3)} ${n2(r * .1)} ${n2(-r * .4)} ${n2(-r * .5)}Z" fill="#4FA23A" stroke="#2C6A24" stroke-width="4"/>`
    + `<path d="M${n2(r * .1)} ${n2(r * .05)} q${n2(r * .4)} ${n2(-r * .1)} ${n2(r * .55)} ${n2(r * .2)} q${n2(-r * .1)} ${n2(r * .4)} ${n2(-r * .45)} ${n2(r * .45)} q${n2(-r * .2)} ${n2(-r * .3)} ${n2(-r * .1)} ${n2(-r * .65)}Z" fill="#4FA23A" stroke="#2C6A24" stroke-width="4"/>`
    + `<path d="M${n2(-r * .9)} ${n2(r * .3)} q${n2(r * .4)} ${n2(-r * .15)} ${n2(r * .8)} 0 M${n2(-r * .2)} ${n2(-r * .8)} q${n2(r * .4)} ${n2(-r * .1)} ${n2(r * .8)} ${n2(r * .05)}" stroke="#fff" stroke-width="${n2(r * .07)}" fill="none" stroke-linecap="round" opacity=".75"/></g>`
    + `<circle cx="${n2(r * .55)}" cy="${n2(r * .2)}" r="${n2(r * 1.05)}" fill="#05071A" opacity=".28"/></g>`; }
// a beam of sunlight from (x0, y) to (x1, y) (screen units), h thick; streaks run along it to the right (the light travels right)
function beamP(t, x0, x1, y, h = 90, o = {}) { let s = `<rect x="${n2(x0)}" y="${n2(y - h)}" width="${n2(x1 - x0)}" height="${n2(2 * h)}" fill="url(#e14Beam)" opacity="${o.op === undefined ? .95 : o.op}"/>`;
  for (let i = 0; i < 16; i++) { const L = x1 - x0, x = x0 + ((hash(i, 91) * L + t * (o.speed || 500)) % L), yy = y + (hash(i, 93) - .5) * h * .9, len = 60 + 120 * hash(i, 95);
    if (x + len > x1) continue; s += `<path d="M${n2(x)} ${n2(yy)} h${n2(len)}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`; }
  return s + (o.head ? `<circle cx="${n2(x1)}" cy="${n2(y)}" r="${n2(h * 1.4)}" fill="url(#e13Warm)"/>` : ""); }

/* ---------------------------------------------------------------- the school bag ---------------------------------------------------------------- */
// a backpack from the front (origin = the middle of its bottom), about 380 wide, 500 tall; the cloth is dull navy (fabric weave lines), the
// front pocket has a shiny silver REFLECTIVE STRIP across it. o.lit 0..1: a torch shines on it (the strip blazes white, the cloth only a little
// lighter). Strip box: x -150..150, y -205..-165; the cloth patch used in close-ups: x -150..150, y -420..-260.
const STRIP_D = "M-160 -214 H160 V-156 H-160Z", CLOTH_D = "M-120 -420 H120 V-300 H-120Z";
function bagP(t, o = {}) { const lt = clamp(o.lit || 0);
  let s = `<path d="M-110 -470 Q-110 -540 0 -540 Q110 -540 110 -470" stroke="#1C2A48" stroke-width="22" fill="none"/>`
    + `<path d="M-190 -440 Q-190 -490 -140 -490 H140 Q190 -490 190 -440 V-30 Q190 0 160 0 H-160 Q-190 0 -190 -30Z" fill="#2F4470" stroke="${P.ink}" stroke-width="7"/>`
    + [...Array(9)].map((_, i) => `<path d="M${-170 + i * 42} -470 V-20" stroke="#273A60" stroke-width="3" opacity=".7"/>`).join("")
    + `<path d="M-160 -250 H160 V-40 Q160 -20 140 -20 H-140 Q-160 -20 -160 -40Z" fill="#33497A" stroke="${P.ink}" stroke-width="6"/><path d="M-150 -236 H150" stroke="#1C2A48" stroke-width="6" stroke-dasharray="14 10"/>`
    + `<rect x="-160" y="-214" width="320" height="58" rx="8" fill="url(#e14Strip)" stroke="${P.ink}" stroke-width="5"/>` + [-120, -60, 0, 60, 120].map((x) => `<path d="M${x} -210 l18 50" stroke="#fff" stroke-width="5" opacity=".5"/>`).join("");
  if (lt > .02) s += `<path d="M-190 -440 Q-190 -490 -140 -490 H140 Q190 -490 190 -440 V-30 Q190 0 160 0 H-160 Q-190 0 -190 -30Z" fill="#7F93C0" opacity="${n2(.18 * lt)}"/>`
    + `<rect x="-160" y="-214" width="320" height="58" rx="8" fill="#FFFFF4" opacity="${n2(.85 * lt)}"/><rect x="-200" y="-240" width="400" height="110" rx="40" fill="url(#e13Warm)" opacity="${n2(.9 * lt)}"/>`
    + TF(120, -186, .55 + .15 * Math.sin(t * 5), `<path d="M0 -60 Q8 -8 60 0 Q8 8 0 60 Q-8 8 -60 0 Q-8 -8 0 -60Z" fill="#fff" opacity="${n2(lt)}"/>`, 15 * t);
  return s; }

/* ---------------------------------------------------------------- the stopwatch, the pupil ---------------------------------------------------------------- */
function clockP(t, o = {}) { const a = ((t - (o.t0 || 0)) * 120) * Math.PI / 180;
  return `<rect x="-22" y="-150" width="44" height="34" rx="8" fill="#8E99A6" stroke="${P.ink}" stroke-width="6"/><circle r="120" fill="#FFFDF6" stroke="${P.ink}" stroke-width="9"/>`
    + [...Array(12)].map((_, i) => { const b = i * Math.PI / 6; return `<path d="M${n2(Math.cos(b) * 92)} ${n2(Math.sin(b) * 92)} L${n2(Math.cos(b) * 106)} ${n2(Math.sin(b) * 106)}" stroke="${P.ink}" stroke-width="${i % 3 ? 4 : 8}"/>`; }).join("")
    + `<path d="M0 0 L${n2(Math.sin(a) * 84)} ${n2(-Math.cos(a) * 84)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/><circle r="12" fill="${P.ink}"/>`; }
// the pupil at the void deck (hotel.js kid(), a code stand-in as in the earlier P4 episodes; origin the feet, about 310 tall at k = 1); his
// eyes at (x +- 20 k, y - 248 k)
const kid14 = (t) => kid({ armL: 10 + 3 * Math.sin(t * 2), armR: 12, mouth: (t % 4) < 2 ? "o" : "smile", col: "#3A8DFF" });

/* ---------------------------------------------------------------- Momo's MY NOTES easel ---------------------------------------------------------------- */
// origin = between the easel's feet on the floor. Two ruled lines in Momo's hand: 1 "The Moon reflects light from the Sun." (a small Moon
// lit by a sunbeam from the side) · 2 "The dull cloth reflects no light at all." (a swatch of the bag's dull cloth). Line 2 is the mistake.
// o.lit [2], o.strike 0..1 (a red line through "no light at all"), o.fix 0..1 ("less light" written above it in green, a caret under it,
// wiping in as if by hand). (EP13's note: text drawn after a struck part must not start with a space: SVG drops it, so it is placed with tw.)
const NOTES14 = [["The Moon reflects light from the Sun.", "", ""], ["The dull cloth reflects ", "no light at all", "."]];
const NTS14 = 50, NX14 = -590, NY14 = -600, NDY14 = 270;
function easelE14(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0), fam = "Atkinson Hyperlegible"; let s = "";
  NOTES14.forEach(([a, b, c], i) => { const y = NY14 + i * NDY14, wa = tw(a, NTS14, 700, fam), wb = tw(b, NTS14, 700, fam);
    if (lit[i] > .02) s += `<rect x="-672" y="${y - 62}" width="1170" height="104" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>`;
    s += `<path d="M-650 ${y + 44} H480" stroke="#D9C9A8" stroke-width="3"/><circle cx="-636" cy="${y - 14}" r="30" fill="#E8613C"/>` + T(-636, y + 1, String(i + 1), 40, "#fff")
      + `<text x="${NX14}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS14}" fill="${P.ink}">${esc(a.trim())}</text>`;
    if (b) { const bx = NX14 + wa; s += `<text x="${n2(bx)}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS14}" fill="${st > .5 ? "#8E86A8" : P.ink}">${esc(b)}</text>`
        + `<text x="${n2(bx + wb)}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS14}" fill="${P.ink}">${esc(c.trim())}</text>`;
      if (st > .02) s += `<path d="M${n2(bx - 6)} ${y - 14} H${n2(bx - 6 + (wb + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
      if (fx > .02) { const fsz = NTS14, wf = tw("less light", fsz, 700, fam), cx = bx + wb / 2, u = fx * (wf + 40);
        s += `<defs><clipPath id="nfx14"><rect x="${n2(cx - wf / 2 - 20)}" y="${y - 150}" width="${n2(u)}" height="110"/></clipPath></defs>`
          + `<g clip-path="url(#nfx14)"><text x="${n2(cx)}" y="${y - 72}" text-anchor="middle" font-family="${fam}" font-weight="700" font-size="${fsz}" fill="#1F8A4C">less light</text>`
          + `<path d="M${n2(cx - 16)} ${y - 40} L${n2(cx)} ${y - 58} L${n2(cx + 16)} ${y - 40}" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; } }
    // the small drawings: the Moon lit by a sunbeam from the side · a swatch of the bag's dull cloth
    if (i === 0) s += `<path d="M430 ${y - 40} L520 ${y - 22} L520 ${y - 2} L430 ${y + 6}Z" fill="#FFE27A" opacity=".8"/>` + TF(410, y - 18, .26, sunP(t, 60)) + TF(560, y - 12, .5, moonP(70, { glow: 0 }));
    else s += `<g transform="translate(560 ${y - 14})"><rect x="-70" y="-50" width="140" height="100" rx="10" fill="#2F4470" stroke="${P.ink}" stroke-width="5"/>${[-46, -16, 14, 44].map((x) => `<path d="M${x} -46 V46" stroke="#273A60" stroke-width="3"/>`).join("")}</g>`; });
  return `<ellipse cx="0" cy="2" rx="470" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-280 -740 L-440 0 M280 -740 L440 0 M0 -760 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-470" y="-196" width="940" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-710" y="-820" width="1420" height="630" rx="18" fill="#FFFDF6"/></g><rect x="-710" y="-820" width="1420" height="100" rx="18" fill="#FFE1D6"/><circle cx="-650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-650, -746, "MY NOTES", 58, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ---------------------------------------------------------------- the card pictures ---------------------------------------------------------------- */
// 1 EYES SHINE OUT (an eye with a torch-like glow going out of it towards the book: the WRONG idea, no arrowheads) · 2 LIGHT BOUNCES INTO
// EYES (a lamp, the book, an eye; the red ray lamp -> book -> eye) · 3 THE BOOK GLOWS (the book with a glow round it: the WRONG idea); each
// on a dark desk-blue square (the card's picture box: x -220..220, y -180..140)
function cardPic14(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="#1F2A5E"/>`;
  if (n === 1) s += `<path d="M-60 -20 L170 -110 L170 90Z" fill="#FFF3B0" opacity=".45"/>` + [-.32, 0, .32].map((a) => `<path d="M${n2(-30 + Math.cos(a) * 30)} ${n2(-20 + Math.sin(a) * 60)} l${n2(Math.cos(a) * 50)} ${n2(Math.sin(a) * 50)}" stroke="#FFE27A" stroke-width="8" stroke-linecap="round"/>`).join("")
    + TF(-130, -20, .62, `<g transform="scale(-1 1)">${eyeP(t, { look: -26, ph: 1 })}</g>`) + TF(150, 80, .5, bookP(t));
  else if (n === 2) s += TF(-150, 90, .36, lampP(t, { on: 1 })) + TF(40, 110, .42, bookP(t)) + TF(165, -100, .42, eyeP(t, { ph: 2 }))
    + rayP([[-140, -20], [20, 20], [130, -90]], 1, { w: 8, hk: .8 });
  else s += TF(0, 120, .72, bookP(t, { glow: .9 }));
  return s; }

/* ---------------------------------------------------------------- the hook: the study corner in the dark ---------------------------------------------------------------- */
// a pitch-dark study corner: only the faint outline of a desk; o.on 0..1: the desk lamp has come on (warm light round it, the desk top lit,
// the storybook bright on the desk). Screen units.
function studyCorner(t, o = {}) { const on = clamp(o.on || 0);
  let s = `<rect width="1920" height="1080" fill="#05040C"/>`;
  s += `<g opacity="${n2(1 - on)}"><path d="M260 720 H1660 M300 720 V1080 M1620 720 V1080" stroke="#2A2548" stroke-width="6" fill="none"/></g>`;
  if (on > .01) s += `<g opacity="${n2(on)}"><rect width="1920" height="1080" fill="#2B2134"/><ellipse cx="760" cy="560" rx="1100" ry="700" fill="url(#e14Room)"/>`
    + `<rect x="0" y="0" width="1920" height="620" fill="#4A3A4E" opacity=".35"/><path d="M0 620 H1920" stroke="#3A2E40" stroke-width="5"/>`
    + `<rect x="220" y="720" width="1480" height="56" rx="10" fill="#C9955A" stroke="${P.ink}" stroke-width="7"/><path d="M270 776 V1080 M1650 776 V1080" stroke="#8A5A36" stroke-width="36"/>`
    + TF(620, 724, 1.05, lampP(t, { on: 1 })) + TF(1080, 724, 1.0, bookP(t)) + `</g>`;
  return s; }
