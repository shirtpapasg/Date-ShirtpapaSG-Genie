// p5e16art.js: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen | What Is Most of the Air You Breathe? | P5 EP16"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e15art.js; it reuses EP18's thermometer (thermoE18). Every
// prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). Every name ends in 516 (EP5's lesson: a new name
// can clash with an older art file).
//   BG.hill516        a park hilltop by day (world -192..2112 x -108..1188): the sky, far hills and the city low on the horizon, the
//                     grassy top with a wooden lookout rail and a picnic table (HILL516.gy the ground line, HILL516.tx/ty the table top)
//   jar516            a clear glass jar of air (origin the middle of its base; w its width): empty-looking (glints only; air is never
//                     drawn), o.lid 0..1 (the metal lid screwed down), o.label 0..1 (the payoff's label pressed on: AIR · MOSTLY
//                     NITROGEN · ABOUT 21 IN 100 OXYGEN), o.q (a "?" tag)
//   heldJar516        Basil holds the jar between the paws of his SITTING (talking) painting (P4 EP20's held prop, o.held in lib.js)
//   resp516           the respiratory system in a simple, neutral front-view body outline (head, neck, chest; origin the bottom middle of
//                     the chest, about 900 tall): the NOSE (with two nostrils), the airway inside the head, the WINDPIPE (cartilage rings),
//                     the two pink LUNGS; o.lit {nose, wind, lungs} glows a part; o.dim fades the parts not lit; o.air 0..1 moves white
//                     path arrows nose -> windpipe -> lungs (o.out: the other way, breathing out). No mouth is drawn (it belongs to the
//                     digestive system); no heart; no bronchi, alveoli or other names. RESP516 holds the label points.
//   head516           the outline's head in profile (the ride's way out): the nose, the airway back and down the throat, the windpipe
//   rideNose516 / rideWind516 / rideLung516 / rideVessel516 / rideSky516: the ride's grounds (screen units): inside a nostril (nose hairs,
//                     grey dust specks caught on them); down the ringed windpipe (o.up: back up); the soft spongy lung; one tiny blood
//                     vessel (always red) beside an air space, an OXYGEN stream going into the blood and a CARBON DIOXIDE stream coming out; the sky
//                     outside the nose (the giant nose's top as the ledge the riders stand on)
//   noseCut516        a face in profile (forehead, eye, nose; no mouth), the inside of the nose cut away (the side by side): the
//                     passage from the nostril back into the head, the hairs just inside it, dust caught on them
//   dust516           a grey dust speck (real dust: never a germ face)
//   grid516           the 100-square grid (bench 4.1): 78 NITROGEN, 21 OXYGEN, 1 OTHER GASES, filling in order (o.n, o.o, o.r 0..1)
//   cardPic516        the three card pictures (1 NITROGEN, 2 OXYGEN, 3 CARBON DIOXIDE) and 0 the lock-in ring's picture
//   easelP516         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "The mouth is part of the respiratory
//                     system." (o.strike: red through "respiratory"; o.fix: the green rewrite "The mouth is part of the digestive system.")
// THE SCIENCE IN THE PICTURES (P5 vocabulary): air is a mixture of gases, mostly nitrogen (about 78 in 100), then oxygen (about 21), the rest
// other gases such as carbon dioxide and water vapour; gases are never drawn as if seen (the jar looks empty; water vapour is never drawn);
// the respiratory system is the nose, the windpipe and the lungs; air enters through the nose (which filters, warms and moistens it),
// passes through the windpipe and into the lungs; in the lungs oxygen enters the blood and carbon dioxide is removed. Blood always red.
// Never alveoli, bronchi, trachea, capillary, artery or vein; never particles or molecules.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e516Sky", [[0, "#6FC3F2"], [.6, "#BDE6FB"], [1, "#E9F7FF"]]) + lg("e516Hill", [[0, "#8ED36A"], [1, "#5FAE43"]]) + lg("e516FarHill", [[0, "#9CC8A8"], [1, "#7EAE8C"]])
  + lg("e516Glass", [[0, "#FFFFFF", .55], [.5, "#E6F6FF", .18], [1, "#FFFFFF", .5]], 1, 0) + lg("e516Lid", [[0, "#D8DEE6"], [.5, "#9AA6B4"], [1, "#C4CCD6"]], 1, 0)
  + rg("e516Lung", [[0, "#FFC9D3"], [.6, "#F48CA2"], [1, "#D9637E"]], .42, .35, .75) + lg("e516Skin", [[0, "#F6D2AE"], [1, "#E2AE80"]])
  + lg("e516Pipe", [[0, "#F7B9BC"], [.5, "#FCE0E0"], [1, "#F0A2A8"]], 1, 0) + rg("e516Cave", [[0, "#FFD6D2"], [.7, "#F09A9A"], [1, "#C76470"]], .3, .5, .9)
  + rg("e516Tunnel", [[0, "#5A1A2A"], [.35, "#B8485A"], [1, "#F4AAB0"]], .5, .5, .7) + rg("e516Space", [[0, "#FFFFFF"], [.8, "#FFF1F1"], [1, "#FFD9DE"]], .45, .4, .6)
  + lg("e516Blood", [[0, "#D7263D"], [.5, "#B5162E"], [1, "#8E1428"]]) + rg("e516GlowP", [[0, "#FFF6B0", .95], [1, "#FFF6B0", 0]]))(window.XDEFSE4C);
const INK516 = "#2B2147", FAM516 = "Atkinson Hyperlegible";
const GAS516 = { n: "#3A86FF", o: "#06A77D", r: "#EF476F", c: "#8E7CC3" };   // the grid / card colours: nitrogen, oxygen, the rest; carbon dioxide stream
let _i516 = 0; const id516 = (p) => p + "516_" + (++_i516);
const pl516 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
const glowAt516 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e516GlowP)" opacity="${n2(a)}"/>` : "";

/* ================================================================ the hilltop ================================================================ */
const HILL516 = { gy: 880, tx: 1240, ty: 760 };
BG.hill516 = () => { let s = `<rect x="-200" y="-120" width="2330" height="1330" fill="url(#e516Sky)"/>`;
  // soft clouds, far hills, the city low on the horizon (plain blocks, no names)
  for (const [x0, y, k] of [[180, 120, 1], [760, 70, .8], [1500, 150, 1.1], [1980, 60, .7]]) { const x = n2(((x0 + 200 + (window._T || 0) * 5 * k) % 2400) - 200); s += `<g transform="translate(${x} ${y}) scale(${k})" opacity=".9"><ellipse cx="0" cy="0" rx="120" ry="40" fill="#fff"/><ellipse cx="-70" cy="10" rx="70" ry="32" fill="#fff"/><ellipse cx="80" cy="12" rx="80" ry="30" fill="#fff"/><ellipse cx="10" cy="-26" rx="70" ry="38" fill="#fff"/></g>`; }
  for (let i = 0; i < 26; i++) { const x = -180 + i * 92, h = 40 + 70 * hash(i, 41); s += `<rect x="${x}" y="${n2(560 - h)}" width="${n2(60 + 30 * hash(i, 42))}" height="${n2(h + 40)}" fill="#A9C4D8"/>`; }
  s += `<path d="M-200 600 Q200 470 600 560 Q1000 640 1400 520 Q1800 430 2120 560 V700 H-200Z" fill="url(#e516FarHill)"/>`;
  s += `<path d="M-200 700 Q300 610 800 680 Q1300 740 1700 640 Q1950 600 2120 640 V1200 H-200Z" fill="#7DBE5A"/>`;
  // the grassy top (the ground line HILL516.gy), trees at the sides
  s += `<path d="M-200 ${HILL516.gy - 40} Q600 ${HILL516.gy - 90} 1100 ${HILL516.gy - 60} Q1700 ${HILL516.gy - 30} 2120 ${HILL516.gy - 70} V1200 H-200Z" fill="url(#e516Hill)"/>`;
  for (const [x, k] of [[-60, 1.2], [140, .9], [1960, 1.1], [2080, .8]]) s += `<g transform="translate(${x} ${HILL516.gy - 40}) scale(${k})"><rect x="-16" y="-170" width="32" height="170" fill="#7A4A2A"/><circle cx="0" cy="-220" r="110" fill="#3E9A35"/><circle cx="-70" cy="-170" r="70" fill="#4FAE43"/><circle cx="70" cy="-180" r="80" fill="#4FAE43"/></g>`;
  // the wooden lookout rail along the back of the top
  s += `<path d="M300 ${HILL516.gy - 150} H2000" stroke="#8A5A36" stroke-width="16" stroke-linecap="round"/><path d="M300 ${HILL516.gy - 100} H2000" stroke="#8A5A36" stroke-width="12" stroke-linecap="round"/>`;
  for (let x = 320; x <= 2000; x += 210) s += `<rect x="${x - 10}" y="${HILL516.gy - 170}" width="20" height="120" rx="4" fill="#7A4A2A"/>`;
  // the picnic table (its top at HILL516.ty)
  const X = HILL516.tx, Y = HILL516.ty;
  s += `<path d="M${X - 200} ${Y + 10} L${X - 240} ${HILL516.gy + 40} M${X + 200} ${Y + 10} L${X + 240} ${HILL516.gy + 40}" stroke="#7A4A2A" stroke-width="22" stroke-linecap="round"/><rect x="${X - 290}" y="${Y - 16}" width="580" height="34" rx="8" fill="#A9703C" stroke="#7E4F27" stroke-width="5"/>`;
  // grass tufts and small flowers on the top
  for (let i = 0; i < 40; i++) { const x = -180 + i * 59, y = HILL516.gy + 30 + 260 * hash(i, 43); s += `<path d="M${x} ${n2(y)} l8 -26 l8 26 M${x + 10} ${n2(y)} l10 -20" stroke="#4E9A38" stroke-width="5" fill="none" stroke-linecap="round"/>` + (i % 5 === 0 ? `<circle cx="${x + 26}" cy="${n2(y - 8)}" r="7" fill="#FFF"/><circle cx="${x + 26}" cy="${n2(y - 8)}" r="3" fill="#FFC83A"/>` : ""); }
  return s; };

/* ================================================================ the jar of air ================================================================ */
// origin = the middle of its base; w = its width (the jar about 1.25 w tall); the glass is clear: only its outline, shine and the lid
function jar516(t, w = 200, o = {}) { const h = w * 1.25, r = w * .12, neck = w * .78, lidH = w * .2, lid = clamp(o.lid === undefined ? 1 : o.lid), ly = -(h + lidH * .5) - (1 - eo(lid)) * w * .35, rot = (1 - lid) * 40, id = id516("jl");
  let s = `<ellipse cx="0" cy="4" rx="${n2(w * .55)}" ry="${n2(w * .07)}" fill="${INK516}" opacity=".18"/>`;
  // the glass body (clear), the neck thread rings
  const body = `M${n2(-w / 2)} ${n2(-r)} Q${n2(-w / 2)} 0 ${n2(-w / 2 + r)} 0 H${n2(w / 2 - r)} Q${n2(w / 2)} 0 ${n2(w / 2)} ${n2(-r)} V${n2(-h * .82)} Q${n2(w / 2)} ${n2(-h * .9)} ${n2(neck / 2)} ${n2(-h * .93)} V${n2(-h)} H${n2(-neck / 2)} V${n2(-h * .93)} Q${n2(-w / 2)} ${n2(-h * .9)} ${n2(-w / 2)} ${n2(-h * .82)}Z`;
  s += `<path d="${body}" fill="url(#e516Glass)" stroke="#6FA9C9" stroke-width="${n2(w * .035)}" stroke-linejoin="round"/>`;
  s += `<path d="M${n2(-neck / 2 + 4)} ${n2(-h * .965)} H${n2(neck / 2 - 4)}" stroke="#8FBCD6" stroke-width="${n2(w * .02)}"/>`;
  /* quality pass: o.dots (0..1): the air as a mixture, drawn as gas dots drifting in the jar (most blue nitrogen, some green oxygen, one pink
     "other gas"), clipped to the glass */
  if (false && o.dots > .02) {   /* v2: air is never drawn (the jar looks empty) */ const cid = id516("jd"); let d = "";
    for (let i = 0; i < 28; i++) { const c = i < 21 ? GAS516.n : i < 27 ? GAS516.o : GAS516.r, ph = hash(i, 7) * 6.283, sp = .35 + .3 * hash(i, 9);
      const x = (hash(i, 3) - .5) * w * .78 + w * .06 * Math.sin(t * sp + ph), y = -h * (.08 + .74 * hash(i, 5)) + h * .05 * Math.sin(t * sp * .8 + ph * 1.7);
      d += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(w * .032)}" fill="${c}" stroke="#fff" stroke-width="${n2(w * .008)}"/>`; }
    s += `<clipPath id="${cid}"><path d="${body}"/></clipPath><g clip-path="url(#${cid})" opacity="${n2(clamp(o.dots) * .9)}">${d}</g>`; }
  // the shine: two soft white strokes and a glint that slides slowly
  const g = (t * .15) % 1;
  s += `<path d="M${n2(-w * .33)} ${n2(-h * .15)} V${n2(-h * .72)}" stroke="#fff" stroke-width="${n2(w * .07)}" stroke-linecap="round" opacity=".75"/><path d="M${n2(-w * .2)} ${n2(-h * .2)} V${n2(-h * .4)}" stroke="#fff" stroke-width="${n2(w * .035)}" stroke-linecap="round" opacity=".6"/>`
    + `<path d="M${n2(w * .3)} ${n2(-h * (.2 + .5 * g))} v${n2(-h * .08)}" stroke="#fff" stroke-width="${n2(w * .04)}" stroke-linecap="round" opacity="${n2(.5 * Math.sin(g * Math.PI))}"/>`;
  // the label (the payoff): pressed on, the words on it
  if (o.label > .02) { const k = o.label, lw = w * .86, lh = h * .46, ly0 = -h * .62;
    s += `<g transform="translate(0 ${n2(ly0 + lh / 2)}) scale(${n2(lerp(1.4, 1, eo(clamp(k * 1.6))))}) translate(0 ${n2(-(ly0 + lh / 2))})" opacity="${n2(clamp(k * 3))}"><rect x="${n2(-lw / 2)}" y="${n2(ly0)}" width="${n2(lw)}" height="${n2(lh)}" rx="${n2(w * .04)}" fill="#FFFDF6" stroke="${INK516}" stroke-width="${n2(w * .02)}"/>`
      + T(0, n2(ly0 + lh * .34), "AIR", n2(w * .2), INK516) + T(0, n2(ly0 + lh * .62), "MOSTLY NITROGEN", n2(w * .085), GAS516.n) + T(0, n2(ly0 + lh * .86), "ABOUT 21 IN 100 OXYGEN", n2(w * .068), GAS516.o) + `</g>`; }
  // the lid (screwed down: it turns and drops into place)
  s += `<g transform="translate(0 ${n2(ly)}) rotate(${n2(rot * .3)}) scale(${n2(Math.cos(rot * Math.PI / 180) * .15 + .85)} 1)"><rect x="${n2(-neck / 2 - w * .05)}" y="${n2(-lidH / 2)}" width="${n2(neck + w * .1)}" height="${n2(lidH)}" rx="${n2(w * .04)}" fill="url(#e516Lid)" stroke="#5E6A78" stroke-width="${n2(w * .025)}"/>`
    + [...Array(7)].map((_, i) => `<path d="M${n2(-neck / 2 + i * neck / 6)} ${n2(-lidH * .3)} v${n2(lidH * .6)}" stroke="#7E8A98" stroke-width="${n2(w * .012)}"/>`).join("") + `</g>`;
  if (o.q) s += TF(w * .62, -h * .78, w / 200, `<circle r="40" fill="${P.sun}" stroke="${INK516}" stroke-width="6"/>` + T(0, 17, "?", 52, INK516));
  return s; }
// Basil's SITTING (talking) painting: both paws meet in front of his tummy (sprite px about 440..530, 470..510): the clear jar between them
const JAR_AT516 = [486, 520], JAR_W516 = 150;
function heldJar516(o = {}) { return (name, t) => { if (!/^basil_sit_/.test(name)) return ""; const lid = typeof o.lid === "function" ? o.lid(t) : (o.lid === undefined ? 1 : o.lid);
  const label = typeof o.label === "function" ? o.label(t) : (o.label || 0);
  return `<g transform="translate(${JAR_AT516[0]} ${JAR_AT516[1]}) rotate(-3)${o.unflip ? " scale(-1 1)" : ""}">${jar516(t, JAR_W516, { lid, label })}</g>`; }; }   /* o.unflip: the sprite is drawn flipped, so the jar is mirrored back (its label reads the right way) */

/* ================================================================ the respiratory system (front view) ================================================================ */
// local units: origin = the bottom middle of the chest; the head's middle at (0, -720), r 150; the neck -600..-540; the chest -540..0
const RESP516 = { nose: [0, -700], nostril: [0, -684], wind: [0, -470], windTop: -590, windBot: -360, lungL: [-130, -260], lungR: [130, -260], head: [0, -720], chest: [0, -300] };
const LUNGL516 = "M-46 -380 Q-60 -440 -96 -446 Q-150 -440 -186 -360 Q-222 -270 -214 -170 Q-210 -110 -150 -104 Q-90 -100 -52 -126 Q-38 -200 -46 -380Z";
const LUNGR516 = "M46 -380 Q60 -440 96 -446 Q146 -440 180 -360 Q210 -270 202 -170 Q198 -112 146 -106 Q112 -102 96 -120 Q76 -170 52 -184 Q40 -240 46 -380Z";   /* quality pass: the left lung (viewer's right) a little smaller, with a heart notch */
const LUNGS_TR516 = "M-50 -390 Q-60 -458 -98 -460 Q-160 -456 -200 -364 Q-236 -270 -228 -166 Q-222 -92 -150 -90 Q-90 -88 -40 -118 M50 -390 Q60 -458 98 -460 Q160 -456 200 -364 Q236 -270 228 -166 Q222 -92 150 -90 Q90 -88 40 -118";
const WIND_TR516 = "M-34 -600 V-360 L-80 -326 M34 -600 V-360 L80 -326";
const NOSE_TR516 = "M-18 -770 Q-40 -706 -46 -690 Q-26 -664 0 -670 Q26 -664 46 -690 Q40 -706 18 -770";
function resp516(t, o = {}) { const L = o.lit || {}, dim = o.dim === undefined ? 0 : o.dim, op = (k) => clamp(1 - dim * (1 - (L[k] || 0))), br = 1 + .02 * Math.sin(t * 2 * Math.PI / 3.4);
  let s = "";
  // the outline: head, neck, chest (one merged outline: ink wide, then the skin)
  const sil = (pad, col) => [-1, 1].map((sx) => `<path d="M${sx * 250} -468 Q${sx * 318} -250 ${sx * 304} 60 Q${sx * 298} 260 ${sx * 304} 470" stroke="${col}" stroke-width="${86 + pad * 2}" fill="none" stroke-linecap="round"/>`).join("")   /* v2: the arms, joined at the shoulders */
    + `<path d="M-224 470 Q-238 200 -232 0 Q-252 -300 -238 -460 Q-226 -522 -150 -536 L-62 -546 V-604 L62 -604 V-546 L150 -536 Q226 -522 238 -460 Q252 -300 232 0 Q238 200 224 470Z" fill="${col}" stroke="${col}" stroke-width="${pad * 2}" stroke-linejoin="round"/><circle cx="0" cy="-720" r="${150 + pad}" fill="${col}"/><ellipse cx="-150" cy="-720" rx="${22 + pad}" ry="${36 + pad}" fill="${col}"/><ellipse cx="150" cy="-720" rx="${22 + pad}" ry="${36 + pad}" fill="${col}"/>`;
  s += sil(7, INK516) + sil(0, "url(#e516Skin)");
  s += [-1, 1].map((sx) => `<path d="M${sx * 240} -420 Q${sx * 256} -200 ${sx * 246} 470" stroke="${INK516}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45"/>`).join("");
  // the eyes (a diagram: two plain eyes that blink; no mouth)
  const bl = ((t + .7) % 4.1) < .13 ? 1 : 0;
  s += [-52, 52].map((dx) => bl ? `<path d="M${dx - 13} -760 q13 7 26 0" stroke="${INK516}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<ellipse cx="${dx}" cy="-762" rx="11" ry="15" fill="${INK516}"/>`).join("");
  // quality pass: a closed mouth under the nose (the mouth is there, closed, drawn under the airway: air comes in mainly through the nose)
  s += `<path d="M-40 -622 Q0 -608 40 -622" stroke="${INK516}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  // the airway inside the head (behind the nose, down the throat): a soft pink channel
  const way = `M0 -690 Q-4 -730 0 -742 Q12 -742 14 -720 Q14 -660 8 -604 V-590`;
  s += OP(.85 * Math.max(op("nose"), op("wind")), `<path d="${way}" stroke="#E58A92" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/><path d="M0 -700 Q6 -650 8 -600" stroke="#F6B8BC" stroke-width="20" fill="none" stroke-linecap="round"/>`);
  // the windpipe (cartilage rings) and its two short branches into the lungs (no names)
  let wp = `<path d="M-24 -598 V-360 Q-24 -350 -36 -342 L-84 -310 M24 -598 V-360 Q24 -350 36 -342 L84 -310" stroke="#C26A74" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="-24" y="-598" width="48" height="240" fill="url(#e516Pipe)"/><path d="M-30 -352 L-84 -314 M30 -352 L84 -314" stroke="url(#e516Pipe)" stroke-width="30" stroke-linecap="round"/>`;
  for (let y = -588; y < -366; y += 19) wp += `<path d="M-24 ${y} Q0 ${y + 8} 24 ${y}" stroke="#FFF3EE" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  // the lungs (two, pink, spongy; they breathe gently)
  let lu = `<g transform="translate(0 -280) scale(${n2(br)}) translate(0 280)">` + [LUNGL516, LUNGR516].map((d) => `<path d="${d}" fill="url(#e516Lung)" stroke="#B5455F" stroke-width="6" stroke-linejoin="round"/>`).join("")
    + [[-120, -380], [-160, -300], [-100, -250], [-170, -200], [-110, -160], [120, -380], [160, -300], [110, -240], [170, -200], [130, -150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FFD9E1" opacity=".8"/>`).join("") + `</g>`;
  // the nose (on the face, in front of the airway): a soft rounded nose, two nostrils
  const nose = `<path d="M-16 -772 Q-34 -712 -42 -694 Q-26 -670 0 -676 Q26 -670 42 -694 Q34 -712 16 -772" fill="#FBE3C8" stroke="${INK516}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-15" cy="-688" rx="9" ry="6" fill="${INK516}"/><ellipse cx="15" cy="-688" rx="9" ry="6" fill="${INK516}"/>`;
  // glows behind the lit parts
  s += glowAt516(0, -700, 120, .9 * (L.nose || 0)) + glowAt516(0, -470, 170, .8 * (L.wind || 0)) + glowAt516(-130, -270, 200, .7 * (L.lungs || 0)) + glowAt516(130, -270, 200, .7 * (L.lungs || 0));
  s += OP(op("lungs"), lu) + OP(op("wind"), wp) + OP(op("nose"), nose);
  // the path of the air: white chevrons moving nose -> windpipe -> lungs (o.out: lungs -> nose)
  if (o.air) { const P0 = [[0, -684], [4, -640], [8, -600], [0, -560], [0, -380], [-90, -310], [-130, -250]], P1 = P0.slice(0, 5).concat([[90, -310], [130, -250]]);
    for (const PP of [P0, P1]) for (let i = 0; i < 4; i++) { let u = ((i / 4 + t * .32) % 1); if (o.out) u = 1 - u; if (u > o.air) continue; const [x, y] = along515(PP, u), [x2, y2] = along515(PP, Math.min(1, u + .02)), a = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI + (o.out ? 180 : 0);
      s += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"><path d="M-12 -14 L6 0 L-12 14" stroke="${INK516}" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-12 -14 L6 0 L-12 14" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; } }
  return s; }
// the head in profile (facing right; origin the bottom of the neck): the nose, the airway (back and down the throat), the windpipe down the neck
function head516(t, o = {}) { let s = "";
  const sil = (pad, col) => `<path d="M-120 0 V-170 Q-210 -220 -220 -360 Q-226 -520 -80 -560 Q60 -590 140 -500 Q170 -460 172 -420 L230 -360 Q240 -344 222 -338 L176 -330 Q180 -300 170 -280 Q150 -250 110 -250 Q100 -200 90 -170 V0Z" fill="${col}" stroke="${col}" stroke-width="${pad * 2}" stroke-linejoin="round"/>`;
  s += sil(7, INK516) + sil(0, "url(#e516Skin)");
  s += (((t + 1.3) % 3.7) < .13 ? `<path d="M76 -430 q14 7 28 0" stroke="${INK516}" stroke-width="6" fill="none" stroke-linecap="round"/>` : `<ellipse cx="90" cy="-430" rx="12" ry="16" fill="${INK516}"/>`) + `<ellipse cx="-60" cy="-360" rx="30" ry="44" fill="#EBBE95" stroke="${INK516}" stroke-width="5"/>`;
  // the airway: in at the nostril, back above the roof of the mouth (no mouth drawn), down the throat into the windpipe
  const way = "M196 -340 Q150 -350 80 -360 Q10 -366 -30 -330 Q-50 -290 -40 -230 V0";
  s += `<path d="${way}" stroke="#E58A92" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${way}" stroke="#F8C9CC" stroke-width="20" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  for (let y = -200; y < 0; y += 22) s += `<path d="M-56 ${y} Q-40 ${y + 7} -24 ${y}" stroke="#FFF3EE" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="214" cy="-342" rx="10" ry="7" fill="${INK516}"/>`;
  s += `<path d="M176 -300 Q158 -294 136 -302" stroke="${INK516}" stroke-width="7" fill="none" stroke-linecap="round"/>`;   /* quality pass: closed lips */
  if (o.lit) s += `<g opacity="${n2(.5 + .3 * Math.sin(t * 5))}"><path d="${way}" stroke="${P.sun}" stroke-width="12" fill="none" stroke-linecap="round" stroke-dasharray="4 26" stroke-dashoffset="${n2((o.out ? 1 : -1) * t * 90)}"/></g>`;
  return s; }
const WAY516 = [[-40, 0], [-40, -230], [-30, -330], [10, -366], [80, -360], [150, -350], [208, -340], [300, -330]];   // the way out (bottom -> the nostril -> outside)

/* ================================================================ the ride ================================================================ */
const dust516 = (x, y, r = 10, ph = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(ph * 57)})"><path d="M${n2(-r)} ${n2(-r * .2)} Q${n2(-r * .6)} ${n2(-r)} ${n2(r * .1)} ${n2(-r * .8)} Q${n2(r)} ${n2(-r * .6)} ${n2(r * .9)} ${n2(r * .2)} Q${n2(r * .5)} ${n2(r)} ${n2(-r * .3)} ${n2(r * .8)} Q${n2(-r)} ${n2(r * .5)} ${n2(-r)} ${n2(-r * .2)}Z" fill="#8C8C94" stroke="#5E5E68" stroke-width="${n2(r * .18)}"/><circle cx="${n2(-r * .25)}" cy="${n2(-r * .25)}" r="${n2(r * .22)}" fill="#B8B8C0"/></g>`;
const hair516 = (x, y, len, ang, sw, t, ph = 0) => { const a = ang * Math.PI / 180, wv = 10 * Math.sin(t * 1.6 + ph), x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, mx = (x + x2) / 2 + wv + Math.sin(a) * 20, my = (y + y2) / 2 - Math.cos(a) * 20;
  return { d: `M${n2(x)} ${n2(y)} Q${n2(mx)} ${n2(my)} ${n2(x2 + wv * 1.4)} ${n2(y2)}`, tip: [x2 + wv * 1.4, y2], mid: [mx, my], sw }; };
// mucus: the sticky lining of the nose: pale, glossy, see-through blobs along the roof and the floor, slow drips that stretch and wobble,
// grey dust stuck in it (never a face, never green slime)
function mucus516(t, seed = 0) { let s = "";
  for (let i = 0; i < 11; i++) { const top = i % 2 === 0, x = 90 + i * 172 + 40 * hash(i, 90 + seed), y = top ? 196 + 26 * hash(i, 91) : 872 - 14 * hash(i, 92), rx = 96 + 44 * hash(i, 93), ry = 26 + 10 * hash(i, 94), wob = Math.sin(t * 1.1 + i * 1.9);
    const dl = (40 + 50 * hash(i, 95)) * (1 + .22 * wob), dir = top ? 1 : -1;
    s += `<g opacity=".86"><ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(rx * (1 + .03 * wob))}" ry="${n2(ry)}" fill="#F7F9EA" stroke="#D6E0B4" stroke-width="5"/>`
      + (top ? `<path d="M${n2(x - 16)} ${n2(y + ry * .6)} Q${n2(x - 18)} ${n2(y + dl)} ${n2(x)} ${n2(y + dl + 16)} Q${n2(x + 18)} ${n2(y + dl)} ${n2(x + 16)} ${n2(y + ry * .6)}Z" fill="#F7F9EA" stroke="#D6E0B4" stroke-width="5" stroke-linejoin="round"/>` : "")
      + `<path d="M${n2(x - rx * .55)} ${n2(y - ry * .3 * dir)} q${n2(rx * .3)} ${n2(-8 * dir)} ${n2(rx * .6)} 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity="${n2(.6 + .35 * Math.sin(t * 2.3 + i))}"/></g>`
      + dust516(x + rx * .35, y + (top ? 4 : -4), 10 + 4 * hash(i, 96), i + 5) + (i % 3 === 0 ? dust516(x - rx * .4, y + (top ? 8 : -6), 8, i + 9) : ""); }
  return s; }
// inside a nostril: a warm pink cave, nose hairs from the roof and the floor, grey dust caught on them, the air rushing in (o.streak)
function rideNose516(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e516Cave)"/><path d="M0 0 H1920 V170 Q1500 250 960 210 Q400 170 0 250Z" fill="#C76470" opacity=".55"/><path d="M0 1080 H1920 V860 Q1400 800 960 830 Q400 860 0 820Z" fill="#B85A68"/>`;
  s += `<ellipse cx="-40" cy="560" rx="260" ry="420" fill="#FFF6E8" opacity=".55"/>`;   // the way in (daylight)
  const H = [];
  for (let i = 0; i < 16; i++) { const x = 60 + i * 120 + 30 * hash(i, 51); H.push(hair516(x, 200 + 30 * hash(i, 52), 230 + 140 * hash(i, 53), 80 + 30 * (hash(i, 54) - .5), 12, t, i)); }
  for (let i = 0; i < 14; i++) { const x = 40 + i * 140 + 40 * hash(i, 55); if (o.clear && x > 380 && x < 1600) continue; H.push(hair516(x, 850, 150 + 90 * hash(i, 56), -80 + 30 * (hash(i, 57) - .5), 12, t, i + 9)); }
  s += H.map((h) => `<path d="${h.d}" stroke="#4A2E24" stroke-width="${h.sw}" fill="none" stroke-linecap="round"/>`).join("");
  // dust caught on the hairs (on their middles and tips) and a few specks still drifting in from the left (the air streams right)
  s += H.filter((_, i) => i % 2 === 0).map((h, i) => dust516(h.mid[0], h.mid[1], 12 + 6 * hash(i, 58), i)).join("") + H.filter((_, i) => i % 3 === 1).map((h, i) => dust516(h.tip[0], h.tip[1], 10, i + 3)).join("");
  if (o.mucus !== false) s += mucus516(t, 0);
  for (let i = 0; i < 6; i++) { const u = (t * .25 + i / 6) % 1; s += dust516(-40 + u * 900, 420 + 160 * Math.sin(i * 2.1) + 40 * Math.sin(u * 7), 9, i); }
  if (o.streak !== false) for (let i = 0; i < 9; i++) { const u = (t * .9 + i / 9) % 1, y = 300 + i * 60; s += `<path d="M${n2(-200 + u * 2300)} ${y} h180" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="${n2(.5 * Math.sin(u * Math.PI))}"/>`; }
  return s; }
// down (or up) the windpipe: a pink tunnel, the cartilage rings rushing past; o.up: the rings go away (breathing out); o.fork: the end splits in two
function rideWind516(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e516Tunnel)"/>`; const v = o.up ? -1 : 1, cx = 960, cy = 520;
  for (let i = 0; i < 9; i++) { const u = (((i / 9) + v * t * .32) % 1 + 1) % 1, k = Math.pow(u, 2.2), rx = 60 + 1300 * k, ry = 40 + 900 * k;
    s += `<ellipse cx="${cx}" cy="${n2(cy + 40 * k)}" rx="${n2(rx)}" ry="${n2(ry)}" fill="none" stroke="#FFF1EC" stroke-width="${n2(6 + 60 * k)}" opacity="${n2(.25 + .6 * u)}"/>`; }
  if (o.fork) s += `<ellipse cx="${cx - 46}" cy="${cy}" rx="34" ry="28" fill="#3A0E1A"/><ellipse cx="${cx + 46}" cy="${cy}" rx="34" ry="28" fill="#3A0E1A"/>`;
  else s += `<ellipse cx="${cx}" cy="${cy}" rx="50" ry="36" fill="${o.up ? "#FFF6E0" : "#3A0E1A"}"/>`;
  return s; }
// the soft spongy lung: pink, round air spaces like bunches of grapes, thin red blood vessels on the walls; a big soft blob floor
function rideLung516(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#F29AAE"/>`;
  for (let i = 0; i < 40; i++) { const x = (i % 10) * 210 + 60 * hash(i, 61) - 40, y = Math.floor(i / 10) * 250 + 40 + 60 * hash(i, 62), r = 90 + 50 * hash(i, 63), br = 1 + .03 * Math.sin(t * 1.8 + i);
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * br)}" fill="url(#e516Space)" stroke="#E0708A" stroke-width="8"/>`; }
  for (let i = 0; i < 6; i++) s += `<path d="M${-50 + i * 340} ${n2(80 + 120 * hash(i, 64))} q120 ${n2(200 * (hash(i, 65) - .3))} 260 ${n2(160 + 120 * hash(i, 66))} t300 120" stroke="#C81E35" stroke-width="7" fill="none" opacity=".75"/>`;
  const sq = o.squish ? o.squish(t) : 0;
  s += `<path d="M-40 1100 V${n2(860 + 16 * sq)} Q300 ${n2(780 + 30 * sq)} 960 ${n2(800 + 40 * sq)} Q1600 ${n2(780 + 30 * sq)} 1960 ${n2(860 + 16 * sq)} V1100Z" fill="#F4A6B8" stroke="#D9637E" stroke-width="10"/>`
    + [...Array(7)].map((_, i) => `<circle cx="${180 + i * 260}" cy="${n2(930 + 30 * hash(i, 67) + 10 * sq)}" r="${n2(40 + 20 * hash(i, 68))}" fill="#FFE3EA" stroke="#E0708A" stroke-width="5" opacity=".9"/>`).join("");
  return s; }
// one tiny blood vessel beside an air space: an OXYGEN stream goes from the air into the blood; a CARBON DIOXIDE stream comes out of the blood into the
// air; the blood (red) flows along the vessel. o.ox / o.co 0..1 bring each set in.
const VES516 = { y: 760, h: 170, sx: 760, sy: 420, sr: 360 };
function rideVessel516(t, o = {}) { const V = VES516; let s = `<rect width="1920" height="1080" fill="#5A1E3A"/><g opacity=".25">${[...Array(7)].map((_, i) => `<circle cx="${n2(1400 + 260 * Math.cos(i))}" cy="${n2(200 + 80 * i)}" r="${n2(70 + 40 * hash(i, 71))}" fill="#F29AAE"/>`).join("")}</g>`;
  // the air space (a clear round space with a thin pink wall)
  s += `<circle cx="${V.sx}" cy="${V.sy}" r="${V.sr}" fill="url(#e516Space)" stroke="#E0708A" stroke-width="16"/>`;
  // the blood vessel along the bottom, touching the wall (always red), blood cells flowing to the right
  s += `<rect x="-20" y="${V.y}" width="1960" height="${V.h}" rx="${V.h / 2}" fill="url(#e516Blood)" stroke="#6E0A1C" stroke-width="10"/>`;
  for (let i = 0; i < 12; i++) { const x = ((i / 12 + t * .08) % 1) * 2100 - 90, y = V.y + V.h * (.3 + .4 * hash(i, 72)); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="34" ry="22" fill="#E8364E" stroke="#8E1428" stroke-width="5"/><ellipse cx="${n2(x)}" cy="${n2(y)}" rx="14" ry="8" fill="#B81C34"/>`; }
  s += `<path d="M${1500} ${V.y + V.h / 2} h220 M1690 ${V.y + V.h / 2 - 22} l30 22 l-30 22" stroke="#FFD0D6" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>`;
  // no dots (never particles): oxygen as a soft green stream with a flowing arrow from the air space down into the blood; carbon dioxide
  // as a soft purple stream with a flowing arrow up out of the blood into the air space
  const ox = clamp(o.ox || 0), co = clamp(o.co || 0), dash = n2(-(t * 90) % 80), dashU = n2((t * 90) % 80);
  const stream = (d, col, a, off, tip) => a > .02 ? OP(a, `<path d="${d}" stroke="${col}" stroke-width="64" fill="none" stroke-linecap="round" opacity=".28"/>`
    + `<path d="${d}" stroke="${col}" stroke-width="18" fill="none" stroke-linecap="round" stroke-dasharray="44 36" stroke-dashoffset="${off}"/>`
    + `<path d="${tip}" fill="${col}" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>`) : "";
  s += stream(`M${V.sx - 200} ${V.sy - 40} Q${V.sx - 160} ${V.sy + 200} ${V.sx - 110} ${V.y - 10}`, GAS516.o, ox, dash, `M${V.sx - 150} ${V.y - 40} L${V.sx - 104} ${V.y + 26} L${V.sx - 66} ${V.y - 46}Z`);
  s += stream(`M${V.sx + 140} ${V.y + 40} Q${V.sx + 170} ${V.sy + 200} ${V.sx + 210} ${V.sy - 10}`, GAS516.c, co, dashU, `M${V.sx + 168} ${V.sy + 24} L${V.sx + 214} ${V.sy - 44} L${V.sx + 250} ${V.sy + 30}Z`);
  return s; }
// outside the nose: the sky; the top of the giant nose as the ledge the riders stand on (y about 900); breath swirls blowing out under it
function rideSky516(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e516Sky)"/>`;
  for (const [x, y, k] of [[300, 180, 1], [1400, 120, .8]]) s += `<g transform="translate(${x} ${y}) scale(${k})"><ellipse rx="150" ry="50" fill="#fff"/><ellipse cx="-90" cy="10" rx="80" ry="36" fill="#fff"/><ellipse cx="90" cy="14" rx="90" ry="34" fill="#fff"/></g>`;
  for (let i = 0; i < 5; i++) { const u = (t * .5 + i / 5) % 1; s += `<path d="M${n2(1500 + u * 600)} ${n2(1000 - 40 * i)} q60 -40 120 0 t120 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity="${n2(.7 * Math.sin(u * Math.PI))}"/>`; }
  s += `<path d="M-60 1100 V900 Q400 880 1100 890 Q1500 896 1640 930 Q1760 970 1760 1040 V1100Z" fill="url(#e516Skin)" stroke="${INK516}" stroke-width="12" stroke-linejoin="round"/><path d="M1500 1010 Q1600 990 1690 1030" stroke="${INK516}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  return s; }

/* ================================================================ the side by side ================================================================ */
// a nose cut away in profile (facing right; origin the nostril's middle): the nostril open to the right, the hairs inside, dust caught on them
function noseCut516(t, o = {}) {
  // the face in profile (facing right): forehead, the bridge, the nose out to its tip, under the tip to the nostril, the upper lip; cut off
  // flat below the nose (no mouth: the mouth belongs to the digestive system)
  let s = `<path d="M-640 -620 Q-420 -640 -300 -560 Q-200 -470 -150 -380 Q-60 -220 70 -70 Q130 -10 110 30 Q80 60 30 52 Q-10 48 -40 60 Q-60 110 -60 170 H-640Z" fill="url(#e516Skin)" stroke="${INK516}" stroke-width="10" stroke-linejoin="round"/>`;
  s += `<path d="M-56 122 Q-104 132 -150 120" stroke="${INK516}" stroke-width="10" fill="none" stroke-linecap="round"/>`;   /* quality pass: closed lips */
  s += `<ellipse cx="-330" cy="-420" rx="22" ry="30" fill="${INK516}"/><path d="M-390 -490 Q-330 -520 -270 -488" stroke="${INK516}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  // the cut-away: the pink passage inside the nose, from the nostril (at the origin, open downwards and out) back into the head
  const pass = "M60 40 Q20 -20 -80 -60 Q-240 -120 -420 -150 Q-560 -170 -640 -160 V-40 Q-520 -40 -380 -20 Q-200 10 -60 46 Q0 60 60 40Z";
  s += `<path d="${pass}" fill="#F6B8BC" stroke="#C26A74" stroke-width="7" stroke-linejoin="round"/>`;
  s += `<path d="M-620 -100 Q-400 -90 -200 -40" stroke="#FCE0E0" stroke-width="14" fill="none" stroke-linecap="round" opacity=".7"/>`;
  s += `<path d="M-40 -42 Q-240 -112 -420 -142 Q-540 -160 -630 -152" stroke="#F7F9EA" stroke-width="12" fill="none" stroke-linecap="round" opacity="${n2(.8 + .15 * Math.sin(t * 2))}"/><path d="M-70 40 Q-220 4 -380 -24 Q-520 -42 -630 -44" stroke="#F7F9EA" stroke-width="12" fill="none" stroke-linecap="round" opacity="${n2(.8 + .15 * Math.sin(t * 2 + 1))}"/>`;   /* v2: the mucus lining */
  if (o.caught) s += OP(o.caught, dust516(-330, -128, 8, 3) + dust516(-470, -34, 8, 5) + dust516(-200, -4, 7, 7));
  // the hairs just inside the nostril (from the floor and the roof of the passage), dust caught on them
  for (let i = 0; i < 8; i++) { const u = i / 7, x = lerp(30, -300, u), yr = lerp(-10, -118, u), yf = lerp(48, 2, u);
    const h = hair516(x, yr + 8, 34 + 10 * hash(i, 81), 70 + 18 * hash(i, 82), 7, t, i), g = hair516(x - 18, yf - 6, 30 + 10 * hash(i, 83), -74 - 16 * hash(i, 84), 7, t, i + 4);
    s += `<path d="${h.d}" stroke="#4A2E24" stroke-width="7" fill="none" stroke-linecap="round"/><path d="${g.d}" stroke="#4A2E24" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if (o.caught && i % 2 === 0) s += OP(o.caught, dust516(h.tip[0], h.tip[1], 9, i) + dust516(g.tip[0], g.tip[1], 8, i + 2)); }
  return s; }
/* ================================================================ the 100-square grid ================================================================ */
// origin = the grid's top-left; c the cell size; 10 x 10; filled in reading order: 78 nitrogen, then 21 oxygen, then 1 other gases
function grid516(t, c = 52, o = {}) { const g = c * .14, nN = Math.round(78 * clamp(o.n || 0)), nO = Math.round(21 * clamp(o.o || 0)), nR = Math.round(clamp(o.r || 0)); let s = `<rect x="-14" y="-14" width="${10 * c + 28}" height="${10 * c + 28}" rx="16" fill="#FFFDF6" stroke="${INK516}" stroke-width="6"/>`;
  for (let i = 0; i < 100; i++) { const x = (i % 10) * c, y = Math.floor(i / 10) * c, col = i < nN ? GAS516.n : i >= 78 && i < 78 + nO ? GAS516.o : i === 99 && nR ? GAS516.r : "#EEE9DD";
    s += `<rect x="${n2(x + g / 2)}" y="${n2(y + g / 2)}" width="${n2(c - g)}" height="${n2(c - g)}" rx="${n2(c * .14)}" fill="${col}"/>`; }
  return s; }

/* ================================================================ the cards ================================================================ */
// the card pictures: the clear jar of air on a tinted ground with a tag in the card's colour (1 nitrogen, 2 oxygen, 3 carbon dioxide); 0:
// the lock-in ring's picture (the jar with a "?")
function cardPic516(t, n) { const bgc = ["#E6F1FB", "#E6EEFF", "#E2F6EE", "#F3ECFA"][n], col = [P.sun, GAS516.n, GAS516.o, GAS516.c][n];
  let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/><ellipse cx="0" cy="150" rx="250" ry="40" fill="#C9DCC0"/>` + TF(0, 170, 1, jar516(t, 250, {}));
  if (n === 0) s += TF(150, -150, 1.2, `<circle r="48" fill="${P.sun}" stroke="${INK516}" stroke-width="7"/>` + T(0, 20, "?", 62, INK516));
  else s += `<path d="M0 -158 Q40 -150 70 -110" stroke="${INK516}" stroke-width="6" fill="none"/>` + TF(110, -80, 1, `<g transform="rotate(14)"><rect x="-56" y="-40" width="112" height="80" rx="16" fill="${col}" stroke="${INK516}" stroke-width="6"/><circle cx="-36" cy="0" r="9" fill="#fff" stroke="${INK516}" stroke-width="4"/>${T(12, 18, "?", 50, "#fff")}</g>`);
  return s; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
const NTS516 = 46, NX516 = -650;
function easelP516(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK516, z = NTS516) => `<text x="${n2(x)}" y="${y}" font-family="${FAM516}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#3E8A5E"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 70 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (correct): two rows
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX516, y1 + 62, "The nose filters, warms and") + row(NX516, y1 + 120, "moistens the air.");
  // line 2 (the mistake): "respiratory" struck through; the green rewrite under it
  const y2 = y1 + 164, p0 = "The mouth is part of the ", w0 = "respiratory", p1 = " system.", X = (str) => NX516 + tw(str, NTS516, 700, FAM516), xa = X(p0), xb = X(p0 + w0);
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 96 + g) + num(2, y2 + 44) + row(NX516, y2 + 60, p0) + row(xa, y2 + 60, w0, st > .5 ? "#8E86A8" : INK516) + row(xb, y2 + 60, p1);
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y2 + 44} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "The mouth is part of the digestive system.", fz = 42, w = tw(f1, fz, 700, FAM516), cid = id516("pfx");
    s += `<clipPath id="${cid}"><rect x="${NX516 - 40}" y="${y2 + 82}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX516 + 4} ${y2 + 98} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX516 + 40}" y="${y2 + 132}" font-family="${FAM516}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // line 3 (correct): two rows
  const y3 = y2 + 110 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX516, y3 + 60, "The windpipe lets air move between") + row(NX516, y3 + 118, "the nose and the lungs.");
  // the doodles (right column): 1 a nose with a dust speck caught; 2 a mouth with an arrow to the lungs (after the fix: to a plate of food);
  // 3 a ringed windpipe between a nose and two lungs
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 70})"><path d="M-10 -50 Q-30 0 -40 20 Q-20 40 0 34 Q20 40 40 20 Q30 0 10 -50" fill="#FBE3C8" stroke="${INK516}" stroke-width="5" stroke-linejoin="round"/><ellipse cx="-12" cy="24" rx="7" ry="5" fill="${INK516}"/><ellipse cx="12" cy="24" rx="7" ry="5" fill="${INK516}"/>${dust516(54, 28, 10, 1)}</g>`;
  s += `<g transform="translate(${bx} ${y2 + 50})"><path d="M-70 -6 Q-50 14 -30 -6 Q-50 -16 -70 -6Z" fill="#E36A6A" stroke="${INK516}" stroke-width="4"/>`
    + OP(1 - sw, `<path d="M-20 -4 H40 M28 -16 L42 -4 L28 8" stroke="${INK516}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M64 -30 Q50 -30 50 0 Q50 26 66 28 Q78 26 76 -4 Q76 -30 64 -30Z M96 -30 Q110 -30 110 0 Q110 26 94 28 Q82 26 84 -4 Q84 -30 96 -30Z" fill="#F48CA2" stroke="#B5455F" stroke-width="4"/>`)
    + OP(sw, `<path d="M-20 -4 H30 M18 -16 L32 -4 L18 8" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="80" cy="6" rx="44" ry="14" fill="#fff" stroke="${INK516}" stroke-width="4"/><circle cx="66" cy="-2" r="10" fill="#F2A64A"/><circle cx="88" cy="-4" r="9" fill="#7CC45E"/>`) + `</g>`;
  s += `<g transform="translate(${bx} ${y3 + 70})"><rect x="-9" y="-56" width="18" height="74" fill="#F7B9BC" stroke="#C26A74" stroke-width="3"/>${[-46, -32, -18, -4, 10].map((y) => `<path d="M-9 ${y} H9" stroke="#fff" stroke-width="4"/>`).join("")}<path d="M-10 -64 Q-18 -76 -6 -78 M10 -64 Q18 -76 6 -78" stroke="${INK516}" stroke-width="4" fill="none"/><path d="M-12 18 Q-50 10 -54 40 Q-50 62 -18 56Z M12 18 Q50 10 54 40 Q50 62 18 56Z" fill="#F48CA2" stroke="#B5455F" stroke-width="4"/></g>`;
  const H = 560 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK516}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${H}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#DDF3E4"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#2E7A4E", { a: "start", ls: 5 }) + s; }
