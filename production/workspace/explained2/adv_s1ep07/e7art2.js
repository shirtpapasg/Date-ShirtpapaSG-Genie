// e7art2.js: TheOneApp, ADVENTURE S1 EP7: the helpers the four shot files share: shots on lines, the buddies' framings, the serious-face
// swaps (EP6's painted-mouth frames, spr6/), the pills, the insets, the storm clock and the wrong-idea rules.
const SCOREWIN = () => [];
const NAME6 = { heart: "Heart", pip: "Pip", momo: "Momo", basil: "Basil", glitch: "GLITCH", guide: "Guide Joanis", ayu: "Ayu", siti: "Siti", lee: "Mr Lee", climber: "Climber", fog: "Gadget Seller" };
const KN = { INS: "INSERT", CU: "CLOSE-UP", MED: "MEDIUM", TWO: "TWO-SHOT", WIDE: "WIDE", CARD: "CARD", MOVE: "MOVE" };
const Ln = (id, kind, subj, what, render, x = {}) => ({ t0: CB(id), kind, subj, scene: x.scene || TL.lines[id].scene, label: `${KN[kind]}: ${what} (${NAME6[TL.lines[id].who]}: ${TL.lines[id].text})`, ...x, render: framed(render, CB(id), x) });
const Mu = (t0, kind, subj, scene, what, render, x = {}) => ({ t0, kind, subj, scene, label: `${KN[kind]} (no line): ${what}`, ...x, render: framed(render, t0, x) });
const M7 = (n) => MK(n);
/* ---- serious faces: EP6's spr6 frames (the buddies' own paintings with only the mouth repainted), for the whole story; the one-off
   exceptions are the script's own small smiles: Pip's eyes opening (the "think" beat), Basil's joke (x06), Basil laughing (x15) */
for (const s of ["closed", "half", "wide", "blink", "half_blink", "wide_blink"]) SPR["pip_grave_" + s] = { ...SPR["pip_sit_" + s], file: `spr6/pip_grave_${s}.png` };
const GRAVEFR = { momo: ["sit_closed", "sit_blink", "pointing", "thinking"], basil: ["sit_closed", "sit_half", "sit_wide", "sit_blink", "sit_half_blink", "sit_wide_blink", "pointing", "arms_crossed"] };
for (const who of ["momo", "basil"]) for (const f of GRAVEFR[who]) SPR[`${who}_grave_${f.replace("sit_", "")}`] = { ...SPR[`${who}_${f}`], file: `spr6/${who}_grave_${f.replace("sit_", "")}.png` };
const lightWin = (who, t) => t >= SCN.last.t0 - .05 || (who === "pip" && t >= MK("think") + 1.6 && t < CB("x05")) || (who === "basil" && ((t >= CB("x06") && t < CB("x07")) || (t >= CB("x15") && t < CB("x16"))));
window.MOUTHMIN = () => 0;
const PIPSHUT = () => [CB("x04"), MK("think") + 1.6];
window.SITSKIN = (who, t, name0) => { let name = name0; if (lightWin(who, t)) return name;
  const shut = who === "pip" && t >= PIPSHUT()[0] && t < PIPSHUT()[1];
  if (/_blink$/.test(name) && !shut) name = name.replace(/_blink$/, "").replace(/^(\w+)_sit$/, "$1_sit_closed");
  if (who === "pip") { if (/^pip_(thinking|oops|pointing)$/.test(name)) name = "pip_sit_closed"; return /^pip_sit_/.test(name) && SPR["pip_grave_" + name.slice(8)] ? "pip_grave_" + name.slice(8) : name; }
  const f = name.slice(who.length + 1); return GRAVEFR[who] && GRAVEFR[who].includes(f) ? `${who}_grave_${f.replace("sit_", "")}` : name; };
const gv = (t, o) => { const g = t < SCN.sub.t0; return { nofx: o.nofx === undefined ? g : o.nofx, ...(o.noreact === undefined ? (g ? { noreact: 1 } : {}) : { noreact: o.noreact }) }; };
/* ---- the buddies' framings: a buddy at (x, feet y), body h */
const bud = (who, t, x, y, h, o = {}) => stageCast(who, x, y, h, t, { flip: o.flip === undefined ? x > 960 : o.flip, look: o.look === undefined ? (x > 960 ? -3 : 3) : o.look, poses: o.poses || [[0, "sit"]], eyes: o.eyes, held: o.held, rock: o.rock, ...gv(t, o) });
const CU = (who, t, x = 640, o = {}) => bud(who, t, x, o.y || 1430, o.h || 1100, o);
const MD = (who, t, x, o = {}) => bud(who, t, x, o.y || 1150, o.h || 700, o);
const WD = (who, t, x, o = {}) => bud(who, t, x, o.y || 1040, o.h || 360, o);
/* ---- the people */
const pp = (t, who, x, y, h, o = {}) => cast6(t, who, x, y, h, o);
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
/* ---- the storm clock (top right) */
// THE STORM COUNTDOWN BAR (top right). One switch: "always" = on screen all through the storm; "onchange" = it appears for about 4 s each time the number drops, then fades; "off" = never.
const STORM_CLOCK = "onchange";
const CLK = () => [[MK("card") + 1.2, "90 MIN"], [WA("a12", "eighty"), "80 MIN"], [LB("b06") + .1, "60 MIN"], [MK("clack") + .8, "45 MIN"], [MK("roar") + .6, "20 MIN"]];
window.HUDCLOCK = (t, s) => { if (["cold", "climb", "flash", "title", "ride1", "ride2", "close", "forest", "gate", "sting", "last", "sub", "endc"].includes(s.scene)) return ""; if (STORM_CLOCK === "off") return ""; let d = null; for (const D of (window._CLK = window._CLK || CLK())) if (t >= D[0]) d = D; if (!d) return ""; const pill = dayPill(t, "STORM ON THE SUMMIT IN: " + d[1], "");
  if (STORM_CLOCK === "always") return pill; const u = t - d[0]; return u > 4.6 ? "" : OP(clamp(u / .3) * clamp((4.6 - u) / .6), pill); };
/* ---- the three wrong rules */
window.DEFSET = "gd";
const R1TXT = "MORE MAGNETS = A STRONGER COMPASS", R2TXT = "A MAGNET PICKS UP ALL METALS", R3TXT = "IT STUCK, SO IT'S A MAGNET";
window.EP_RULES = () => [
  { id: "r1", txt: R1TXT, q: RQ("a03"), beat: LA("a04") + .2, right: "A MAGNET NEARBY PULLS THE NEEDLE" },
  { id: "r2", txt: R2TXT, q: RQ("b03"), beat: LA("b04") + .2, right: "ONLY IRON AND STEEL (MAGNETIC)" },
  { id: "r3", txt: R3TXT, q: RQ("e03"), beat: LA("e04") + .2, right: "ONLY A MAGNET REPELS A MAGNET" },
];

/* ================= the v2 people (23 Dec 2026): about four heads tall =================
   One function draws every human, in units of the head's diameter H (B2H px at scale 1): a big round head straight on the body (no neck),
   the body ONE soft bean (no shoulders, chest or hips to come apart), each arm ONE tapered sleeve that grows out of the bean's top and ends
   in a mitten, each leg ONE thin trouser shape from under the bean, a big rounded shoe. Identities (skin, face, hair, lamp, clothes) are the
   approved ones (PPL, head6 / headSide). Side view faces +x (flip for the other way); the origin is the ground under the figure.
   Layers: side view = far arm, far leg, near leg, bean, near arm, head (seated side-on: the near leg OVER the bean); front view = legs, bean,
   arms, head (seated facing us: the legs OVER the bean). Exactly two arms and two legs are drawn, always. */
const B2H = 110;
function b2cap(P, w0, w1) { const n = P.length, L = [], R = []; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, w = (w0 + (w1 - w0) * i / (n - 1)) / 2; L.push([P[i][0] + nx * w, P[i][1] + ny * w]); R.push([P[i][0] - nx * w, P[i][1] - ny * w]); }
  const f = (q) => `${n2(q[0])} ${n2(q[1])}`; return `M${f(L[0])} ` + L.slice(1).map((q) => "L" + f(q)).join(" ") + ` A${n2(w1 / 2)} ${n2(w1 / 2)} 0 0 0 ${f(R[n - 1])} ` + R.slice(0, n - 1).reverse().map((q) => "L" + f(q)).join(" ") + ` A${n2(w0 / 2)} ${n2(w0 / 2)} 0 0 0 ${f(L[0])} Z`; }
function b2curve(a, c, b, n = 14) { const P = []; for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; P.push([v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]); } return P; }
// one soft limb from a to b: bend = how far its middle bows (px, + = to the left of a->b), or a knee point [x, y] the curve leans towards
function b2limb(a, b, bend, w0, w1, col, ol = 5) { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, c = Array.isArray(bend) ? [2 * bend[0] - mx, 2 * bend[1] - my] : [mx + (b[1] - a[1]) / d * bend, my - (b[0] - a[0]) / d * bend];
  return `<path d="${b2cap(b2curve(a, c, b), w0, w1)}" fill="${col}" ${OL(ol)}/>`; }
// a leg with a knee: thigh and shin as ONE trouser shape (both outlines first, then both fills, so no seam or ring shows at the knee)
function b2knee(a, k, b, w0, wm, w1, col) { const d1 = b2cap([a, k], w0, wm), d2 = b2cap([k, b], wm, w1); return `<path d="${d1}" fill="${col}" ${OL(5)}/><path d="${d2}" fill="${col}" ${OL(5)}/><path d="${d1}" fill="${col}"/><path d="${d2}" fill="${col}"/>`; }
const b2shoe = (f, dir, col, front) => front ? `<path d="M${n2(f[0] - 24)} ${n2(f[1])} Q${n2(f[0] - 28)} ${n2(f[1] - 34)} ${n2(f[0])} ${n2(f[1] - 36)} Q${n2(f[0] + 28)} ${n2(f[1] - 34)} ${n2(f[0] + 24)} ${n2(f[1])} Z" fill="${col}" ${OL(5)}/>`
  : `<path d="M${n2(f[0] - 20 * dir)} ${n2(f[1])} Q${n2(f[0] - 26 * dir)} ${n2(f[1] - 34)} ${n2(f[0] + 2 * dir)} ${n2(f[1] - 36)} Q${n2(f[0] + 46 * dir)} ${n2(f[1] - 34)} ${n2(f[0] + 48 * dir)} ${n2(f[1] - 8)} Q${n2(f[0] + 48 * dir)} ${n2(f[1])} ${n2(f[0] + 40 * dir)} ${n2(f[1])} Z" fill="${col}" ${OL(5)}/>`;
// the poses, in head-diameters: hip = the bean's lower end, lean in degrees (+ = forward), legs [knee | null, foot] near then far, arms = resting hands near, far
const B2HIP = 2.06, B2BL = 1.04, B2HO = .36, B2ARM = 1.06;   // standing hip height, the bean's length, head centre above the bean's top, shoulder to mitten centre (sleeve + mitten = 1.2 H)
const B2POSE = {
  stand: () => ({ hip: [0, -B2HIP], lean: 2, legs: [[null, [.12, 0]], [null, [-.14, 0]]], arms: [[.2, -1.78], [-.12, -1.8]], gnd: 1 }),
  walk: (ph) => { const s = Math.sin(ph), c = Math.cos(ph), up = (v) => -.18 * Math.max(0, v); return { hip: [0, -B2HIP + .03 + .03 * Math.abs(s)], lean: 6, legs: [[[.16 + .36 * s, -1.0 + up(c)], [.62 * s, up(c)]], [[.16 - .36 * s, -1.0 + up(-c)], [-.62 * s, up(-c)]]], arms: [[-.46 * s + .14, -1.82], [.46 * s, -1.82]], gnd: 1 }; },
  sit: () => ({ hip: [0, -.2], lean: -4, legs: [[[.85, -1.0], [1.45, 0]], [[.7, -1.06], [1.22, 0]]], arms: [[.78, -.98], [.64, -1.02]], over: 1, gnd: 1 }),       // on the ground, side-on, knees up
  chair: () => ({ hip: [0, -1.1], lean: -2, legs: [[[.95, -1.12], [1.0, 0]], [[.84, -1.16], [.82, 0]]], arms: [[.62, -1.3], [.5, -1.34]], over: 1 }),          // on a seat .93 H high
  kneel: () => ({ hip: [0, -1.05], lean: 14, legs: [[[.4, -.17], [-.7, -.04]], [[.9, -.95], [.95, 0]]], arms: [[.86, -1.0], [.62, -.92]], back: 1, gnd: 1 }),  // near knee down, shin back along the ground; far foot planted
  sitF: () => ({ hip: [0, -.2], lean: 0, legs: [[null, [-.74, .24]], [null, [.74, .24]]], arms: [[-.7, -.14], [.7, -.14]], front: 1, over: 1, sole: 1, gnd: 1 }), // on the ground facing us: both legs out towards us, the soles showing
  standF: () => ({ hip: [0, -B2HIP], lean: 0, legs: [[null, [-.2, 0]], [null, [.2, 0]]], arms: [[-.46, -1.78], [.46, -1.78]], front: 1, gnd: 1 }),
  carried: () => ({ hip: [0, -2.35], lean: 0, legs: [[[-.3, -1.7], [-.26, -.9]], [[.3, -1.7], [.26, -.9]]], arms: [[-1.2, -3.05], [1.2, -3.05]], front: 1, over: 1 }),   // on a seat of joined hands, 2.25 H up
};
const b2tone = (hex, f) => "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f))).toString(16).padStart(2, "0")).join("");
const b2obj = (name, x, y, r = 40, o = {}) => { if (window._B2O) window._B2O.push({ name, x, y, r, ...o }); return ""; };   // a thing that moves in this shot: the scan wants a hand on it
/* person2(t, o): o = an identity (PPL entry: skin, hair, shirt, pants, shoe, glove, lamp, beanie, harness, seller, poncho ...) plus
   pose (a B2POSE name; default "stand"), ph (walk phase), lean (extra degrees), hN / hF = where the near / far hand goes (px, own coordinates),
   heldN / heldF = svg laid in that hand (the mitten is drawn over it: that is the grip), slope (the ground's rise per px ahead: the feet follow it),
   strap (bandage on the near lower leg), pack (colour), cape (a jacket draped round the shoulders: its colour), lying (on the back: use with
   rot -90 in cast2), on (what holds the figure up when it is not the ground: "seat", "hands", "stretcher"), shut, mood, tilt.
   AN ARM NEVER STRETCHES: shoulder to mitten is at most B2ARM heads; a farther target is clamped (and warned about): move the body instead.
   Returns svg at scale 1 (H = B2H px). */
function person2(t, o = {}) { SI(o.name || "the climbers"); const H = B2H, pose = B2POSE[o.pose] ? o.pose : "stand", P = B2POSE[pose](o.ph || 0), front = !!P.front, sk = o.grey ? "#B9AFA4" : (o.skin || "#E2B48C"), sh = o.seller ? (o.poncho || "#4F6252") : (o.shirt || "#5B7C99"), pa = o.pants || "#3B4658", shoe = o.shoe || "#3A2C2A", mit = o.glove || sk, slv = front ? sh : b2tone(sh, .86);
  const bob = o.still ? 0 : 1.4 * Math.sin(t * 1.7 + (o.ph0 || 0)), lean = (P.lean + (o.lean || 0)) * Math.PI / 180, B0 = [P.hip[0] * H, P.hip[1] * H], bl = B2BL * H, B1 = [B0[0] + Math.sin(lean) * bl, B0[1] - Math.cos(lean) * bl + bob];
  const bw0 = (o.seller ? .98 : .9) * H, bw1 = (o.seller ? .84 : .78) * H, belly = front ? 0 : -.05 * H, spine = b2curve([B0[0], B0[1] - .28 * H], [(B0[0] + B1[0]) / 2 - Math.cos(lean) * belly, (B0[1] + B1[1]) / 2 - Math.sin(lean) * belly], [B1[0], B1[1] + .3 * H]), bean = b2cap(spine, bw0, bw1);
  const hc = [B1[0] + Math.sin(lean) * B2HO * H + (front ? 0 : .04 * H), B1[1] - Math.cos(lean) * B2HO * H];   // the head's centre: it overlaps the bean's top, no neck
  // legs: from under the bean to the shoes
  const sl = o.slope || 0, feet = [], leg = (i) => { let [kn, ft] = P.legs[i]; if (sl) { ft = [ft[0], ft[1] - sl * ft[0]]; if (kn) kn = [kn[0], kn[1] - sl * kn[0] * .6]; } const sx = front ? (i ? .2 : -.2) : (i ? -.1 : .1), a = [B0[0] + sx * H, B0[1] - .16 * H]; feet.push(ft[1]);
    if (P.sole) { const f = [ft[0] * H, ft[1] * H], q = (u) => [a[0] + (f[0] - a[0]) * u, a[1] + (f[1] - a[1]) * u], ang = Math.atan2(f[1] - a[1], f[0] - a[0]) * 180 / Math.PI, w = (u) => (.3 + .08 * u) * H;   // a leg coming towards us: a short thigh-and-shin, then the sole
      const band = o.strap && i === 0 ? `<path d="${b2cap([q(.3), q(.72)], w(.3) + 8, w(.72) + 8)}" fill="#EFE6D0" ${OL(4)}/><g transform="translate(${n2(q(.51)[0])} ${n2(q(.51)[1])}) rotate(${n2(ang)})"><path d="M-22 -14 L-8 16 M-6 -17 L8 17 M10 -16 L22 14" stroke="#B9A77E" stroke-width="4" fill="none" stroke-linecap="round"/></g>` : "";
      return b2limb(a, f, 0, w(0), w(1), pa) + band + `<ellipse cx="${n2(f[0])}" cy="${n2(f[1])}" rx="${n2(.25 * H)}" ry="${n2(.31 * H)}" fill="${shoe}" ${OL(5)}/><ellipse cx="${n2(f[0])}" cy="${n2(f[1] + 3)}" rx="${n2(.16 * H)}" ry="${n2(.22 * H)}" fill="${b2tone(shoe, 1.35)}"/><path d="M${n2(f[0] - .15 * H)} ${n2(f[1] - 12)} h${n2(.3 * H)} M${n2(f[0] - .17 * H)} ${n2(f[1] + 4)} h${n2(.34 * H)} M${n2(f[0] - .14 * H)} ${n2(f[1] + 20)} h${n2(.28 * H)}" stroke="${b2tone(shoe, .7)}" stroke-width="4" stroke-linecap="round"/>`; }
    const f = [ft[0] * H, ft[1] * H - 30], dirF = front ? 0 : (P.back && i === 0 ? -1 : 1), band = o.strap && i === 0 ? `<g transform="translate(${n2(f[0])} ${n2(f[1] - 4)}) scale(${o.strap > 1 ? 1.3 : 1.05})">${bandageP()}</g>` : "";
    return (kn ? b2knee(a, [kn[0] * H, kn[1] * H], f, .31 * H, .28 * H, .25 * H, pa) : b2limb(a, f, front ? 0 : 5, .3 * H, .25 * H, pa)) + b2shoe([f[0], f[1] + 30], dirF || 1, shoe, front) + band; };
  // arms: one sleeve each, out of the bean's top, to a mitten; one soft bend; NEVER longer than B2ARM (the target is pulled in)
  const aLen = [], aOver = [], arm = (i) => { const S = front ? [B1[0] + (i ? .3 : -.3) * H, B1[1] + .3 * H] : [B1[0] + (i ? -.08 : .1) * H, B1[1] + .3 * H]; let T = (i ? o.hF : o.hN) || [P.arms[i][0] * H, P.arms[i][1] * H + bob];
    const d = Math.hypot(T[0] - S[0], T[1] - S[1]) || 1, m = B2ARM * H; aLen.push(+(d / H).toFixed(3)); aOver.push(d > m * 1.002 ? 1 : 0);
    if (d > m) { T = [S[0] + (T[0] - S[0]) * m / d, S[1] + (T[1] - S[1]) * m / d]; if (d > m * 1.002) { const key = (o.name || "climber") + "/" + pose + "/" + i; window._B2WARN = window._B2WARN || {}; if (!window._B2WARN[key]) { window._B2WARN[key] = 1; console.warn(`person2: ${o.name || "a climber"} (${pose}) ${i ? "far" : "near"} arm asked to reach ${(d / H).toFixed(2)} heads; the cap is ${B2ARM}. Move the body, not the arm.`); } } }
    const bend = (o.bend !== undefined ? o.bend : 10) * (T[0] >= S[0] ? 1 : -1) * (d > .95 * H ? .3 : 1), held = i ? o.heldF : o.heldN;
    return { svg: b2limb(S, T, bend, .3 * H, .21 * H, slv) + (held ? `<g transform="translate(${n2(T[0])} ${n2(T[1])})">${held}</g>` : "") + `<circle cx="${n2(T[0])}" cy="${n2(T[1])}" r="${n2(.135 * H)}" fill="${mit}" ${OL(5)}/>`, T }; };
  const A0 = arm(0), A1 = arm(1), L0 = leg(0), L1 = leg(1);
  if (window._B2) window._B2.push({ name: o.name || "climber", uid: o.uid, pose, arms: 2, legs: 2, armLen: aLen, armOver: aOver, cap: B2ARM, front: front ? 1 : 0, seated: P.over ? 1 : 0, legsOver: P.over ? 1 : 0, pelvis: +((B0[1] + .17 * H - (B0[1] - .16 * H)) / H).toFixed(2), feet, on: o.on || (P.gnd && !o.lying ? "ground" : ""), hands: [A0.T, A1.T], holds: [o.hN || o.heldN ? 1 : 0, o.hF || o.heldF ? 1 : 0] });
  // the body's dress: one bean; the guide's harness and the Seller's long coat (the white lab-coat hem shows under it) are drawn on it
  const cid = "b2c" + Math.round(1e6 * Math.abs(Math.sin((o.ph0 || 0) + B0[0] * 3.1 + B0[1] * 1.7 + (o.uid || 0)))); let body = `<path d="${bean}" fill="${sh}" ${OL(5.5)}/>`;
  if (o.harness) body += `<clipPath id="${cid}"><path d="${bean}"/></clipPath><g clip-path="url(#${cid})"><path d="M${n2(B1[0] - .34 * H)} ${n2(B1[1] + .1 * H)} L${n2(B0[0] + .34 * H)} ${n2(B0[1] - .1 * H)} M${n2(B1[0] + .34 * H)} ${n2(B1[1] + .1 * H)} L${n2(B0[0] - .34 * H)} ${n2(B0[1] - .1 * H)}" stroke="#E0812A" stroke-width="10" fill="none"/><path d="M${n2(B0[0] - .5 * H)} ${n2(B0[1] - .22 * H)} H${n2(B0[0] + .5 * H)}" stroke="#E0812A" stroke-width="11"/></g>`;
  let skirt = ""; if (o.seller) { const y0 = B0[1] - .3 * H, y1 = B0[1] + .7 * H, x = B0[0]; skirt = `<path d="M${n2(x - .4 * H)} ${n2(y1 - 6)} L${n2(x - .46 * H)} ${n2(y1 + .16 * H)} H${n2(x + .46 * H)} L${n2(x + .4 * H)} ${n2(y1 - 6)} Z" fill="#F7F8F4" ${OL(5)}/><path d="M${n2(x - .47 * H)} ${n2(y0)} L${n2(x - .54 * H)} ${n2(y1)} Q${n2(x)} ${n2(y1 + 14)} ${n2(x + .54 * H)} ${n2(y1)} L${n2(x + .47 * H)} ${n2(y0)} Z" fill="${sh}" ${OL(5.5)}/>`; }
  if (o.cape) { const cb = spine.slice(5); body += `<path d="${b2cap(cb, bw0 + .14 * H, bw1 + .16 * H)}" fill="${o.cape}" ${OL(5.5)}/><path d="M${n2(cb[0][0] - .3 * H)} ${n2(cb[0][1] + .08 * H)} Q${n2(cb[0][0])} ${n2(cb[0][1] + .2 * H)} ${n2(cb[0][0] + .3 * H)} ${n2(cb[0][1] + .08 * H)}" stroke="#000" stroke-opacity=".22" stroke-width="7" fill="none" stroke-linecap="round"/>`; }
  const pack = o.pack && !front ? `<path d="M${n2(B1[0] - .42 * H)} ${n2(B1[1] + .34 * H)} q${n2(-.34 * H)} 4 ${n2(-.32 * H)} ${n2(.42 * H)} q4 ${n2(.3 * H)} ${n2(.3 * H)} ${n2(.24 * H)} Z" fill="${o.pack}" ${OL(5)}/>` : "";
  const lieTail = o.lying && o.hairS === "tail" && !front, ho = lieTail ? { ...o, hairS: "short" } : o;   // lying on the back: the ponytail lies along the bed, it does not hang through it
  const head = `<g transform="translate(${n2(hc[0])} ${n2(hc[1] + (front ? 12 : 0))}) rotate(${n2((front ? 0 : P.lean * .35) + (o.tilt || 0))}) scale(1.04)">${lieTail ? `<path d="M-38 -34 Q-52 -74 -40 -112 Q-22 -84 -22 -44 Z" fill="${o.hair || "#2A2430"}" ${OL(5)}/>` : ""}${front ? head6(t, ho) : headSide(t, ho)}</g>`;
  const sdw = o.noShadow ? "" : `<ellipse cx="${n2(front ? 0 : (P.over ? .6 * H : 0))}" cy="${P.sole ? 8 : 2}" rx="${n2((P.sole ? 1.0 : P.over && !front ? 1.25 : .62) * H)}" ry="${P.sole ? 20 : 12}" fill="#120E1C" opacity=".26"/>`;
  let s = sdw; if (front) s += (P.over ? "" : L0 + L1) + skirt + body + (P.over ? L0 + L1 : "") + A0.svg + A1.svg + head;
  else s += A1.svg + pack + L1 + (P.over ? "" : L0) + skirt + body + (P.over ? L0 : "") + A0.svg + head;
  return `<g data-b2="${pose}">${s}</g>`; }
// B2K(h) = the scale of a person who stands h px tall, crown to sole (4.0 head-diameters); B2W turns a point on the screen into the figure's
// own coordinates (for hN / hF)
const B2K = (h) => h / (4 * B2H), B2W = (X, Y, h, p, flip) => [(p[0] - X) / B2K(h) * (flip ? -1 : 1), (p[1] - Y) / B2K(h)];
// cast2(t, who | evacuee number, x, y, h, o): a v2 person h px tall standing, on the ground at (x, y); o.flip turns a side view to face -x
const cast2 = (t, who, x, y, h, o = {}) => { const id = typeof who === "number" ? { name: "the climbers", skin: ["#E2B48C", "#C98F68", "#8F5F45", "#EBC9A6", "#B07A55"][who % 5], shirt: ["#6C7F8F", "#8F6C6C", "#6F8C6A", "#8C7F5A", "#5F6C8F", "#7A6A86", "#9A8F84"][(who * 3 + 1) % 7], pants: ["#3B4658", "#4A4038", "#2F3A33"][who % 3], hair: ["#2A2430", "#3A2A20", "#1F1B26", "#6E6A70"][(who * 5 + 2) % 4], hairS: ["short", "long", "bun", "tail", "short", "bald"][(who * 7 + 1) % 6], ph0: who * 1.7, mood: "worry", lamp: 1, glove: "#3A3F45", uid: who } : PPL[who];
  const k = B2K(h), n0 = window._B2 ? window._B2.length : -1, svg = person2(t, { ...id, ...o });
  if (n0 >= 0 && window._B2[n0]) { const r = (o.rot || 0) * Math.PI / 180, fx = o.flip ? -1 : 1, W = (p) => [x + fx * k * (p[0] * Math.cos(r) - p[1] * Math.sin(r)), y + k * (p[0] * Math.sin(r) + p[1] * Math.cos(r))]; Object.assign(window._B2[n0], { key: typeof who === "number" ? "x" + who : who, x, y, k, face: window._B2[n0].front ? 0 : fx, rot: o.rot || 0, handsW: window._B2[n0].hands.map(W) }); }
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(o.flip ? -k : k)} ${n2(k)})${o.rot ? ` rotate(${o.rot})` : ""}">${svg}</g>`; };
