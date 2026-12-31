// advbase.js (S1 EP6 copy, 17 Dec 2026: + siTag (the stand-in corner tag for GLITCH and the code people), the small print as a wrapped box at the bottom right (e6art.js smallPrint), the HUD clock (window.HUDCLOCK)). Earlier: advbase.js: TheOneApp, ADVENTURE Season 1, the episode-independent helpers (2 Dec 2026, built for S1 EP2 from S1 EP1's s1.js / s2.js /
// s3.js / adv1v3.js, unchanged in what they draw): the line-time helpers (LA, LB, CB), the comic sound-words (SFX), the sets through a
// camera (setBG, budW, g3W, the CLOSE-UP builders buCU / gCU on any set), the pick board and the lock-in, the clock card, the P3 LOG card
// (adv1art.js), the title card, MISSION COMPLETE, the exam card, the score bar's gentler bump, the orange ? system (adv1v3.js, with the
// episode's own RULES from window.EP_RULES), the WALKING BUDDIES (the teacher's approved cut-out puppet walk, version B: pre-rendered
// 60 fps cycles from make_walk_cycles.py, drawn so the planted feet never slide), and the frame wrapper (bubbles, logo, score bar, the
// GLITCH v0.3 stand-in tag, the fade to black). Loaded after adv1v2.js, before the episode's own art and shot files.
window.PIP_HELMET = false; window.BASIL_HELMET = false; window.CAP = () => null;
window.SERIES_NAME = "Adventure";
scoreboard4 = function (t, x = 1888, y = 66, s = 1, o = {}) { const sc = score4At(t), v = o.v || sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0);
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, bump(0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, s, g); };
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const CB = (id, f = .5) => { const i = TL.order.indexOf(id); if (i <= 0) return LA(id) - .08; const g = LA(id) - LB(TL.order[i - 1]); return LA(id) - Math.min(.35, g * f); };
const CA = (id, d = .25) => LB(id) + d;
const WA = (id, w, n = 0) => { const h = W1(id).filter((x) => x.w.toLowerCase().replace(/[.,!?:;"]/g, "") === w); return (h[n] || W1(id)[0]).a; };   // a word's time in a line
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const SFX = (t, t0, x, y, txt, o = {}) => { const z = o.size || 88, w0 = tw(txt, z, 700), hw = 1.3 * w0 + 140, hh = Math.max(z * 1.2, .6 * w0 + 74); return sfxWord(t, t0, clamp(x, hw, 1920 - hw), clamp(y, hh, 1080 - hh), txt, { size: z, d: .9, rot: -6, ...o }); };
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const cheerOnce = (t0, d = 1.4) => [[t0, "cheer"], [t0 + d, "sit"]];
/* ---------------- the sets through a camera ---------------- */
const SETBG = { vd: "vdp4", gd: "gardenv2", st: "stage", ds: "daystage" };
const cam = (wp, z, sp = [960, 540]) => stageCam(wp, z, sp);
function setBG(t, set, c, o = {}) { const inner = bg(SETBG[set]) + (o.props ? o.props(c) : "");
  return `<g data-layer="bg"${o.blur ? ` filter="url(#stB${o.blur})"` : ""}>${CAM(inner, c[0], c[1], c[2])}</g>` + (o.dim ? `<rect width="1920" height="1080" fill="#1A1440" opacity="${o.dim}"/>` : ""); }
const W_ = (c, inner) => CAM(inner, c[0], c[1], c[2]);
const budW = (c, who, x, y, h, t, o = {}) => { const [X, Y] = camPt(c, [x, y]); return stageCast(who, X, Y, h * c[0], t, o); };
const g3W = (c, x, y, h, t, o = {}) => { const [X, Y] = camPt(c, [x, y]); return g3(t, X, Y, h * c[0], o); };
const limAt = (t, x, y, k, o = {}) => TF(x, y, k, `<g transform="scale(${o.flip ? -1 : 1} 1) rotate(${n2(1.2 * Math.sin(t * 1.5))}) translate(0 ${n2(-4 * (.5 + .5 * Math.sin(t * 2.2)))})">${limStand(t, o)}</g>`);
const WIDE = () => [1, 960, 540];
// a WALK shot (3 Dec 2026, the teacher: the walkers were too small): the set seen closer, zoomed about the ground line, so the walking
// buddies are drawn as tall as the standing buddies of the shots round them; world x wx sits at the frame's centre, the ground at y 1045
const walkCam = (wx = 960, z = 1.7) => cam([wx, 1050], z, [960, 1045]);
const shadowAt = (x, y, h) => `<ellipse cx="${n2(x)}" cy="${n2(y + 4)}" rx="${n2(h * .34)}" ry="${n2(h * .055)}" fill="#1A1208" opacity=".28"/>`;
// a set, blurred, behind a close-up (depth of field): window.SETPROPS[set](t, o) are the episode's props on that set
const setCU = (t, set, wx, wy = 700, z = 2.0, blur = 6, o = {}) => setBG(t, set, cam([wx, wy], z, [960, 560]), { blur, props: () => ((window.SETPROPS || {})[set] ? SETPROPS[set](t, o) : "") }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".07"/>`;
const backOf = (t, o, wxDef) => typeof o.set === "function" ? o.set(t) : setCU(t, o.set || window.DEFSET || "gd", o.wx || wxDef, o.wy || 700, o.z || 2.0, o.blur || 6, o.so || {});
// a CLOSE-UP of a buddy (the whole head and ears in the frame); o.side, o.set (a set name or fn(t)), o.poses, o.look, o.flip, o.h, o.extra
function buCU(t, who, o = {}) { const side = o.side || "L", x = o.x || (side === "L" ? 640 : 1280), h = o.h || 1150;
  return backOf(t, o, side === "L" ? 700 : 1100) + (o.under || "") + stageCast(who, x, o.y || 1430, h, t, { flip: o.flip === undefined ? side === "R" : o.flip, look: o.look || 0, poses: o.poses || [[0, "sit"]], ...(o.co || {}) }) + (o.extra || ""); }
// a CLOSE-UP / MEDIUM of GLITCH v0.3; o.sign [t0, text, opts] = his header sign above him
function gCU(t, o = {}) { const side = o.side || "R", x = o.x || (side === "L" ? 660 : 1260), h = o.h || 720, y = o.y || 1050;
  return backOf(t, o, side === "L" ? 1300 : 1500) + (o.under || "") + g3(t, x, y, h, { flip: side === "R", noq: !!o.sign, ...(o.g || {}) }) + (o.sign ? (() => { const k = (o.sign[2] || {}).k || 1, hw = (tw(o.sign[1], 44, 700) + 70) * k / 2; return g3Sign(t, o.sign[0], clamp(x, hw + 130 * k + 20, 1920 - hw - 130 * k - 20), y - h * 1.18 - 60, o.sign[1], o.sign[2] || {}); })() : "") + (o.extra || ""); }
// an INSERT's backdrop (3 Dec 2026, the teacher: no plain gradients): the garden, softly blurred, seen through the insert's own tint;
// each tint picks its own framing of the garden (where and how close), so a cut between two inserts still changes the picture
const gardenBack = (t, c0, c1) => { let h = 7; for (const ch of c0 + c1) h = (h * 31 + ch.charCodeAt(0)) % 9973;
  return setCU(t, "gd", 380 + (h % 11) * 115, 600 + (h % 4) * 55, 1.7 + (h % 5) * .22, 10) + `<g opacity=".58">${plainBackdrop({ c0, c1 })}</g>`; };
const insP = (t, inner, o = {}) => (o.plain ? plainBackdrop({ c0: o.c0 || "#FFFBEF", c1: o.c1 || "#F3E3C2" }) : gardenBack(t, o.c0 || "#FFFBEF", o.c1 || "#F3E3C2")) + inner;
/* ---------------- the pick board, the lock-in ---------------- */
const qLine = (txt, y = 168) => `<g data-lab="1">${T(960, y, txt, Math.min(60, 60 * 1700 / tw(txt, 60, 700)), "#fff", { x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>`;
// the orange ? on a wrong pick card (the review note: a wrong idea always carries its ?)
const cardQ = (t, x, y, k = 1) => qBadge(t, -9, x, y, k);
function pickBoard(t, PK, o = {}) { const lit = o.lit || [], s0 = o.t0 || -9;
  return [1, 2, 3].map((n) => { const ti = lit[n - 1] === undefined ? -9 : lit[n - 1], x = [480, 960, 1440][n - 1], y = o.y || 600, k = (o.k || .9) * (o.slide ? spring(t, s0 + (n - 1) * .12, .4) : 1);
    return TF(x, y - 16 * pulse(t, ti, .02, .3), k, pkCard(t, n, PK.L[n - 1], PK.ic[n - 1](t), { glow: o.glowN === n ? 1 : .9 * pulse(t, ti, .02, .6), stamp: o.stampN === n ? o.stampT : null, id: o.id || "" }) + ((PK.wrong || []).includes(n) ? cardQ(t, 200, -200, 1.1) : "")); }).join(""); }
const pkOne = (t, PK, n, x, y, k, o = {}) => TF(x, y, k, pkCard(t, n, PK.L[n - 1], PK.ic[n - 1](t), { glow: o.glow === undefined ? .8 : o.glow, stamp: o.stamp, id: o.id || "q" }) + ((PK.wrong || []).includes(n) ? cardQ(t, 200, -200, 1.1) : ""));
function lockCard(t, n, PK, inner) { const r0 = MK("ring" + n), bell = MK("bell" + n), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 330], RR = 210, s0 = SCN["lock" + n].t0;
  const inn = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#FFF3E2"/>` + (inner || "");
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 32, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner: inn });
  return bg("stage") + `<g data-lab="1">${T(720, 62, PK.q, Math.min(48, 48 * 1150 / tw(PK.q, 48, 700)), "#fff", { x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })}</g>` + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + [1, 2, 3].map((k) => TF([600, 990, 1380][k - 1], 840, .62, pkCard(t, k, PK.L[k - 1], PK.ic[k - 1](t), { glow: inT && b % 3 === k - 1 ? .5 + rs.tick * .5 : 0, id: "L" + n }) + ((PK.wrong || []).includes(k) ? cardQ(t, 200, -200, 1.1) : ""))).join("")
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), `<g data-lab="1">${T(1690, 720, "LOCK IT IN!", 52, P.sun, { ls: 4, x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` })}</g>`)
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 520) : "")
    + (t >= r0 - .2 && t < bell + .9 ? TF(1690, 380, .8, countHand(3, {}) + youPill(0, -170, .9)) : ""); }
function stageWide(t, o = {}) { return bg("stage") + (o.q ? qLine(o.q) : "") + (o.under || "")
  + stageCast("momo", 420, 1050, 380, t, { poses: o.mp || [[0, "thinking"]], look: 3 }) + stageCast("pip", 800, 1050, 370, t, { poses: o.pp || [[0, "thinking"]] }) + stageCast("basil", 1180, 1050, 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3 })
  + g3(t, 1580, 1050, 250, { flip: true, faces: o.gf || [[0, "happy"]], poses: o.gp || [[0, "idle"]] }); }
// the pick shots every act uses: the board (DING!), card n with its buddy, the fingers wide, the answer card
const pkBoardShot = (t, PK, n, o = {}) => bg("stage") + (o.q ? qLine(PK.q) : "") + pickBoard(t, PK, { slide: 1, t0: SCN["pick" + n].t0 + .15, id: "p" + n }) + SFX(t, MK("pk" + n), 1700, 200, "DING!", { size: 84 }) + (o.extra || "");
const pkCardShot = (t, PK, n, who, side, poses, o = {}) => bg("stage") + pkOne(t, PK, n, side === "L" ? 1300 : 620, 600, 1.05) + (who === "glitch" ? g3(t, side === "L" ? 560 : 1330, 1050, 560, { flip: side !== "L", faces: [[0, "happy"]], poses: poses || [[0, "up"]] }) : stageCast(who, side === "L" ? 560 : 1360, 1240, 800, t, { flip: side !== "L", look: side === "L" ? 3 : -3, poses: poses || [[0, "pointing"]] })) + (o.extra || "");
const pkFingers = (t, PK, n, o = {}) => bg("stage") + qLine(PK.q) + pickBoard(t, PK, { y: 560, k: .78, lit: [MK(`f${n}a`), MK(`f${n}b`), MK(`f${n}c`)], id: "f" + n }) + (t >= MK(`f${n}a`) - .1 ? TF(1730, 760, spring(t, MK(`f${n}a`) - .1, .4) * .62, countHand(t < MK(`f${n}b`) ? 1 : t < MK(`f${n}c`) ? 2 : 3, {}) + youPill(0, -170, .9)) : "");
const pkAnswer = (t, PK, coinT, o = {}) => (o.back ? o.back(t) : bg("stage")) + TF(330, 470, .5, pkCard(t, 1, PK.L[0], PK.ic[0](t), { id: "a" }) + ((PK.wrong || []).includes(1) ? cardQ(t, 200, -200, 1.1) : "")) + TF(330, 850, .5, pkCard(t, 2, PK.L[1], PK.ic[1](t), { id: "a" }) + ((PK.wrong || []).includes(2) ? cardQ(t, 200, -200, 1.1) : "")) + TF(1100, 600, 1.15, pkCard(t, 3, PK.L[2], PK.ic[2](t), { glow: .9, stamp: coinT, id: "a" })) + SFX(t, coinT + .05, 1700, 300, "DING!", { size: 84 }) + (o.extra || "");
/* ---------------- the clock card (the deadline pill per episode), MISSION COMPLETE, the title, the exam card ---------------- */
{ const _c = clockCard; clockCard = function (t, t0, h, txt, o = {}) { let s = _c(t, t0, h, txt, o); if (window.CLOCKPILL) s = s.replace("TRUCK AT 5:00 P.M.", CLOCKPILL); return s; }; }
function missionSheet2(t, ts, head, lines) { let s = `<rect x="-640" y="-420" width="1280" height="840" rx="18" fill="#fff" ${OL(10)}/><rect x="-640" y="-420" width="1280" height="120" rx="18" fill="#2FA84F"/><rect x="-640" y="-330" width="1280" height="30" fill="#2FA84F"/><rect x="-640" y="-420" width="1280" height="840" rx="18" fill="none" ${OL(10)}/>`
    + T(0, -340, head, 54, "#fff", { ls: 2 }) + [0, 1, 2, 3, 4].map((i) => `<rect x="-560" y="${-250 + i * 60}" width="36" height="36" rx="6" fill="none" stroke="${INK4}" stroke-width="4"/>${tickA1(-542, -232 + i * 60, .55)}<path d="M-500 ${-232 + i * 60} H${100 + (i % 3) * 120}" stroke="#D0D0D0" stroke-width="10" stroke-linecap="round"/>`).join("");
  if (t >= ts) { const k = lerp(2.4, 1, eo((t - ts) / .14)) * (1 + .04 * wob(t, ts + .14, .4));
    s += TF(0, 160, k, `<g transform="rotate(-6)"><rect x="-600" y="-180" width="1200" height="${250 + lines.length * 64}" rx="30" fill="#FFF3F0" stroke="#E5484D" stroke-width="14" opacity=".96"/>${BIGT(0, -70, "MISSION COMPLETE!", 104, "#E5484D", { sw: .12 })}${T(0, 10, "WE WON WITH:", 46, INK4, { ls: 3 })}`
      + lines.map((L, i) => T(0, 80 + i * 62, L, Math.min(50, 50 * 1120 / tw(L, 50, 700)), "#C2410C")).join("") + `</g>`); }
  return s; }
const examCard = (t, t0, sub) => insP(t, OP(ramp(t, t0 - .03, .3), TF(960, 540, 1, `<rect x="-700" y="-260" width="1400" height="520" rx="40" fill="#FFF8EA" ${OL(10)} filter="url(#drop)"/>` + T(0, -120, "Learn it for your exam:", 70, INK4) + `<g transform="translate(0 30)"><rect x="-470" y="-66" width="940" height="132" rx="66" fill="${INK4}"/>${T(0, 22, "TheOneApp, <tspan fill=\"#FFC83A\">Explained</tspan>", 72, "#fff")}</g>` + T(0, 190, sub, 66, "#5B3FD9", { ls: 3 }))), { c0: "#FFF4D6", c1: "#F0C77A" });
const seasonTag = (t, t0, x = 1420, y = 290) => t >= t0 ? TF(x, y, spring(t, t0, .4), `<g transform="rotate(8)"><rect x="-96" y="-30" width="192" height="60" rx="16" fill="#FFF8EA" stroke="${INK4}" stroke-width="6"/>${T(0, 13, "SEASON 1", 34, INK4, { ls: 2 })}</g>`) : "";
/* ---------------- the orange ? (adv1v3.js, with the episode's rules: window.EP_RULES() = [{ id, txt, q, beat, right }]) ---------------- */
const RQ = (id) => LA(id) + 1.0;
const RULES = () => window._RULES || (window._RULES = EP_RULES());
const ruleById = (id) => RULES().find((r) => r.id === id);
const rulesOpen = (t) => RULES().filter((r) => t >= r.q && t < r.beat);
const qBadge = (t, t0, x, y, k = 1) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(x, y, k * spring(t, t0, .35) * (1 + .05 * Math.sin((t - t0) * 5)), OB(-50, -50, 100, 100) + `<circle r="46" fill="#FF8A1F" stroke="${INK4}" stroke-width="8"/><text x="0" y="22" font-family="Fredoka" font-weight="700" font-size="66" text-anchor="middle" fill="#fff" stroke="${INK4}" stroke-width="3" paint-order="stroke">?</text>`, 8 * Math.sin((t - t0) * 2.2))}</g>`;
{ const _s = g3Sign; g3Sign = function (t, t0, x, y, txt, o = {}) { const r = RULES().find((R) => R.txt === txt); if (!r) return _s(t, t0, x, y, txt, o);
    const beaten = t >= r.beat, w = tw(txt, 44, 700, "Fredoka", 2) + 76, k = o.k || 1;
    return (t >= t0 ? TF(x, y, k, OB(-w / 2 - 10, -50, w + 20, 100)) : "") + _s(t, t0, x, y, txt, o) + (beaten && t >= t0 ? TF(x - (w / 2 + 44) * k, y, k * spring(t, r.beat, .3), `<circle r="38" fill="#fff" stroke="${INK4}" stroke-width="7"/><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#E1251B" stroke-width="11" stroke-linecap="round"/>` + OB(-42, -42, 84, 84)) : "")
      + (t >= t0 && !beaten ? (t >= r.q ? qBadge(t, Math.max(r.q, t0), x + (w / 2 + 74) * k, y, 1.35 * k) : qBadge(t, t0 + .1, x + (w / 2 + 50) * k, y, .8 * k)) : "")   /* the review note: a small ? from the rule's first frame, the big one from the counter-example */
      + (beaten && t >= t0 && !o.noRight ? chipIn(t, r.beat + .15, x, y + 84 * k, "✓ " + r.right, 44 * k, P.leafDeep, "#fff") : ""); }; }
const ruleTag = (t, id, t0, x = 960, y = 92, o = {}) => { const r = ruleById(id), k = o.k || .82, hw = (tw(r.txt, 44, 700, "Fredoka", 2) + 76) * k / 2; return g3Sign(t, t0, clamp(x, 420 + hw + 90 * k, (y < 170 ? 1330 : 1920 - 150 * k) - hw), y, r.txt, { k, noRight: o.noRight }); };
// S1 EP6 QA round 2: the logo pill is as wide as its measured text ("TheOneApp, Adventure" ran past the old fixed pill)
logo = function (t, x = 44, y = 34, s = .86) { const b = 1 + .22 * loud("heart", t), W = 64 + tw("TheOneApp, " + (window.SERIES_NAME || "Explained"), 29, 700) + 30;
  return G(x, y, s, `<g filter="url(#dropS)"><rect x="0" y="0" width="${n2(W)}" height="64" rx="32" fill="${P.ink}"/></g><g transform="translate(34 32) scale(${n2(b)})"><circle r="19" fill="url(#gSun)"/><path d="M0 10 c-11-8-13-15-8-19 c4-3 7 0 8 3 c1-3 4-6 8-3 c5 4 3 11-8 19z" fill="${P.ink}"/></g>
  <text x="64" y="43" font-family="Fredoka" font-weight="700" font-size="29" fill="#fff">TheOneApp<tspan fill="${P.sun}">, ${window.SERIES_NAME || "Explained"}</tspan></text>`); };
{ const _g = g3; g3 = function (t, x, y, h, o = {}) { if (o.held) o = { ...o, held: o.held.split("G3NOFLIP").join(o.flip ? "scale(-1 1)" : "") };   /* QA round 2: a badge on his screen (UP2) is never mirrored when he faces the other way */ const s = _g(t, x, y, h, o); if (o.noq) return s; const op = rulesOpen(t); if (!op.length) return s;
    const q0 = Math.max(...op.map((r) => r.q)), fl = o.flip ? -1 : 1, zx = o.zip ? 900 * eio(clamp(o.zip)) * (o.zipDir || 1) : 0;
    return s + qBadge(t, q0, x + zx + fl * .42 * h, y - 1.02 * h, Math.max(.45, Math.min(1.1, h / 520))); }; }
// a wrong SIGN or LABEL in the world: its small orange ? from its first frame (the review note), the bigger one from t1
const wrongQ = (t, x, y, k = .6, t1 = 1e9) => qBadge(t, -9, x, y, t >= t1 ? k * 1.6 : k);
/* ---------------- THE WALKING BUDDIES (cut-out puppet walk, version B) ----------------
   window.WALKMAN (walk/walk.js) per buddy: n frames (one 0.9 s cycle), frame w / h, the anchor (ax, ay: the ground under the hip), v (the
   frame's own px/s), bodyH. walker(who, x0, y, h, t, t0, o): the buddy walking from screen x0 (the anchor) at t0, feet on y, body h px
   tall, o.dir 1 (right) / -1 (left), o.ph a phase offset (s) so steps are out of phase, o.speed (1 = walk; 1.5 = a jog: the cycle and the
   travel speed up together, so the feet still do not slide), o.stop (s after t0: stands still on frame 0 after). Drawn from <image> defs. */
(function () { if (!window.WALKMAN) return; for (const who of Object.keys(WALKMAN)) { const M = WALKMAN[who]; for (let i = 0; i < M.n; i++) SPR["wk_" + who + "_" + String(i).padStart(2, "0")] = { file: "walk/" + who + "_" + String(i).padStart(2, "0") + ".png", w: M.w, h: M.h }; } })();
function walkX(who, x0, h, t, t0, o = {}) { const M = WALKMAN[who], k = h / M.bodyH, sp = o.speed || 1, d = clamp(t - t0, 0, o.stop === undefined ? 1e9 : o.stop); return x0 + (o.dir || 1) * M.v * k * sp * d; }
function walker(who, x0, y, h, t, t0, o = {}) { const M = WALKMAN[who], k = h / M.bodyH, sp = o.speed || 1, dir = o.dir || 1;
  const d = clamp(t - t0, 0, o.stop === undefined ? 1e9 : o.stop), ph = (o.ph || 0) * M.fps, fr = ((Math.floor(d * M.fps * sp + ph + 1e-6) % M.n) + M.n) % M.n;
  const x = x0 + dir * M.v * k * sp * d;
  return `<ellipse cx="${n2(x)}" cy="${n2(y - 2)}" rx="${n2(120 * k * 2)}" ry="${n2(16 * k * 2)}" fill="${P.ink}" opacity=".22" filter="url(#b4)"/>`
    + `<g data-walk="${who}" transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k * dir)} ${n2(k)}) translate(${n2(-M.ax)} ${n2(-M.ay)})"><use href="#s_wk_${who}_${String(fr).padStart(2, "0")}"/>${o.held ? o.held : ""}</g>`; }
// a WALK shot's world: a set through camera c with walkers; walkers in WORLD coordinates (x0, y, h), drawn through the camera
const walkW = (c, who, x0, y, h, t, t0, o = {}) => { const [X, Y] = camPt(c, [x0, y]); return walker(who, X, Y, h * c[0], t, t0, o); };
/* ---------------- the frame wrapper (from s3.js): bubbles, logo, score bar, the stand-in tag, the cut to black ---------------- */
// S1 EP6 QA round 1: a WRONG idea said by a guest (the Fog Man) carries the orange ? on its speech bubble from the bubble's first frame
// (window.WRONGBUB = the line ids); the ? sits on the top right corner of each bubble page, at the spot kit/bubble_layout.js gave the page
const WRONGBUB = window.WRONGBUB || [];
const bubQ = (id, t) => { const L = TL.lines[id]; if (t < L.t - .05 || t > L.end + .8) return ""; const pages = sentPages(id);
  for (let i = pages.length - 1; i > 0; i--) if (pages[i].text.split(" ").length + pages[i - 1].text.split(" ").length <= 5) { pages[i - 1].text += " " + pages[i].text; pages[i - 1].t1 = pages[i].t1; pages.splice(i, 1); }
  let s = ""; pages.forEach((p, i) => { const a = i ? p.t0 : L.t - .04; if (t < a || t > p.t1) return; const Q = bubPlaceAt(id + "#" + i, t); if (Q) s += qBadge(t, a, Q.x + Q.w / 2 - 6, Q.y - Q.h / 2 + 4, .5); }); return s; };
function advWrap() { const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; window._G3ON = false; window._SI = {};
    const { i, s } = stageAt(t); let out = r0(t); if (!s) return out;
    if (!s.nobub) for (const id of TL.order) { const L = TL.lines[id]; if (L.who === "heart" || L.who === "chant") continue; if (L.t >= s.t0 - .15 && L.t < s.t1 && t >= L.t - .05 && t <= L.end + .8) out += say(id, s.bx || 960, s.by || 230, t, { maxW: 620 }) + (WRONGBUB.includes(id) ? bubQ(id, t) : ""); }
    const sw = SCOREWIN().some(([a, b]) => t >= a && t < b) && !s.nologo && s.kind !== "CARD" && !(s.subj[0] || "").startsWith("think") && !(s.subj[0] || "").startsWith("question");
    out += (s.nologo ? "" : logo(t)) + (sw ? scoreboard(t) : "") + siTag(out) + (s.small ? smallPrint6(s.small) : "") + (window.HUDCLOCK && !s.nologo && !s.noclock && s.kind !== "CARD" && s.kind !== "MOVE" ? HUDCLOCK(t, s) : "");
    if (t >= MK("black")) out += `<rect width="1920" height="1080" fill="#000" opacity="${n2(clamp((t - MK("black")) / .8))}"/>`;
    return out; }; }
// S1 EP6: the corner tag on every frame with a code stand-in (GLITCH v0.3 and the people of e6art.js: window._SI collects their names)
const siTag = (out) => { return ""; /* teacher 2026-12-31: no stand-in tag */ const n = out.includes('data-g3="1"') ? ["GLITCH v0.3"] : []; for (const m of out.matchAll(/data-qaface="([^"]+)"/g)) if (m[1] !== "glitch" && !n.includes(m[1])) n.push(m[1]); if (!n.length) return ""; const txt = "Stand-in art until the paintings arrive: " + n.join(", ");
  return DHUD(`<g data-lab="1" transform="translate(30 1036)"><rect x="0" y="-22" width="${n2(tw(txt, 22, 600) + 32)}" height="38" rx="19" fill="#FFF8EA" stroke="${INK4}" stroke-width="3" opacity=".94"/>${T(16, 5, txt, 22, INK4, { w: 600, a: "start" })}</g>`); };
// the small print (a safety line, bottom centre, above the stand-in tag)
const advSmall = (t, txt) => DHUD(`<g transform="translate(960 1046)"><rect x="${n2(-tw(txt, 28, 600) / 2 - 20)}" y="-22" width="${n2(tw(txt, 28, 600) + 40)}" height="40" rx="20" fill="#FFF8EA" stroke="${INK4}" stroke-width="3" opacity=".94"/>${T(0, 8, txt, 28, INK4)}</g>`);
function advFinish(list) { advWrap(); stageShots(list); STAGE.shots.forEach((s, i) => { s.t1 = i + 1 < STAGE.shots.length ? STAGE.shots[i + 1].t0 : TL.END; }); for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t); window.THUMB = () => {}; }
