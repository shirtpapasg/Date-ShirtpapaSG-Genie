// scene.js: TheOneApp Adventure S1 EP6 "Seven Days to the Swarm", the FLOOD OPENING (7.0 s). Flat 2D, dark outlines, canvas, deterministic: window.render(t).
// Shots: A 0-.75 pump house | B .75-1.15 gauge | C 1.15-1.6 panel + motor | D 1.6-2.3 wall | E 2.3-2.8 crack close-up | F 2.8-3.2 wall, jets
//        G 3.2-3.85 burst | H 3.85-4.6 breach, side | I 4.6-6.9 wide destruction | black 6.9-7.0
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), W = 1920, H = 1080, INK = '#241A33', L = LAYOUT;
const R = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const TAU = Math.PI * 2;
ctx.lineJoin = 'round'; ctx.lineCap = 'round';
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function poly(pts, fill, lw = 5, stroke = INK) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function circ(x, y, r, fill, lw = 0, stroke = INK) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function lg(x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function shake(t, amp, f = 1) { return [amp * (Math.sin(t * 61 * f) * .6 + Math.sin(t * 37 * f + 1.3) * .4 + Math.sin(t * 113 * f + 2) * .25), amp * (Math.sin(t * 53 * f + .7) * .6 + Math.sin(t * 29 * f + 2.4) * .4 + Math.sin(t * 97 * f) * .25)]; }

// ---- lightning: flash times and a bolt ----
const FL = [[.4, 1], [1.88, 1], [2.34, .7], [2.98, .9], [3.2, 1.3], [4.1, .8], [5.2, 1], [6.1, .9]];
function flash(t) { let f = 0; for (const [t0, a] of FL) { const d = t - t0; if (d < 0) continue; f += a * (d < .05 ? 1 : d < .09 ? .15 : d < .15 ? .85 * Math.exp(-(d - .09) * 5) : .6 * Math.exp(-(d - .09) * 9)); } return clamp(f, 0, 1.4); }
function bolt(x, y0, y1, seed, w = 9) {
  const pts = [[x, y0]]; let cx = x; const n = 12; for (let i = 1; i <= n; i++) { cx += (R(i, seed) - .5) * 150; pts.push([cx, lerp(y0, y1, i / n)]); }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const [lw, c] of [[w * 3, 'rgba(160,190,255,.35)'], [w, '#E8F0FF'], [w * .4, '#FFFFFF']]) { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.stroke(); }
  for (let b = 0; b < 3; b++) { const s = pts[3 + b * 3]; ctx.beginPath(); ctx.moveTo(s[0], s[1]); let bx = s[0], by = s[1]; for (let i = 0; i < 4; i++) { bx += (R(i + b * 9, seed + 5) - .2) * 90 * (b % 2 ? -1 : 1); by += 60 + R(i, seed + 9) * 40; ctx.lineTo(bx, by); } ctx.lineWidth = w * .5; ctx.strokeStyle = '#DDE8FF'; ctx.stroke(); }
}
function sky(t, hz = 420, flashK = 1) {
  const f = flash(t) * flashK; ctx.fillStyle = lg(0, 0, 0, hz + 200, [[0, `rgb(${22 + 90 * f | 0},${27 + 95 * f | 0},${48 + 100 * f | 0})`], [1, `rgb(${58 + 120 * f | 0},${62 + 120 * f | 0},${84 + 110 * f | 0})`]]); ctx.fillRect(-300, -300, W + 600, hz + 700);
  for (let i = 0; i < 9; i++) { const x = ((R(i, 3) * 2400 - 300 + t * (14 + 8 * R(i, 4))) % 2500) - 300; circ(x, 80 + R(i, 5) * 260, 220 + R(i, 6) * 160, `rgba(${14 + 60 * f | 0},${18 + 60 * f | 0},${34 + 60 * f | 0},.6)`); }
}
function skyline(par, base, col, seed, n = 12, wmin = 120, lit = 0) {
  for (let i = 0; i < n; i++) { const x = i * 300 + R(i, seed) * 80 - 250 - par, w = wmin + R(i, seed + 1) * 140, h = 160 + R(i, seed + 2) * 330; ctx.fillStyle = col; ctx.fillRect(x, base - h, w, h + 2);
    if (lit) for (let k = 0; k < 14; k++) if (R(i * 20 + k, seed + 7) > .55) { ctx.fillStyle = lit; ctx.fillRect(x + 12 + (k % 4) * (w - 24) / 4, base - h + 20 + Math.floor(k / 4) * 44, 14, 18); } }
}
function rain(t, k = 1, col = '255,255,255') {
  ctx.lineCap = 'round';
  for (const [n, sp, ln, lw, al, sd] of [[130, 1500, 46, 2, .22, 1], [90, 2100, 80, 3, .3, 7], [26, 2900, 150, 4.5, .35, 13]]) {
    ctx.lineWidth = lw; ctx.strokeStyle = `rgba(${col},${al * k})`; ctx.beginPath();
    for (let i = 0; i < n; i++) { const x = (R(i, sd) * (W + 400) - 200 - t * 380 * (sp / 1500)) % (W + 400), y = (R(i, sd + 2) * (H + 300) + t * sp) % (H + 300) - 150; ctx.moveTo(x, y); ctx.lineTo(x - ln * .2, y + ln); }
    ctx.stroke();
  }
}
function vignette(a = .5) { const g = ctx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }

// ================= SHOTS A, B, C: the canal pump house =================
const beaconOn = t => ((t * 2.7) % 1) < .58 && t < 1.46;
function gaugeV(t) { let v; if (t < .45) v = .45 + .12 * t / .45; else if (t < .8) v = lerp(.57, .76, sm(.45, .8, t)); else if (t < .9) v = lerp(.76, 1.04, sm(.8, .9, t)); else if (t < 1.46) v = 1.04 - Math.abs(Math.sin(t * 70)) * .025; else v = 1.04 * Math.max(0, 1 - (t - 1.46) * 5); return v; }
function gauge(cx, cy, r, v, t, label = true) {
  circ(cx, cy, r * 1.14, '#5E6670', 5); circ(cx, cy, r, '#EFE8D2', 4);
  const a0 = Math.PI * .75, span = Math.PI * 1.5;
  for (const [s, e, c] of [[0, .55, '#4E9A5C'], [.55, .75, '#E0B83C'], [.75, 1, '#C23A36']]) { ctx.beginPath(); ctx.arc(cx, cy, r * .82, a0 + s * span, a0 + e * span); ctx.lineWidth = r * .1; ctx.strokeStyle = c; ctx.lineCap = 'butt'; ctx.stroke(); }
  ctx.lineCap = 'round'; ctx.strokeStyle = INK; for (let i = 0; i <= 10; i++) { const a = a0 + span * i / 10; ctx.lineWidth = i % 5 ? r * .02 : r * .04; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r * .68, cy + Math.sin(a) * r * .68); ctx.lineTo(cx + Math.cos(a) * r * .76, cy + Math.sin(a) * r * .76); ctx.stroke(); }
  if (label) { ctx.fillStyle = INK; ctx.font = `bold ${r * .15 | 0}px 'DejaVu Sans',sans-serif`; ctx.textAlign = 'center'; ctx.fillText('PRESSURE  BAR', cx, cy + r * .5); }
  const a = a0 + span * clamp(v, 0, 1.04); ctx.lineWidth = r * .06; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(cx - Math.cos(a) * r * .14, cy - Math.sin(a) * r * .14); ctx.lineTo(cx + Math.cos(a) * r * .74, cy + Math.sin(a) * r * .74); ctx.stroke();
  ctx.lineWidth = r * .035; ctx.strokeStyle = '#D23A32'; ctx.stroke(); circ(cx, cy, r * .09, '#2C2C34', 3);
}
function room(t) {
  // back wall, floor
  ctx.fillStyle = lg(0, 0, 0, 800, [[0, '#3F4A4C'], [1, '#5A6764']]); ctx.fillRect(0, 0, W, 800); ctx.fillStyle = '#2B2D34'; ctx.fillRect(0, 800, W, 280);
  ctx.fillStyle = '#3C4A52'; ctx.fillRect(0, 560, W, 240); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(0, 556, W, 6);
  for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(255,255,255,.05)'; ctx.fillRect(i * 170 + 30, 0, 6, 800); }
  ctx.strokeStyle = 'rgba(255,255,255,.08)'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(960, 800); ctx.lineTo(i * 300 - 200, 1080); ctx.stroke(); }
  // window, with the storm
  ctx.save(); rr(110, 130, 330, 270, 6); ctx.clip(); const f = flash(t); ctx.fillStyle = `rgb(${24 + 200 * f | 0},${30 + 200 * f | 0},${50 + 190 * f | 0})`; ctx.fillRect(100, 120, 350, 290); rain(t * .6, .8); ctx.restore();
  rr(110, 130, 330, 270, 6); ctx.lineWidth = 9; ctx.strokeStyle = '#8D969B'; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#1F2228'; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(110 + i * 82, 130); ctx.lineTo(110 + i * 82, 400); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(110, 265); ctx.lineTo(440, 265); ctx.stroke();
  // sign
  rr(110, 60, 380, 52, 6); ctx.fillStyle = '#E2B93C'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.fillStyle = INK; ctx.font = "bold 28px 'DejaVu Sans',sans-serif"; ctx.textAlign = 'left'; ctx.fillText('CANAL PUMP STATION 3', 128, 98);
  // ceiling light
  rr(700, 20, 420, 26, 5); ctx.fillStyle = (t < 1.46 && (Math.sin(t * 50) > -.7)) ? '#F5EFD0' : '#6A6E70'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  // outlet pipe up and the plinth
  const sh = t < 1.42 ? shake(t, lerp(1.5, 7, sm(.1, 1.1, t)) + (t > 1.15 ? 6 * Math.exp(-(t - 1.15) * 5) : 0), 1.7) : [0, 0];
  ctx.save(); ctx.translate(sh[0] * .5, sh[1] * .5);
  rr(1085, -20, 100, 520, 10); ctx.fillStyle = lg(1085, 0, 1185, 0, [[0, '#4C8C86'], [.5, '#6FB0A8'], [1, '#3C726E']]); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  for (const y of [90, 300, 470]) { rr(1070, y, 130, 28, 6); ctx.fillStyle = '#7C868C'; ctx.fill(); ctx.stroke(); }
  ctx.restore();
  rr(470, 770, 840, 60, 8); ctx.fillStyle = '#8D8A7E'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); for (let i = 0; i < 20; i++) { poly([[480 + i * 42, 830], [500 + i * 42, 830], [520 + i * 42, 800], [500 + i * 42, 800]], i % 2 ? '#E2B93C' : '#2B2B30', 0); }
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(470, 830, 840, 8);
  // motor + coupling + pump casing (shaking)
  ctx.save(); ctx.translate(sh[0], sh[1]);
  rr(540, 520, 460, 250, 40); ctx.fillStyle = lg(0, 520, 0, 770, [[0, '#5F9BC4'], [.5, '#3E6F96'], [1, '#2C516F']]); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineWidth = 4; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(590 + i * 46, 532); ctx.lineTo(590 + i * 46, 758); ctx.strokeStyle = 'rgba(20,30,60,.45)'; ctx.stroke(); }
  rr(520, 560, 40, 170, 14); ctx.fillStyle = '#7C868C'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.stroke();
  rr(720, 470, 140, 56, 8); ctx.fillStyle = '#C9A640'; ctx.fill(); ctx.stroke(); rr(1000, 600, 70, 110, 6); ctx.fillStyle = '#8D969B'; ctx.fill(); ctx.stroke();
  const spin = t < 1.42 ? (t * 900 * (t < 1.1 ? 1 : Math.max(0, 1 - (t - 1.1) / .32))) % 24 : 0; ctx.save(); rr(1000, 600, 70, 110, 6); ctx.clip(); for (let i = -1; i < 8; i++) { ctx.fillStyle = i % 2 ? '#E2B93C' : '#25252B'; ctx.fillRect(1000, 600 + i * 24 + spin, 70, 12); } ctx.restore(); rr(1000, 600, 70, 110, 6); ctx.stroke();
  circ(1130, 650, 160, lg(980, 500, 1280, 800, [[0, '#B25A3C'], [1, '#6A2E2E']]), 6); circ(1130, 650, 98, '#7C868C', 5); circ(1130, 650, 40, '#4F5860', 4);
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; circ(1130 + Math.cos(a) * 128, 650 + Math.sin(a) * 128, 11, '#9AA2A8', 3); }
  rr(1220, 760, 90, 30, 4); ctx.fillStyle = '#6A2E2E'; ctx.fill(); ctx.stroke();
  ctx.restore();
  // pump pressure gauge on the pipe
  gauge(1135, 360, 54, gaugeV(t), t, false);
  // control panel
  ctx.save(); const ps = (t > 1.1 && t < 1.5) ? shake(t, 4, 2) : [0, 0]; ctx.translate(ps[0], ps[1]);
  rr(1440, 230, 380, 570, 10); ctx.fillStyle = lg(1440, 0, 1820, 0, [[0, '#9AA0A6'], [1, '#737A82']]); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  rr(1470, 262, 320, 190, 8); ctx.fillStyle = (t < 1.2) ? '#10241E' : '#050808'; ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
  if (t < 1.2) { ctx.strokeStyle = '#5CF0A0'; ctx.lineWidth = 4; ctx.beginPath(); for (let i = 0; i <= 40; i++) { const x = 1485 + i * 7.6, y = 360 + Math.sin(i * .8 + t * 14) * (22 + 40 * clamp(t / 1.1)) * (1 + .5 * Math.sin(i * 2.3)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); }
  for (let i = 0; i < 6; i++) { const red = t > .3 + i * .1 && t < 1.46, on = red ? (Math.sin(t * 20 + i) > -.2) : (t < .3); circ(1490 + i * 56, 500, 15, on ? (red ? '#FF3B30' : '#4EE07A') : '#3A2A2A', 4); }
  for (let i = 0; i < 4; i++) { circ(1500 + i * 80, 600, 24, ['#C23A36', '#E2B93C', '#4E9A5C', '#2C2C34'][i], 4); }
  ctx.fillStyle = INK; ctx.fillRect(1470, 690, 320, 6); ctx.fillRect(1470, 720, 220, 6);
  ctx.restore();
  // beacon + red sweep
  const on = beaconOn(t); rr(1540, 150, 100, 26, 4); ctx.fillStyle = '#4A4F55'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(1590, 152, 46, Math.PI, 0); ctx.closePath(); ctx.fillStyle = on ? '#FF5040' : '#6A2A28'; ctx.fill(); ctx.lineWidth = 5; ctx.stroke();
  if (on) { const g = ctx.createRadialGradient(1590, 150, 10, 1590, 150, 700); g.addColorStop(0, 'rgba(255,60,40,.65)'); g.addColorStop(1, 'rgba(255,60,40,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const a = t * 9; ctx.save(); ctx.translate(1590, 150); ctx.rotate(a); ctx.fillStyle = 'rgba(255,80,60,.22)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1200, -150); ctx.lineTo(1200, 150); ctx.fill(); ctx.restore(); ctx.fillStyle = 'rgba(255,40,30,.16)'; ctx.fillRect(0, 0, W, H); }
  else { ctx.fillStyle = `rgba(0,0,10,${t < 1.46 ? .38 : .62})`; ctx.fillRect(0, 0, W, H); }
}
function sparks(t) {
  const bursts = [[1.15, 1], [1.27, .7], [1.37, .5]], ox = 1630, oy = 520;
  const arc = t > 1.15 && t < 1.46;
  if (arc) { const g = ctx.createRadialGradient(ox, oy, 5, ox, oy, 320); g.addColorStop(0, 'rgba(255,250,200,.9)'); g.addColorStop(1, 'rgba(255,190,60,0)'); ctx.fillStyle = g; ctx.fillRect(ox - 400, oy - 400, 800, 800);
    const fr = Math.floor(t * 40); for (let k = 0; k < 4; k++) { ctx.beginPath(); let x = ox + (R(fr + k, 3) - .5) * 60, y = oy + (R(fr + k, 4) - .5) * 60; ctx.moveTo(x, y); for (let i = 0; i < 6; i++) { x += (R(fr * 7 + k * 5 + i, 5) - .5) * 110; y += (R(fr * 7 + k * 5 + i, 6) - .5) * 110; ctx.lineTo(x, y); } ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(120,180,255,.5)'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); } }
  ctx.lineCap = 'round';
  bursts.forEach(([t0, k], b) => { const n = Math.floor(90 * k); for (let i = 0; i < n; i++) { const age = t - t0; if (age < 0) continue; const life = .35 + R(i, b + 20) * .5; if (age > life) continue; const ang = R(i, b + 1) * TAU, sp = 300 + R(i, b + 2) * 1100, vx = Math.cos(ang) * sp, vy = Math.sin(ang) * sp - 200;
      const x = ox + vx * age, y = oy + vy * age + 1500 * age * age, x2 = x - vx * .03, y2 = y - (vy + 3000 * age) * .03; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.lineWidth = 5 * (1 - age / life) + 1.5; ctx.strokeStyle = R(i, b + 4) > .4 ? '#FFE27A' : '#FFFFFF'; ctx.globalAlpha = 1 - age / life; ctx.stroke(); ctx.globalAlpha = 1; } });
  if (t > 1.3) for (let i = 0; i < 6; i++) { const age = t - 1.3 - i * .03; if (age < 0) continue; circ(ox + (R(i, 8) - .5) * 80 + age * 30, oy - 60 - age * 240, 30 + age * 150, `rgba(60,60,66,${.5 * (1 - clamp(age / .6))})`); }
  // the flange leak
  if (t > .98 && t < 1.5) for (let i = 0; i < 40; i++) { const age = ((t - .98) * 3 + i / 40) % 1 * .5, vx = 500 + R(i, 4) * 500, vy = -300 + R(i, 5) * 200; const x = 1200 + vx * age * (R(i, 6) > .5 ? 1 : -.5), y = 400 + vy * age + 1400 * age * age; circ(x, y, 6 + R(i, 7) * 6, 'rgba(225,240,250,.85)'); }
}
function shotA(t) { const k = t / .75, z = lerp(1, 1.1, k), sh = shake(t, 2 + 4 * k, 1.3); ctx.save(); ctx.translate(960 + sh[0], 560 + sh[1]); ctx.scale(z, z); ctx.translate(-1000, -560); room(t); ctx.restore(); }
function shotB(t) {
  const lt = t - .75, v = gaugeV(t), sh = shake(t, 3 + (lt > .05 && lt < .2 ? 14 : 3), 1.6);
  ctx.fillStyle = '#2C3338'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = lg(0, 0, 0, H, [[0, '#4B5A5C'], [1, '#2A3235']]); ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(sh[0], sh[1]); rr(560, 0, 800, H, 0); ctx.fillStyle = '#6A7278'; ctx.fillRect(660, -20, 90, H + 40); ctx.restore();
  ctx.save(); ctx.translate(sh[0], sh[1]); gauge(960, 560, 380, v, t); ctx.restore();
  const on = beaconOn(t);
  if (on) { ctx.fillStyle = 'rgba(255,40,30,.28)'; ctx.fillRect(0, 0, W, H); } else { ctx.fillStyle = 'rgba(0,0,10,.4)'; ctx.fillRect(0, 0, W, H); }
  if (lt > .05) { const a = clamp(1 - (lt - .05) * 6); ctx.fillStyle = `rgba(255,255,255,${.5 * a})`; ctx.fillRect(0, 0, W, H); }
  if (lt > .08 && lt < .4) { ctx.lineWidth = 8; ctx.strokeStyle = '#FFFFFF'; for (let i = 0; i < 5; i++) { const a = -0.45 - i * .2 + R(i, 2) * .1; ctx.beginPath(); ctx.moveTo(960 + Math.cos(a) * 395, 560 + Math.sin(a) * 395 + 40); ctx.lineTo(960 + Math.cos(a) * 470, 560 + Math.sin(a) * 470 + 40); ctx.stroke(); } }
}
function shotC(t) {
  const lt = t - 1.15, z = lerp(1.5, 1.8, lt / .45), sh = shake(t, 8 + 10 * Math.exp(-lt * 6), 1.4);
  ctx.save(); ctx.translate(960 + sh[0], 600 + sh[1]); ctx.scale(z, z); ctx.translate(-1330, -560); room(t); sparks(t); ctx.restore();
  if (lt < .06) { ctx.fillStyle = `rgba(255,255,230,${.8 * (1 - lt / .06)})`; ctx.fillRect(0, 0, W, H); }
}

// ================= SHOTS D, E, F, G: the canal wall =================
const WALL = { cx: 1000, cy: 690, cols: 8, rows: 3, x0: -80, pw: 260, y0: 460, ph: 153 };
function bulgeAmt(t) { return 0.2 * sm(1.65, 3.15, t) + .012 * Math.sin(t * 38) * sm(2.1, 3.1, t); }
function warp(x, y, b) { const dx = x - WALL.cx, dy = y - WALL.cy, g = Math.exp(-dx * dx / (2 * 620 * 620) - dy * dy / (2 * 240 * 240)); const k = 1 + b * g; return [WALL.cx + dx * k, WALL.cy + dy * k, g]; }
// the cracks: a main horizontal one, one up, one down, branches
const CRACKS = (() => { const out = []; const mk = (x, y, ang, len, seg, t0, dur, seed, spread = .5) => { const pts = [[x, y]]; let a = ang; for (let i = 0; i < seg; i++) { a += (R(i, seed) - .5) * spread; x += Math.cos(a) * len / seg; y += Math.sin(a) * len / seg; pts.push([x, y]); } out.push({ pts, t0, dur }); };
  mk(1000, 690, Math.PI, 780, 16, L.cracks[0], .9, 1); mk(1000, 690, 0, 800, 16, L.cracks[0] + .05, .9, 2); mk(1000, 690, -Math.PI / 2, 250, 8, L.cracks[1], .6, 3); mk(1000, 690, Math.PI / 2, 230, 8, L.cracks[1] + .05, .6, 4);
  mk(740, 700, -2.3, 260, 8, L.cracks[2], .6, 5); mk(1290, 690, -.9, 260, 8, L.cracks[2] + .05, .6, 6); mk(1180, 700, .9, 220, 7, L.cracks[3], .5, 7); mk(820, 695, 2.3, 230, 7, L.cracks[3], .5, 8); mk(560, 700, -2.6, 200, 6, L.cracks[4], .5, 9); mk(1450, 690, .6, 220, 6, L.cracks[4], .5, 10); mk(1000, 480, 2.5, 330, 8, L.cracks[5], .5, 11); mk(1000, 480, .6, 330, 8, L.cracks[5], .5, 12);
  return out; })();
function crackPts(c, t) { const k = clamp((t - c.t0) / c.dur), n = (c.pts.length - 1) * k, whole = Math.floor(n), res = c.pts.slice(0, whole + 1); if (whole < c.pts.length - 1) { const a = c.pts[whole], b = c.pts[whole + 1], f = n - whole; res.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f)]); } return res; }
function panelPts(c, r, b, m = 5) { const x = WALL.x0 + c * WALL.pw, y = WALL.y0 + r * WALL.ph, w = WALL.pw, h = WALL.ph, pts = []; for (let i = 0; i < m; i++) pts.push([x + w * i / m, y]); for (let i = 0; i < m; i++) pts.push([x + w, y + h * i / m]); for (let i = 0; i < m; i++) pts.push([x + w - w * i / m, y + h]); for (let i = 0; i < m; i++) pts.push([x, y + h - h * i / m]); return pts.map(p => warp(p[0], p[1], b)); }
const slabVel = (c, r) => { const cx = WALL.x0 + (c + .5) * WALL.pw, cy = WALL.y0 + (r + .5) * WALL.ph, d = Math.hypot(cx - WALL.cx, cy - WALL.cy); return { cx, cy, delay: clamp((Math.abs(c - 3.5) - .5) * .12, 0, .5), vx: (cx - WALL.cx) * 2.4 + (R(c * 3 + r, 4) - .5) * 400, vy: (cy - WALL.cy) * 2.2 - 350 + R(c * 3 + r, 5) * -300, spin: (R(c * 3 + r, 6) - .5) * 7, z: 2 + R(c * 3 + r, 7) * 2.2 }; };
function wallScene(t, tb) {  // tb: seconds since the burst (<0 before)
  sky(t, 430); ctx.save(); ctx.translate(0, 0); skyline(0, 470, '#222B42', 5, 11, 140, 'rgba(240,200,110,.55)'); ctx.restore();
  if (flash(t) > .6 && t < 3.0) { ctx.save(); bolt(1480, -20, 420, Math.floor(t * 3), 9); ctx.restore(); }
  const b = bulgeAmt(Math.min(t, 3.2)), sur = sm(1.6, 3.2, t);
  // the water behind the wall, heaving over the coping
  ctx.beginPath(); ctx.moveTo(-200, 520); for (let x = -200; x <= W + 200; x += 40) ctx.lineTo(x, 400 - 28 * sur - 18 * Math.sin(x * .011 + t * 6) - 10 * Math.sin(x * .027 - t * 9)); ctx.lineTo(W + 200, 520); ctx.closePath(); ctx.fillStyle = '#5A4C3A'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  for (let i = 0; i < 26; i++) { const x = (i * 83 + t * 160) % (W + 200) - 100, y = 396 - 28 * sur - 18 * Math.sin(x * .011 + t * 6) - 10 * Math.sin(x * .027 - t * 9); circ(x, y + 6, 10 + R(i, 3) * 14, 'rgba(240,244,238,.9)'); }
  // ground
  ctx.fillStyle = lg(0, 900, 0, 1080, [[0, '#3A3C48'], [1, '#262833']]); ctx.fillRect(0, 900, W, 180);
  // slab-less wall
  const breaking = tb > 0;
  if (breaking) surge(tb);
  for (let c = 0; c < WALL.cols; c++) for (let r = 0; r < WALL.rows; r++) {
    const sv = slabVel(c, r), τ = tb - sv.delay; if (breaking && τ > 0) continue;
    const pts = panelPts(c, r, b), g = pts.reduce((a, p) => a + p[2], 0) / pts.length; poly(pts, lg(0, pts[0][1], 0, pts[0][1] + WALL.ph, [[0, `hsl(42 ${10 + 8 * g}% ${66 + 14 * g}%)`], [1, `hsl(40 8% ${48 + 14 * g}%)`]]), 5 + 3 * g);
    // stains, weep holes
    const q = pts[0], s = R(c * 5 + r, 9); ctx.fillStyle = 'rgba(40,36,30,.18)'; ctx.fillRect(q[0] + 30 + s * 120, q[1] + 6, 14 + s * 10, WALL.ph * (.5 + s * .4)); if (R(c + r * 7, 3) > .5) circ(q[0] + 70 + s * 90, pts[pts.length - 6 - ((r * 3 + c) % 3)][1] - 30, 10, '#1E1A26'); if (R(c * 2 + r, 8) > .6) { ctx.fillStyle = 'rgba(70,110,60,.5)'; ctx.fillRect(q[0] + 20, q[1] + WALL.ph - 22, 90 + s * 60, 16); }
  }
  // coping on the old wall (warped top strip) and the cracks
  if (!breaking) { const top = []; for (let x = WALL.x0; x <= W + 100; x += 52) top.push(warp(x, WALL.y0, b)); const bot = []; for (let x = W + 100; x >= WALL.x0; x -= 52) bot.push(warp(x, WALL.y0 - 38, b)); poly(top.concat(bot), '#D6D1C2', 5);
    for (const c of CRACKS) { const pts = crackPts(c, t); if (pts.length < 2) continue; const wp = pts.map(p => warp(p[0], p[1], b)); ctx.beginPath(); wp.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.lineWidth = 15; ctx.strokeStyle = 'rgba(150,215,255,.35)'; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#120D1C'; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#7ACBF0'; ctx.stroke(); }
    jets(t, b); }
}
function jets(t, b) {
  ctx.lineCap = 'round';
  const ids = [[0, 5, 1.75], [0, 12, 2.15], [1, 8, 2.35], [0, 3, 2.1], [2, 6, 2.6], [3, 5, 2.8], [4, 4, 2.9], [5, 6, 3.0], [7, 8, 2.7], [8, 3, 2.9], [10, 5, 3.05], [11, 5, 3.1], [6, 4, 2.7], [9, 3, 3.0]];
  ids.forEach(([ci, pi, t0], j) => { const c = CRACKS[ci], p = c.pts[Math.min(pi, c.pts.length - 1)]; if (t < Math.max(t0, c.t0 + c.dur * pi / (c.pts.length - 1))) return; const w = warp(p[0], p[1], b), strength = clamp((t - t0) / .8) * .8 + .2, ts = Math.max(t0, c.t0 + c.dur * pi / (c.pts.length - 1));
    const n = 22; for (let i = 0; i < n; i++) { const per = .5 + R(i, j) * .3, age = ((t - ts) * 2.2 + i / n * per) % per; const sx = (R(i, j + 20) - .5) * 520 * strength, sy = -160 - R(i, j + 21) * 380 * strength; const x = w[0] + sx * age * 1.6, y = w[1] + sy * age + 2100 * age * age, x2 = w[0] + sx * (age - .03) * 1.6, y2 = w[1] + sy * (age - .03) + 2100 * (age - .03) * (age - .03); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.lineWidth = (7 + 9 * strength) * (1 - age / per * .5); ctx.strokeStyle = 'rgba(214,230,236,.9)'; ctx.stroke(); }
    // a sheet running down the wall from the crack
    ctx.fillStyle = 'rgba(120,150,160,.5)'; ctx.fillRect(w[0] - 10 * strength, w[1], 20 * strength, Math.min(240, (t - ts) * 400)); });
  // puddle growing
  const pw = clamp((t - 1.9) / 1.3); ctx.fillStyle = `rgba(80,100,112,${.6 * pw})`; ctx.beginPath(); ctx.ellipse(1000, 990, 900 * pw, 55 * pw + 4, 0, 0, TAU); ctx.fill();
  // chunks popping off
  for (let i = 0; i < 22; i++) { const t0 = 2.3 + R(i, 3) * .85; if (t < t0) continue; const age = t - t0, ox = 700 + R(i, 4) * 600, oy = 650 + (R(i, 5) - .5) * 200, vx = (R(i, 6) - .5) * 700, vy = -200 - R(i, 7) * 400, x = ox + vx * age, y = oy + vy * age + 2000 * age * age; if (y > 1060) continue; ctx.save(); ctx.translate(x, y); ctx.rotate(age * (R(i, 8) - .5) * 14); poly([[-14, -10], [12, -14], [16, 10], [-10, 14]], '#B9B4A6', 3); ctx.restore(); }
}
function surge(τ) {  // the water bursting through (τ = seconds after the burst)
  const cx = WALL.cx, cy = WALL.cy, rad = 260 + 2600 * Math.pow(τ, .7);
  const edge = (r, off) => { ctx.beginPath(); for (let i = 0; i <= 64; i++) { const a = i / 64 * TAU, rr_ = r * (1 + .16 * Math.sin(a * 5 + off) + .1 * Math.sin(a * 9 - off * 2) + .06 * Math.sin(a * 17 + τ * 10)); const x = cx + Math.cos(a) * rr_ * 1.35, y = cy + Math.sin(a) * rr_ * .85; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); };
  edge(rad * 1.04, 1); ctx.fillStyle = '#E8EEE8'; ctx.fill(); edge(rad, 1.5); ctx.fillStyle = '#7A6A50'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  edge(rad * .72, 2.3); ctx.fillStyle = '#5C4F3B'; ctx.fill(); edge(rad * .38, 3); ctx.fillStyle = '#3B3226'; ctx.fill();
  ctx.lineCap = 'round'; for (let i = 0; i < 50; i++) { const a = R(i, 3) * TAU, r0 = rad * (.1 + .5 * R(i, 4)), r1 = r0 + rad * (.15 + .3 * R(i, 5)); ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0 * 1.35, cy + Math.sin(a) * r0 * .85); ctx.lineTo(cx + Math.cos(a) * r1 * 1.35, cy + Math.sin(a) * r1 * .85); ctx.lineWidth = 4 + 10 * R(i, 6); ctx.strokeStyle = `rgba(230,236,230,${.3 + .4 * R(i, 7)})`; ctx.stroke(); }
  for (let i = 0; i < 90; i++) { const a = R(i, 9) * TAU, sp = 700 + R(i, 10) * 2600, d = sp * τ * (.6 + .4 * R(i, 11)), x = cx + Math.cos(a) * d * 1.3, y = cy + Math.sin(a) * d * .8 + 900 * τ * τ; circ(x, y, 6 + 38 * Math.min(1, τ * 1.6) * R(i, 12), `rgba(236,242,236,${.85 * (1 - clamp(τ / 1.2))})`); }
}
function slabs(t, tb) {
  for (let c = 0; c < WALL.cols; c++) for (let r = 0; r < WALL.rows; r++) { const sv = slabVel(c, r), τ = tb - sv.delay; if (τ <= 0) continue; const b = bulgeAmt(3.2), pts = panelPts(c, r, b), s = 1 + sv.z * τ * .3;
    ctx.save(); ctx.translate(sv.cx + sv.vx * τ, sv.cy + sv.vy * τ + 1300 * τ * τ); ctx.rotate(sv.spin * τ); ctx.scale(s, s); ctx.translate(-sv.cx, -sv.cy); poly(pts.map(p => [p[0] + (R(c, r) - .5) * 0, p[1]]), '#BEB8A8', 5 / s + 2); ctx.fillStyle = 'rgba(30,26,40,.25)'; ctx.fillRect(sv.cx - 60, sv.cy - 10, 120, 10); ctx.restore(); }
  // dust
  for (let i = 0; i < 18; i++) { const a = R(i, 2) * TAU, d = 300 + 1700 * tb * (.5 + R(i, 3)); circ(WALL.cx + Math.cos(a) * d * 1.3, WALL.cy + Math.sin(a) * d * .8 - 80 * tb, 60 + 130 * tb, `rgba(190,185,170,${.3 * (1 - clamp(tb / .8))})`); }
}
function shotWall(t, cam) {
  const tb = t - 3.2; ctx.save(); const sh = cam.sh; ctx.translate(960 + sh[0], 600 + sh[1]); ctx.rotate(cam.rot || 0); ctx.scale(cam.z, cam.z); ctx.translate(-cam.x, -cam.y); wallScene(t, tb); if (tb > 0) slabs(t, tb); ctx.restore();
}
function shotD(t) { const k = (t - 1.6) / .7; shotWall(t, { x: 960, y: 600, z: lerp(1, 1.1, k), sh: shake(t, 3 + 4 * k, 1.2) }); rain(t, 1); ctx.fillStyle = `rgba(210,225,255,${.22 * flash(t)})`; ctx.fillRect(0, 0, W, H); }
function shotE(t) { const k = (t - 2.3) / .5; shotWall(t, { x: 960, y: 700, z: lerp(2.2, 2.6, k), sh: shake(t, 8 + 10 * k, 1.5) }); rain(t, .8); ctx.fillStyle = `rgba(210,225,255,${.2 * flash(t)})`; ctx.fillRect(0, 0, W, H); }
function shotF(t) { const k = (t - 2.8) / .4; shotWall(t, { x: 1000, y: 640, z: lerp(1.15, 1.3, k), sh: shake(t, 12 + 8 * k, 1.8), rot: .02 * Math.sin(t * 20) * k }); rain(t, 1); ctx.fillStyle = `rgba(210,225,255,${.22 * flash(t)})`; ctx.fillRect(0, 0, W, H); }
function shotG(t) {
  const tb = t - 3.2, amp = 44 * Math.exp(-tb * 2.5) + 10, k = tb / .65;
  shotWall(t, { x: 1000, y: 640, z: lerp(1.2, 1.9, k), sh: shake(t, amp, 2), rot: .04 * Math.sin(t * 17) * Math.exp(-tb * 2) });
  // full-screen foam streaks as the water comes at the lens
  const fs = sm(.3, .65, tb); if (fs > 0) { ctx.save(); ctx.globalAlpha = fs; ctx.fillStyle = '#6C5C44'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { const a = R(i, 1) * TAU, d = ((tb * 1.4 + R(i, 2)) % 1) * 1500 + 100; ctx.beginPath(); ctx.moveTo(960 + Math.cos(a) * d * .3, 540 + Math.sin(a) * d * .2); ctx.lineTo(960 + Math.cos(a) * d, 540 + Math.sin(a) * d * .65); ctx.lineWidth = 6 + d * .03; ctx.strokeStyle = `rgba(238,242,236,${.55 * R(i, 3)})`; ctx.stroke(); } for (let i = 0; i < 40; i++) { const a = R(i, 5) * TAU, d = ((tb * 1.2 + R(i, 6)) % 1) * 1300 + 60; circ(960 + Math.cos(a) * d * 1.2, 540 + Math.sin(a) * d * .7, 10 + d * .08, 'rgba(240,244,238,.9)'); } ctx.restore(); }
  rain(t, .7); const wf = clamp(1 - tb / .09); if (wf > 0) { ctx.fillStyle = `rgba(255,255,250,${wf})`; ctx.fillRect(0, 0, W, H); }
  if (tb > 0 && tb < .55) { const r = tb * 2600; ctx.beginPath(); ctx.ellipse(960, 640, r * 1.3, r * .8, 0, 0, TAU); ctx.lineWidth = 16 * (1 - tb / .55); ctx.strokeStyle = `rgba(255,255,255,${.7 * (1 - tb / .55)})`; ctx.stroke(); }
  ctx.fillStyle = `rgba(215,228,255,${.3 * flash(t)})`; ctx.fillRect(0, 0, W, H);
}

// ================= SHOTS H, I: the flood through the estate =================
const th = x => L.T0 + (x - L.x0) / L.v, xf = t => L.x0 + L.v * (t - L.T0);
function Hf(x, t) {  // flood depth (px) at world x
  const f = xf(t), d = f - x; if (d < -130) return 0; const gush = 150 * Math.exp(-(Math.max(x, 170) - 170) / 300) * Math.exp(-(t - L.T0) / 7);
  let h = (d > 0 ? 150 + 140 * Math.exp(-d / 520) + gush : 0) * 1; const toe = sm(-130, 0, -d >= 0 ? -d - 0 : 0); if (d <= 0) h = 0;
  const hump = (d > 0 ? 280 * Math.exp(-Math.pow((d - 150) / 190, 2)) : 0);
  return (h + hump) * sm(0, 150, d) + (d > 0 ? Math.sin(x * .021 - t * 10) * 6 + Math.sin(x * .049 - t * 14) * 3.5 : 0) * sm(0, 150, d);
}
const ys = (x, t) => 800 - Hf(x, t);
function hdbBlock(x, y, w, floors, fh, col, wcol, seed, lit, t, front) {
  ctx.fillStyle = col; ctx.fillRect(x, y, w, floors * fh); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.strokeRect(x, y, w, floors * fh);
  const cols = Math.floor(w / 84);
  for (let f = 0; f < floors; f++) { ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(x, y + f * fh + fh * .64, w, fh * .1); for (let i = 0; i < cols; i++) { const wx = x + 20 + i * 84, wy = y + f * fh + fh * .14, on = lit && R(i + f * 17, seed) > .55 && (front === undefined || wx > front);
      if (f === floors - 1) { ctx.fillStyle = '#26242E'; ctx.fillRect(wx, wy, 56, fh * .84); ctx.lineWidth = 3; ctx.strokeRect(wx, wy, 56, fh * .84); } else { ctx.fillStyle = on ? '#F0C766' : wcol; ctx.fillRect(wx, wy, 56, fh * .46); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(wx, wy, 56, fh * .46); } } }
  ctx.fillStyle = '#9A9486'; ctx.fillRect(x - 6, y - 14, w + 12, 16); ctx.lineWidth = 4; ctx.strokeRect(x - 6, y - 14, w + 12, 16);
}
function houseBody(i) {
  const cols = ['#D6C8AE', '#D9B8A8', '#B8C6A8', '#C8C0D6', '#E0CFA0'], c = cols[i % 5], lit = i % 2 === 0;
  ctx.fillStyle = c; ctx.fillRect(-105, -170, 210, 170); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.strokeRect(-105, -170, 210, 170);
  poly([[-128, -170], [0, -268], [128, -170]], '#A8503A', 5); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(-105, -170, 210, 12);
  ctx.fillStyle = '#4A3326'; ctx.fillRect(-82, -104, 50, 104); ctx.strokeRect(-82, -104, 50, 104);
  ctx.fillStyle = lit ? '#F0C766' : '#34405A'; ctx.fillRect(10, -138, 66, 56); ctx.strokeRect(10, -138, 66, 56); ctx.beginPath(); ctx.moveTo(43, -138); ctx.lineTo(43, -82); ctx.moveTo(10, -110); ctx.lineTo(76, -110); ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#7C7468'; ctx.fillRect(-92, -6, 76, 6);
}
function carDraw(col) {
  poly([[-148, -14], [-150, -56], [-100, -62], [-62, -108], [64, -108], [104, -62], [148, -52], [150, -14]], col, 6);
  poly([[-54, -98], [-82, -62], [-8, -62], [-8, -98]], '#1D2336', 4); poly([[6, -98], [6, -62], [94, -62], [60, -98]], '#1D2336', 4);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-140, -52, 280, 8); circ(144, -38, 9, '#F5E27A', 3); circ(-146, -38, 7, '#E03C32', 3);
  for (const x of [-92, 92]) { circ(x, -14, 31, '#1B1A1E', 5); circ(x, -14, 13, '#8C8C96', 3); }
}
function lampDraw(on) { ctx.fillStyle = '#59616B'; ctx.fillRect(-7, -320, 14, 320); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(-7, -320, 14, 320); ctx.beginPath(); ctx.moveTo(0, -320); ctx.quadraticCurveTo(14, -358, 70, -350); ctx.lineWidth = 12; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#59616B'; ctx.stroke(); rr(52, -356, 56, 16, 6); ctx.fillStyle = on ? '#FFF2B0' : '#8E96A0'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
function treeDraw(f) { ctx.fillStyle = '#5A4030'; ctx.fillRect(-12, -200, 24, 200); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.strokeRect(-12, -200, 24, 200); for (const [x, y, r, c] of [[-50, -250, 74, '#2F5A3A'], [48, -262, 82, '#3A6A44'], [0, -320, 92, '#2F5A3A'], [-12, -230, 62, '#3E7248']]) circ(x, y, r, c, 5); }
function fallAng(τ, dir) { return dir * (Math.PI / 2 * .98) * Math.pow(clamp(τ / .9), 2); }
const SP = [], DB = []; // spray and debris, built once
for (let i = 0; i < 420; i++) { const tb = L.T0 + R(i, 1) * 3.05, x = xf(tb) + (R(i, 2) - .5) * 120; SP.push({ tb, x, vx: 150 + R(i, 3) * 650, vy: -250 - R(i, 4) * 800, life: .8 + R(i, 5) * .9, r: 5 + R(i, 6) * 13 }); }
for (let i = 0; i < 160; i++) { const tb = L.T0 + .15 + R(i, 11) * 3, x = xf(tb) + (R(i, 12) - .5) * 160; DB.push({ tb, x, vx: 250 + R(i, 13) * 800, vy: -300 - R(i, 14) * 800, life: 1.2 + R(i, 15) * 1.2, w: 10 + R(i, 16) * 30, h: 6 + R(i, 17) * 14, c: ['#6B4A32', '#A6A092', '#8F4A3A', '#EDE6D4', '#4A4E5C'][Math.floor(R(i, 18) * 5)], sp: (R(i, 19) - .5) * 16 }); }
function flood(t, cx, z, zcy, sh) {
  const f = xf(t), ground = 800; ctx.save(); ctx.translate(960 + sh[0], zcy + sh[1]); ctx.scale(z, z); ctx.translate(-960, -zcy); const lay = par => ctx.translate(-cx * par, 0);
  ctx.save(); sky(t, 600, 1); lay(.12); skyline(0, 640, '#1D263C', 5, 14, 150, 'rgba(240,200,110,.4)'); ctx.restore();
  ctx.save(); const fl = flash(t); if (fl > .5 && (t < 4.3 || (t > 5.1 && t < 5.4) || (t > 6 && t < 6.3))) bolt(t < 4.3 ? 900 : t < 5.4 ? 1500 : 500, -40, 520, Math.floor(t * 3), 10); ctx.restore();
  ctx.save(); lay(.3); for (let i = 0; i < 9; i++) hdbBlock(i * 520 - 300 + R(i, 3) * 60, 330 + R(i, 2) * 90, 340, 8, 52, '#363E58', '#252C42', i + 3, true, t, (f - cx) * 0); ctx.restore();
  ctx.save(); lay(.6); for (let i = 0; i < 7; i++) hdbBlock(i * 700 - 200, 260 + R(i, 5) * 70, 380, 8, 66, '#565B72', '#30364A', i + 9, true, t, f * .6 - cx * .6 - 200); ctx.restore();
  // ground and road (par 1)
  ctx.fillStyle = lg(0, 780, 0, 1080, [[0, '#4A4A58'], [.3, '#32333E'], [1, '#22232C']]); ctx.fillRect(-300, 800, W + 600, 300); ctx.fillStyle = '#5E5E6A'; ctx.fillRect(-300, 800, W + 600, 22); ctx.fillStyle = INK; ctx.fillRect(-300, 820, W + 600, 4);
  ctx.save(); lay(1); ctx.fillStyle = 'rgba(230,220,160,.55)'; for (let i = -2; i < 40; i++) { const x = i * 190; ctx.fillRect(x, 975, 110, 10); } 
  // near HDB blocks
  hdbBlock(2750, -80, 760, 11, 80, '#8F8B98', '#3B4260', 21, true, t, f); hdbBlock(3560, -160, 760, 12, 80, '#7F7C8C', '#323852', 22, true, t, f);
  ctx.fillStyle = '#6C6A78'; for (let i = 0; i < 8; i++) ctx.fillRect(2780 + i * 90, 740, 30, 60);
  // intact trees, lamps, houses, cars
  L.trees.forEach((x, i) => { if (f > x - 40) return; ctx.save(); ctx.translate(x, 800); treeDraw(); ctx.restore(); });
  L.lamps.forEach((l, i) => { if (f > l.x - 20) return; ctx.save(); ctx.translate(l.x, 800); lampDraw(true); ctx.restore(); });
  L.houses.forEach((x, i) => { const t0 = th(x - 100); if (t >= t0) return; ctx.save(); ctx.translate(x + (t > t0 - .3 ? shake(t, 3, 3)[0] : 0), 800); houseBody(i); ctx.restore(); });
  L.cars.forEach((c, i) => { if (t >= th(c.x - 60)) return; ctx.save(); ctx.translate(c.x, c.y); carDraw(c.c); ctx.restore(); });
  ctx.restore();
  // the canal wall stub (par 1) and the canal behind it
  ctx.save(); lay(1);
  const yc = ys(170, t) - 4; ctx.beginPath(); ctx.moveTo(-1400, yc); for (let x = -1400; x <= 180; x += 30) ctx.lineTo(x, yc - 8 * Math.sin(x * .02 - t * 9) - 14 * Math.sin(x * .007 + t * 5)); ctx.lineTo(180, 900); ctx.lineTo(-1400, 900); ctx.closePath(); ctx.fillStyle = lg(0, yc, 0, 900, [[0, '#76664B'], [1, '#3C3326']]); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke();
  poly([[40, 800], [40, 560], [90, 548], [120, 590], [150, 570], [175, 640], [150, 700], [185, 760], [170, 800]], '#C7C2B4', 6); ctx.fillStyle = 'rgba(40,36,30,.2)'; ctx.fillRect(60, 580, 12, 220); ctx.restore();
  // the water body
  ctx.save(); lay(1); const x1 = f + 120, N = 90; ctx.beginPath(); ctx.moveTo(-100, 1100); ctx.lineTo(-100, ys(-100 + 0, t)); const x0 = cx; 
  for (let i = 0; i <= N; i++) { const x = cx - 100 + (Math.min(x1, cx + 2100) - (cx - 100)) * i / N; if (x > f) break; ctx.lineTo(x, ys(x, t)); }
  const ft = ys(f, t); ctx.bezierCurveTo(f + 20, ft - 40, f + 90, ft - 80, f + 110, ft - 30); ctx.bezierCurveTo(f + 130, ft + 20, f + 125, 800, f + 118, 800); ctx.lineTo(f - 100, 1100); ctx.lineTo(-100, 1100); ctx.closePath(); ctx.restore();
  ctx.save(); lay(1); ctx.beginPath(); const first = cx - 120; ctx.moveTo(first, 1100); ctx.lineTo(first, ys(Math.max(first, 170), t));
  for (let x = first; x <= f; x += 18) ctx.lineTo(x, ys(Math.max(x, 170), t)); ctx.bezierCurveTo(f + 20, ft - 40, f + 90, ft - 90, f + 112, ft - 28); ctx.bezierCurveTo(f + 132, ft + 30, f + 126, 790, f + 120, 800); ctx.lineTo(f - 90, 1100); ctx.closePath();
  ctx.fillStyle = lg(0, 480, 0, 1080, [[0, '#8A7856'], [.35, '#6A5A42'], [1, '#3A3024']]); ctx.globalAlpha = .93; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  // streaks
  ctx.save(); ctx.clip(); ctx.lineCap = 'round'; for (let i = 0; i < 70; i++) { const spd = 600 + R(i, 3) * 700, x = (R(i, 1) * 2600 + t * spd) % 2600 + cx - 300, y = 640 + R(i, 2) * 460, ln = 80 + R(i, 4) * 220; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + ln, y); ctx.lineWidth = 4 + 5 * R(i, 5); ctx.strokeStyle = `rgba(214,196,150,${.22 + .25 * R(i, 6)})`; ctx.stroke(); } ctx.restore();
  // foam along the surface, around the crest, and down the front
  for (let i = 0; i < 120; i++) { const x = first + R(i, 1) * (f - first + 100), d = f - x; if (d < -90) continue; const y = ys(x, t) + (R(i, 2) - .5) * 16 + (d < 120 ? -20 * (1 - d / 120) : 0); circ(x, y, 7 + R(i, 3) * 16 * (d < 400 ? 1.6 : 1), `rgba(240,244,238,${d < 500 ? .95 : .65})`); }
  for (let i = 0; i < 60; i++) { const x = f - 150 + R(i, 5) * 160, y = ys(x, t); circ(x, y + (R(i, 6) - .3) * 30, 10 + R(i, 7) * 22, 'rgba(244,246,240,.95)'); }
  for (let i = 0; i < 14; i++) { const k = R(i, 15); circ(f + 4 - 90 * k, lerp(800, 1060, k), 10 + R(i, 7) * 18, 'rgba(240,244,238,.75)'); }
  ctx.restore();
  // swept things, drawn over the water: houses (collapsing), cars, lamps, trees
  ctx.save(); lay(1);
  L.houses.forEach((x, i) => { const t0 = th(x - 100); if (t < t0) return; const τ = t - t0 - .18; if (τ < 0) { ctx.save(); ctx.translate(x + shake(t, 6, 3)[0], 800); houseBody(i); ctx.restore(); return; }
    const pieces = []; for (let c = 0; c < 3; c++) for (let r = 0; r < 2; r++) pieces.push([-70 + 70 * c, -127 + 85 * r + 0, 70, 85, 0]); pieces.push([-64, -219, 0, 0, 1], [64, -219, 0, 0, 2]);
    pieces.forEach((p, k) => { const s = i * 10 + k, vx = 280 + R(s, 3) * 360, up = 250 + R(s, 4) * 500 + (p[4] ? 350 : 0), wx = x + p[0] + vx * τ, sy = ys(wx, t) + 25 + R(s, 5) * 30; let wy = 800 + p[1];
      wy = lerp(wy, sy - (p[4] ? 20 : 0), sm(0, .9, τ)) - (τ < 1 ? up * 3.6 * τ * (1 - τ) : 0) + (τ > 1 ? Math.sin(t * 5 + s) * 7 : 0);
      ctx.save(); ctx.translate(wx, wy); ctx.rotate((R(s, 6) - .5) * 9 * Math.min(τ, 1.2)); ctx.translate(-p[0], -p[1]); ctx.beginPath();
      if (p[4] === 0) ctx.rect(p[0] - 35, p[1] - 42.5, 70, 85); else if (p[4] === 1) { ctx.moveTo(-140, -168); ctx.lineTo(0, -270); ctx.lineTo(0, -290); ctx.lineTo(-140, -290); ctx.closePath(); } else { ctx.moveTo(0, -270); ctx.lineTo(140, -168); ctx.lineTo(140, -290); ctx.lineTo(0, -290); ctx.closePath(); }
      ctx.save(); ctx.clip(); houseBody(i); ctx.restore(); ctx.restore(); });
    // the remains of the ground floor, sunk
  });
  L.cars.forEach((c, i) => { const t0 = th(c.x - 60); if (t < t0) return; const τ = t - t0, e = 1 - Math.exp(-τ * 4), x = c.x + 620 * τ + 140 * τ * τ, surf = ys(x, t); let y = lerp(c.y, surf + 70 + (i % 3) * 35, sm(0, .55, τ)) + Math.sin(τ * 6 + i) * 10 - 130 * Math.sin(Math.PI * Math.min(τ / .7, 1)) * (c.flip ? 1.4 : .6);
    const rot = c.rot * Math.pow(clamp(τ / 1.3), .8) + .12 * Math.sin(τ * 5 + i) * (c.flip ? 0 : 1); ctx.save(); ctx.translate(x, y); ctx.translate(0, -55); ctx.rotate(rot); ctx.translate(0, 55); carDraw(c.c); ctx.restore(); });
  L.lamps.forEach(l => { const t0 = th(l.x - 20); if (t < t0) return; const τ = t - t0, x = l.x + (τ > .9 ? 540 * (τ - .9) : 0), y = lerp(800, ys(x, t) + 50, sm(.6, 1.4, τ)); ctx.save(); ctx.translate(x, y); ctx.rotate(fallAng(τ, l.d * -1) * (τ > 0 ? 1 : 0) + (τ > .9 ? Math.sin(t * 4) * .1 : 0)); lampDraw(τ < .25); ctx.restore(); if (τ > .05 && τ < .3) { circ(l.x + 70, 460, 80 * sm(.05, .3, τ), `rgba(255,240,150,${.7 * (1 - τ / .3)})`); } });
  L.trees.forEach((x, i) => { const t0 = th(x - 40); if (t < t0) return; const τ = t - t0, wx = x + (τ > .8 ? 560 * (τ - .8) : 0), y = lerp(800, ys(wx, t) + 90, sm(.5, 1.3, τ)); ctx.save(); ctx.translate(wx, y); ctx.rotate(fallAng(τ, 1) + (τ > .9 ? Math.sin(t * 3 + i) * .08 : 0)); treeDraw(); ctx.restore(); for (let k = 0; k < 8; k++) { const a = τ - k * .04; if (a > 0 && a < 1) circ(wx - 60 + R(k, i) * 200, y - 200 - 100 * a + R(k, i + 3) * 80, 9, '#3A6A44'); } });
  // house-hit spray bursts
  const hits = L.houses.map(x => th(x - 100)).concat(L.cars.map(c => th(c.x - 60)));
  hits.forEach((t0, h) => { for (let i = 0; i < 26; i++) { const age = t - t0 - .05; if (age < 0 || age > 1.1) continue; const hx = (L.houses.concat(L.cars.map(c => c.x))[h]); const vx = 100 + R(i, h) * 500, vy = -400 - R(i, h + 9) * 900, x = hx + vx * age, y = ys(hx, t0) + vy * age + 1700 * age * age; circ(x, y, 5 + 12 * R(i, h + 3), `rgba(240,244,238,${.9 * (1 - age / 1.1)})`); } });
  // crest spray and debris
  SP.forEach(s => { const age = t - s.tb; if (age < 0 || age > s.life) return; const x = s.x + s.vx * age, y = ys(s.x, s.tb) - 20 + s.vy * age + 1500 * age * age; circ(x, y, s.r * (1 - age / s.life * .5), `rgba(240,244,238,${.9 * (1 - age / s.life)})`); });
  DB.forEach(d => { const age = t - d.tb; if (age < 0 || age > d.life) return; const x = d.x + d.vx * age, y = ys(d.x, d.tb) + d.vy * age + 1700 * age * age; ctx.save(); ctx.translate(x, y); ctx.rotate(age * d.sp); ctx.fillStyle = d.c; ctx.fillRect(-d.w / 2, -d.h / 2, d.w, d.h); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(-d.w / 2, -d.h / 2, d.w, d.h); ctx.restore(); });
  // the toe of the wave on the road
  for (let i = 0; i < 10; i++) { const y = 810 + R(i, 4) * 120, age = (t * 2 + R(i, 5)) % 1; circ(f + 118 + age * 90 - (y - 800) * .3, y - age * 110, 8 + 12 * R(i, 6), `rgba(240,244,238,${.8 * (1 - age)})`); }
  ctx.restore(); ctx.restore();
  // breach end (only in the close shot): the gushing gap is drawn by the water body itself; add spray from the gap
}
function shotH(t) { const u = (t - 3.85) / .75, f = xf(t), cx = lerp(-330, -230, u), amp = 16 - 4 * u; flood(t, cx, 1.5, 760, shake(t, amp, 1.8)); rain(t, 1); ctx.fillStyle = `rgba(215,228,255,${.28 * flash(t)})`; ctx.fillRect(0, 0, W, H); vignette(.4); }
function shotI(t) {
  const u = (t - 4.6) / 2.3, f = xf(t), sf = lerp(820, 1450, u), cx = f - sf, imp = [5.0, 5.25, 5.5, 5.75, 6.0].reduce((a, x) => a + (t > x ? 14 * Math.exp(-(t - x) * 7) : 0), 0);
  flood(t, cx, lerp(1.0, 1.12, u), 760, shake(t, 8 + 6 * u + imp, 1.7)); rain(t, 1); ctx.fillStyle = `rgba(215,228,255,${.28 * flash(t)})`; ctx.fillRect(0, 0, W, H); vignette(.45);
  const a = sm(4.75, 4.95, t) * (1 - sm(6.55, 6.75, t)); if (a > 0) { ctx.globalAlpha = a; ctx.font = "bold 36px 'DejaVu Sans',sans-serif"; ctx.letterSpacing = '4px'; ctx.textAlign = 'left'; const txt = 'TAMPINES  \u00B7  THE NIGHT OF THE FLOOD', w = ctx.measureText(txt).width; rr(56, 46, w + 44, 66, 8); ctx.fillStyle = 'rgba(14,12,24,.78)'; ctx.fill(); ctx.fillStyle = '#F4F1E6'; ctx.fillText(txt, 78, 92); ctx.letterSpacing = '0px'; ctx.globalAlpha = 1; }
}

window.render = function (t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (t >= L.CUT) return;
  if (t < .75) shotA(t); else if (t < 1.15) shotB(t); else if (t < 1.6) shotC(t);
  else if (t < 2.3) shotD(t); else if (t < 2.8) shotE(t); else if (t < 3.2) shotF(t); else if (t < 3.85) shotG(t);
  else if (t < 4.6) shotH(t); else shotI(t);
  if (t < 1.6) vignette(.55);
};
window.READY = true;
