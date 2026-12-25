// core.js: the shared engine of Instagram Reels 2-7 (1080 x 1920, 30 fps, 25.0 s), made from reel 1's reel.js (reels/reel1). Each reel's
// page.html loads: the sprite manifest + GLITCH's (p4ep02/spr), its tl.js, reel 1's dr.js (Dr Shortcut, person2), this file, glitch.js
// (GLITCH, from P4 EP8), then the reel's own reel.js, which sets window.REEL = { bg: [top, mid, bottom] } and window.SCENE(t).
// window.render(t) is a pure function of t. Text safe zone: nothing important above y 250 or below y 1520.
const W = 1080, Hh = 1920;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
const ss = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const eo = (u) => 1 - Math.pow(1 - clamp(u), 3), eio = (u) => ss(0, 1, u);
const spring = (t, t0, d = .55) => { const u = (t - t0) / d; return u <= 0 ? 0 : 1 - Math.exp(-7.5 * u) * Math.cos(8 * u); };
const wob = (t, t0, d = .5) => { const u = (t - t0) / d; return u <= 0 ? 0 : Math.exp(-4 * u) * Math.cos(10 * u + .5); };
const n2 = (v) => Math.round(v * 10000) / 10000;
const hash = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
const OP = (o, inner) => o <= .003 ? "" : o >= .997 ? inner : `<g opacity="${n2(o)}">${inner}</g>`;
const TF = (x, y, k, inner) => k <= .003 ? "" : `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})">${inner}</g>`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const C = { ink: "#2B2147", cream: "#FFFBEF", yellow: "#FFC23A", hl: "#FFD54A", red: "#F0414B", teal: "#2EC4B6", blue: "#4FA8FF", green: "#3DDC84", white: "#FFFFFF", shade: "#0A1A2A" };
const B = TL.beats, LN = TL.lines;
const FONT = "Poppins";
const TX = (x, y, s, size, fill = C.ink, o = {}) => `<text x="${n2(x)}" y="${n2(y)}"${o.a ? ` text-anchor="${o.a}"` : ` text-anchor="middle"`} font-family="${FONT}" font-weight="${o.w || 700}" font-size="${size}" fill="${fill}">${esc(s)}</text>`;

/* ---------- text: measured with the real font (canvas), wrapped, with **highlighted** runs on yellow boxes (or in yellow ink) ---------- */
const _cv = document.createElement("canvas").getContext("2d");
const tw = (s, size, wt = 700) => { _cv.font = `${wt} ${size}px ${FONT}`; return _cv.measureText(s).width; };
const rich = (s) => { const out = []; let hl = 0; for (const part of s.split("**")) { const glue = !hl && out.length && out[out.length - 1].hl && /^\S/.test(part), ws = part.split(/\s+/).filter(Boolean);
    if (glue && ws.length) out[out.length - 1].suf = ws.shift(); for (const w of ws) out.push({ w, hl }); hl ^= 1; } return out; };
function layout(s, size, maxW, wt = 700) { const toks = rich(s), sp = tw(" ", size, wt), lines = [[]]; let x = 0;
  for (const k of toks) { const w = tw(k.w, size, wt), ws = k.suf ? tw(k.suf, size, wt) : 0; if (x > 0 && x + w + ws > maxW) { lines.push([]); x = 0; } lines[lines.length - 1].push({ ...k, x, ww: w, ws }); x += w + ws + sp; }
  return lines.map((L) => ({ toks: L, w: L.length ? L[L.length - 1].x + L[L.length - 1].ww + L[L.length - 1].ws : 0 })); }
// o.ink: highlighted words in yellow ink, no box (the hook question, as in the teacher's reels)
function textBlock(s, x, y, size, o = {}) { const wt = o.wt || 700, lh = o.lh || size * 1.28, L = layout(s, size, o.maxW || 900, wt), fill = o.fill || C.ink, hlU = o.hlU === undefined ? 1 : o.hlU;
  let bg = "", fg = "";
  L.forEach((ln, i) => { const x0 = o.anchor === "middle" ? x - ln.w / 2 : x, by = y + i * lh;
    let run = null; const runs = []; ln.toks.forEach((k) => { if (k.hl) { if (run && run.e === "open") { run.b = k.x + k.ww; } else { run = { a: k.x, b: k.x + k.ww, e: "open" }; runs.push(run); } } else if (run) run.e = "shut"; });
    if (!o.ink) for (const r of runs) { const a = x0 + r.a - size * .09, b = x0 + r.b + size * .09; bg += `<rect x="${n2(a)}" y="${n2(by - size * .86)}" width="${n2(Math.max(0, (b - a) * hlU))}" height="${n2(size * 1.16)}" rx="${n2(size * .18)}" fill="${o.hlFill || C.hl}"/>`; }
    const hf = o.ink ? C.yellow : o.hlInk;
    fg += `<text x="${n2(x0)}" y="${n2(by)}" font-family="${FONT}" font-weight="${wt}" font-size="${size}" fill="${fill}">` + ln.toks.map((k) => `<tspan x="${n2(x0 + k.x)}"${k.hl && hf ? ` fill="${hf}"` : ""}>${esc(k.w)}</tspan>` + (k.suf ? `<tspan x="${n2(x0 + k.x + k.ww)}"${k.hl && o.ink ? ` fill="${hf}"` : ""}>${esc(k.suf)}</tspan>` : "")).join("") + `</text>`; });
  return { svg: bg + fg, h: L.length * lh, n: L.length, w: Math.max(...L.map((l) => l.w)) }; }
const badge = (t, t0, x, y, s, size = 40) => { if (t < t0) return ""; const w = tw(s, size, 700) + size * 1.3, k = spring(t, t0, .45);
  return `<g transform="translate(${n2(x + w / 2)} ${n2(y)}) scale(${n2(k)}) translate(${n2(-w / 2)} 0)"><rect x="0" y="${n2(-size * .95)}" width="${n2(w)}" height="${n2(size * 1.5)}" rx="${n2(size * .75)}" fill="${C.yellow}"/><text x="${n2(size * .65)}" y="${n2(size * .12)}" font-family="${FONT}" font-weight="700" font-size="${size}" fill="${C.ink}">${esc(s)}</text></g>`; };
const card = (x, y, w, h, inner, o = {}) => `<g><rect x="${n2(x)}" y="${n2(y + 10)}" width="${n2(w)}" height="${n2(h)}" rx="34" fill="${C.shade}" opacity=".35"/><rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="34" fill="${o.fill || C.cream}"/>${inner}</g>`;
const popIn = (t, t0, cx, cy, inner, d = .45) => t < t0 ? "" : `<g transform="translate(${n2(cx)} ${n2(cy)}) scale(${n2(spring(t, t0, d))}) translate(${n2(-cx)} ${n2(-cy)})">${inner}</g>`;
const fadeOut = (t, t1, d, inner) => OP(1 - ss(t1, t1 + d, t), inner);

/* ---------- speech bubbles (every spoken line is also on screen) ---------- */
function bubble(t, t0, t1, s, cx, top, tx, ty, o = {}) { if (t < t0 - .05 || t > t1 + .15) return ""; const size = o.size || 46, maxW = o.maxW || 760, tb = textBlock(s, 0, 0, size, { maxW, wt: 600, hlInk: C.ink });
  const pad = 34, w = tb.w + pad * 2, h = tb.h + pad * 1.5, x = clamp(cx - w / 2, 60, W - 60 - w), y = top, bx = clamp(tx, x + 60, x + w - 60);
  const tail = `<path d="M${n2(bx - 30)} ${n2(y + h - 4)} L${n2(tx)} ${n2(ty)} L${n2(bx + 30)} ${n2(y + h - 4)} Z" fill="${C.cream}"/>`;
  const body = `<rect x="${n2(x)}" y="${n2(y + 8)}" width="${n2(w)}" height="${n2(h)}" rx="38" fill="${C.shade}" opacity=".32"/>${tail}<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="38" fill="${C.cream}"/><g transform="translate(${n2(x + pad)} ${n2(y + pad * .75 + size * .95)})">${tb.svg}</g>`;
  const k = spring(t, t0 - .05, .4) * (1 - ss(t1, t1 + .15, t));
  return `<g data-bubble="${o.who || ""}" transform="translate(${n2(bx)} ${n2(y + h)}) scale(${n2(k)}) translate(${n2(-bx)} ${n2(-(y + h))})">${body}</g>`; }
// the bubble of a timeline line: shown while it is spoken (o.text: the words on screen, default the line's own)
const say = (t, id, cx, top, tx, ty, o = {}) => { const L = LN[id]; return bubble(t, L.t, L.end - .05 + (o.hold || 0), o.text || L.text, cx, top, tx, ty, { who: L.who, ...o }); };

/* ---------- the painted buddies (the kit's buddy0, trimmed: poses, breathing, blinks, the talking painting, the pose-swap pop) ---------- */
const speaking = (who, t) => { for (const id in LN) { const L = LN[id]; if (L.who === who && t >= L.t && t < L.end) return { id, t: L.t, end: L.end }; } return null; };
const mouthOf = (who, t) => { const s = speaking(who, t); if (!s) return 0; const m = LN[s.id].mouth, f = Math.floor((t - s.t) * 30); return m[clamp(f, 0, m.length - 1)] || 0; };
const BLINK_PH = { pip: .9, basil: 2.1, momo: 3.0 }, BREATH_PH = { pip: .9, basil: 1.4, momo: 1.9 }, SIZE_K = { basil: .94 };
function blinkAt(who, t) { const per = 3.9, ph = BLINK_PH[who]; const k = Math.floor((t + ph) / per), tb = k * per - ph + hash(k, who.length) * 1.4; return t >= tb && t < tb + .1; }
// buddy(who, x, feet y, body height h, t, o): o.poses = [[t, pose]], o.flip (face left), o.in / o.out (pop in / out), o.over(name) = svg drawn
// over the painting in its own pixel coordinates (a held prop), o.under(name) the same behind it
function buddy(who, x, y, h, t, o = {}) { h *= SIZE_K[who] || 1;
  let pose = "sit", tsw = -99; for (const [tp, p] of (o.poses || [])) if (t >= tp) { if (p !== pose) { pose = p; tsw = tp; } }
  let nxt = 1e9; for (const [tp] of (o.poses || [])) if (tp > t) { nxt = tp; break; }
  const spk = speaking(who, t);
  if (spk && pose !== "sit" && !o.keepPose) { if (spk.t > tsw) tsw = spk.t; pose = "sit"; nxt = Math.min(nxt, spk.end + .05); }
  else if (!spk && pose !== "sit") { for (const id in LN) { const L = LN[id]; if (L.who === who && L.end + .05 > tsw && L.end + .05 <= t && t - L.end < 1.5) tsw = L.end + .05; } }
  let k = 1; if (o.in !== undefined) { if (t < o.in) return ""; k *= spring(t, o.in, .5); } if (o.out !== undefined && t > o.out) { k *= 1 - eo((t - o.out) / .2); if (k < .02) return ""; }
  const ph = BREATH_PH[who]; let sy = 1, sx = 1, rot = 0, lift = 0;
  const br = Math.sin(2 * Math.PI * (t + ph) / 3); sy *= 1 + .012 * br; sx *= 1 - .004 * br; rot += .35 * Math.sin(2 * Math.PI * (t + ph) / 4.6);
  if (o.in !== undefined) { const w = wob(t, o.in, .5); sy *= 1 + .09 * w; sx *= 1 - .07 * w; }
  const ant = ss(nxt - .1, nxt, t); sy *= 1 - .10 * ant; sx *= 1 + .08 * ant; let fx = "";
  if (tsw > -90 && !(o.in !== undefined && Math.abs(tsw - o.in) < .3)) { const u = t - tsw, w = Math.exp(-u * 9) * Math.cos(u * 23); sy *= 1 + .13 * w; sx *= 1 - .09 * w; lift -= 15 * Math.sin(Math.PI * clamp(u / .22)) * (h / 380);
    if (u >= 0 && u < .4) { const e = 1 - Math.pow(1 - u / .4, 2), cy = y - h * .52;
      for (let i = 0; i < 6; i++) { const an = (-90 + (i - 2.5) * 44 + 8 * (who.length % 3)) * Math.PI / 180, r = h * (.5 + .22 * e), sc = (i % 2 ? .55 : .8) * Math.pow(Math.sin(Math.PI * Math.min(u / .4, 1)), .6) * h / 380; fx += `<g transform="translate(${n2(x + Math.cos(an) * r * 1.05)} ${n2(cy + Math.sin(an) * r * .92)}) scale(${n2(sc)}) rotate(${n2(40 * u)})"><path d="M0-32 Q4-4 32 0 Q4 4 0 32 Q-4 4 -32 0 Q-4-4 0-32z" fill="#FFF3DC"/></g>`; } }
    if (pose === "cheer") { const e = ss(.1, .22, u) * (1 - ss(1.9, 2.3, u)), sA = Math.abs(Math.sin(Math.PI * 2.6 * (u - .1))); lift -= 24 * sA * e * (h / 380); const q2 = (.05 * Math.pow(1 - sA, 3) - .03 * sA) * e; sy *= 1 - q2; sx *= 1 + .8 * q2; rot += 1.6 * Math.sin(Math.PI * 2.6 * (u - .1)) * e; }
    if (pose === "waving") { const e = ss(.2, .4, u) * (1 - ss(1.9, 2.3, u)), sA = Math.sin(2 * Math.PI * 2.1 * u); rot += 4.6 * sA * e; sy *= 1 - .02 * Math.abs(sA) * e; } }
  let name; if (pose === "sit") { const m = ["closed", "half", "wide"][mouthOf(who, t)], b = blinkAt(who, t); name = `${who}_sit_` + (b ? (m === "closed" ? "blink" : m + "_blink") : m); } else name = `${who}_${pose}`;
  if (!SPR[name]) name = `${who}_sit_closed`;
  const S = SPR[name], s0 = h / S.bh * k, fl = o.flip ? -1 : 1;
  (window._POSE = window._POSE || []).push({ who, name, x, y, h, t });
  let out = `<ellipse cx="${n2(x)}" cy="${n2(y - h * .01)}" rx="${n2(h * .36 * sx * k)}" ry="${n2(h * .06 * k)}" fill="#04101C" opacity=".35" filter="url(#b4)"/>`;
  out += `<g data-buddy="${who}" transform="translate(${n2(x)} ${n2(y + lift)}) rotate(${n2(rot)}) scale(${n2(s0 * sx * fl * 1000) / 1000} ${n2(s0 * sy * 1000) / 1000}) translate(${-S.ax} ${-S.ay})" filter="url(#rimB)">${o.under ? o.under(name) : ""}<use href="#s_${name}"/>${o.over ? o.over(name) : ""}</g>`;
  return out + fx; }

/* ---------- GLITCH (glitch.js): the base painting, two jointed arms; a hover bob and a slight sway; o.left = facing screen-left ---------- */
const GLITCH_H = 840;   // antenna tip to the ground in the base painting (px)
function glitchBot(t, x, y, h, o = {}) { let k = 1; if (o.in !== undefined) { if (t < o.in) return ""; k *= spring(t, o.in, .5); } if (o.out !== undefined && t > o.out) { k *= 1 - eo((t - o.out) / .2); if (k < .02) return ""; }
  const s = h / GLITCH_H * k, bob = 3 * (h / 400) * Math.sin(t * 2.7);
  (window._POSE = window._POSE || []).push({ who: "glitch", name: "glitch_base", x, y, h, t });
  return `<g data-glitch="1" transform="translate(${n2(x)} ${n2(y + bob)}) rotate(${n2(.8 * Math.sin(t * 1.9))}) scale(${n2(o.left ? -s : s)} ${n2(s)})">` + glitchV3(t, { pose: "base", mirror: !!o.left, face: o.face || "smug", stutter: o.stutter }) + `</g>`; }

/* ---------- Dr Shortcut in disguise (reel 1's dr.js: person2, the Gadget Seller coat, hood, face hidden, the lab-coat hem) ---------- */
// o.gest = [[t0, t1, kind]]: "up" (near hand up beside the hood, one finger raised), "shrug" (both hands out), "right" (far hand points to
// screen-right, at someone standing there); o.in / o.out pop in / out
function drShortcut(t, x, y, h, o = {}) { let k = 1; if (o.in !== undefined) { if (t < o.in) return ""; k *= spring(t, o.in, .5); } if (o.out !== undefined && t > o.out) { k *= 1 - eo((t - o.out) / .2); if (k < .02) return ""; }
  const sway = Math.sin(t * 2.1) * 1.2, q = { pose: "standF", lean: sway * .3 };
  for (const [a, b, kind] of (o.gest || [])) if (t >= a && t < b) {
    if (kind === "up") { q.hN = [-1.28 * B2H, -3.1 * B2H]; q.handN = "point"; q.aimN = [-1.3 * B2H, -4.6 * B2H]; }
    if (kind === "shrug") { q.hN = [-.95 * B2H, -2.55 * B2H]; q.hF = [.95 * B2H, -2.55 * B2H]; }
    if (kind === "right") { q.hF = [1.3 * B2H, -2.62 * B2H]; q.handF = "point"; q.aimF = [3.2 * B2H, -2.7 * B2H]; } }
  const fig = cast2(t, "dr", x, y, h, q); return k >= .997 ? fig : `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)}) translate(${n2(-x)} ${n2(-y)})">${fig}</g>`; }

/* ---------- the red cross ---------- */
function cross(t, t0, cx, cy, r) { if (t < t0) return ""; const k = spring(t, t0, .35), sh = t - t0 < .3 ? Math.sin((t - t0) * 70) * 10 * (1 - (t - t0) / .3) : 0;
  return `<g transform="translate(${n2(cx + sh)} ${n2(cy)}) scale(${n2(k)})"><circle r="${r}" fill="${C.red}" stroke="#FFFFFF" stroke-width="10"/><path d="M${-r * .42} ${-r * .42} L${r * .42} ${r * .42} M${r * .42} ${-r * .42} L${-r * .42} ${r * .42}" stroke="#FFFFFF" stroke-width="${r * .2}" stroke-linecap="round"/></g>`; }
const tick = (x, y, s = 1, col = "#1FA45A") => `<path d="M${n2(x - 18 * s)} ${n2(y)} l${n2(13 * s)} ${n2(14 * s)} l${n2(24 * s)} ${n2(-28 * s)}" stroke="${col}" stroke-width="${n2(9 * s)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const xmark = (x, y, s = 1, col = C.red) => `<path d="M${n2(x - 15 * s)} ${n2(y - 15 * s)} l${n2(30 * s)} ${n2(30 * s)} M${n2(x + 15 * s)} ${n2(y - 15 * s)} l${n2(-30 * s)} ${n2(30 * s)}" stroke="${col}" stroke-width="${n2(9 * s)}" stroke-linecap="round"/>`;

/* ---------- the shared beats ---------- */
function bg(t) { let s = `<rect width="${W}" height="${Hh}" fill="url(#gBg)"/>`;
  for (let i = 0; i < 7; i++) { const x = (hash(i, 3) * W + t * 8 * (i % 2 ? 1 : -1)) % W, y = hash(i, 7) * Hh, r = 60 + hash(i, 9) * 120; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#FFFFFF" opacity=".035"/>`; }
  return s; }
// the cover words (0 s): at most three, the second line on a yellow block; gone by B.ask + .4
function coverWords(t, a, b, y = 450) { if (t >= B.ask + .45) return ""; const k = t < B.ask ? 1 : 1 - eo((t - B.ask) / .4), wb = tw(b, 128, 800) + 90;
  return OP(k, `<g transform="translate(540 ${y}) scale(${n2(lerp(.85, 1, k))}) rotate(-3)">` + `<text x="0" y="-30" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="128" fill="#FFFFFF" stroke="${C.shade}" stroke-width="14" paint-order="stroke">${esc(a)}</text>`
    + `<rect x="${n2(-wb / 2)}" y="20" width="${n2(wb)}" height="150" rx="30" fill="${C.yellow}" stroke="${C.shade}" stroke-width="10"/><text x="0" y="140" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="128" fill="${C.ink}">${esc(b)}</text></g>`); }
// the hook question (as the teacher's reels: a topic pill, white words, the key words in yellow), from B.ask until B.many
function hookQuestion(t, topic, q) { if (t < B.ask || t > B.many) return ""; const o = 1 - ss(B.many - .3, B.many - .05, t);
  return OP(o, badge(t, B.ask + .05, 90, 330, topic, 36) + popIn(t, B.ask + .15, 540, 470, textBlock(q, 90, 450, 70, { fill: "#FFFFFF", ink: 1, maxW: 900, lh: 88 }).svg)); }
// "Many people say": the wrong line in a card, each sentence as it is spoken. Returns the card's bottom edge too.
function manyCard(t, id, o = {}) { const L = LN[id], t0 = o.t0 !== undefined ? o.t0 : L.t - .15; if (t < t0) return { svg: "", bottom: 620 };
  const parts = L.text.match(/[^.!?:]+[.!?:]+/g) || [L.text], size = o.size || 58; let inner = "", yy = 435, n = 0;
  parts.forEach((p, i) => { const ta = (L.sents[i] || L.sents[L.sents.length - 1])[0], tb = textBlock((i === 0 ? "“" : "") + p.trim() + (i === parts.length - 1 ? "”" : ""), 130, yy, size, { maxW: 820 });
    if (t >= ta - .08) inner += OP(ss(ta - .08, ta + .1, t), tb.svg); yy += tb.h; n += tb.n; });
  const h = yy - 435 + 70; return { svg: badge(t, t0, 90, 330, "Many people say") + popIn(t, t0 + .05, 540, 355 + h / 2, card(90, 355, 900, h, inner)), bottom: 355 + h }; }
// the red cross and the short correction line under the card
function crossFix(t, text, top) { if (t < B.cross) return ""; const cy = top + 150;
  return cross(t, B.cross, 540, cy, 88) + popIn(t, B.cross + .15, 540, cy + 160, textBlock(text, 540, cy + 160, 60, { anchor: "middle", fill: "#FFFFFF", maxW: 960, hlInk: C.ink }).svg); }
// "Here's why": the badge and a diagram card (y 380 .. 900), faded out just before the exam answer
const DY = 380;
function hereWhy(t, t0, diag) { if (t < t0 || t >= B.exam) return ""; const k = spring(t, t0 + .05, .5), cx = 540, cy = 640;
  return OP(1 - ss(B.exam - .2, B.exam - .02, t), badge(t, t0, 90, 330, "Here's why") + `<g transform="translate(${cx} ${cy}) scale(${n2(k)}) translate(${-cx} ${-cy})">${card(70, DY, 940, 520, "")}${diag}</g>`); }
function exam(t, txt, size = 56) { if (t < B.exam || t >= B.teaser) return ""; const t0 = B.exam; let s = badge(t, t0, 90, 330, "Say it like this in an exam");
  const tb = textBlock(txt, 130, 490, size, { maxW: 820, hlU: ss(t0 + .5, t0 + 1.3, t), lh: size * 1.43 });
  s += popIn(t, t0 + .05, 540, 640, card(80, 390, 920, tb.h + 110, tb.svg));
  return OP(1 - ss(B.teaser - .2, B.teaser, t), s); }
// the end card: the logo, "Tomorrow at 12 pm", the next question, Follow @theoneapp.sg; cast = [[who, x, flip]] waving
function teaser(t, q, cast) { const t0 = B.teaser; if (t < t0) return ""; let s = "";
  s += popIn(t, t0, 540, 480, `<circle cx="540" cy="480" r="150" fill="${C.teal}"/><circle cx="540" cy="480" r="128" fill="#FFFFFF"/><image href="../reel1/logo.png" x="420" y="360" width="240" height="240"/>`);
  if (t >= t0 + .25) { const w = tw("Tomorrow at 12 pm", 44, 700) + 70; s += popIn(t, t0 + .25, 540, 720, `<rect x="${n2(540 - w / 2)}" y="672" width="${n2(w)}" height="70" rx="35" fill="${C.yellow}"/><text x="540" y="722" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="44" fill="${C.ink}">Tomorrow at 12 pm</text>`); }
  let qb = textBlock(q, 540, 840, 64, { anchor: "middle", fill: "#FFFFFF", maxW: 900, lh: 84 }); if (qb.n > 2) qb = textBlock(q, 540, 830, 56, { anchor: "middle", fill: "#FFFFFF", maxW: 940, lh: 72 });
  const fy = 1095;
  if (t >= t0 + .45) s += OP(ss(t0 + .45, t0 + .75, t), qb.svg);
  if (t >= t0 + .8) s += OP(ss(t0 + .8, t0 + 1.1, t), `<text x="540" y="${fy}" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="50" fill="#FFFFFF">Follow <tspan fill="${C.yellow}">@theoneapp.sg</tspan></text>`);
  cast.forEach(([who, x, flip], i) => { s += buddy(who, x, 1500, 360, t, { poses: [[t0, "waving"]], flip, in: t0 + .15 + .15 * i }); });
  return s; }

window.render = (t) => { window._POSE = []; window._B2 = []; let s = bg(t) + window.SCENE(t);
  if (window.SAFE) s += `<rect x="0" y="0" width="${W}" height="250" fill="#FF0000" opacity=".25"/><rect x="0" y="${Hh - 400}" width="${W}" height="400" fill="#FF0000" opacity=".25"/>`;
  document.getElementById("dyn").innerHTML = s; return t; };

window.addEventListener("load", async () => { const R = window.REEL;
  const d = Object.entries(SPR).filter(([k]) => (/^(pip|momo|basil)_(sit|thinking|cheer|surprised|waving|pointing|oops|arms_crossed)/.test(k) && !/_doc_|_det_/.test(k)) || /^glitch_(body|armL|armR|wheelF|wheelB|hubF|screen|strutF|strutB)$/.test(k)).map(([k, s]) => `<image id="s_${k}" href="../../p4ep02/${s.file}" width="${s.w}" height="${s.h}"/>`).join("");
  document.getElementById("perm").innerHTML = `<defs><linearGradient id="gBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${R.bg[0]}"/><stop offset=".5" stop-color="${R.bg[1]}"/><stop offset="1" stop-color="${R.bg[2]}"/></linearGradient>
    <filter id="b4" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="rimB" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#FFE9A8" flood-opacity=".8"/></filter>${d}</defs>`;
  await Promise.all([600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${FONT}`)));
  const ims = [...document.querySelectorAll("image")]; await Promise.all(ims.map((im) => new Promise((r) => { const I = new Image(); I.onload = I.onerror = r; I.src = im.getAttribute("href"); })));
  window.render(0); window.READY = true; });
