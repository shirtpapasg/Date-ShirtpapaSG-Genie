// glitch.js: GLITCH the robot for the reels, copied unchanged from the newest Explained episode that has him (P4 EP8, p4ep08ex/ep2art.js lines 64-139:
// glitchV3 + glitchFace, the teacher's paintings in p4ep02/spr: glitch_body + glitch_armL / armR (two jointed arms of normal length), wheels, screen).
// Only the base pose is used in the reels (the sheet poses up / down / crossed have hose arms). INKG and T are the two helpers it needs.
const INKG = "#1E2A3A";
const T = (x, y, s, size, fill = "#2B2147") => `<text x="${x}" y="${y}" font-family="Poppins" font-weight="700" font-size="${size}" fill="${fill}" text-anchor="middle">${s}</text>`;
/* ================================================================ GLITCH ================================================================ */
const GM = window.GLITCHM || null;
function glitchFaceBox(x, y, w, h) { return `<rect data-face="glitch" x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" fill="none" stroke="none"/>`; }   // qa/face_cover_scan.js
// a code face on the screen (box x, y, w, h in the layer's px): the painting's line style (dark rounded strokes, white catch-lights)
function glitchFace(face, x, y, w, h, t, o = {}) { const cx = x + w / 2, ey = y + h * .44, dx = w * .22, er = w * .075, sw = w * .032, my = y + h * .7, mw = w * .2;
  const eye = (ex, kind) => { if (kind === "slit") return `<rect x="${n2(ex - er * 1.2)}" y="${n2(ey - er * .2)}" width="${n2(er * 2.4)}" height="${n2(er * .42)}" rx="${n2(er * .2)}" fill="${INKG}"/><circle cx="${n2(ex + er * .5)}" cy="${n2(ey - er * .02)}" r="${n2(er * .12)}" fill="#fff"/>`;
    if (kind === "arc") return `<path d="M${n2(ex - er)} ${n2(ey + er * .3)} Q${n2(ex)} ${n2(ey - er * 1.1)} ${n2(ex + er)} ${n2(ey + er * .3)}" stroke="${INKG}" stroke-width="${n2(sw)}" fill="none" stroke-linecap="round"/>`;
    if (kind === "spiral") { let d = ""; for (let i = 0; i <= 40; i++) { const a = i * .42 + t * 9, r = er * 1.1 * i / 40; d += `${i ? "L" : "M"}${n2(ex + r * Math.cos(a))} ${n2(ey + r * Math.sin(a))} `; } return `<path d="${d}" stroke="${INKG}" stroke-width="${n2(sw * .8)}" fill="none" stroke-linecap="round"/>`; }
    const big = kind === "big" ? 1.35 : 1, s_ = `<ellipse cx="${n2(ex)}" cy="${n2(ey)}" rx="${n2(er * big)}" ry="${n2(er * 1.15 * big)}" fill="${INKG}"/><circle cx="${n2(ex + er * .35 * big)}" cy="${n2(ey - er * .4 * big)}" r="${n2(er * .32 * big)}" fill="#fff"/><circle cx="${n2(ex - er * .3)}" cy="${n2(ey + er * .45)}" r="${n2(er * .12)}" fill="#fff"/>`;
    if (kind === "half") return s_ + `<path d="M${n2(ex - er * 1.3)} ${n2(ey - er * 1.4)} H${n2(ex + er * 1.3)} V${n2(ey - er * .15)} Q${n2(ex)} ${n2(ey - er * .45)} ${n2(ex - er * 1.3)} ${n2(ey - er * .15)}Z" fill="#CFEFE0"/><path d="M${n2(ex - er * 1.15)} ${n2(ey - er * .2)} Q${n2(ex)} ${n2(ey - er * .5)} ${n2(ex + er * 1.15)} ${n2(ey - er * .2)}" stroke="${INKG}" stroke-width="${n2(sw * .8)}" fill="none" stroke-linecap="round"/>`;
    if (kind === "grump") return s_ + `<path d="M${n2(ex - er * 1.3)} ${n2(ey - er * 1.5)} L${n2(ex + er * 1.3)} ${n2(ey - er * 1.5)} L${n2(ex + er * 1.3)} ${n2(ey - er * .1)} Z" fill="#CFEFE0" transform="${ex < cx ? "" : `translate(${n2(2 * ex)} 0) scale(-1 1)`}"/>`;
    return s_; };
  const brow = (ex, tilt) => `<path d="M${n2(ex - er * 1.1)} ${n2(ey - er * 1.9 + tilt * er)} Q${n2(ex)} ${n2(ey - er * 2.4)} ${n2(ex + er * 1.1)} ${n2(ey - er * 1.9 - tilt * er)}" stroke="${INKG}" stroke-width="${n2(sw * .85)}" fill="none" stroke-linecap="round"/>`;
  const talk = o.mouth || 0; let m = "";
  const openM = (op, wide = 1) => `<path d="M${n2(cx - mw * .5 * wide)} ${n2(my - op * .2)} Q${n2(cx)} ${n2(my + op * 1.2)} ${n2(cx + mw * .5 * wide)} ${n2(my - op * .2)} Q${n2(cx)} ${n2(my - op * .45)} ${n2(cx - mw * .5 * wide)} ${n2(my - op * .2)}Z" fill="#5A2230" stroke="${INKG}" stroke-width="${n2(sw * .8)}"/>`;
  let s = "";
  if (face === "smug") { s = eye(cx - dx, "half") + eye(cx + dx, "half") + brow(cx - dx, 0) + brow(cx + dx, .5); m = talk ? openM(w * .03 * (talk + 1)) : `<path d="M${n2(cx - mw * .45)} ${n2(my)} Q${n2(cx)} ${n2(my + h * .07)} ${n2(cx + mw * .5)} ${n2(my - h * .03)}" stroke="${INKG}" stroke-width="${n2(sw)}" fill="none" stroke-linecap="round"/>`; }
  else if (face === "happy") { s = eye(cx - dx, "arc") + eye(cx + dx, "arc"); m = openM(w * (.07 + .02 * talk), 1.2) + `<ellipse cx="${n2(cx)}" cy="${n2(my + w * .045)}" rx="${n2(mw * .22)}" ry="${n2(w * .02)}" fill="#F08A9A"/>`; }
  else if (face === "error") { s = eye(cx - dx, "spiral") + eye(cx + dx, "spiral") + T(x + w * .86, y + h * .26, "?", w * .16, INKG); m = `<path d="M${n2(cx - mw * .5)} ${n2(my)} q${n2(mw * .125)} ${n2(-h * .04)} ${n2(mw * .25)} 0 t${n2(mw * .25)} 0 t${n2(mw * .25)} 0 t${n2(mw * .25)} 0" stroke="${INKG}" stroke-width="${n2(sw * .8)}" fill="none" stroke-linecap="round"/>`; if (talk) m = openM(w * .03 * (talk + 1), .8); }
  else if (face === "surprised") { s = eye(cx - dx, "big") + eye(cx + dx, "big") + brow(cx - dx, -.2) + brow(cx + dx, .2); m = `<ellipse cx="${n2(cx)}" cy="${n2(my + h * .02)}" rx="${n2(mw * .18)}" ry="${n2(h * .05 * (1 + .3 * talk))}" fill="#5A2230" stroke="${INKG}" stroke-width="${n2(sw * .8)}"/>`; }
  else if (face === "grumpy") { s = eye(cx - dx, "grump") + eye(cx + dx, "grump") + `<path d="M${n2(cx - dx - er * 1.2)} ${n2(ey - er * 2)} L${n2(cx - dx + er * 1.1)} ${n2(ey - er * 1.3)} M${n2(cx + dx + er * 1.2)} ${n2(ey - er * 2)} L${n2(cx + dx - er * 1.1)} ${n2(ey - er * 1.3)}" stroke="${INKG}" stroke-width="${n2(sw)}" stroke-linecap="round"/>`; m = talk ? openM(w * .025 * (talk + 1), .8) : `<path d="M${n2(cx - mw * .4)} ${n2(my + h * .03)} Q${n2(cx)} ${n2(my - h * .05)} ${n2(cx + mw * .4)} ${n2(my + h * .03)}" stroke="${INKG}" stroke-width="${n2(sw)}" fill="none" stroke-linecap="round"/>`; }
  else if (face === "acquired" || face === "narrow") { s = eye(cx - dx, "slit") + eye(cx + dx, "slit"); m = talk ? `<rect x="${n2(cx - mw * .3)}" y="${n2(my - h * .012 * (1 + talk))}" width="${n2(mw * .6)}" height="${n2(h * .024 * (1 + talk))}" rx="${n2(h * .01)}" fill="${INKG}"/>` : `<path d="M${n2(cx - mw * .28)} ${n2(my)} H${n2(cx + mw * .28)}" stroke="${INKG}" stroke-width="${n2(sw * .8)}" stroke-linecap="round"/>`; }
  else if (face === "brb") { s = eye(cx - dx, "arc") + eye(cx + dx, "arc") + T(cx, y + h * .26, "BRB", w * .13, INKG); m = `<path d="M${n2(cx - mw * .35)} ${n2(my)} Q${n2(cx)} ${n2(my + h * .06)} ${n2(cx + mw * .35)} ${n2(my)}" stroke="${INKG}" stroke-width="${n2(sw)}" fill="none" stroke-linecap="round"/>`; }
  else { s = eye(cx - dx) + eye(cx + dx); m = talk ? openM(w * .03 * (talk + 1)) : `<path d="M${n2(cx - mw * .45)} ${n2(my)} Q${n2(cx)} ${n2(my + h * .07)} ${n2(cx + mw * .45)} ${n2(my)}" stroke="${INKG}" stroke-width="${n2(sw)}" fill="none" stroke-linecap="round"/>`; }
  return s + m; }
const glitchMouth = (t) => { const L = speaking("glitch", t); if (!L) return 0; return mouthOf("glitch", t); };
// glitchV3(t, o): o.pose base | jug | crossed | up | down; o.face (smug, happy, error, surprised, grumpy, acquired, narrow, brb, plain);
// o.roll (distance rolled, local units: the wheels turn); o.stutter [t0, t1] (the GLITCH: band offsets + silver/teal/white tint, on his own
// body only, <= 3 flashes a second); o.dim (0..1 the screen glow lower); o.scr (extra svg on the screen, in screen-unit coords 0..1);
// o.mirror (the caller mirrors him: screen text is drawn mirrored back). Units: the base painting's px; origin: screen centre x, the ground.
/* FACES: right (painted in a 3/4 view facing the picture's right; travelling left he is mirrored with a negative x scale only) */
function glitchV3(t, o = {}) { if (!GM) return "";
  const pose = o.pose || "base", P_ = pose === "base" ? null : GM.poses[pose], pre = pose === "base" ? "glitch_" : `glitch_${pose}_`;
  const sc = P_ ? P_.scale : 1, ox = P_ ? P_.ox : GM.cx, oy = P_ ? P_.oy : GM.ground, scr = P_ ? P_.screen : GM.screen;
  const talk = o.talk === false ? 0 : glitchMouth(t), face = o.face || "smug";
  const painted = !talk && ((face === "smug" && ["base", "jug", "crossed"].includes(pose)) || (face === "happy" && ["up", "down"].includes(pose)));
  const wheels = P_ ? P_.wheels.map((w, i) => ({ ...w, k: i ? "B" : "F" })) : [{ ...GM.wheelF, k: "F" }, { ...GM.wheelB, k: "B" }];
  const ang = (o.roll || 0) / 40 * 180 / Math.PI;
  let L = `<use href="#s_${pre}body"/>` + (pose === "base" ? `<use href="#s_glitch_armL"/><use href="#s_glitch_armR"/>` : "");
  for (const w of wheels) { const r = w.ry / w.rx; L += `<g transform="translate(${w.cx} ${w.cy}) scale(1 ${n2(r)}) rotate(${n2(ang)}) scale(1 ${n2(1 / r)}) translate(${-w.cx} ${-w.cy})"><use href="#s_${pre}wheel${w.k}"/></g>`;
    if (SPR[`${pre}strut${w.k}`]) L += `<use href="#s_${pre}strut${w.k}"/>`; }
  if (pose === "base") L += `<use href="#s_glitch_hubF"/>`;
  // the screen: the blank glass + a code face (or the painted face, kept), a soft glow, extra content
  const gl = 1 - (o.dim || 0) * .6;
  let S = "";
  if (!painted) S += `<use href="#s_${pre}screen"/>` + `<g>${o.mirror && typeof unflipText === "function" ? unflipText(glitchFace(face, scr.x, scr.y, scr.w, scr.h, t, { mouth: talk })) : glitchFace(face, scr.x, scr.y, scr.w, scr.h, t, { mouth: talk })}</g>`   /* P4 EP3 v2: his "?" never reads mirrored */;
  S += `<rect x="${scr.x + 6}" y="${scr.y + 6}" width="${scr.w - 12}" height="${scr.h - 12}" rx="30" fill="#E8FFD8" opacity="${n2(.08 * gl)}"/>`;
  if (o.dim) S += `<rect x="${scr.x}" y="${scr.y}" width="${scr.w}" height="${scr.h}" rx="34" fill="#0B1A2A" opacity="${n2(o.dim * .35)}"/>`;
  if (o.scr) S += `<g data-gscr="1" transform="translate(${scr.x} ${scr.y}) scale(${scr.w} ${scr.h})${o.mirror ? " translate(.5 0) scale(-1 1) translate(-.5 0)" : ""}">${o.scr}</g>`;   /* P4 EP3 Explained (teacher, 29 Nov: "fix the eyes"): his screen readout is marked for the eyes check */
  { const ex = scr.w * .22, er = scr.w * .075, cx = scr.x + scr.w / 2, ey = scr.y + scr.h * .44;   // his two screen eyes (glitchFace's geometry): a face for the checks
    S += `<rect data-geyes="1" x="${n2(cx - ex - er * 1.3)}" y="${n2(ey - er * 1.5)}" width="${n2(2 * (ex + er * 1.3))}" height="${n2(er * 3)}" fill="none" stroke="none"/>`; }
  L += S + glitchFaceBox(scr.x, scr.y, scr.w, scr.h);
  // the GLITCH stutter (his signature): horizontal bands of his own picture jump sideways; silver / teal / white tints in at most 3 windows a second
  if (o.stutter && t >= o.stutter[0] && t < o.stutter[1]) { const fr = Math.floor(t * 30), u = t - o.stutter[0], bh = (P_ ? P_.h : GM.h) / 7, id = "gs" + pose + fr;
    const flashOn = [[0, .1], [.34, .43], [.68, .77]].some(([a, b]) => (u % 1) >= a && (u % 1) < b);
    let bands = `<defs>${[...Array(7)].map((_, i) => `<clipPath id="${id}b${i}"><rect x="-200" y="${n2(i * bh)}" width="2000" height="${n2(bh + .5)}"/></clipPath>`).join("")}<filter id="${id}f"><feColorMatrix type="matrix" values="0 0 0 0 ${["0.85", "0.18", "1"][fr % 3]} 0 0 0 0 ${["0.9", "0.72", "1"][fr % 3]} 0 0 0 0 ${["0.95", "0.7", "1"][fr % 3]} 0 0 0 1 0"/></filter></defs>`;
    for (let i = 0; i < 7; i++) { const off = (hash(fr * 7 + i, 13) - .5) * 60 * (hash(fr + i, 3) > .45 ? 1 : 0); bands += `<g clip-path="url(#${id}b${i})"><g transform="translate(${n2(off)} 0)">${L}</g></g>`;
      if (flashOn && hash(fr * 3 + i, 17) > .55) bands += `<g clip-path="url(#${id}b${i})" opacity=".55"><g transform="translate(${n2(off + 10)} 0)" filter="url(#${id}f)">${L}</g></g>`; }
    L = bands; }
  // the antenna's soft glow (it pulses gently; steady and brighter in the sting)
  const b = GM.bulb; let glow = "";
  if (pose === "base") glow = `<circle cx="${b.x}" cy="${b.y}" r="70" fill="url(#glGlow)" opacity="${n2((o.glow === undefined ? .75 + .2 * Math.sin(t * 3) : o.glow) * gl)}"/>`;
  else { const bx = P_.ox + (b.x - GM.cx) * 0 , by_ = 0; glow = ""; }
  const pre2 = `<defs><radialGradient id="glGlow"><stop offset="0" stop-color="#FFF6B0" stop-opacity=".95"/><stop offset=".4" stop-color="#FFE27A" stop-opacity=".45"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient></defs>`;
  const shadow = o.shadow === false ? "" : `<ellipse cx="0" cy="2" rx="190" ry="20" fill="#2B2147" opacity=".22"/>`;
  return pre2 + shadow + `<g transform="scale(${sc}) translate(${-ox} ${-oy})">${L}${pose === "base" ? glow : glitchPoseGlow(t, pose, o, gl)}</g>`; }
// the antenna bulb of the sheet poses: found once from the painting (the yellow disc near the top), glow drawn there
function glitchPoseGlow(t, pose, o, gl) { const P_ = GM.poses[pose]; const bx = P_.bulb ? P_.bulb.x : P_.ox, by = P_.bulb ? P_.bulb.y : 22, r = P_.bulb ? P_.bulb.r : 12;
  return `<circle cx="${bx}" cy="${by}" r="${n2(70 / P_.scale)}" fill="url(#glGlow)" opacity="${n2((o.glow === undefined ? .75 + .2 * Math.sin(t * 3) : o.glow) * gl)}"/>`; }
// the screen-content helpers (unit square, 0..1 = the screen box)
const scrClock = (txt = "07:00") => `<rect x=".06" y=".06" width=".34" height=".16" rx=".04" fill="#0E3A3A" opacity=".85"/><text x=".23" y=".185" font-family="Fredoka" font-weight="700" font-size=".11" text-anchor="middle" fill="#9FFFE0">${txt}</text>`
  + `<g transform="translate(.82 .14) scale(.0016)"><path d="M-40 -30 h60 q20 0 20 20 v40 h-80z M20 -10 l40 -20" fill="#7FC6E8" stroke="#0E3A3A" stroke-width="10"/></g>`;
const scrBar = (u, txt = "UPDATING...") => `<rect x=".1" y=".8" width=".8" height=".1" rx=".05" fill="#0E3A3A" opacity=".85"/><rect x=".12" y=".82" width="${n2(.76 * clamp(u))}" height=".06" rx=".03" fill="#3FE0B0"/>`
  + `<text x=".5" y=".765" font-family="Fredoka" font-weight="700" font-size=".07" text-anchor="middle" fill="#0E3A3A">${u >= 1 ? "100%" : txt}</text>`;
const scrScan = (u) => `<rect x=".08" y="${n2(.1 + .78 * (u % 1))}" width=".84" height=".03" fill="#3FE0B0" opacity=".7"/><text x=".5" y=".95" font-family="Fredoka" font-weight="700" font-size=".07" text-anchor="middle" fill="#0E3A3A">SCANNING...</text>`;

