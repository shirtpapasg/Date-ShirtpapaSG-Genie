// e8art2.js: TheOneApp, ADVENTURE S1 EP8 "Three Rivers Rising" (EP7's file: the v2 people rig is UNCHANGED): the helpers the four shot files share: shots on lines, the buddies' framings, the serious-face
// swaps (EP6's painted-mouth frames, spr6/), the pills, the insets, the storm clock and the wrong-idea rules.
const SCOREWIN = () => [];
const NAME6 = { heart: "Heart", pip: "Pip", momo: "Momo", basil: "Basil", glitch: "GLITCH", arun: "Arun", lakshmi: "Ms Lakshmi", jun: "Kuya Jun", lola: "Lola Nena", bea: "Bea", okafor: "Ms Okafor", diaz: "Mrs Diaz", leo: "Leo", stranger: "Stranger", chant: "Pip, Momo, Basil" };
const KN = { INS: "INSERT", CU: "CLOSE-UP", MED: "MEDIUM", TWO: "TWO-SHOT", WIDE: "WIDE", CARD: "CARD", MOVE: "MOVE" };
const Ln = (id, kind, subj, what, render, x = {}) => ({ t0: CB(id), kind, subj, scene: x.scene || TL.lines[id].scene, label: `${KN[kind]}: ${what} (${NAME6[TL.lines[id].who]}: ${TL.lines[id].text})`, ...x, render: framed(render, CB(id), x) });
const Mu = (t0, kind, subj, scene, what, render, x = {}) => ({ t0, kind, subj, scene, label: `${KN[kind]} (no line): ${what}`, ...x, render: framed(render, t0, x) });
const M7 = (n) => MK(n);
/* ---- THE OFFICIAL BUDDY POSES (teacher, 29 Dec 2026): Pip, Momo and Basil are ONLY the teacher's 18 flat pictures (bud8/, cut out by
   make_bud8.py; window.BUD8 = bud8/manifest.js). The picture is shown as it is: no code face, mouth, blink, arm or item on top, no old
   painting, no folded arms. One pose per buddy per shot, picked for the line the shot is on (POSE8, by shot id = the line or the [mark]
   the shot starts on). Speaking = a small squash-and-stretch from the feet in time with the words; a wave rocks gently. Feet stay on
   the ground (no hops). A shot that is not in POSE8 falls back on the calm pose (or on OLD8, from the pose the shot asks for). */
for (const [k, v] of Object.entries(window.BUD8 || {})) { SPR[k] = v; for (const m of v.m || []) SPR[`${k}_${m}`] = window.BUD8[`${k}_${m}`] = { ...v, file: v.file.replace(".png", `_${m}.png`), m: [] }; }
/* THE TALKING FRAMES (teacher, 29 Dec 2026: "I need Basil, Momo and Pip's mouth to move as they speak, like the previous series"): every
   official picture has two more frames, the SAME picture with only the mouth repainted (make_mouths8.py): _m1 half open, _m2 open; a
   picture whose mouth is already open (the gasps, the laugh) has _m0 closed and _m1 half, and is itself the open frame. While the buddy
   speaks, mouthOf(who, t) (the words' timing, as in EP1 to EP7) picks the frame; not speaking = the picture as painted. */
const mouth8 = (who, t, key) => { const S = SPR[key]; if (window.NOMOUTH8 || !S || !S.m || !S.m.length || !speaking(who, t)) return ""; const m = mouthOf(who, t); return S.open ? (m >= 2 ? "" : "_m" + m) : (m ? "_m" + m : ""); };
const CALM8 = { pip: "smile", momo: "stand", basil: "smile" };
const OLD8 = { pip: { surprised: "gasp", worried: "worried", oops: "worried", cheer: "thumbsup", pointing: "present", waving: "reach" }, momo: { surprised: "gasp", worried: "worried", oops: "worried", cheer: "thumbsup", pointing: "wave", waving: "wave2" }, basil: { surprised: "worried", worried: "worried", oops: "worried", cheer: "thumbsup", pointing: "explain", waving: "wave", laughing: "laugh", laugh: "laugh" } };
const P8 = (p, m, b) => ({ ...(p ? { pip: p } : {}), ...(m ? { momo: m } : {}), ...(b ? { basil: b } : {}) });
const POSE8 = {
  // cold open: the three floods, the three calls
  c01: P8("gasp"), c02: P8(0, "gasp"), c03: P8(0, 0, "worried"), c06: P8("worried", "worried", "worried"), c07: P8("worried"), c08: P8(0, "worried"), c09: P8(0, 0, "worried"), c11: P8("reach"),
  // Act 1 Kerala
  a02: P8("smile"), a05: P8(0, "wave2"), a06: P8(0, 0, "explain"), "[smash]": P8("gasp"), a09: P8("worried"), a10: P8("worried"), a11: P8("worried"), "[rip]": P8("worried"), a13: P8("smile"), a15: P8("smile"),
  // Manila
  m01: P8(0, "worried"), m02: P8(0, "stand"), m05: P8(0, 0, "explain"), m06: P8("present"), m07: P8(0, "gasp"), "[glug]": P8(0, "gasp"), m09: P8(0, "stand"), "[plop]": P8(0, "stand"), m11: P8(0, "wave"),
  // ride 1: inside the jug
  "[shrinkr1]": P8(0, "stand"), r01: P8(0, "wave"), r02: P8(0, "wave"), "[hiss]": P8(0, "gasp"), r03: P8(0, "worried"), "[popr1]": P8(0, "stand"), r04: P8(0, "wave"),
  // Houston
  h01: P8(0, 0, "wave"), h03: P8(0, 0, "explain"), h04: P8(0, 0, "smile"), h05: P8(0, 0, "smile"), h06: P8(0, 0, "smile"), h07: P8(0, 0, "explain"), h08: P8(0, 0, "thumbsup"),
  // Act 2
  b02: P8("reach"), b04: P8(0, 0, "explain"), b05: P8(0, "wave"), b07: P8("smile"), "[shrinkr2]": P8("smile"), s01: P8("worried"), s02: P8("worried"), s03: P8("worried"), s04: P8("worried"), "[whoosh2]": P8("smile"), s05: P8("thumbsup"), "[popr2]": P8("smile"),
  s06: P8("smile"), s07: P8("smile"), s09: P8("smile"), n03: P8(0, "wave2"), n04: P8("present"), n05: P8(0, "wave"), n06: P8(0, "worried"), n09: P8(0, "stand"),
  // Act 3
  x01: P8(0, 0, "worried"), x02: P8(0, 0, "smile"), x03: P8("present"), x04: P8(0, "thumbsup"), x05: P8(0, 0, "explain"), x07: P8(0, 0, "smile"), x08: P8(0, 0, "smile"),
  // the three crossings
  "[splash1]": P8("reach"), k01: P8("reach"), "[splash2]": P8(0, "stand"), k04: P8(0, "stand"), k05: P8(0, "stand"), "[alarm]": P8(0, 0, "worried"), k06: P8(0, 0, "smile"), k07: P8(0, 0, "explain"), "[carloss]": P8(0, 0, "worried"), k10: P8(0, 0, "wave"), "[boat]": P8(0, 0, "wave"),
  "[cheer1]": P8("thumbsup"), "[cheer2]": P8(0, "thumbsup"),
  // the close and the ending
  z03: P8("thumbsup", "wave2", "wave"), e01: P8("present", "stand", "smile"), e02: P8(0, "wave"), e03: P8(0, 0, "thumbsup"), e04: P8("thumbsup", "thumbsup", "thumbsup"), "[blooper]": P8(0, 0, "laugh"), "[sub]": P8("thumbsup", "wave2", "wave") };
let _SH8 = null;
const shots8 = () => { if (_SH8) return _SH8; if (!window.SHOTLIST) return []; const L = SHOTLIST().map((s) => { let id = TL.order.find((k) => Math.abs(CB(k) - s.t0) < .02); if (!id) { const m = Object.keys(TL.marks).filter((k) => Math.abs(TL.marks[k] - s.t0) < .3).sort((a, b) => Math.abs(TL.marks[a] - s.t0) - Math.abs(TL.marks[b] - s.t0))[0]; id = m ? "[" + m + "]" : "[" + (s.scene || "") + "]"; } return { i: s.i, t0: s.t0, t1: s.t1, id }; }); if (L.length) _SH8 = L; return L; };
const shot8 = (t) => { const L = shots8(); let r = null; for (const s of L) { if (s.t0 <= t + 1e-6) r = s; else break; } return r; };
// the pose picture's name for a buddy at t (asked = the old pose name the shot's code asks for, used only when the shot is not in POSE8)
// teacher 31 Dec 2026: no happy faces while the flood danger is on. Until each buddy's own rescue is done (Pip: cheer1, Momo: cheer2,
// Basil: the boat arrives), any smiling picture becomes the worried, eyes-open one; gasp and reach stay (they are actions, not happy)
const BSAFE8 = { pip: 520.5, momo: 527.5, basil: 517.3 }, HAPPY8 = /^(present|smile|thumbsup|stand|wave|wave2|explain|laugh)$/;
const pose8 = (who, t, asked) => { const s = shot8(t), p = s && POSE8[s.id] && POSE8[s.id][who]; let ps = p || (asked && OLD8[who][asked]) || CALM8[who]; if (!SPR[`${who}_o_${ps}`]) ps = CALM8[who]; if (t < (BSAFE8[who] || 0) && HAPPY8.test(ps) && SPR[`${who}_o_worried`]) ps = "worried"; return ps; };
window.SHOTPOSE8 = () => shots8().map((s) => ({ ...s, pose: POSE8[s.id] || null }));   // for the pose table (qa)
const SAFE8 = () => MK("cheer1") - .05;   // the danger is over from the first cheer
window.MOUTHMIN = () => 0;
// nothing but an official picture is ever drawn for a buddy: any other painting name that reaches the engine is swapped for one
window.SITSKIN = (who, t, name) => { if (!CALM8[who] || name.startsWith(who + "_o_")) return name; const old = name.slice(who.length + 1).replace(/^grave_/, ""); return `${who}_o_${pose8(who, t, old)}`; };
const talk8 = (who, t) => (mouthOf(who, t - .05) + mouthOf(who, t) + mouthOf(who, t + .05)) / 6;   // 0..1, the words' rhythm, smoothed
/* ---- the buddies' framings: a buddy at (x, feet y), body h */
const budNote = (who, o) => { if (typeof window !== "undefined" && window._BUDS) window._BUDS.push({ who, portrait: o.portrait ? 1 : 0 }); };   // the rule scan: which painted buddies are in the picture (portrait = head-only disc)
const bud = (who, t, x, y, h, o = {}) => { budNote(who, o); const asked = o.poses && o.poses.length ? o.poses.filter((q) => q[0] <= t).map((q) => q[1].split("/")[0]).pop() : null, ps = pose8(who, t, asked), sway = /wave|reach/.test(ps) && !o.portrait ? 2.4 * Math.sin(2 * Math.PI * t / 1.4) : 0;
  const s = stageCast(who, x, y, h, t, { flip: o.flip === undefined ? x > 960 : o.flip, look: (o.look === undefined ? (x > 960 ? -3 : 3) : o.look) + sway, poses: [[0, "o_" + ps + mouth8(who, t, `${who}_o_${ps}`)]], keepPose: 1, noreact: 1, nofx: 1, items: false, rock: o.rock });
  const q = talk8(who, t); return q > .01 ? `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(1000 * (1 - .012 * q)) / 1000} ${n2(1000 * (1 + .026 * q)) / 1000}) translate(${n2(-x)} ${n2(-y)})">${s}</g>` : s; };
const CU = (who, t, x = 640, o = {}) => bud(who, t, x, o.y || 1430, o.h || 1100, o);
const MD = (who, t, x, o = {}) => bud(who, t, x, o.y || 1150, o.h || 700, o);
const WD = (who, t, x, o = {}) => bud(who, t, x, o.y || 1040, o.h || 360, o);
/* ---- the people */
const pp = (t, who, x, y, h, o = {}) => { const n = v2opts(o); if (n.walkT) n.ph = t * 7.5 * n.walkT * 1.207; return cast2(t, who, x, y, h, n); };   // every person is a v2 person (person2): the old options are translated by v2opts
const pMD = (t, who, x, o = {}) => pp(t, who, x, o.y || 1480, o.h || 1100, o);
const pCU = (t, who, x, o = {}) => pp(t, who, x, o.y || 1930, o.h || 1500, o);
const L2W = (X, Y, K, [x, y], fl = 0) => [X + (fl ? -1 : 1) * x * K, Y + y * K];
const W2L = (X, Y, K, [wx, wy], fl = 0) => [(fl ? -1 : 1) * (wx - X) / K, (wy - Y) / K];
const boltFrames = (t, tb, n = 1) => { const f = Math.floor(t * 60 + 1e-6), f0 = Math.ceil(tb * 60); return f >= f0 && f < f0 + n; };
/* ---- text */
const cap = (t, t0, txt, y = 150, size = 62, col = "#F0E6D2") => t < t0 ? "" : `<g data-lab="1">${OP(ramp(t, t0, .5), BIGT(960, y, txt, size, col, { ls: 3, sw: .18 }))}</g>`;
const chip = (t, t0, x, y, txt, size = 44, fill = "#12161F", ink = "#F0E6D2") => chipIn(t, t0, x, y, txt, size, fill, ink);
const butWait7 = (t, t0, x, y) => chip(t, t0, x, y, "BUT WAIT!", 66, "#FF8A1F", "#12161F");
const newIdea = (t, t0, x, y) => chip(t, t0, x, y, "NEW IDEA", 66, "#FFD23A", "#12161F");
const smallTag = (t, t0, x, y, txt, size = 34) => chip(t, t0, x, y, txt, size, "#FFF8EA", INK4);
// an inset window (600 x 400 picture inside a cream frame)
const inset7 = (t, t0, x, y, k, inner) => t < t0 - .02 ? "" : TF(x, y, k * spring(t, t0, .4), `<clipPath id="ins${Math.round(x)}${Math.round(y)}"><rect x="-300" y="-200" width="600" height="400" rx="26"/></clipPath><g filter="url(#drop)"><rect x="-314" y="-214" width="628" height="428" rx="34" fill="#FFF8EA"/></g><g clip-path="url(#ins${Math.round(x)}${Math.round(y)})"><rect x="-300" y="-200" width="600" height="400" fill="#D9CDB4"/>${inner}</g><rect x="-300" y="-200" width="600" height="400" rx="26" fill="none" ${OL(6)}/>`);
/* ---- sets */
const st = (name, c, o = {}) => setv(name, c, { blur: o.blur, dim: o.dim, tint: o.tint, live: o.live });
// a heavy storm sky laid over a night set's stars, fading out at y1
const stormSky = (y1 = 620) => `<linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#434B5E"/><stop offset=".8" stop-color="#606878"/><stop offset="1" stop-color="#606878" stop-opacity="0"/></linearGradient><rect x="-200" y="-120" width="2320" height="${y1 + 120}" fill="url(#stSky)"/>`;
const storm = (t, o = {}) => fogFX(t, o.fog === undefined ? .4 : o.fog, o.fn || 8, o.seed || 2, o.col || "#E4E8EE") + (o.rain === 0 ? "" : rainFX(t, o.n || 60, o.rop || .45));
const ins = (name, c, t, o = {}) => setv(name, c, { blur: o.blur === undefined ? 6 : o.blur }) + `<rect width="1920" height="1080" fill="${o.col || "#10151F"}" opacity="${o.op === undefined ? .34 : o.op}"/>`;
/* ---- the transitions of the two shrinks (EP6's) */
const TRS = "warp";
const darkWord = (t, t0, x, y, txt) => { const u = t - t0; if (u < 0 || u > .85) return ""; const k = lerp(1.5, 1, eo(clamp(u / .12))), w = tw(txt, 56, 700, "Fredoka", 3) + 20;
  return `<g data-sfx="${txt}" opacity="${n2(1 - ss(t0 + .6, t0 + .85, t))}" transform="translate(${x} ${y}) rotate(-6) scale(${n2(k)})"><rect x="${n2(-w / 2 - 28)}" y="-46" width="${n2(w + 56)}" height="92" rx="22" fill="#12161F" stroke="#5A6B80" stroke-width="5" opacity=".92"/>${T(0, 20, txt, 56, "#AEB9C6", { ls: 3 })}</g>`; };
const trx = (kind, t0, o, wx = 1500, wy = 250) => { const word = o.word || (kind === "pop" ? "POP!" : "FWOOM!"), s = TRX.shot(kind, TRS, t0, o), r0 = s.render, wt = t0 + (kind === "pop" ? .35 : .08);
  s.render = (t) => { let out = r0(t); const i = out.lastIndexOf('<g data-sfx="'); if (i >= 0 && out.slice(-4) === "</g>") out = out.slice(0, i); return out + darkWord(t, wt, wx, wy, word); }; return s; };
/* ---- no HUD clock in EP8: the three-panel clock card comes four times, as scripted */
window.HUDCLOCK = null;
/* ---- the three wrong rules */
window.DEFSET = "gd";
const R1TXT = "SHINY = STRONG", R2TXT = "HEAVY = SINKS", R3TXT = "THICK = WATERPROOF", R4TXT = "BUCKET OVER THE TORCH";
window.EP_RULES = () => [
  { id: "r1", txt: R1TXT, q: LA("a04") + .4, beat: LA("a05") + .2, right: "TEST IT: GLASS IS FRAGILE" },
  { id: "r2", txt: R2TXT, q: LA("m04") + .4, beat: LA("m05") + .2, right: "IT'S THE MATERIAL" },
  { id: "r3", txt: R3TXT, q: LA("b03") + .4, beat: LA("b04") + .2, right: "PLASTIC IS WATERPROOF" },
  { id: "r4", txt: R4TXT, q: LA("x06") + .4, beat: LA("x07") + .2, right: "METAL IS OPAQUE" },
];

/* ================= the v2 people (23 Dec 2026): upright, about 4.15 heads tall =================
   One function draws every human, in units of the head's diameter H (B2H px at scale 1). Standing UPRIGHT: a round head straight on the body
   (no neck); the body ONE tall straight-sided rounded rectangle (the jacket, 1.5 heads tall, narrower at the shoulders than at the hem), upright unless the pose really bends; under
   its hem the trousers: a seat (the hips) that both legs grow out of with no outline between, two thick legs side by side, big rounded shoes.
   Standing, the hem covers the hips; seated, kneeling or carried they show as the trouser-coloured seat. Each arm is ONE sleeve in the jacket's
   own colour, lying against the body, its outline open at the shoulder (no ring), ending in a small mitten with a thumb. One thin even line
   everywhere, heads included. Identities (skin, face, hair, lamp, clothes) are the approved ones (PPL, head6 / headSide). Side view faces +x
   (flip for the other way); the origin is the ground under the figure.
   Every part is recorded as it is drawn (kind, geometry, layer) in window._B2: b2scan.js measures the rules from that record. */
const B2HEAD = .85;   // the head's diameter in build units. The unit (B2H px) is the OLD head diameter and stays fixed: nothing else is measured from the head
const B2H = 110, B2HEM = 1.7, B2BODY = 1.5, B2HO = .416 - (1 - B2HEAD) / 2, B2ARM = 1.06, B2TALL = 4.15, B2MIT = .125, B2AK = 40;   // px per head; hem above the sole, body height, head centre above the body's top, shoulder to mitten centre at most, crown to sole, mitten radius, ankle above the sole (px)
const B2OL = (w = 3.6) => `stroke="${INK4}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;   // ONE thin even line, the heads' too (b2thin)
const b2thin = (s) => s.replace(/stroke="#2B2147" stroke-width="(?:4|5|6)" stroke-linejoin/g, 'stroke="#2B2147" stroke-width="3.5" stroke-linejoin');
// the outline of a tapered strip along the points P: { pts: the whole closed outline, open: the same without the cap at P[0] }. The caps are
// round by default; c = { e0, e1: how far each cap reaches past its end (px), pw: 1 = round ... .3 = nearly square corners }
function b2poly(P, w0, w1, c = {}) { const n = P.length, L = [], R = [], N = [], pw = c.pw || 1; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, dx = (b[0] - a[0]) / d, dy = (b[1] - a[1]) / d, w = (w0 + (w1 - w0) * (n > 1 ? i / (n - 1) : 0)) / 2; N.push([dx, dy, w]); L.push([P[i][0] - dy * w, P[i][1] + dx * w]); R.push([P[i][0] + dy * w, P[i][1] - dx * w]); }
  const arc = (ct, q, sg, e) => { const o = []; for (let k = 1; k < 18; k++) { const th = Math.PI * k / 18, co = Math.cos(th), cs = Math.sign(co) * Math.pow(Math.abs(co), pw) * q[2] * sg, sn = Math.pow(Math.sin(th), pw) * (e === undefined ? q[2] : e) * sg; o.push([ct[0] - q[1] * cs + q[0] * sn, ct[1] + q[0] * cs + q[1] * sn]); } return o; };
  const open = L.concat(arc(P[n - 1], N[n - 1], 1, c.e1), R.slice().reverse()); return { pts: open.concat(arc(P[0], N[0], -1, c.e0)), open }; }
const b2path = (pts, close = 1) => "M" + pts.map((q) => `${n2(q[0])} ${n2(q[1])}`).join(" L") + (close ? " Z" : "");
const b2cap = (P, w0, w1, c) => b2path(b2poly(P, w0, w1, c).pts);
function b2curve(a, c, b, n = 14) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; P.push([v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]); } return P; }
// the points of one soft limb from a to b: bend = how far its middle bows (px, + = to the left of a->b)
function b2bow(a, b, bend) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return b2curve(a, [mx + (b[1] - a[1]) / d * bend, my - (b[0] - a[0]) / d * bend], b); }
const b2shoe = (f, dir, col, front) => front ? `<path d="M${n2(f[0] - 29)} ${n2(f[1])} Q${n2(f[0] - 33)} ${n2(f[1] - 48)} ${n2(f[0])} ${n2(f[1] - 50)} Q${n2(f[0] + 33)} ${n2(f[1] - 48)} ${n2(f[0] + 29)} ${n2(f[1])} Z" fill="${col}" ${B2OL()}/>`
  : `<path d="M${n2(f[0] - 22 * dir)} ${n2(f[1])} Q${n2(f[0] - 30 * dir)} ${n2(f[1] - 46)} ${n2(f[0] - 2 * dir)} ${n2(f[1] - 50)} Q${n2(f[0] + 34 * dir)} ${n2(f[1] - 50)} ${n2(f[0] + 40 * dir)} ${n2(f[1] - 16)} Q${n2(f[0] + 42 * dir)} ${n2(f[1])} ${n2(f[0] + 30 * dir)} ${n2(f[1])} Z" fill="${col}" ${B2OL()}/>`;
const b2tone = (hex, f) => "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f))).toString(16).padStart(2, "0")).join("");
const b2obj = (name, x, y, r = 40, o = {}) => { if (window._B2O) window._B2O.push({ name, x, y, r, ...o }); return ""; };   // a thing that moves in this shot: the scan wants a hand on it
/* a hand at c, the arm arriving along the unit vector u: "mit" = a mitten with a thumb; "point" = the mitten with one finger out (along aim,
   a unit vector, else along the arm); "pinch" = thumb and finger tips meeting just ahead. No finger rows, ever. Returns [svg, the point that touches]. */
function b2hand(c, u, kind, col, H, aim, inner) { const r = B2MIT * H, a = aim || u, pv = Math.abs(u[0]) < .35 ? [inner, 0] : (u[0] > 0 ? [u[1], -u[0]] : [-u[1], u[0]]), px = pv[1] > .2 ? [-pv[0], -pv[1]] : pv;   // the thumb's side: the upper side of a reaching arm, the body's side of a hanging one
  const bar = (v, len, w) => `<path d="${b2cap([c, [c[0] + v[0] * len, c[1] + v[1] * len]], w, w * .86)}" fill="${col}" ${B2OL()}/>`, palm = `<circle cx="${n2(c[0])}" cy="${n2(c[1])}" r="${n2(r)}" fill="${col}" ${B2OL()}/>`;
  if (kind === "point") return [bar([px[0] * .8 + a[0] * .6, px[1] * .8 + a[1] * .6], r * 1.1, r * .8) + bar(a, r * 2.5, r * .72) + palm, [c[0] + a[0] * r * 2.5, c[1] + a[1] * r * 2.5]];
  if (kind === "pinch") { const tip = [c[0] + a[0] * r * 2.2, c[1] + a[1] * r * 2.2], pn = [-a[1], a[0]], fin = (sg) => { const s0 = [c[0] + pn[0] * r * .62 * sg, c[1] + pn[1] * r * .62 * sg], md = [(s0[0] + tip[0]) / 2 + pn[0] * r * .34 * sg, (s0[1] + tip[1]) / 2 + pn[1] * r * .34 * sg]; return `<path d="${b2cap([s0, md, tip], r * .7, r * .5)}" fill="${col}" ${B2OL()}/>`; }; return [fin(1) + fin(-1) + palm, tip]; }   // thumb and finger curve in to one tip
  return [bar([px[0] * .9 + u[0] * .45, px[1] * .9 + u[1] * .45], r * 1.12, r * .82) + palm, c]; }
// the poses, in head-diameters: hem = the middle of the jacket's hem, lean in degrees (+ = forward; 0 = upright), curve = how far the body's
// middle bows (heads; 0 = straight), legs [knee | null, sole] near then far, arms = resting hands near, far
const B2POSE = {
  stand: () => ({ hem: [0, -B2HEM], lean: -3, legs: [[null, [.1, 0]], [null, [-.12, 0]]], arms: [[-.02, -2.0], [-.12, -2.02]], gnd: 1 }),
  walk: (ph) => { const s = Math.sin(ph), c = Math.cos(ph), up = (v) => -.16 * Math.max(0, v); return { hem: [0, -B2HEM + .02 + .03 * Math.abs(s)], lean: 2, legs: [[[.08 + .3 * s, -.84 + up(c)], [.5 * s, up(c)]], [[.08 - .3 * s, -.84 + up(-c)], [-.5 * s, up(-c)]]], arms: [[-.36 * s + .06, -2.06], [.36 * s, -2.06]], gnd: 1 }; },
  limp: () => ({ hem: [0, -B2HEM], lean: -1, legs: [[[.36, -.96], [.16, -.46]], [null, [-.06, 0]]], arms: [[-.02, -2.0], [-.12, -2.02]], gnd: 1 }),   // standing on the far leg, the near (strapped) foot held up off the ground: someone is holding her up
  sit: () => ({ hem: [0, -.23], lean: -5, legs: [[[.74, -.8], [1.18, 0]], [[.6, -.86], [.96, 0]]], arms: [[.6, -.88], [.46, -.94]], over: 1, gnd: 1 }),         // on the ground, side-on, knees up
  nurse: () => ({ hem: [0, -.23], lean: -9, legs: [[[.24, -1.12], [.66, -.4]], [[.92, -.3], [1.8, 0]]], arms: [[.54, -.64], [.5, -.7]], over: 1, gnd: 1 }),   // on the ground, side-on, leaning back a little: the near (hurt) leg drawn up so the ankle is in reach of both hands, the far leg out along the ground
  chair: () => ({ hem: [0, -.97], lean: -2, legs: [[[.84, -1.0], [.88, 0]], [[.72, -1.04], [.7, 0]]], arms: [[.4, -1.22], [.3, -1.26]], over: 1 }),          // on a seat .75 H high
  kneel: () => ({ hem: [0, -.85], lean: 40, legs: [[[.62, -.74], [.56, 0]], [[.2, -.17], [-.66, 0]]], arms: [[.9, -.9], [.8, -.96]], back: 1, backLeg: 1, gnd: 1 }),   // the body tilts forward as one shape; near thigh forward with the shoe flat under the knee, far shin back along the ground
  sitF: () => ({ hem: [0, -.23], lean: 0, legs: [[null, [-.6, .52]], [null, [.6, .52]]], arms: [[-.53, -.62], [.53, -.62]], front: 1, over: 1, sole: 1, gnd: 1 }),  // on the ground facing us: both legs out towards us, the soles showing
  standF: () => ({ hem: [0, -B2HEM], lean: 0, legs: [[null, [-.2, 0]], [null, [.2, 0]]], arms: [[-.5, -2.08], [.5, -2.08]], front: 1, gnd: 1 }),
  carried: () => ({ hem: [0, -2.42], lean: 0, legs: [[[-.26, -1.78], [-.22, -1.0]], [[.26, -1.78], [.22, -1.0]]], arms: [[-.9, -3.3], [.9, -3.3]], front: 1, over: 1 }),   // on a seat of joined hands 2 H up
};
/* person2(t, o): o = an identity (PPL entry: skin, hair, shirt, pants, shoe, glove, lamp, beanie, harness, seller, poncho ...) plus
   pose (a B2POSE name; default "stand"), q (1 = a three-quarter view of a side pose: the near shoulder shows outside the body, the far arm is mostly hidden), ph (walk phase), lean (extra degrees), curve (extra bow of the body, heads), hN / hF = where the
   near / far hand goes (px, own coordinates), handN / handF = "mit" (default) | "point" | "pinch", aimN / aimF = the point a pointing or
   pinching hand aims at (px, own coordinates), heldN / heldF = svg laid in that hand (the hand is drawn over it: that is the grip), slope (the
   ground's rise per px ahead: the feet follow it), strap (bandage on the near lower leg; it turns with the shin), pack (colour), cape (a jacket
   draped round the shoulders: its colour), lying (on the back: use with rot -90 in cast2), on (what holds the figure up when it is not the
   ground: "seat", "hands", "stretcher"), lift (heads above the ground: a jump), shut, mood, tilt. o._test = deliberate faults for b2scan's self-test only.
   AN ARM NEVER STRETCHES: shoulder to mitten is at most B2ARM heads; a farther target is clamped (and warned about): move the body instead.
   Returns svg at scale 1 (H = B2H px). */
function person2(t, o = {}) { SI(o.name || "the climbers"); const H = B2H, X = o._test || {}, pose = B2POSE[o.pose] ? o.pose : "stand", P = B2POSE[pose](o.ph || 0), front = !!P.front, sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), sh = o.seller ? (o.poncho || "#4F6252") : (o.shirt || "#5B7C99"), pa = o.pants || "#3B4658", shoe = o.shoe || "#3A2C2A", mit = o.glove || sk, lc = o.shin === "skin" ? sk : (o.shin || pa), LW = .33 * B2H, ST = !front && P.gnd && !P.over && !P.back ? (o.stoop || 0) : 0;   // lc = the lower leg (bare, a boot, loose trousers under a tunic) when the identity has a cut; ST = an old person's stoop
  const id = "b2n" + (window._B2N = (window._B2N || 0) % 1e6 + 1), bob = o.still ? 0 : 1.2 * Math.sin(t * 1.7 + (o.ph0 || 0)), lean = (P.lean + (o.lean || 0) + ST) * Math.PI / 180, up = [Math.sin(lean), -Math.cos(lean)], rt = [-up[1], up[0]], B0 = [P.hem[0] * H, P.hem[1] * H], at = (a, b) => [B0[0] + up[0] * a * H + rt[0] * b * H, B0[1] + up[1] * a * H + rt[1] * b * H + (a > .5 ? bob : 0)], B1 = at(B2BODY, 0);
  // the body: a tall straight-sided rounded rectangle from the hem up; it bows only when the pose (or o.curve) says so
  const q3 = !front && !!o.q, bw0 = (o.seller ? (front ? .94 : 1.02) : front ? .8 : q3 ? .92 : .84) * H, bw1 = (o.seller ? (front ? .76 : .8) : front ? .68 : q3 ? .76 : .6) * H,   // seen from the front the body is the torso BETWEEN the arms; q = a three-quarter view
  cv = ((P.curve || 0) + (o.curve || 0)) * H, spine = b2bow(at(.07, 0), at(B2BODY - .24, 0), -cv), bodyP = b2poly(spine, bw0, bw1, { e0: .07 * H, e1: .24 * H, pw: .42 }).pts, body = b2path(bodyP);
  const hc = [B1[0] + up[0] * B2HO * H + (front ? 0 : .03 * H), B1[1] + up[1] * B2HO * H];   // the head's centre: it overlaps the body's top a little, no neck
  const D = [], put = (k, svg, g = {}) => D.push({ k, svg, ...g });   // everything is drawn through put(): the record IS the drawing
  // the hips: the trousers' seat, under the hem; both legs grow out of it
  const pw_ = (o.seller ? .9 : front ? .8 : q3 ? .82 : .76) * H, pelP = b2poly([at(.2, 0), at(-.08, 0)], pw_, pw_ * .96, { e0: .1 * H, e1: .14 * H, pw: .6 }).pts, pelD = b2path(pelP), hasHips = !X.noHips;
  const sl = o.slope || 0, leg = (i) => { let [kn, ft] = P.legs[i]; if (o.footUp && i === 0 && !kn) { ft = [ft[0] + .16, ft[1] - o.footUp]; kn = [ft[0] + .12, ft[1] - .78 + o.footUp * .3]; } if (sl) { ft = [ft[0], ft[1] - sl * ft[0]]; if (kn) kn = [kn[0], kn[1] - sl * kn[0] * .6]; } if (q3) { const dq = i ? .2 : -.2; ft = [ft[0] + dq, ft[1]]; if (kn) kn = [kn[0] + dq, kn[1]]; } const sx = front ? (i ? .19 : -.19) : q3 ? (i ? .1 : -.12) : (i ? -.1 : .08), a0 = at(-.12, sx), a = [a0[0], a0[1] + (X.hipGap ? .9 * H : 0)], over = P.over && (front || i === 0) && !X.legsUnder, lw = .33 * H; let svg, f, sole = 0, towards, strip;
    const cutE = []; const topc = (pts, w) => { if (!o.cut) return ""; let left = o.cut * H; const Q = [pts[0]]; for (let j = 1; j < pts.length && left > 0; j++) { const A = pts[j - 1], B = pts[j], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, u = Math.min(1, left / L); Q.push([A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u]); left -= L; } cutE.push(Q[Q.length - 1]); let ol = "", fl = "";
      for (let j = 1; j < Q.length; j++) { const last = j === Q.length - 1, pl = b2poly([Q[j - 1], Q[j]], w + 7, w + 7, last ? { e1: 1 } : {}); ol += `<path d="${b2path(j === 1 ? pl.open : pl.pts, j === 1 ? 0 : 1)}" fill="none" ${B2OL(7.2)}/>`; fl += `<path d="${b2path(pl.pts)}" fill="${pa}"/>`; } return ol + fl; };   // the shorts / skirt / lungi / tunic on this leg: from the hip down o.cut units, a little wider than the leg; a bent knee is two pieces under one outline
    const limb = (pts, w0, w1) => { const pl = b2poly(pts, w0, w1); return `<path d="${b2path(pl.pts)}" fill="${lc}"/><path d="${b2path(pl.open, 0)}" fill="none" ${B2OL()}/>`; };   // open at the hip: the thigh has no round end on the body
    if (P.sole) { f = [ft[0] * H, ft[1] * H]; const q = (u) => [a[0] + (f[0] - a[0]) * u, a[1] + (f[1] - a[1]) * u], ang = Math.atan2(f[1] - a[1], f[0] - a[0]) * 180 / Math.PI, w = (u) => (.33 + .06 * u) * H;   // a leg coming towards us: a short thigh-and-shin, then the sole
      const band = o.strap && i === 0 ? `<path d="${b2cap([q(.36), q(.76)], w(.36) + 8, w(.76) + 8)}" fill="#EFE6D0" ${B2OL()}/><g transform="translate(${n2(q(.56)[0])} ${n2(q(.56)[1])}) rotate(${n2(ang)})"><path d="M-22 -16 L-8 18 M-6 -19 L8 19 M10 -18 L22 16" stroke="#B9A77E" stroke-width="4" fill="none" stroke-linecap="round"/></g>` : "";
      svg = limb([a, f], w(0), w(1)) + topc([a, f], w(.3)) + band + `<ellipse cx="${n2(f[0])}" cy="${n2(f[1])}" rx="${n2(.27 * H)}" ry="${n2(.31 * H)}" fill="${shoe}" ${B2OL()}/><ellipse cx="${n2(f[0])}" cy="${n2(f[1] + 3)}" rx="${n2(.18 * H)}" ry="${n2(.22 * H)}" fill="${b2tone(shoe, 1.35)}"/><path d="M${n2(f[0] - .16 * H)} ${n2(f[1] - 12)} h${n2(.32 * H)} M${n2(f[0] - .18 * H)} ${n2(f[1] + 4)} h${n2(.36 * H)} M${n2(f[0] - .15 * H)} ${n2(f[1] + 20)} h${n2(.3 * H)}" stroke="${b2tone(shoe, .7)}" stroke-width="4" stroke-linecap="round"/>`; sole = f[1] + .31 * H; towards = f; }
    else { f = [ft[0] * H, ft[1] * H - B2AK]; const dirF = front ? 0 : (P.back && i === (P.backLeg || 0) ? -1 : 1), k = kn ? [kn[0] * H, kn[1] * H] : a, sa = Math.atan2(f[1] - k[1], f[0] - k[0]) * 180 / Math.PI - 90;   // the bandage turns with the shin
      const band = o.strap && i === 0 ? `<g transform="translate(${n2(f[0])} ${n2(f[1])}) rotate(${n2(sa)}) translate(0 -2) scale(${o.strap > 1 ? 1.2 : .98})">${b2thin(bandageP())}</g>` : "";
      if (kn) { const d2 = b2cap([k, f], lw * .96, lw * .9); svg = limb([a, k], lw, lw * .96) + `<path d="${d2}" fill="${lc}" ${B2OL()}/><circle cx="${n2(k[0])}" cy="${n2(k[1])}" r="${n2(lw * .48 - 2.4)}" fill="${lc}"/>` + topc([a, k, f], lw); }   // thigh and shin are one trouser shape: no ring at the knee
      else svg = limb(b2bow(a, f, front ? (i ? -5 : 5) : 8), lw, lw * .92) + topc([a, f], lw);   // relaxed: one soft curve, no knee mark
      svg += b2foot([f[0], f[1] + B2AK], dirF || 1, shoe, front, o, sk) + band; sole = f[1] + B2AK + sl * f[0]; towards = kn ? k : f; }
    const tl = Math.hypot(towards[0] - a[0], towards[1] - a[1]) || 1, j = [a[0] + (towards[0] - a[0]) * Math.min(1, .36 * H / tl), a[1] + (towards[1] - a[1]) * Math.min(1, .36 * H / tl)];
    return { svg, join: over ? "" : `<path d="${b2cap([a, j], lw - 4.2, lw - 4.2)}" fill="${pa}"/>`, over, cut: cutE[0], g: { i, root: a, foot: f, sole, fill: pa } }; };   // a leg under the seat shows through the seat's edge: no line between hips and thigh
  // arms: one sleeve each in the jacket's own colour, against the body, open at the shoulder; one soft bend; NEVER longer than B2ARM
  const aLen = [], aOver = [], arm = (i, extra) => { const shd = !extra && !X.armsInside && (front || (q3 && i === 0)), sg = front ? (i ? 1 : -1) : -1, hw = bw1 / 2 / H;   // a shoulder that shows: both from the front, the near one in three-quarter view
    const S = extra ? at(B2BODY - .5, 0) : shd ? at(B2BODY - .14, sg * (hw + .1)) : front ? at(B2BODY - .3, i ? .25 : -.25) : q3 ? at(B2BODY - .3, .3) : at(B2BODY - .3, i ? -.05 : .03); let T = extra || (i ? o.hF : o.hN) || (q3 && i === 0 && P.gnd && !P.over && !P.back ? [S[0] + (P.arms[0][0] - .02) * .5 * H + .05 * H, S[1] + .98 * H] : (q3 && i === 1 && P.gnd && !P.over && !P.back ? [S[0] + (P.arms[1][0] + .12) * .5 * H + .06 * H, S[1] + .98 * H] : [P.arms[i][0] * H, P.arms[i][1] * H + bob]));
    const d = Math.hypot(T[0] - S[0], T[1] - S[1]) || 1, m = B2ARM * H; if (!extra) { aLen.push(+(d / H).toFixed(3)); aOver.push(d > m * 1.002 ? 1 : 0); }
    if (d > m && !X.noClamp) { T = [S[0] + (T[0] - S[0]) * m / d, S[1] + (T[1] - S[1]) * m / d]; if (d > m * 1.002) { const key = (o.name || "climber") + "/" + pose + "/" + i; window._B2WARN = window._B2WARN || {}; if (!window._B2WARN[key]) { window._B2WARN[key] = 1; console.warn(`person2: ${o.name || "a climber"} (${pose}) ${i ? "far" : "near"} arm asked to reach ${(d / H).toFixed(2)} heads; the cap is ${B2ARM}. Move the body, not the arm.`); } } }
    const dd = Math.hypot(T[0] - S[0], T[1] - S[1]) || 1, hang = Math.abs(T[0] - S[0]) < .22 * H && T[1] > S[1], nat = .98 * H, el = Math.min(.5 * H, 1.5 * Math.sqrt(Math.max(0, nat * nat / 4 - dd * dd / 4))), px0 = (T[1] - S[1]) / dd, py0 = -(T[0] - S[0]) / dd, sgn = o.elbow ? o.elbow : (front ? (px0 * (i ? 1 : -1) * .6 + py0 >= 0 ? 1 : -1) : (py0 - px0 * .5 >= 0 ? 1 : -1)), bend = 0;   /* the arm keeps its length: a near hand bends the elbow (down and back; outwards seen from the front) */
    // two bones of equal length joined at the ELBOW, a pivot halfway along: the corner is rounded, nothing is drawn on it
    const off = hang || dd >= nat ? (hang ? 0 : 6) : Math.max(6, Math.sqrt(Math.max(0, nat * nat / 4 - dd * dd / 4))), E = [(S[0] + T[0]) / 2 + px0 * off * sgn, (S[1] + T[1]) / 2 + py0 * off * sgn], seg = Math.hypot(E[0] - S[0], E[1] - S[1]) || 1, rr = Math.min(.2 * H, seg * .45), e1 = [E[0] + (S[0] - E[0]) * rr / seg, E[1] + (S[1] - E[1]) * rr / seg], e2 = [E[0] + (T[0] - E[0]) * rr / seg, E[1] + (T[1] - E[1]) * rr / seg], ln = (a, b, k) => Array.from({ length: k }, (_, q) => [a[0] + (b[0] - a[0]) * q / k, a[1] + (b[1] - a[1]) * q / k]);
    let C = ln(S, e1, 5).concat(b2curve(e1, E, e2, 6), ln(e2, T, 5).slice(1), [T]); if (shd) C = b2curve(at(B2BODY - .12, sg * (hw - .16)), at(B2BODY - .12, sg * (hw + .1)), C[2], 6).concat(C.slice(3));   // the sleeve leaves the body's top line and rounds the shoulder: one curve, no disc
    const pl = b2poly(C, (front ? .24 : .3) * H, (front ? .22 : .24) * H), n = C.length, u = [(C[n - 1][0] - C[n - 2][0]), (C[n - 1][1] - C[n - 2][1])], ul = Math.hypot(u[0], u[1]) || 1, uu = [u[0] / ul, u[1] / ul];
    const dotU = (q) => q[0] * up[0] + q[1] * up[1], outL = dotU(pl.open[0]) >= dotU(pl.open[pl.open.length - 1]), keep = n + 17 + Math.round(n * .6), line = shd ? (outL ? pl.open.slice(0, keep) : pl.open.slice().reverse().slice(0, keep)) : pl.open, outer = shd ? (outL ? pl.open.slice(0, n) : pl.open.slice().reverse().slice(0, n)) : [];   // the outer edge runs body-top, shoulder, down the sleeve; the inner edge stops short of the armpit
    const held = extra ? "" : i ? o.heldF : o.heldN, kind = extra ? "mit" : (i ? o.handF : o.handN) || "mit", ap = extra ? null : i ? o.aimF : o.aimN, al = ap ? Math.hypot(ap[0] - T[0], ap[1] - T[1]) || 1 : 1, aim = ap ? [(ap[0] - T[0]) / al, (ap[1] - T[1]) / al] : null, hd = b2hand(T, uu, kind, mit, H, aim, front ? (i ? -1 : 1) : 1);
    const w0a = (front ? .24 : .3) * H, w1a = (front ? .22 : .24) * H, ms = o.slv && !extra && !o.glove ? Math.max(2, Math.round((n - 1) * o.slv)) : 0, p2 = ms ? b2poly(C.slice(0, ms + 1), w0a, w0a + (w1a - w0a) * ms / (n - 1), { e1: 2, pw: .3 }) : null;   // a short sleeve: the jacket's colour down to slv of the arm, bare skin below, one cuff line
    return { sleeve: `<path d="${b2path(pl.pts)}" fill="${ms ? sk : sh}"/>` + (ms ? `<path d="${b2path(p2.pts)}" fill="${sh}"/><path d="${b2path(p2.open.slice(ms, ms + 19), 0)}" fill="none" ${B2OL(3)}/>` : "") + `<path d="${b2path(line, 0)}" fill="none" ${B2OL()}/>`, hand: (held ? `<g transform="translate(${n2(T[0])} ${n2(T[1])})">${held}</g>` : "") + hd[0], g: { i, a: S, b: T, e: E, len: +(dd / H).toFixed(3), w: .3, sg, outer: outer.filter((q, k) => k % 2 === 0) }, hg: { i, c: T, tip: hd[1], r: B2MIT, kind } }; };
  const A0 = arm(0); if (o.noArmN) { A0.sleeve = ""; A0.hand = ""; }   // noArmN: the near arm is drawn later, over whoever is in between (the same call again with onlyArm)
  const A1 = arm(1), L0 = leg(0), L1 = X.dropLeg ? null : leg(1), A2 = X.extraArm ? arm(0, [B1[0] + .9 * H, B1[1] + .9 * H]) : null;
  // what is worn on the body: the guide's harness, a draped jacket, a pack; the Seller's long coat (the white lab-coat hem shows under it)
  let dress = "";
  if (o.harness) { const c1 = at(B2BODY - .12, -.36), c2 = at(.3, .4), c3 = at(B2BODY - .12, .36), c4 = at(.3, -.4), b1 = at(.3, -.5), b2 = at(.3, .5), f2 = (q) => `${n2(q[0])} ${n2(q[1])}`; dress += `<g clip-path="url(#${id}b)"><path d="M${f2(c1)} L${f2(c2)} M${f2(c3)} L${f2(c4)}" stroke="#E0812A" stroke-width="10" fill="none"/><path d="M${f2(b1)} L${f2(b2)}" stroke="#E0812A" stroke-width="11"/></g>`; }
  const FIT = o.fit && typeof OUTFIT8 !== "undefined" && OUTFIT8[o.fit] ? OUTFIT8[o.fit]({ at, front, q3, H, sk, sh, pa, o, bent: Math.abs(lean) > .3 }) : null; if (FIT && FIT.on) dress += `<g clip-path="url(#${id}b)">${FIT.on}</g><path d="${body}" fill="none" ${B2OL()}/>`;   // the clothes of the reference pictures (e8look.js), cut to the body; its outline again on top
  if (o.seller && front) { const z0 = at(1.3, 0), z1 = at(-.66, 0); dress += `<path d="M${n2(z0[0])} ${n2(z0[1])} L${n2(z1[0])} ${n2(z1[1])}" stroke="${INK4}" stroke-width="3" fill="none"/>`; }
  let coat = ""; if (o.seller) { const q = (a, b) => { const v = at(a, b); return `${n2(v[0])} ${n2(v[1])}`; }; coat = (o.hem ? `<path d="M${q(-.62, -.46)} L${q(-.8, -.5)} L${q(-.8, .5)} L${q(-.62, .46)} Z" fill="#F7F8F4" ${B2OL()}/>` : "") + `<path d="M${q(.3, -.5)} L${q(-.68, -.56)} Q${q(-.74, 0)} ${q(-.68, .56)} L${q(.3, .5)} Z" fill="${sh}" ${B2OL()}/>`; }
  let cape = ""; if (o.cape) cape = `<path d="${b2cap(b2bow(at(B2BODY - .78, 0), at(B2BODY - .22, 0), -cv * .5), bw0 + .12 * H, bw1 + .12 * H, { e0: .05 * H, e1: .24 * H, pw: .42 })}" fill="${o.cape}" ${B2OL()}/>`;
  const pk = at(B2BODY - .32, -.42), pack = o.pack && !front ? `<path d="M${n2(pk[0])} ${n2(pk[1])} q${n2(-.3 * H)} 4 ${n2(-.28 * H)} ${n2(.44 * H)} q4 ${n2(.32 * H)} ${n2(.28 * H)} ${n2(.26 * H)} Z" fill="${o.pack}" ${B2OL()}/>` : "";
  const lieTail = o.lying && o.hairS === "tail" && !front, ho = lieTail ? { ...o, hairS: "short" } : o;   // lying on the back: the ponytail lies along the bed, it does not hang through it
  const head = b2thin(`<g transform="translate(${n2(hc[0])} ${n2(hc[1] + (front ? 12 * B2HEAD : 0))}) rotate(${n2((front ? 0 : (P.lean + (o.lean || 0)) * .12) + (o.tilt || 0))}) scale(${n2(1.04 * B2HEAD)})">${lieTail ? `<path d="M-38 -34 Q-52 -74 -40 -112 Q-22 -84 -22 -44 Z" fill="${o.hair || "#2A2430"}" ${OL(5)}/>` : ""}${front ? head6(t, ho) : headSide(t, ho)}</g>`);
  const pelY = Math.max(...pelP.map((q) => q[1]));
  // a skirt, lungi or tunic is ONE piece round both legs when the figure stands or walks (seated or kneeling, each thigh wears its part)
  let skirt = ""; if (o.skirt !== undefined && o.cut && !P.over && !P.back && L0.cut && L1 && L1.cut && !(o.shorts && (P.legs[0][0] || P.legs[1][0]))) { const fl = o.skirt * H, hb = bw0 / 2 / H, pts = [at(.05, -hb), at(.05, hb)]; for (const Lg of [L0, L1]) pts.push([Lg.cut[0] - LW / 2 - 5 - fl, Lg.cut[1] + 4], [Lg.cut[0] + LW / 2 + 5 + fl, Lg.cut[1] + 4]);
    const hp = hull8(pts), d = b2path(hp), x0 = Math.min(...hp.map((q) => q[0])), x1 = Math.max(...hp.map((q) => q[0])), y0 = Math.min(...hp.map((q) => q[1])), y1 = Math.max(...hp.map((q) => q[1])); let deco = "";
    if (o.check) { for (let x = x0 + 9; x < x1; x += 17) deco += `M${n2(x)} ${n2(y0)} V${n2(y1)} `; for (let y = y0 + 12; y < y1; y += 17) deco += `M${n2(x0)} ${n2(y)} H${n2(x1)} `; deco = `<path d="${deco}" stroke="${o.check}" stroke-width="2.6" fill="none"/>`; }
    if (o.shorts) { const cx = (L0.cut[0] + L1.cut[0]) / 2; deco += `<path d="M${n2(cx)} ${n2(y1)} V${n2(y1 - (front ? .3 : .22) * H)}" stroke="${INK4}" stroke-width="3.2" stroke-linecap="round"/>`; }
    if (o.pleat) { for (let x = x0 + 14; x < x1 - 6; x += 16) deco += `<path d="M${n2(x)} ${n2(y0 + 14)} V${n2(y1)}" stroke="${INK4}" stroke-width="2.2" opacity=".4"/>`; }
    skirt = `<path d="${d}" fill="${pa}" ${B2OL()}/>` + (deco ? `<clipPath id="${id}k"><path d="${d}"/></clipPath><g clip-path="url(#${id}k)">${deco}</g><path d="${d}" fill="none" ${B2OL()}/>` : ""); }
  // the layers, back to front
  const pArm = (A) => { put("arm", A.sleeve, A.g); put("mitten", A.hand, A.hg); }, pLeg = (Lg) => { if (Lg) { put("leg", Lg.svg, Lg.g); put("shoe", "", { i: Lg.g.i, sole: Lg.g.sole }); } }, pJoin = (Lg) => { if (Lg && Lg.join && hasHips) put("join", Lg.join, { i: Lg.g.i }); };
  const pHips = () => { if (hasHips) put("pelvis", `<path d="${pelD}" fill="${pa}" ${B2OL()}/>`, { poly: pelP.filter((q, k) => k % 2 === 0), fill: pa, bottom: pelY }); };
  const pBody = () => { if (skirt) put("skirt", skirt); if (coat) put("coat", coat); if (FIT && FIT.back) put("dressb", FIT.back); put("bean", `<clipPath id="${id}b"><path d="${body}"/></clipPath><path d="${body}" fill="${sh}" ${B2OL()}/>` + dress, { poly: bodyP.filter((q, k) => k % 2 === 0), fill: sh }); if (cape) put("cape", cape); };
  if (!front) { pArm(A1); if (pack) put("pack", pack); pLeg(L1); if (!L0.over) pLeg(L0); pHips(); pJoin(L1); if (!L0.over) pJoin(L0); pBody(); if (L0.over) pLeg(L0); if (!o.armTop) pArm(A0); }
  else { const under = !L0.over; if (under) { pLeg(L0); pLeg(L1); } pHips(); if (under) { pJoin(L0); pJoin(L1); } pBody(); if (!under) { pLeg(L0); pLeg(L1); } pArm(A0); pArm(A1); }
  if (A2) pArm(A2); put("head", head); if (o.armTop && !front) pArm(A0);   // armTop: the near hand is at the face, in front of the head
  if (o.joints) put("dots", [A0, A1].map((A) => `<circle cx="${n2(A.g.a[0])}" cy="${n2(A.g.a[1])}" r="9" fill="#2F6BFF" opacity=".75"/><circle cx="${n2(A.g.e[0])}" cy="${n2(A.g.e[1])}" r="9" fill="#FF9A2E" opacity=".8"/>`).join(""));   // the model sheet's joints diagram ONLY: pivots are never drawn in a shot
  if (o.onlyArm) { const keep = D.filter((q) => (q.k === "arm" || q.k === "mitten") && q.i === 0); D.length = 0; keep.forEach((q) => D.push(q)); o = { ...o, noShadow: 1 }; }
  const lift = (o.lift || 0) * H, sdw = o.noShadow ? "" : `<ellipse cx="${n2(front ? 0 : (P.over ? .55 * H : 0))}" cy="${P.sole ? 8 : 2}" rx="${n2((P.sole ? .95 : P.over && !front ? 1.15 : .62) * H)}" ry="${P.sole ? 20 : 12}" fill="#120E1C" opacity=".26"/>`;
  window._B2LASTM = [A0.hand, A1.hand];
  if (window._B2 && !o.onlyArm) window._B2.push({ name: o.name || "climber", uid: o.uid, pose, H, joints: o.joints ? 1 : 0, front: front ? 1 : 0, seated: P.over ? 1 : 0, groundSeat: P.over && P.gnd ? 1 : 0, lift, slope: sl, armAsk: aLen, armOver: aOver, cap: B2ARM, on: o.on || (P.gnd && !o.lying ? "ground" : ""), parts: D.map((q, z) => { const { svg, ...g } = q; return { ...g, z }; }), hands: [A0.hg.tip, A1.hg.tip], handsC: [A0.hg.c, A1.hg.c] });
  return `<g data-b2="${pose}">${sdw}<g${lift ? ` transform="translate(0 ${n2(-lift)})"` : ""}>${D.map((q) => q.svg).join("")}</g></g>`; }
/* ---- THE GUESTS' PICTURES (teacher, 29 Dec 2026, "why are the other characters not using the rendered images?"): a guest who has a
   picture (ref/higgsfield_2026-12-29/, cut out by make_gst8.py to gst8/<name>_front.png / _side.png; window.GST8 = gst8/manifest.js) is
   drawn from it wherever the picture can do the shot: standing or walking, nothing in the hands. The side view where the code figure
   stood side-on or walked (mirrored for the other way), the front view where it faced us. The picture keeps its own proportions and
   stands exactly as tall as the code figure did (crown to sole). Speaking = the picture's own mouth frames (gst8_mouths.py), swapped by
   the words. Nothing is drawn over a picture, and a picture carries no stand-in tag. A shot that needs a pose the pictures do not have
   (sitting, kneeling, holding, pulling, pushing) keeps the code figure for now: qa/guest_pictures_ep08.txt lists them (gst8check.js).
   G8HANDOK = shots where the code figure only gestured or touched and the standing picture reads fine. */
for (const [k, v] of Object.entries(window.GST8 || {})) { SPR["g8_" + k] = v; for (const m of v.m || []) SPR[`g8_${k}_${m}`] = { ...v, file: v.file.replace(".png", `_${m}.png`) }; }
const G8PIC = { arun: "arun", lakshmi: "lakshmi", jun: "kuya_jun", lola: "lola_nena", bea: "bea", paolo: "paolo", okafor: "okafor", diaz: "mrs_diaz", leo: "leo", fog: "stranger", fisher: "fisherman", fisher3: "fisherman",
  kidA: "pupilA", kidB: "pupilB", kidC: "pupilC", kidD: "pupilA", kidE: "pupilC", kidF: "pupilA", kidG: "pupilB", kidH: "pupilC" };   // pupil D and pupils E to H have no picture of their own: they share A, B and C's
const G8HANDOK = { a03: ["arun"], m03: ["jun"], h05: ["okafor"], k02: ["lakshmi", "kidA", "kidC"], "[cheer1]": ["lakshmi"], z06: ["fog"] };
const G8HIDE = { k01: ["kidA", "lakshmi", "kidB"] };   // k01: the far bank slides out of the frame behind the raft: the three on it were half cut by the frame edge
const G8TALL = { stranger: 1.07 };   // the hat stands above the crown
/* THE POSE PICTURES (teacher, 31 Dec 2026: ref/higgsfield_2026-12-31_poses/, cut by make_gst8.py: gst8/<guest>_<pose>.png, manifest
   entries with pose: 1). G8POSE: shot id -> who -> the picture to draw in that shot instead of the code figure:
   { p: the pose, dx / dy: a shift in the figure's own heights (dx > 0 = the way the shot's x grows), flip: true = faces left (default:
   as the code figure faced), mir: 1 = a front picture mirrored, snap: 1 = slide the picture along the ground until its hand is over
   the point the shot asked the code hand to go to, k: a size factor (1 = the same scale as the guest's standing picture; leave it),
   nohold: 1 = the picture already holds the thing (the cup, the bottle, the notebook): what the shot laid in the code hand is not drawn,
   holdF: 1 = a thing the code figure held is laid in the far hand point }.
   A sitting guest (pose "sit", empty hands) is the <guest>_sit picture in every shot, without an entry. The picture stands, sits,
   kneels or crawls on the shot's own ground point (its lowest drawn pixel is on y). The picture's hand points (manifest hN / hF)
   become HN(who) / HF(who), so whatever the shot lays in or ties to the hand (the frame, the rope, the towel, the glove, the
   lantern) is drawn at the picture's hand. No code arm, hand or body is drawn with a picture. An entry whose picture is not in the
   manifest is ignored (the code figure stays), so a picture can be added later with the file and its line in make_gst8.py alone. */
const G8POSE = {
  a07: { arun: { p: "tray", snap: 1 } }, "[smash]": { arun: { p: "kneel_work", snap: 1 } }, a08: { arun: { p: "palm", mir: 1 } }, a09: { arun: { p: "arm_forward", snap: 1 } },
  "[rip]": { arun: { p: "arm_forward" } }, "[creak1]": { arun: { p: "push" } }, a12: { arun: { p: "arm_forward" } }, a15: { arun: { p: "arm_forward", snap: 1 } },
  b06: { arun: { p: "palm", mir: 1 } }, "[shrinkr2]": { arun: { p: "arm_forward" } }, "[popr2]": { arun: { p: "arm_forward" } }, s08: { arun: { p: "arm_forward", glove: 1 } }, s09: { arun: { p: "arm_forward", glove: 1 } },
  "[splash1]": { arun: { p: "push", snap: 1, glove: 1 } }, k01: { arun: { p: "push", snap: 1, glove: 1 } }, "[creak3]": { arun: { p: "push", snap: 1, glove: 1 } },
  m07: { jun: { p: "push", snap: 1 } }, m08: { jun: { p: "hands_head" } }, "[plop]": { jun: { p: "push" } }, "[popr1]": { jun: { p: "kneel_work" } }, r04: { jun: { p: "kneel_work", dx: .13 } }, k04: { jun: { p: "kneel_work", snap: 1 } },
  "[splash2]": { jun: { p: "pole" } }, k03: { jun: { p: "pole" } }, k05: { jun: { p: "pole" }, bea: { p: "hand_up" }, lola: { p: "kneel_reach" } },
  h06: { okafor: { p: "push", snap: 1 } }, h08: { okafor: { p: "kneel_work" } }, x01: { okafor: { p: "push" } }, x07: { okafor: { p: "arm_forward", snap: 1 } }, x08: { okafor: { p: "arm_forward", snap: 1 } },
  "[alarm]": { okafor: { p: "kneel_work", snap: 1 } }, k07: { okafor: { p: "kneel_work", snap: 1 } },
  n01: { bea: { p: "kneel_cup", nohold: 1 } }, n02: { bea: { p: "kneel_cup", nohold: 1 } }, n07: { bea: { p: "kneel_cup", nohold: 1 }, lola: { p: "kneel_reach", snap: 1, dx: .07 } }, k12: { bea: { p: "drink", nohold: 1 } },
  k08: { leo: { p: "crawl" } }, k09: { leo: { p: "crawl" }, diaz: { p: "crawl" } }, k10: { leo: { p: "arms_up" } }, "[boat]": { leo: { p: "arms_up" } },
  "[cheer1]": { arun: { p: "arm_forward", glove: 1 } },
  z01: { fisher: { p: "pole" }, fisher3: { p: "pole" } },
  z06: { fog: { p: "shoulder_hand" } }, z07: { fog: { p: "arm_forward" } }, e06: { fog: { p: "notebook", nohold: 1 } },
};
const G8SIT = { diaz: { p: "sit", dx: -.19 }, leo: { p: "sit", dx: -.1 } };   // on the car roof (it is short): further back and huddled together, so that the feet are on the roof and not out over the windscreen
const g8pose = (s, who, nm, P, o) => { let E = s && (G8POSE[s.id] || {})[who]; if (!E && P === "sit" && !o.hN && !o.hF && !o.heldN) E = G8SIT[who] || { p: "sit" }; return E && GST8[`${nm}_${E.p}`] ? E : null; };
const G8IS = (t, who) => { const s = shot8(t), E = s && (G8POSE[s.id] || {})[who], nm = G8PIC[who]; return !!(E && nm && window.GST8 && GST8[`${nm}_${E.p}`] && window._T === t); };   // is who a pose picture in this shot? (a shot asks, to leave out a thing the picture already holds: the pole)
function gst8(t, who, x, y, h, o = {}) { const nm = typeof who === "string" && !o.nopic && !o.shirt && G8PIC[who]; if (!nm || !window.GST8 || o._test || window._T !== t) return "";   /* only inside a shot of the episode (window.render sets _T): the model sheet and the scans' test figures stay code figures */ const s = shot8(t); if (s && (G8HIDE[s.id] || []).includes(who)) return "<g/>"; const ok = s && (G8HANDOK[s.id] || []).includes(who), P = B2POSE[o.pose] ? o.pose : "stand", E = g8pose(s, who, nm, P, o);
  if (who === "arun") window._G8GLOVED = false;
  if (!E && !ok && (!/^(stand|standF|walk)$/.test(P) || o.hN || o.hF || o.heldN || o.heldF || o.rot || o.lying)) { if (window._G8) window._G8.push({ who, pic: 0, pose: P, x, y, h, o }); return ""; }
  const view = E ? E.p + (E.glove && GST8[`${nm}_${E.p}_g`] ? "_g" : "") : P === "standF" ? "front" : "side", key = `${nm}_${view}`, S = GST8[key], sp = typeof speaking === "function" && speaking(who, t) && speaking(who, t).who === who, m = sp ? mouthOf(who, t) : 0, fr = m && S.m.includes("m" + m) ? `_m${m}` : (sp && !m && S.m.includes("m0") ? "_m0" : "");
  const k = h * 4 / 4.15 / S.fh * (G8TALL[nm] || 1) * (E && E.k || 1), fl = E ? (S.front ? (E.mir ? -1 : 1) : ((E.flip !== undefined ? E.flip : o.flip) ? -1 : 1)) : (view === "side" && o.flip ? -1 : 1), wk = P === "walk" && !E ? (o.ph || 0) : null, dy = wk === null ? 0 : -Math.abs(Math.sin(wk)) * .012 * h, rot = wk === null ? 0 : 1.6 * Math.sin(wk), q = sp ? talk8(who, t) : 0;
  let held = ""; if (who === "arun") window._G8GLOVED = !!(E && E.glove && GST8[`${nm}_${E.p}_g`]);   // the picture wears the glove itself: gloveOn() draws nothing over it
  if (E) { const cf = o.flip ? -1 : 1, bk = B2K(h), x0 = x; x += cf * (E.dx || 0) * h; y += (E.dy || 0) * h; const W = (p) => [x + fl * k * (p[0] - S.ax), y + k * (p[1] - S.ay)];
    if (E.snap && S.hN && (o.hN || o.hF)) { const a = o.hN || o.hF; x += x0 + cf * a[0] * bk + cf * (E.dx || 0) * h - W(S.hN)[0]; }
    const N = S.hN ? W(S.hN) : null, F = S.hF ? W(S.hF) : N; if (N) (window._H8 = window._H8 || {})[o.uid || who] = [N, F];
    if (!E.nohold && N) for (const [hk, pt] of [["heldF", E.holdN ? N : F], ["heldN", E.holdF ? F : N]]) if (o[hk]) held += `<g transform="translate(${n2(pt[0])} ${n2(pt[1])}) scale(${n2(1e4 * cf * bk) / 1e4} ${n2(1e4 * bk) / 1e4})">${o[hk]}</g>`; }
  if (window._G8) window._G8.push({ who, pic: 1, key, fr, x, y, h, sp: sp ? 1 : 0, pose: E ? 1 : 0 });
  (window._B2HANDS = window._B2HANDS || {})[who] = ["", ""];
  const hd = S.head, face = `<rect data-face="${(PPL[who] || {}).who || who}" data-picface="${(PPL[who] || {}).name || who}" data-pic8="${key}" x="${hd[0]}" y="${hd[1]}" width="${hd[2] - hd[0]}" height="${hd[3] - hd[1]}" fill="none" stroke="none"/>`;
  return `<g data-gst8="${who}" transform="translate(${n2(x)} ${n2(y + dy)}) rotate(${n2(rot)}) scale(${n2(1e4 * k * fl) / 1e4} ${n2(1e4 * k * (1 + .012 * q)) / 1e4}) translate(${-S.ax} ${-S.ay})"><use href="#s_g8_${key}${fr}"/>${face}</g>` + held; }
// B2K(h) = the scale of a person whose build is B2TALL units for h px (unchanged when the head shrank: the crown is now at 4.0 units, so a figure stands h * 4 / 4.15 px tall); B2W turns a point on the screen into the
// figure's own coordinates (for hN / hF / aimN / aimF)
const B2K = (h) => h / (B2TALL * B2H), B2W = (X, Y, h, p, flip) => [(p[0] - X) / B2K(h) * (flip ? -1 : 1), (p[1] - Y) / B2K(h)];
// cast2(t, who | evacuee number, x, y, h, o): a v2 person h px tall standing, on the ground at (x, y); o.flip turns a side view to face -x
const cast2 = (t, who, x, y, h, o = {}) => { const id = typeof who === "number" ? { name: "the climbers", skin: ["#E2B48C", "#C98F68", "#8F5F45", "#EBC9A6", "#B07A55"][who % 5], shirt: ["#6C7F8F", "#8F6C6C", "#6F8C6A", "#8C7F5A", "#5F6C8F", "#7A6A86", "#9A8F84"][(who * 3 + 1) % 7], pants: ["#3B4658", "#4A4038", "#2F3A33"][who % 3], hair: ["#2A2430", "#3A2A20", "#1F1B26", "#6E6A70"][(who * 5 + 2) % 4], hairS: ["short", "long", "bun", "tail", "short", "bald"][(who * 7 + 1) % 6], ph0: who * 1.7, mood: "worry", lamp: 1, glove: "#3A3F45", uid: who } : PPL[who];
  const pic8 = gst8(t, who, x, y, h, o); if (pic8) return pic8;
  const k = B2K(h), n0 = window._B2 ? window._B2.length : -1, svg = person2(t, { ...id, ...o }), wrap = (s) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(o.flip ? -k : k)} ${n2(k)})${o.rot ? ` rotate(${o.rot})` : ""}">${s}</g>`;
  (window._B2HANDS = window._B2HANDS || {})[typeof who === "number" ? "x" + who : who] = window._B2LASTM.map(wrap);   // the two mittens again, to lay over a thing held (handsOn)
  if (n0 >= 0 && window._B2[n0]) { const r = (o.rot || 0) * Math.PI / 180, fx = o.flip ? -1 : 1, F = window._B2[n0], W = (p) => [x + fx * k * (p[0] * Math.cos(r) - (p[1] - F.lift) * Math.sin(r)), y + k * (p[0] * Math.sin(r) + (p[1] - F.lift) * Math.cos(r))]; Object.assign(F, { key: typeof who === "number" ? "x" + who : who, x, y, k, face: F.front ? 0 : fx, rot: o.rot || 0, handsW: F.hands.map(W), handsCW: (F.handsC || []).map(W) }); }
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(o.flip ? -k : k)} ${n2(k)})${o.rot ? ` rotate(${o.rot})` : ""}">${svg}</g>`; };

/* ---- the old calls (pp, pw, evac, fileW, pHold ...) drawn with the v2 people. v2opts turns an old person() option list into person2's:
   side-on or three-quarter by default (the approved look); o.front = 1 for someone who faces us. Old hand targets aR / aL (own units of a
   440-unit figure) become hN / hF; the rig clamps a reach to the arm's length, so a far target means: move the body in the shot. */
const V2S = 456.5 / 440;
function v2opts(o = {}) { const n = { ...o }, side = !!o.side, P = o.pose || "stand", fr = !!o.front, sc = (q) => [q[0] * V2S, q[1] * V2S];
  if (!B2POSE[P] || P === "stand" || P === "sit" || P === "kneel") n.pose = side ? (o.walkPh !== undefined || o.walk ? "walk" : "stand") : P === "sit" ? (fr ? "sitF" : "sit") : P === "kneel" || P === "crouch" ? "kneel" : fr ? "standF" : "stand";
  if (n.pose === "stand" && !side && o.q === undefined) n.q = 1;
  n.ph0 = o.ph; n.ph = o.walkPh !== undefined ? o.walkPh * 1.207 : o.walk ? o.walk * 0 : 0; if (o.walk && o.walkPh === undefined) n.walkT = o.walk;
  n.lean = o.v2lean !== undefined ? o.v2lean : n.pose === "kneel" || n.pose === "sit" || fr || side ? 0 : Math.max(-12, Math.min(16, (o.lean || 0) * .3));
  let R = o.aR, L = o.aL; if (P === "sit" && !o.newT) { if (R && R[1] < -100) R = [R[0], R[1] + 108]; if (L && L[1] < -100) L = [L[0], L[1] + 108]; }
  const N = fr ? L : R, F = fr ? R : L; if (N && !o.hN) n.hN = sc(N); if (F && !o.hF) n.hF = sc(F);
  const gk = (g, pt) => pt || g === "point" ? "point" : g === "pinch" ? "pinch" : "mit", gN = fr ? o.gripL : o.gripR, gF = fr ? o.gripR : o.gripL;
  if (!o.handN) n.handN = gk(gN, fr ? o.pointL : o.pointR); if (!o.handF) n.handF = gk(gF, fr ? o.pointR : o.pointL);
  const hN = fr ? o.heldL : o.heldR, hF = fr ? o.heldR : o.heldL; if (hN && !o.heldN) n.heldN = hN; if (hF && !o.heldF) n.heldF = hF;
  delete n.side; delete n.aR; delete n.aL; return n; }
/* ---- staging helpers for the v2 people. P2 = cast2 with hand targets given on the SCREEN (wN / wF, aims wAimN / wAimF) or in build units
   of the figure (uN / uF, uAimN / uAimF); U2(h) = px per build unit; AT2 = a point of the figure (build units) on the screen; HELD = svg in
   screen px laid in a hand (heldN / heldF), its origin at the hand's centre. */
const U2 = (h) => B2H * B2K(h), AT2 = (X, Y, h, u, flip) => [X + (flip ? -1 : 1) * u[0] * U2(h), Y + u[1] * U2(h)];
const HELD = (h, svg, flip) => `<g transform="scale(${n2((flip ? -1 : 1) / B2K(h))} ${n2(1 / B2K(h))})">${svg}</g>`;
const P2raw = (t, who, X, Y, h, o = {}) => { const n = { ...o }; if (typeof TL !== "undefined" && TL.marks.cheer1 !== undefined && t >= SAFE8() && who !== "fog" && !o.nosmile) { n.smile = 1; if (!n.mood || /^(worry|alarm|stern|ill)$/.test(n.mood)) n.mood = "calm"; }
  for (const [w, k] of [["wN", "hN"], ["wF", "hF"], ["wAimN", "aimN"], ["wAimF", "aimF"]]) if (o[w]) { n[k] = B2W(X, Y, h, o[w], o.flip); delete n[w]; }
  for (const [w, k] of [["uN", "hN"], ["uF", "hF"], ["uAimN", "aimN"], ["uAimF", "aimF"]]) if (o[w]) { n[k] = [o[w][0] * B2H, o[w][1] * B2H]; delete n[w]; } return cast2(t, who, X, Y, h, n); };
// more pupils and a third fisherman for the crowds (each needs its own name in the body scans)
Object.assign(PPL, { kidE: { ...PPL.kidA, who: "kidE", uid: "kidE", hairS: "bun" }, kidF: { ...PPL.kidB, who: "kidF", uid: "kidF", hairS: "short" }, kidG: { ...PPL.kidC, who: "kidG", uid: "kidG", hairS: "tail" }, kidH: { ...PPL.kidD, who: "kidH", uid: "kidH", hairS: "short" }, fisher3: { ...PPL.fisher2, who: "fisher3", uid: "fisher3", shirt: "#7A8C5A" } });
/* S1 EP8: AN ASKED HAND POINT IS PULLED IN TO WHAT THE ARM CAN REACH. The arm never stretches (B2ARM), so a point past it is moved along the
   line to the body until the arm reaches it; the thing held is then drawn AT THE HAND (HND gives the hand's centre as drawn), never at the
   asked point. The body is moved in the staging when the gap would show. */
const b2probe = (t, who, X, Y, h, o) => { const k = window._B2, ko = window._B2O, w = console.warn; window._B2 = []; console.warn = () => {}; let f; try { P2raw(t, who, X, Y, h, o); f = window._B2[0]; } finally { window._B2 = k; window._B2O = ko; console.warn = w; } return f; };
const fit2 = (t, who, X, Y, h, o = {}) => { if (!o.wN && !o.wF) return o; let f = b2probe(t, who, X, Y, h, o); if (!f || !f.armAsk) return o; const CAP = B2ARM - .012, ks = [["wN", 0], ["wF", 1]].filter(([k, i]) => o[k] && f.armAsk[i] > CAP); if (!ks.length) return o;
  const A = o.pose === "kneel" ? [X + (o.flip ? -1 : 1) * .12 * h, Y - .42 * h] : /^(sit|sitF|chair)$/.test(o.pose || "") ? [X, Y - .42 * h] : [X, Y - .64 * h], n = { ...o }, lo = {}, hi = {}; for (const [k] of ks) { lo[k] = 0; hi[k] = 1; }
  for (let it = 0; it < 8; it++) { for (const [k] of ks) { const m = (lo[k] + hi[k]) / 2; n[k] = [A[0] + (o[k][0] - A[0]) * m, A[1] + (o[k][1] - A[1]) * m]; } f = b2probe(t, who, X, Y, h, n); for (const [k, i] of ks) { const m = (lo[k] + hi[k]) / 2; if (f.armAsk[i] > CAP) hi[k] = m; else lo[k] = m; } }
  for (const [k] of ks) n[k] = [A[0] + (o[k][0] - A[0]) * lo[k], A[1] + (o[k][1] - A[1]) * lo[k]]; return n; };
const P2 = (t, who, X, Y, h, o = {}) => { const n = fit2(t, who, X, Y, h, o); if (o.wN || o.wF) { const f = b2probe(t, who, X, Y, h, n); if (f && f.handsCW) (window._H8 = window._H8 || {})[o.uid || who] = f.handsCW; } return P2raw(t, who, X, Y, h, n); };
const HN = (who, d) => ((window._H8 || {})[who] || [])[0] || d, HF = (who, d) => ((window._H8 || {})[who] || [])[1] || d;   // the hand centres of the figure as it was last drawn (near, far)

const HND = (t, who, X, Y, h, o = {}, far) => { const f = b2probe(t, who, X, Y, h, fit2(t, who, X, Y, h, o)), p = f && f.handsCW && f.handsCW[far ? 1 : 0]; return p || (far ? o.wF : o.wN) || [X, Y - .5 * h]; };
// OBS(svg): the shot's subject, marked so the bubble layout keeps speech bubbles off it
const OBS = (s) => `<g data-obst="prop">${s}</g>`;
const mix2 = (a, b, u) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - u) + parseInt(b.slice(i, i + 2), 16) * u).toString(16).padStart(2, "0")).join("");
evac = function (t, i, x, y, h, o = {}) { const n = v2opts(o); if (n.walkT) n.ph = t * 7.5 * n.walkT * 1.207; return cast2(t, i, x, y, h, n); };

/* the sound-word burst holds the whole word (review H51): a wide star whose INNER points lie outside the letters */
comicWord = function (t, t0, x, y, txt, o = {}) { const d = o.d || .85, u = t - t0; if (u < 0 || u > d) return ""; const size = o.size || 92, col = o.col || P.sun, rot = o.rot === undefined ? -8 : o.rot;
  const k = lerp(1.8, 1, eo(u / .12)) * (1 + .06 * wob(t, t0 + .12, .35)), a = 1 - ss(t0 + d - .25, t0 + d, t), sx = 1 + .18 * Math.max(0, 1 - u / .1);
  let burst = ""; if (!o.tiny) { const hw = tw(txt, size, 700) * .56 + size * .7, hh = size * 1.2, n = 20, sq = (v) => Math.sign(v) * Math.sqrt(Math.abs(v)); for (let i = 0; i < n; i++) { const an = i * 2 * Math.PI / n + .16, r = i % 2 ? .88 : 1.07; burst += `${i ? "L" : "M"}${n2(sq(Math.cos(an)) * hw * r)} ${n2(sq(Math.sin(an)) * hh * r)} `; }
    burst = `<path d="${burst}Z" fill="#fff" stroke="${P.ink}" stroke-width="7" stroke-linejoin="round" opacity=".95"/>`; }
  return OP(a, TF(x, y, k, `<g transform="rotate(${rot}) scale(${n2(sx)} ${n2(2 - sx)})">${burst}<text x="0" y="${n2(size * .35)}" font-family="Fredoka" font-weight="700" font-size="${size}" text-anchor="middle" fill="${col}" stroke="${P.ink}" stroke-width="${o.tiny ? 6 : 12}" stroke-linejoin="round" paint-order="stroke" letter-spacing="2">${esc(txt)}</text></g>`)); };
