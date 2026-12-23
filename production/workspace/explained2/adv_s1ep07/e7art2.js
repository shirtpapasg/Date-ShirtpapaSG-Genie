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
