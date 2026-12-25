// reel.js: Instagram Reel 1 "Wet clothes and wind" (1080 x 1920, 30 fps, 25.0 s). window.render(t) is a pure function of t.
// The look follows the teacher's own reel (reel-1-lost-mark.mp4): a purple vertical gradient, yellow pill badges, cream cards, yellow
// highlight boxes behind key words, the red cross, the shirts diagram, the end card. Added: the characters. Pip and Momo are the teacher's
// painted sprites (p4ep02/spr, as in the Explained episodes: breathing, blinks, the voice's mouth track, the pose-swap pop; a buddy that
// speaks shows its talking painting). Dr Shortcut is dr.js (person2, the Gadget Seller disguise, face hidden).
// Text safe zone: nothing important above y 250 or below y 1520.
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
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const C = { ink: "#2B2147", cream: "#FFFBEF", yellow: "#FFC23A", hl: "#FFD54A", red: "#F0414B", teal: "#2EC4B6", blue: "#4FA8FF", green: "#3DDC84", white: "#FFFFFF", wet: "#7FB8E8" };
const B = TL.beats, LN = TL.lines;
const FONT = "Poppins";

/* ---------- text: measured with the real font (canvas), wrapped, with **highlighted** runs drawn on yellow boxes ---------- */
const _cv = document.createElement("canvas").getContext("2d");
const tw = (s, size, wt = 700) => { _cv.font = `${wt} ${size}px ${FONT}`; return _cv.measureText(s).width; };
// rich(str): "**a b** c" -> [{w: "a", hl: 1}, {w: "b", hl: 1}, {w: "c"}]
const rich = (s) => { const out = []; let hl = 0; for (const part of s.split("**")) { const glue = !hl && out.length && out[out.length - 1].hl && /^\S/.test(part), ws = part.split(/\s+/).filter(Boolean);
    if (glue && ws.length) out[out.length - 1].suf = ws.shift(); for (const w of ws) out.push({ w, hl }); hl ^= 1; } return out; };
function layout(s, size, maxW, wt = 700) { const toks = rich(s), sp = tw(" ", size, wt), lines = [[]]; let x = 0;
  for (const k of toks) { const w = tw(k.w, size, wt), ws = k.suf ? tw(k.suf, size, wt) : 0; if (x > 0 && x + w + ws > maxW) { lines.push([]); x = 0; } lines[lines.length - 1].push({ ...k, x, ww: w, ws }); x += w + ws + sp; }
  return lines.map((L) => ({ toks: L, w: L.length ? L[L.length - 1].x + L[L.length - 1].ww + L[L.length - 1].ws : 0 })); }
// block of text at (x, y = first baseline), anchor "start" | "middle"; hlU = 0..1 how far the highlight boxes have wiped in
function textBlock(s, x, y, size, o = {}) { const wt = o.wt || 700, lh = o.lh || size * 1.28, L = layout(s, size, o.maxW || 900, wt), fill = o.fill || C.ink, hlU = o.hlU === undefined ? 1 : o.hlU;
  let bg = "", fg = "";
  L.forEach((ln, i) => { const x0 = o.anchor === "middle" ? x - ln.w / 2 : x, by = y + i * lh;
    // merge consecutive highlighted words into one box per line
    let run = null; const runs = []; ln.toks.forEach((k) => { if (k.hl) { if (run && run.e === "open") { run.b = k.x + k.ww; } else { run = { a: k.x, b: k.x + k.ww, e: "open" }; runs.push(run); } } else if (run) run.e = "shut"; });
    for (const r of runs) { const a = x0 + r.a - size * .09, b = x0 + r.b + size * .09; bg += `<rect x="${n2(a)}" y="${n2(by - size * .86)}" width="${n2(Math.max(0, (b - a) * hlU))}" height="${n2(size * 1.16)}" rx="${n2(size * .18)}" fill="${o.hlFill || C.hl}"/>`; }
    fg += `<text x="${n2(x0)}" y="${n2(by)}" font-family="${FONT}" font-weight="${wt}" font-size="${size}" fill="${fill}">` + ln.toks.map((k) => `<tspan x="${n2(x0 + k.x)}"${k.hl && o.hlInk ? ` fill="${o.hlInk}"` : ""}>${esc(k.w)}</tspan>` + (k.suf ? `<tspan x="${n2(x0 + k.x + k.ww)}">${esc(k.suf)}</tspan>` : "")).join("") + `</text>`; });
  return { svg: bg + fg, h: L.length * lh, n: L.length, w: Math.max(...L.map((l) => l.w)) }; }
const badge = (t, t0, x, y, s, size = 40) => { if (t < t0) return ""; const w = tw(s, size, 700) + size * 1.3, k = spring(t, t0, .45);
  return `<g transform="translate(${n2(x + w / 2)} ${n2(y)}) scale(${n2(k)}) translate(${n2(-w / 2)} 0)"><rect x="0" y="${n2(-size * .95)}" width="${n2(w)}" height="${n2(size * 1.5)}" rx="${n2(size * .75)}" fill="${C.yellow}"/><text x="${n2(size * .65)}" y="${n2(size * .12)}" font-family="${FONT}" font-weight="700" font-size="${size}" fill="${C.ink}">${esc(s)}</text></g>`; };
const card = (x, y, w, h, inner, o = {}) => `<g><rect x="${n2(x)}" y="${n2(y + 10)}" width="${n2(w)}" height="${n2(h)}" rx="34" fill="#1A0B52" opacity=".35"/><rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="34" fill="${o.fill || C.cream}"/>${inner}</g>`;
const popIn = (t, t0, cx, cy, inner, d = .45) => t < t0 ? "" : `<g transform="translate(${n2(cx)} ${n2(cy)}) scale(${n2(spring(t, t0, d))}) translate(${n2(-cx)} ${n2(-cy)})">${inner}</g>`;
const fadeOut = (t, t1, d, inner) => OP(1 - ss(t1, t1 + d, t), inner);

/* ---------- speech bubbles (every spoken line is also on screen) ---------- */
// a cream bubble around the text, its tail pointing at (tx, ty)
function bubble(t, t0, t1, s, cx, top, tx, ty, o = {}) { if (t < t0 - .05 || t > t1 + .15) return ""; const size = o.size || 46, maxW = o.maxW || 760, tb = textBlock(s, 0, 0, size, { maxW, wt: 600, hlInk: C.ink });
  const pad = 34, w = tb.w + pad * 2, h = tb.h + pad * 1.5, x = clamp(cx - w / 2, 60, W - 60 - w), y = top, bx = clamp(tx, x + 60, x + w - 60);
  const tail = `<path d="M${n2(bx - 30)} ${n2(y + h - 4)} L${n2(tx)} ${n2(ty)} L${n2(bx + 30)} ${n2(y + h - 4)} Z" fill="${C.cream}"/>`;
  const body = `<rect x="${n2(x)}" y="${n2(y + 8)}" width="${n2(w)}" height="${n2(h)}" rx="38" fill="#1A0B52" opacity=".32"/>${tail}<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="38" fill="${C.cream}"/><g transform="translate(${n2(x + pad)} ${n2(y + pad * .75 + size * .95)})">${tb.svg}</g>`;
  const k = spring(t, t0 - .05, .4) * (1 - ss(t1, t1 + .15, t));
  return `<g data-bubble="${o.who || ""}" transform="translate(${n2(bx)} ${n2(y + h)}) scale(${n2(k)}) translate(${n2(-bx)} ${n2(-(y + h))})">${body}</g>`; }

/* ---------- the painted buddies (the kit's buddy0, trimmed to what the reel uses) ---------- */
const speaking = (who, t) => { for (const id in LN) { const L = LN[id]; if (L.who === who && t >= L.t && t < L.end) return { id, t: L.t, end: L.end }; } return null; };
const mouthOf = (who, t) => { const s = speaking(who, t); if (!s) return 0; const m = LN[s.id].mouth, f = Math.floor((t - s.t) * 30); return m[clamp(f, 0, m.length - 1)] || 0; };
function blinkAt(who, t) { const per = 3.9, ph = { pip: .9, momo: 3.0 }[who]; const k = Math.floor((t + ph) / per), tb = k * per - ph + hash(k, who.length) * 1.4; return t >= tb && t < tb + .1; }
// buddy(who, x, feet y, body height h, t, o): o.poses = [[t, pose]], o.flip, o.in / o.out (pop in / out)
function buddy(who, x, y, h, t, o = {}) {
  let pose = "sit", tsw = -99; for (const [tp, p] of (o.poses || [])) if (t >= tp) { if (p !== pose) { pose = p; tsw = tp; } }
  let nxt = 1e9; for (const [tp] of (o.poses || [])) if (tp > t) { nxt = tp; break; }
  const spk = speaking(who, t);
  if (spk && pose !== "sit") { if (spk.t > tsw) tsw = spk.t; pose = "sit"; nxt = Math.min(nxt, spk.end + .05); }
  else if (!spk && pose !== "sit") { for (const id in LN) { const L = LN[id]; if (L.who === who && L.end + .05 > tsw && L.end + .05 <= t && t - L.end < 1.5) tsw = L.end + .05; } }
  let k = 1; if (o.in !== undefined) { if (t < o.in) return ""; k *= spring(t, o.in, .5); } if (o.out !== undefined && t > o.out) { k *= 1 - eo((t - o.out) / .2); if (k < .02) return ""; }
  const ph = { pip: .9, momo: 1.9 }[who]; let sy = 1, sx = 1, rot = 0, lift = 0;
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
  let out = `<ellipse cx="${n2(x)}" cy="${n2(y - h * .01)}" rx="${n2(h * .36 * sx * k)}" ry="${n2(h * .06 * k)}" fill="#14063F" opacity=".35" filter="url(#b4)"/>`;
  out += `<g data-buddy="${who}" transform="translate(${n2(x)} ${n2(y + lift)}) rotate(${n2(rot)}) scale(${n2(s0 * sx * fl * 1000) / 1000} ${n2(s0 * sy * 1000) / 1000}) translate(${-S.ax} ${-S.ay})" filter="url(#rimB)"><use href="#s_${name}"/></g>`;
  return out + fx; }

/* ---------- Dr Shortcut in disguise (dr.js) ---------- */
// feet at (x, y), h px tall (build), standing facing us; his near (screen-left) hand points up on "Easy.", both hands rest otherwise
function drShortcut(t, x, y, h, o = {}) { const L = LN.dr1, easy = t >= L.sents[1][0] - .1 && t < L.sents[2][1], done = t >= L.sents[3][0] - .1 && t < L.end + .6;
  const k = B2K(h), sway = Math.sin(t * 2.1) * 1.2, q = { pose: "standF", lean: sway * .3 };
  if (easy) { q.hN = [-1.28 * B2H, -3.1 * B2H]; q.handN = "point"; q.aimN = [-1.3 * B2H, -4.6 * B2H]; }   // near hand up beside the hood, one finger raised ("Easy.")
  if (done) { q.hN = [-.95 * B2H, -2.55 * B2H]; q.hF = [.95 * B2H, -2.55 * B2H]; }                     // "Done!": both hands out, palms up (a shrug)
  return cast2(t, "dr", x, y, h, q); }

/* ---------- the shirts diagram ("Here's why") ---------- */
function tee(col, wet) { return `<path d="M-70 -92 L-28 -104 Q0 -84 28 -104 L70 -92 L104 -46 L72 -24 L60 -42 L60 96 L-60 96 L-60 -42 L-72 -24 L-104 -46 Z" fill="${col}" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`
  + (wet ? `<path d="M-40 -20 q10 14 0 26 M8 10 q10 14 0 26 M-22 50 q10 14 0 26 M34 -40 q10 14 0 26" stroke="#3E86C9" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>` : "")
  + `<rect x="-14" y="-112" width="12" height="26" rx="3" fill="#E9A23B" stroke="${C.ink}" stroke-width="3"/><rect x="4" y="-112" width="12" height="26" rx="3" fill="#E9A23B" stroke="${C.ink}" stroke-width="3"/>`; }
function drip(t, x, y, ph) { const u = ((t + ph) % 1.1) / 1.1; return `<path d="M${n2(x)} ${n2(y + 40 * u)} q-7 12 0 16 q7 -4 0 -16 Z" fill="#5AA7E8" opacity="${n2(1 - u)}"/>`; }
function diagram(t, t0, tv) { if (t < t0) return ""; const y0 = 380, k = spring(t, t0, .5), cx = 540, cy = 640;
  let s = card(70, y0, 940, 520, "");
  s += `<path d="M120 ${y0 + 90} Q540 ${y0 + 128} 960 ${y0 + 90}" stroke="${C.ink}" stroke-width="6" fill="none"/>`;
  // left: no wind, still wet (light blue, drips)
  s += `<g transform="translate(300 ${y0 + 230})">${tee("#A9D4F5", 1)}</g>` + drip(t, 270, y0 + 330, 0) + drip(t, 322, y0 + 330, .5);
  // right: strong wind, dry first (the tee swings a little in the wind; wind lines blow across from the left)
  const sw = Math.sin(t * 6.3) * 4;
  s += `<g transform="translate(780 ${y0 + 128}) rotate(${n2(-6 + sw)}) translate(0 102)">${tee("#FFE7A8", 0)}</g>`;
  for (let i = 0; i < 3; i++) { const u = ((t * .9 + i * .33) % 1), xx = 560 + 300 * u, yy = y0 + 170 + i * 62, a = Math.sin(Math.PI * u);
    s += `<path d="M${n2(xx - 90)} ${yy} q30 -14 60 0 t60 0" stroke="${C.blue}" stroke-width="7" fill="none" stroke-linecap="round" opacity="${n2(.9 * a)}"/>`; }
  // water vapour carried away by the wind (from the vapour line on)
  if (t >= tv) { const e = ss(tv, tv + .6, t); for (let i = 0; i < 5; i++) { const u = ((t - tv) * .45 + i * .2) % 1, xx = 800 + 170 * u, yy = y0 + 200 + (i % 3) * 50 - 50 * u, a = Math.sin(Math.PI * u) * e;
      s += `<path d="M${n2(xx)} ${n2(yy)} q8 -10 0 -20 q-8 -10 0 -20" stroke="#8FC1EC" stroke-width="7" fill="none" stroke-linecap="round" opacity="${n2(a)}"/>`; }
    s += OP(e, `<text x="870" y="${y0 + 62}" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="36" fill="#3E86C9">water vapour →</text>`); }
  s += `<text x="300" y="${y0 + 410}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="40" fill="#2F7FD0">No wind</text><text x="300" y="${y0 + 458}" text-anchor="middle" font-family="${FONT}" font-weight="600" font-size="34" fill="${C.ink}">still wet</text>`;
  s += `<text x="780" y="${y0 + 410}" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="40" fill="#1FA45A">Strong wind</text><text x="780" y="${y0 + 458}" text-anchor="middle" font-family="${FONT}" font-weight="600" font-size="34" fill="${C.ink}">dry first!</text>`;
  return `<g transform="translate(${cx} ${cy}) scale(${n2(k)}) translate(${-cx} ${-cy})">${s}</g>`; }

/* ---------- the red cross ---------- */
function cross(t, t0, cx, cy, r) { if (t < t0) return ""; const k = spring(t, t0, .35), sh = t - t0 < .3 ? Math.sin((t - t0) * 70) * 10 * (1 - (t - t0) / .3) : 0;
  return `<g transform="translate(${n2(cx + sh)} ${n2(cy)}) scale(${n2(k)})"><circle r="${r}" fill="${C.red}" stroke="#FFFFFF" stroke-width="10"/><path d="M${-r * .42} ${-r * .42} L${r * .42} ${r * .42} M${r * .42} ${-r * .42} L${-r * .42} ${r * .42}" stroke="#FFFFFF" stroke-width="${r * .2}" stroke-linecap="round"/></g>`; }

/* ---------- the scenes ---------- */
function bg(t) { let s = `<rect width="${W}" height="${Hh}" fill="url(#gBg)"/>`;
  for (let i = 0; i < 7; i++) { const x = (hash(i, 3) * W + t * 8 * (i % 2 ? 1 : -1)) % W, y = hash(i, 7) * Hh, r = 60 + hash(i, 9) * 120; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#FFFFFF" opacity=".035"/>`; }
  return s; }
function sceneDr(t) { let s = "";
  // Dr Shortcut: big for the hook; he shrinks in place (feet fixed) as the cross lands, so the card, the cross and the words stack above him
  const h = lerp(860, 520, ss(B.cross - .3, B.cross + .15, t)), out = 1 - ss(B.buddies - .25, B.buddies, t);
  s += OP(out, drShortcut(t, 540, 1500, h));
  // the cover (0 s): at most three words
  if (t < B.ask + .45) { const k = t < B.ask ? 1 : 1 - eo((t - B.ask) / .4);
    s += OP(k, `<g transform="translate(540 450) scale(${n2(lerp(.85, 1, k))}) rotate(-3)">` + `<text x="0" y="-30" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="128" fill="#FFFFFF" stroke="#1A0B52" stroke-width="14" paint-order="stroke">LOST THE</text>`
      + `<rect x="-250" y="20" width="500" height="150" rx="30" fill="${C.yellow}" stroke="#1A0B52" stroke-width="10"/><text x="0" y="140" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="128" fill="${C.ink}">MARK?</text></g>`); }
  // his line, on screen: the question (as a bubble), then his answer under the "Many people say" badge
  const L = LN.dr1;
  s += bubble(t, B.ask + .05, B.many - .15, L.text.split("?")[0] + "?", 540, 340, 540, 620, { size: 58, maxW: 820, who: "dr" });
  if (t >= B.many - .15) { const ans = [["Easy.", L.sents[1][0]], ["Because it is windy.", L.sents[2][0]], ["Done!", L.sents[3][0]]];
    s += badge(t, B.many - .15, 90, 330, "Many people say");
    let inner = ""; let yy = 435; for (const [w, ta] of ans) { if (t >= ta - .08) inner += OP(ss(ta - .08, ta + .1, t), `<text x="130" y="${yy}" font-family="${FONT}" font-weight="700" font-size="62" fill="${C.ink}">${w === "Easy." ? "“" : ""}${esc(w)}${w === "Done!" ? "”" : ""}</text>`); yy += 78; }
    s += popIn(t, B.many - .1, 540, 485, card(90, 355, 900, 265, inner)); }
  if (t >= B.cross) { s += cross(t, B.cross, 540, 770, 88);
    s += popIn(t, B.cross + .15, 540, 930, textBlock("True, but **no science** yet!", 540, 925, 60, { anchor: "middle", fill: "#FFFFFF", maxW: 960, hlInk: C.ink }).svg); }
  return s; }
function sceneBuddies(t) { let s = ""; const L1 = LN.p1, M1 = LN.m1, P2 = LN.p2, t0 = B.buddies;
  // top: the question, "Why" highlighted, until the diagram comes in on Momo's line
  if (t < B.why) s += fadeOut(t, B.why - .3, .25, popIn(t, t0 + .1, 540, 450, card(70, 330, 940, 250, `<g>${textBlock("**Why** do clothes dry faster on a windy day?", 120, 430, 58, { maxW: 840 }).svg}</g>`)));
  if (t >= B.why && t < B.exam) s += OP(1 - ss(B.exam - .2, B.exam - .02, t), badge(t, B.why, 90, 330, "Here's why") + diagram(t, B.why + .05, B.vapour + 1.3));
  // the buddies: Pip (left) and Momo (right, mirrored to face Pip)
  const pipP = [[t0, "sit"], [L1.end + .1, "thinking"], [B.exam + .1, "cheer"]], momoP = [[t0, "thinking"], [M1.end + .1, "sit"], [P2.end - 1.2, "surprised"], [B.exam + .1, "cheer"]];
  const out = B.teaser - .2;
  s += buddy("pip", 290, 1500, 360, t, { poses: pipP, in: t0 - .05, out });
  s += buddy("momo", 790, 1500, 360, t, { poses: momoP, flip: 1, in: t0 + .12, out });
  // their lines, on screen
  s += bubble(t, L1.t, L1.end - .05, "The question says **why**. What does the wind do?", 440, 925, 300, 1125, { maxW: 820, who: "pip" });
  s += bubble(t, M1.t, M1.end, M1.text, 600, 925, 790, 1125, { maxW: 820, who: "momo" });
  s += bubble(t, P2.t, P2.end - .05, P2.text, 540, 925, 300, 1125, { maxW: 880, size: 44, who: "pip" });
  return s; }
function sceneExam(t) { const t0 = B.exam; let s = badge(t, t0, 90, 330, "Say it like this in an exam");
  const txt = "The wind **carries away the water vapour** around the clothes, so the water **evaporates faster** and the clothes dry faster.";
  const tb = textBlock(txt, 130, 490, 58, { maxW: 820, hlU: ss(t0 + .5, t0 + 1.3, t), lh: 82 });
  s += popIn(t, t0 + .05, 540, 640, card(80, 390, 920, tb.h + 110, tb.svg));
  return s; }
function sceneTeaser(t) { const t0 = B.teaser; let s = "";
  s += popIn(t, t0, 540, 480, `<circle cx="540" cy="480" r="150" fill="${C.teal}"/><circle cx="540" cy="480" r="128" fill="#FFFFFF"/><image href="logo.png" x="420" y="360" width="240" height="240"/>`);
  if (t >= t0 + .25) { const w = tw("Tomorrow at 12 pm", 44, 700) + 70; s += popIn(t, t0 + .25, 540, 720, `<rect x="${n2(540 - w / 2)}" y="672" width="${n2(w)}" height="70" rx="35" fill="${C.yellow}"/><text x="540" y="722" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="44" fill="${C.ink}">Tomorrow at 12 pm</text>`); }
  if (t >= t0 + .45) s += OP(ss(t0 + .45, t0 + .75, t), textBlock("Move a torch closer. Does the shadow get bigger or smaller?", 540, 840, 64, { anchor: "middle", fill: "#FFFFFF", maxW: 900, lh: 84 }).svg);
  if (t >= t0 + .8) s += OP(ss(t0 + .8, t0 + 1.1, t), `<text x="540" y="1095" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="50" fill="#FFFFFF">Follow <tspan fill="${C.yellow}">@theoneapp.sg</tspan></text>`);
  s += buddy("pip", 290, 1500, 360, t, { poses: [[t0, "waving"]], in: t0 + .15 });
  s += buddy("momo", 790, 1500, 360, t, { poses: [[t0, "waving"]], flip: 1, in: t0 + .3 });
  return s; }

window.render = (t) => { window._POSE = []; window._B2 = []; let s = bg(t);
  if (t < B.buddies) s += sceneDr(t);
  if (t >= B.buddies - .05 && t < B.teaser) s += sceneBuddies(t);
  if (t >= B.exam && t < B.teaser) s += OP(1 - ss(B.teaser - .2, B.teaser, t), sceneExam(t));
  if (t >= B.teaser) s += sceneTeaser(t);
  if (window.SAFE) s += `<rect x="0" y="0" width="${W}" height="250" fill="#FF0000" opacity=".25"/><rect x="0" y="${Hh - 400}" width="${W}" height="400" fill="#FF0000" opacity=".25"/>`;
  document.getElementById("dyn").innerHTML = s; return t; };

(async () => {
  const d = Object.entries(SPR).filter(([k]) => /^(pip|momo)_(sit|thinking|cheer|surprised|waving|pointing)/.test(k) && !/_doc_/.test(k)).map(([k, s]) => `<image id="s_${k}" href="../../p4ep02/${s.file}" width="${s.w}" height="${s.h}"/>`).join("");
  document.getElementById("perm").innerHTML = `<defs><linearGradient id="gBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#582DC7"/><stop offset=".5" stop-color="#3A2092"/><stop offset="1" stop-color="#280F6E"/></linearGradient>
    <filter id="b4" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter>
    <filter id="rimB" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="0" stdDeviation="4" flood-color="#FFE9A8" flood-opacity=".8"/></filter>${d}</defs>`;
  await Promise.all([600, 700, 800].map((w) => document.fonts.load(`${w} 40px ${FONT}`)));
  const ims = [...document.querySelectorAll("image")]; await Promise.all(ims.map((im) => new Promise((r) => { const I = new Image(); I.onload = I.onerror = r; I.src = im.getAttribute("href"); })));
  window.render(0); window.READY = true; })();
