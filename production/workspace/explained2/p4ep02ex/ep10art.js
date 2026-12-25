// ep10art.js: P4 EP10 Explained "How to Measure Mass: Can You Weigh Air?" (30 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep9art.js (it reuses e8Ball, e8Wat, wavyH, the glow e9Glow and redTrace). Everything is a plain object drawn in code
// (no faces, no voices; no particles: P4 does not show them):
//   ebalE10    a school ELECTRONIC BALANCE (a white body, a round steel pan on top, a dark display at the front with the reading in grams,
//              and ONE round button labelled "TARE / ZERO" (the script's FLAG 2: the same label everywhere)); o.read, o.flick, o.press,
//              o.trace {disp, digits, pan, btn}; window._EB gives the display / button / pan points (balance units)
//   ballE10    a basketball (orange, black seams, the valve); o.soft 0..1 (a little squashed: less air) ; the valve point in window._BV
//   pumpE10    a hand pump standing on its foot (barrel, rod, T-handle, a hose with its clip); o.push 0..1 (the handle down), o.hose [x, y]
//   appleE10, beakerE10 (a glass beaker, no numbers on it: volume is EP11), fingerE10 (a finger pressing down)
//   pumpInside / valveTube / ballInside: the ride sets (screen units)
//   cardPic10  the three card pictures (1 LESS, 2 MORE, 3 THE SAME): the ball on a balance, the display "?", a big sign
//   easelE10   Pip's MY NOTES easel (two ruled lines, a small drawing each; o.lit, o.strike, o.fix)
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + `<linearGradient id="e10Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBFCFE"/><stop offset="1" stop-color="#D7DEE6"/></linearGradient>`
  + `<linearGradient id="e10Steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#AEB8C2"/><stop offset=".45" stop-color="#F2F5F8"/><stop offset="1" stop-color="#9AA5B1"/></linearGradient>`
  + `<linearGradient id="e10Lcd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C3A2E"/><stop offset="1" stop-color="#0F241C"/></linearGradient>`
  + `<radialGradient id="e10Apple" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#FF7A6B"/><stop offset=".6" stop-color="#E0302A"/><stop offset="1" stop-color="#9E1712"/></radialGradient>`
  + `<radialGradient id="e10In" cx=".5" cy=".45" r=".7"><stop offset="0" stop-color="#FFD29A"/><stop offset=".7" stop-color="#F08A2E"/><stop offset="1" stop-color="#A9480C"/></radialGradient>`
  + `<linearGradient id="e10Tube" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E6874"/><stop offset=".5" stop-color="#C9D1D9"/><stop offset="1" stop-color="#5E6874"/></linearGradient>`)(window.XDEFSE4C);

/* ---------------------------------------------------------------- the electronic balance ---------------------------------------------------------------- */
// balance units: origin = the bottom centre of the body on the table; the body 560 wide, 130 tall; the pan's top surface at y = EB.pan
const EB = { w: 560, h: 130, pan: -176, disp: [-238, -112, 72, -28], btn: [168, -70, 34] };
const ebDigits = (t, o) => { if (o.flick) { const k = Math.floor(t * 11); return String(100 + Math.floor(hash(k, 3) * 80)); } return o.read === undefined ? "0" : String(o.read); };
function ebalE10(t, o = {}) { const { w, h, pan, disp, btn } = EB, k = o.k || 1, pr = clamp(o.press || 0), tr = o.trace || {};
  let s = `<ellipse cx="0" cy="6" rx="${w * .56}" ry="16" fill="#2B2147" opacity=".16"/>`;
  // the body: a low white box, the front face slanting back a little, a top plate
  s += `<path d="M${-w / 2} 0 L${-w / 2 + 18} ${-h} H${w / 2 - 18} L${w / 2} 0Z" fill="url(#e10Body)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M${-w / 2 + 18} ${-h} L${-w / 2 + 40} ${-h - 22} H${w / 2 - 40} L${w / 2 - 18} ${-h}Z" fill="#EEF2F6" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M${-w / 2 + 10} -10 H${w / 2 - 10}" stroke="#B9C4CE" stroke-width="5" opacity=".7"/>`;
  // the pan on its short post: a round steel plate seen a little from above
  s += `<rect x="-24" y="${pan + 20}" width="48" height="${-h - 22 - pan - 20 + 4}" fill="#9AA5B1" stroke="${P.ink}" stroke-width="5"/>`
    + `<ellipse cx="0" cy="${pan + 12}" rx="214" ry="34" fill="#8E99A6" stroke="${P.ink}" stroke-width="6"/><ellipse cx="0" cy="${pan}" rx="214" ry="34" fill="url(#e10Steel)" stroke="${P.ink}" stroke-width="6"/>`
    + `<ellipse cx="0" cy="${pan}" rx="168" ry="24" fill="none" stroke="#fff" stroke-width="4" opacity=".55"/>`;
  // the display: dark, the reading in bright green, right-aligned, then the unit g
  const [dx0, dy0, dx1, dy1] = disp, rd = ebDigits(t, o), glow = o.off ? 0 : 1;
  s += `<rect x="${dx0}" y="${dy0}" width="${dx1 - dx0}" height="${dy1 - dy0}" rx="12" fill="url(#e10Lcd)" stroke="${P.ink}" stroke-width="6"/>`
    + (glow ? `<text x="${dx1 - 62}" y="${dy1 - 18}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="62" fill="#7CFFB0" text-anchor="end" letter-spacing="3">${esc(rd)}</text>`
      + `<text x="${dx1 - 16}" y="${dy1 - 18}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="44" fill="#7CFFB0" text-anchor="end">g</text>` : "");
  // the one button: TARE / ZERO (round, blue; it sinks a little when pressed); its label above it on the body
  s += `<text x="${btn[0]}" y="${btn[1] - btn[2] - 10}" font-family="Fredoka" font-weight="700" font-size="21" fill="${P.ink}" text-anchor="middle">TARE / ZERO</text>`
    + `<circle cx="${btn[0]}" cy="${btn[1] + 4}" r="${btn[2]}" fill="#1F5FD0" stroke="${P.ink}" stroke-width="6"/><circle cx="${btn[0]}" cy="${btn[1] - 3 + 5 * pr}" r="${btn[2] - 4}" fill="${pr > .5 ? "#2F78F0" : "#3A8DFF"}" stroke="${P.ink}" stroke-width="5"/>`
    + `<circle cx="${btn[0] - 9}" cy="${btn[1] - 12 + 5 * pr}" r="8" fill="#fff" opacity=".45"/>`;
  // anything on the pan (drawn with the pan's top centre at 0, 0)
  if (o.on) s += `<g transform="translate(0 ${pan + 4})">${o.on}</g>`;
  // red traces: the display, the reading's digits, the middle of the pan, the button
  if (tr.disp) s += redTrace(`M${dx0 - 12} ${dy0 - 12} H${dx1 + 12} V${dy1 + 12} H${dx0 - 12}Z`, tr.disp, 10, k);
  if (tr.digits) { const ww = rd.length * 38 + 70; s += redTrace(`M${dx1 - 10 - ww} ${dy0 + 4} H${dx1 - 4} V${dy1 - 4} H${dx1 - 10 - ww}Z`, tr.digits, 9, k); }
  if (tr.pan) s += redTrace(`M-80 ${pan} a80 14 0 1 0 160 0 a80 14 0 1 0 -160 0`, tr.pan, 9, k);
  if (tr.btn) s += redTrace(`M${btn[0] - btn[2] - 12} ${btn[1]} a${btn[2] + 12} ${btn[2] + 12} 0 1 0 ${2 * (btn[2] + 12)} 0 a${btn[2] + 12} ${btn[2] + 12} 0 1 0 ${-2 * (btn[2] + 12)} 0`, tr.btn, 9, k);
  return s; }

/* ---------------------------------------------------------------- the ball and the pump ---------------------------------------------------------------- */
// a basketball sitting on y = 0 (its radius r); o.soft 0..1: a little air let out (slightly flattened where it sits, the skin less tight)
function ballE10(t, o = {}) { const r = o.r || 110, sf = clamp(o.soft || 0), sy = 1 - .1 * sf, sx = 1 + .05 * sf, cy = -r * sy;
  const seam = `stroke="${P.ink}" stroke-width="${n2(r * .045)}" fill="none" stroke-linecap="round"`;
  let s = `<ellipse cx="0" cy="3" rx="${n2(r * (.8 + .25 * sf))}" ry="${n2(r * .1)}" fill="#2B2147" opacity=".2"/>`
    + `<g transform="translate(0 ${n2(cy)}) scale(${n2(sx)} ${n2(sy)})">`
    + `<circle r="${r}" fill="url(#${sf > .5 ? "e8BallF" : "e8Ball"})" stroke="${P.ink}" stroke-width="${n2(r * .06)}"/>`
    + `<path d="M${-r} 0 Q0 ${n2(r * .16)} ${r} 0" ${seam}/><path d="M0 ${-r} Q${n2(-r * .16)} 0 0 ${r}" ${seam}/>`
    + `<path d="M${n2(-r * .7)} ${n2(-r * .71)} Q${n2(-r * .28)} 0 ${n2(-r * .7)} ${n2(r * .71)}" ${seam}/><path d="M${n2(r * .7)} ${n2(-r * .71)} Q${n2(r * .28)} 0 ${n2(r * .7)} ${n2(r * .71)}" ${seam}/>`
    + [...Array(22)].map((_, i) => { const a = hash(i, 4) * 6.283, d = Math.sqrt(hash(i, 9)) * r * .86; return `<circle cx="${n2(Math.cos(a) * d)}" cy="${n2(Math.sin(a) * d)}" r="${n2(r * .022)}" fill="#8E3F08" opacity=".35"/>`; }).join("")
    + `<ellipse cx="${n2(-r * .38)}" cy="${n2(-r * .45)}" rx="${n2(r * .2)}" ry="${n2(r * .12)}" fill="#fff" opacity="${n2(.55 - .25 * sf)}" transform="rotate(-30 ${n2(-r * .38)} ${n2(-r * .45)})"/>`
    // the valve: a small dark ring on the top seam
    + `<circle cx="${n2(r * .16)}" cy="${n2(-r * .96)}" r="${n2(r * .07)}" fill="#3A2A1C" stroke="${P.ink}" stroke-width="${n2(r * .025)}"/>`
    + (sf > .05 ? `<path d="M${n2(-r * .5)} ${n2(r * .78)} q${n2(r * .5)} ${n2(r * .12 * sf)} ${n2(r)} 0" stroke="${P.ink}" stroke-width="${n2(r * .03)}" fill="none" opacity="${n2(.5 * sf)}"/>` : "")
    + `</g>`;
  window._BV = [r * .16 * sx, cy - r * .96 * sy]; return s; }
// a hand pump standing on its foot (origin: the foot's centre on the floor): the barrel 70 wide x 330 tall, the rod and T-handle above it
// (o.push 0..1: the handle comes down), a hose leaving the barrel's foot, its clip pressed on the ball's valve at o.hose = [x, y] (pump units)
function pumpE10(t, o = {}) { const pu = clamp(o.push || 0), bh = 330, ry = -bh - 40 - 200 * (1 - pu), hz = o.hose;
  let s = `<ellipse cx="0" cy="4" rx="120" ry="12" fill="#2B2147" opacity=".16"/>`;
  if (hz) { const hp = `M30 -30 C200 -20 ${n2(hz[0] + 120)} ${n2(hz[1] - 150)} ${n2(hz[0])} ${n2(hz[1] - 46)}`;
    s += `<path d="${hp}" stroke="${P.ink}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${hp}" stroke="#2A2A30" stroke-width="14" fill="none" stroke-linecap="round"/>`
      + `<path d="M${n2(hz[0])} ${n2(hz[1] - 12)} V${n2(hz[1] + 6)}" stroke="#8E99A6" stroke-width="7" stroke-linecap="round"/><rect x="${n2(hz[0] - 16)}" y="${n2(hz[1] - 52)}" width="32" height="42" rx="7" fill="#FFC83A" stroke="${P.ink}" stroke-width="5"/>`; }
  s += `<path d="M-110 0 H110 L90 -26 H-90Z" fill="#2F6FD8" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`
    + `<rect x="-8" y="${n2(ry)}" width="16" height="${n2(-bh - 20 - ry)}" fill="#C9D1D9" stroke="${P.ink}" stroke-width="5"/>`
    + `<rect x="-38" y="${-bh - 26}" width="76" height="${bh}" rx="14" fill="#3A8DFF" stroke="${P.ink}" stroke-width="7"/><rect x="-24" y="${-bh - 10}" width="14" height="${bh - 40}" rx="7" fill="#fff" opacity=".3"/>`
    + `<rect x="-46" y="${-bh - 40}" width="92" height="22" rx="8" fill="#2F6FD8" stroke="${P.ink}" stroke-width="6"/>`
    + `<rect x="-120" y="${n2(ry - 30)}" width="240" height="40" rx="20" fill="#2A2A30" stroke="${P.ink}" stroke-width="6"/><rect x="-104" y="${n2(ry - 24)}" width="90" height="10" rx="5" fill="#fff" opacity=".25"/>`;
  return s; }
// an apple sitting on y = 0 (about 150 wide)
function appleE10(k = 1) { return TF(0, 0, k, `<ellipse cx="0" cy="3" rx="64" ry="9" fill="#2B2147" opacity=".2"/><path d="M0 -118 C-46 -142 -92 -112 -88 -64 C-84 -20 -50 2 -24 0 Q0 -6 24 0 C50 2 84 -20 88 -64 C92 -112 46 -142 0 -118Z" fill="url(#e10Apple)" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M2 -118 Q4 -140 14 -152" stroke="#6B3E1F" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M12 -140 Q44 -160 60 -134 Q34 -122 12 -140Z" fill="#43BF6C" stroke="${P.ink}" stroke-width="5" stroke-linejoin="round"/>`
  + `<ellipse cx="-44" cy="-86" rx="16" ry="24" fill="#fff" opacity=".45" transform="rotate(25 -44 -86)"/>`); }
// a glass beaker sitting on y = 0 (220 wide, 260 tall, a lip with a spout at the top left; plain marks, NO numbers); o.fill 0..1
function beakerE10(t, o = {}) { const W = 110, Hh = 260, f = clamp(o.fill || 0), wl = -14 - (Hh - 50) * f;
  let s = `<ellipse cx="0" cy="4" rx="${W + 16}" ry="11" fill="#2B2147" opacity=".18"/>`;
  if (f > .01) s += `<path d="M${-W + 9} -10 V${n2(wl)} H${W - 9} V-10 Q${W - 9} -8 ${W - 20} -8 H${-W + 20} Q${-W + 9} -8 ${-W + 9} -10Z" fill="url(#e8Wat)" opacity=".9"/><path d="${wavyH(-W + 12, W - 12, wl, t, 2.5, .07)}" stroke="#fff" stroke-width="5" fill="none"/>`;
  s += `<path d="M${-W - 16} ${-Hh} Q${-W - 4} ${-Hh + 4} ${-W} ${-Hh + 22} V-14 Q${-W} 0 ${-W + 14} 0 H${W - 14} Q${W} 0 ${W} -14 V${-Hh + 10} Q${W} ${-Hh} ${W + 8} ${-Hh}" fill="#DDF3FF" fill-opacity=".35" stroke="#5E95B8" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`
    + [.25, .45, .65, .85].map((q) => `<path d="M${W - 8} ${n2(-14 - (Hh - 50) * q)} h-34" stroke="#5E95B8" stroke-width="5" stroke-linecap="round"/>`).join("")
    + `<path d="M${-W + 22} ${-Hh + 40} V-40" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".6"/>`;
  return s; }
// a child's finger pointing straight down (origin: the fingertip), pressing (o.press 0..1 lowers it a little)
function fingerE10(k = 1, o = {}) { const sk = "#F2C39B", ln = "#9C6A4A", d = 10 * clamp(o.press || 0);
  return TF(0, d, k, `<path d="M-70 -900 H90 V-330 Q90 -300 60 -300 H-40 Q-70 -300 -70 -330Z" fill="#5AA0E8" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/><path d="M-50 -870 V-340" stroke="#fff" stroke-width="12" opacity=".25" stroke-linecap="round"/>`
    + `<path d="M-78 -300 Q-96 -200 -60 -140 Q-30 -112 26 -118 Q96 -126 100 -200 Q104 -290 70 -310 H-60Z" fill="${sk}" stroke="${ln}" stroke-width="7" stroke-linejoin="round"/>`
    + `<path d="M-24 -150 Q-26 -60 -22 -14 Q-18 12 0 12 Q18 12 22 -14 Q26 -60 24 -150Z" fill="${sk}" stroke="${ln}" stroke-width="7" stroke-linejoin="round"/><path d="M-12 -22 Q0 -10 12 -22" stroke="${ln}" stroke-width="4" fill="none" opacity=".6"/>`
    + [30, 62].map((x) => `<path d="M${x} -140 q12 -30 0 -60" stroke="${ln}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("")); }

/* ---------------------------------------------------------------- the ride sets (screen units) ---------------------------------------------------------------- */
// inside the pump's barrel: the blue plastic walls left and right (curving away), the rubber piston at the top (its face at screen y o.pist),
// the floor at y 930 with the dark outlet in the middle (to the hose); the air between, softly lit (o.lit)
const PFLOOR = 930;
function pumpInside(t, o = {}) { const pist = o.pist === undefined ? 150 : o.pist, lit = o.lit === undefined ? 1 : o.lit, sq = clamp((pist - 150) / 450);
  return `<rect width="1920" height="1080" fill="#1B3F7A"/>`
    + `<rect x="170" y="0" width="1580" height="1080" fill="#BFE0FF"/><rect x="170" y="0" width="1580" height="1080" fill="url(#e9Glow)" opacity="${n2(.55 * lit + .3 * sq)}"/>`
    + `<path d="M0 0 H300 Q200 540 300 1080 H0Z" fill="#2F6FD8"/><path d="M1920 0 H1620 Q1720 540 1620 1080 H1920Z" fill="#2F6FD8"/><path d="M300 0 Q200 540 300 1080 M1620 0 Q1720 540 1620 1080" stroke="${P.ink}" stroke-width="10" fill="none"/>`
    + `<path d="M330 60 Q250 540 330 1020" stroke="#fff" stroke-width="18" fill="none" opacity=".25" stroke-linecap="round"/>`
    // the floor and the outlet
    + `<path d="M230 ${PFLOOR} Q960 ${PFLOOR + 40} 1690 ${PFLOOR} V1080 H230Z" fill="#2F6FD8" stroke="${P.ink}" stroke-width="8"/><ellipse cx="960" cy="${PFLOOR + 34}" rx="120" ry="22" fill="#0E1C33" stroke="${P.ink}" stroke-width="6"/>`
    // the piston: the rod from the top, the black rubber cup
    + `<rect x="920" y="-20" width="80" height="${n2(pist - 30)}" fill="#C9D1D9" stroke="${P.ink}" stroke-width="7"/><path d="M220 ${n2(pist - 90)} H1700 L1680 ${n2(pist)} Q960 ${n2(pist + 30)} 240 ${n2(pist)}Z" fill="#2E323C" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round"/>`
    + `<path d="M260 ${n2(pist - 60)} H1660" stroke="#5A606C" stroke-width="10"/>`; }
// the valve's narrow tube (a side view of a straight metal pipe across the frame), soft streaks of moving air (to the right: the way it goes)
function valveTube(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#2B2147"/><rect x="0" y="250" width="1920" height="600" fill="#DDEBFA"/><rect x="0" y="250" width="1920" height="600" fill="url(#e9Glow)" opacity=".7"/>`;
  for (let i = 0; i < 9; i++) { const y = 300 + i * 62, x = ((t * 1900 + hash(i, 2) * 1900) % 2400) - 300, L = 160 + 120 * hash(i, 5); s += `<path d="M${n2(x)} ${y} h${n2(L)}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".7"/>`; }
  return s + `<rect x="0" y="150" width="1920" height="110" fill="url(#e10Tube)" stroke="${P.ink}" stroke-width="8"/><rect x="0" y="840" width="1920" height="110" fill="url(#e10Tube)" stroke="${P.ink}" stroke-width="8"/>`
    + [0, 1, 2, 3].map((i) => `<path d="M${n2(((i * 560 - t * 300) % 2240 + 2240) % 2240 - 160)} 150 v110 M${n2(((i * 560 - t * 300) % 2240 + 2240) % 2240 - 160)} 840 v110" stroke="${P.ink}" stroke-width="6" opacity=".5"/>`).join(""); }
// inside the ball: the orange rubber skin all round (a big round room), the floor its bottom curve (y BFLOOR at the centre), the valve's
// opening at the top; the air softly lit (o.air 0..1: more air, a brighter glow); o.firm 0..1 (the skin pulled tight: smoother, brighter);
// o.puff = a time: a new puff of air comes in at the valve (a soft bright cloud spreading from the top)
const BFLOOR = 940;
function ballInside(t, o = {}) { const air = clamp(o.air === undefined ? .5 : o.air), fm = clamp(o.firm || 0), wob_ = (1 - fm) * 10 * Math.sin(t * 2.2);
  let s = `<rect width="1920" height="1080" fill="#7A3208"/><ellipse cx="960" cy="560" rx="${n2(1040 + wob_)}" ry="${n2(640 - wob_ * .6)}" fill="url(#e10In)"/>`
    + `<ellipse cx="960" cy="560" rx="${n2(1040 + wob_)}" ry="${n2(640 - wob_ * .6)}" fill="none" stroke="#5E2606" stroke-width="${n2(40 - 14 * fm)}" opacity=".6"/>`
    + [...Array(40)].map((_, i) => { const a = hash(i, 7) * 6.283, x = 960 + Math.cos(a) * (800 + 180 * hash(i, 3)), y = 560 + Math.sin(a) * (470 + 120 * hash(i, 3)); return `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(9 - 3 * fm)}" fill="#6E2C06" opacity=".35"/>`; }).join("")
    + `<rect width="1920" height="1080" fill="url(#e9Glow)" opacity="${n2(.25 + .55 * air)}"/>`
    // the valve's opening at the top (a dark ring with the needle's mouth)
    + `<ellipse cx="960" cy="40" rx="90" ry="30" fill="#2E1A0C" stroke="${P.ink}" stroke-width="6"/><rect x="935" y="-20" width="50" height="62" fill="#8E99A6" stroke="${P.ink}" stroke-width="5"/>`
    // the floor: the bottom of the ball curving up at the sides
    + `<path d="M0 1080 V${BFLOOR + 60} Q960 ${BFLOOR - 40} 1920 ${BFLOOR + 60} V1080Z" fill="#C2560F"/><path d="M0 ${BFLOOR + 60} Q960 ${BFLOOR - 40} 1920 ${BFLOOR + 60}" stroke="#8A3A08" stroke-width="10" fill="none"/>`;
  if (o.puff !== undefined && t >= o.puff) { const u = clamp((t - o.puff) / 1.6), e = eo(u); s += `<ellipse cx="960" cy="${n2(60 + 300 * e)}" rx="${n2(120 + 700 * e)}" ry="${n2(60 + 320 * e)}" fill="url(#e9Glow)" opacity="${n2(.95 * (1 - u * .6))}"/>`; }
  return s; }
// the floor height under a rider in the ball (x in screen px)
const bFloorAt = (x) => { const u = x / 1920; return (BFLOOR + 60) * (1 - u) ** 2 + 2 * u * (1 - u) * (BFLOOR - 40) + (BFLOOR + 60) * u * u; };

/* ---------------------------------------------------------------- the card pictures (centre 0, 0; about 400 x 300) ---------------------------------------------------------------- */
// the pumped-up ball on a balance whose display shows "? g", and a big sign beside it: 1 a down arrow (LESS), 2 an up arrow (MORE), 3 "="
function cardPic10(t, n) { const col = ["#1F5FD0", "#E36A12", "#6B3FD0"][n - 1];
  const sign = n === 3 ? `<rect x="-46" y="-30" width="92" height="22" rx="8" fill="${col}"/><rect x="-46" y="10" width="92" height="22" rx="8" fill="${col}"/>`
    : `<path d="${n === 1 ? "M-22 -54 H22 V4 H52 L0 60 L-52 4 H-22Z" : "M-22 54 H22 V-4 H52 L0 -60 L-52 -4 H-22Z"}" fill="${col}" stroke="${P.ink}" stroke-width="6" stroke-linejoin="round"/>`;
  return TF(-60, 120, .5, ebalE10(t, { read: "?", on: ballE10(t, { r: 120 }) })) + `<circle cx="140" cy="-20" r="74" fill="#fff" stroke="${col}" stroke-width="8"/>` + TF(140, -20, 1, sign); }

/* ---------------------------------------------------------------- Pip's MY NOTES easel ---------------------------------------------------------------- */
// origin = between the easel's feet on the floor. A wooden easel (three legs, a ledge), a sheet of paper, Pip's heading MY NOTES and two
// ruled lines in his hand, each with a small drawing at its end: a small apple on a pan · a small beaker of water. Line 2 is the mistake:
// "250 mℓ" for a MASS. o.lit [2] (the line he reads glows), o.strike 0..1 (a red line through "250 mℓ" only), o.fix 0..1 (the green
// rewrite "250 g" written under it, as if by hand: it wipes in from the left)
const NOTES10 = [["Mass is the amount of matter in an object.", ""], ["The water in the beaker has a mass of ", "250 mℓ."]], NOTE_FIX10 = "250 g";
const NTS = 44, NX0 = -590;
function easelE10(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0), Y0 = -600, DY = 170, fam = "Atkinson Hyperlegible"; let s = "";
  NOTES10.forEach(([a, b], i) => { const y = Y0 + i * DY, wa = tw(a, NTS, 700, fam), wb = tw(b, NTS, 700, fam);
    if (lit[i] > .02) s += `<rect x="-672" y="${y - 62}" width="1250" height="104" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>`;
    s += `<path d="M-650 ${y + 44} H560" stroke="#D9C9A8" stroke-width="3"/><circle cx="-636" cy="${y - 12}" r="30" fill="${P.pip}"/>` + T(-636, y + 3, String(i + 1), 40, "#fff")
      + `<text x="${NX0}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS}" fill="${P.ink}">${esc(a)}</text>`;
    if (b) { const bx = NX0 + wa; s += `<text x="${n2(bx)}" y="${y + 3}" font-family="${fam}" font-weight="700" font-size="${NTS}" fill="${st > .5 ? "#8E86A8" : P.ink}">${esc(b)}</text>`;
      if (st > .02) s += `<path d="M${n2(bx - 6)} ${y - 12} H${n2(bx - 6 + (wb + 10) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
      if (fx > .02) { const fw = tw(NOTE_FIX10, NTS + 4, 700, fam); s += `<defs><clipPath id="nfx10"><rect x="${n2(bx - 10)}" y="${y + 20}" width="${n2((fw + 30) * fx)}" height="80"/></clipPath></defs><g clip-path="url(#nfx10)"><text x="${n2(bx)}" y="${y + 80}" font-family="${fam}" font-weight="700" font-size="${NTS + 4}" fill="#1F8A4C">${esc(NOTE_FIX10)}</text>`
        + `<path d="M${n2(bx - 4)} ${y + 92} q${n2(fw / 2)} 10 ${n2(fw + 8)} 0" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/></g>`; } }
    // the small drawings
    if (i === 0) s += TF(640, y + 30, .16, ebalE10(t, { read: "150", on: appleE10(1.1) }));
    else s += TF(640, y + 38, .34, beakerE10(t, { fill: .7 })); });
  return `<ellipse cx="0" cy="2" rx="470" ry="18" fill="${P.ink}" opacity=".22"/><path d="M-280 -740 L-440 0 M280 -740 L440 0 M0 -760 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-470" y="-196" width="940" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-710" y="-820" width="1420" height="630" rx="18" fill="#FFFDF6"/></g><rect x="-710" y="-820" width="1420" height="100" rx="18" fill="#EDE4FF"/><circle cx="-650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="650" cy="-806" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-650, -746, "MY NOTES", 58, "#6B4FD0", { a: "start", ls: 5 }) + s; }
// the green rewrite's screen point (for a label) in easel units
const easelFixPt = () => [NX0 + tw(NOTES10[1][0], NTS, 700, "Atkinson Hyperlegible") + 60, -600 + 170 + 70];
// the hook's rig: the balance with the ball on its pan and (o.pump) the hand pump standing at its right, the hose clipped to the valve.
// Origin: the balance's base centre; everything at one scale (the caller's TF). o.read, o.soft, o.push, o.pumpX (default 420)
function rigE10(t, o = {}) { const ball = ballE10(t, { r: o.r || 120, soft: o.soft }), bv = window._BV, px = o.pumpX || 430, vx = bv[0], vy = EB.pan + 4 + bv[1];
  return ebalE10(t, { read: o.read === undefined ? "600" : o.read, flick: o.flick, on: ball, trace: o.trace, k: o.k }) + (o.pump === false ? "" : TF(px, 0, 1, pumpE10(t, { push: o.push || 0, hose: [vx - px, vy] }))); }
// a bag of rice (1 kg) sitting on y = 0 (about 190 wide, 230 tall): a paper sack, folded top, its label RICE 1 kg
function riceBag(k = 1) { return TF(0, 0, k, `<ellipse cx="0" cy="3" rx="100" ry="10" fill="#2B2147" opacity=".2"/><path d="M-92 0 Q-104 -120 -84 -200 L-70 -232 H70 L84 -200 Q104 -120 92 0Z" fill="#F2E3C2" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round"/>`
  + `<path d="M-74 -232 Q0 -214 74 -232 M-84 -200 Q0 -186 84 -200" stroke="#B9A27A" stroke-width="5" fill="none"/><rect x="-66" y="-150" width="132" height="104" rx="14" fill="#fff" stroke="${P.ink}" stroke-width="5"/>`
  + T(0, -108, "RICE", 34, "#B8321E") + T(0, -62, "1 kg", 38, P.ink)); }
