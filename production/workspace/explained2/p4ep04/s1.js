// s1.js: P4 EP4 "The Prickly Patient", THE SAMPLE (the teacher, 28 Nov 2026: "animate a small segment"): the cold open and the title of
// the approved script v2.1 (../p4/p4_ep04_script.md), filmed with the NEW CAMERA RULE (the vault's Reference/House-Rules.md, 28 Nov 2026:
// "CUT, don't pan"): every shot is a STILL framing; a new shot is an instant hard cut, on the start of a line or a sentence (to whoever
// speaks, or to the thing being talked about); two-shots for the exchanges; one wide establishing shot; NO pans, drifts, push-ins or racks
// (this sample has zero camera moves); no shot over 10 s. The framings are set here, in the episode (kit/director.js is being changed to
// cut mode by another helper; not used): SHOTS = [start mark, kind, camera [z, cx, cy] or an insert], fixed for the whole shot.
// Built on the P4 EP3 engine (lib.js + the doctor-costume swap of P4 EP2 v3, ep2art.js, ep3art.js); the new art is in ep4art.js.
P.spike = "#2C7FD4"; BNAME.spike = "Spike";
window.PIP_HELMET = false; window.BASIL_HELMET = false;   /* no bike helmets in EP4 (not a cycling episode): the doctor costumes replace them */
const x2bc = (c, who, x, y, h, t, o = {}) => { const [X, Y] = camPt(c, [x, y]); return buddy(who, X, Y, h * c[0], t, { notag: true, ...o }); };   // no name tags at the feet: in the close framings the feet are out of shot (the bubbles carry each speaker's colour)
const x2place = (name, inner, c) => CAM(bg(name) + inner, c[0], c[1], c[2]);
const slamV2 = (txt, y, size, col, k) => k <= 0 ? "" : TF(960, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
// the score bar's face chips wear the doctor costume (as P4 EP2 v3's costume.js: the doctor sit painting cropped round)
window.COSTUME_T0 = -1;   // EP4: the trio are in their doctor outfits from the first frame (they dressed for the clinic's first patient)
s4chip = function (who, t, r) { const [fx, fy, fr] = S4FACE[who], dn = `${who}_doc_sit_closed`, nm = SPR[dn] ? dn : `${who}_sit_closed`; if (!SPR[nm]) return ""; const k = r / fr, id = "s4" + who;
  return `<clipPath id="${id}"><circle r="${r}"/></clipPath><circle r="${r + 5}" fill="${P[who] || "#888"}"/><circle r="${r}" fill="#FFF1D6"/><g clip-path="url(#${id})"><g transform="scale(${n2(k)}) translate(${-fx} ${-fy})"><use href="#s_${nm}"/></g></g>`; };

/* ---------------------------------------------------------------- the set (world coordinates; camera [1, 960, 540] = the plain frame) ---------------------------------------------------------------- */
// The void deck of EP3 (ep3art.js BG.vd3: one 214 on the middle pillar), the Science Help Desk (EP2's deskV3, PROPERLY) in front of the
// drinks stall, the new PLANT CLINIC banner taped above it; Spike on the desk by the bell where EP3 left him; Basil BEHIND the desk, Momo at
// its left end, Pip at its right end, GLITCH at the right, >= 60 px clear of Pip (his tape roll included); the pigeon on the notice board.
const DK = { x: 860, y: 800, k: 1.13 }, SPK = [720, 802, .62], BANNER = [860, 420, 1];
const BAS = [1010, 962, 380], MOM = [330, 1010, 380], PIP = [1390, 1012, 370], GX = 1800, GK = .43, GY = 1042, PIG = [1470, 498, .75];
// the desk turned round (the bell at its LEFT end, by Spike: he bumps it); its sign drawn the right way round (never mirrored)
const desk = (t) => TF(DK.x, DK.y, DK.k, `<g transform="scale(-1 1)">${deskV3(t, { noSign: 1, ding: pulse(t, MK("ding") - .05, .02, .12) })}</g><g transform="translate(0 112) scale(.92)">${helpSign({ cross: 1, proper: 1 })}</g>`);
const spikeAt = (t, o = {}) => TF(SPK[0], SPK[1], SPK[2], spikeV4(t, o));
// Spike's mood through the cold open (script section 5): fed up at c101 and c104, surprised at the "...Not me.", dry at the cucumber, indignant + a hop at c110
const spikeMood = (t) => t < MK("turn") ? "fed" : t < LT("c109") ? "surprised" : t < LT("c110") - .1 ? "dry" : "indignant";
const spikeO = (t) => ({ mood: spikeMood(t), lean: 9, hop: clamp((t - MK("hop") + .15) / .55), flap: .5 + .5 * Math.sin(t * 9), look: t >= MK("turn") && t < LT("c109") ? 1 : 0 });
const glitch = (t, c, o = {}) => CAM(TF(GX, GY, -GK, `<!--FACES:right glitch-->` + glitchTape(t, { mirror: true, face: o.face || "smug", scr: o.scr, strip: o.strip || 0 }), 0, GK), c[0], c[1], c[2]);
const gFaceAt = (t) => t < LT("c106") - .05 ? "smug" : t < LE("c106") + .1 ? "narrow" : t < LT("c108") ? "smug" : t < LE("c108") ? "happy" : "smug";   // "...Not me." eyes sideways (narrow), proud at c108
const pigeon = (t, c) => CAM(TF(PIG[0], PIG[1], t >= MK("koo") - .05 ? PIG[2] : -PIG[2], `<!--FACES:right pigeon-->` + pigeonV2(t, { ph: 3 }), 0, PIG[2]), c[0], c[1], c[2]);
// the trio's poses (only paintings that have a doctor version: arms_crossed, pointing, surprised painted; the rest code-dressed, ../p4ep02/costume_bake.py)
const momoPoses = () => [[0, "sit"], [LT("c101") + .25, "surprised"], [LE("c101") + .3, "sit"], [MK("turn") + .1, "surprised"], [LT("c107"), "pointing"], [LE("c107") + .2, "sit"], [LT("c108") + 1.5, "thinking"], [LT("c109"), "sit"]];
const pipPoses = () => [[0, "sit"], [LT("c103"), "thinking"], [LT("c104"), "sit"], [MK("turn") + .1, "surprised"], [LT("c107"), "thinking"], [LT("c109"), "sit"], [MK("rim") - .05, "laugh/cheer"], [LT("c110") + .3, "sit"]];
const basilPoses = () => [[0, "sit"], [LE("c102") + .1, "arms_crossed"], [LT("c104"), "sit"], [MK("turn") + .1, "surprised"], [LT("c107"), "sit"], [LE("c109") + .05, "arms_crossed"], [LT("c110") + .2, "sit"]];
const turned = (t) => t >= MK("turn") && t < LT("c109");   // all three look at GLITCH (at the right) from the turn to the cucumber line
// world(t, c, only): the whole set seen through the still camera c; `only` (a list) draws just those characters (a close single or a
// two-shot never shows a sliver of a neighbour at its edge); the wide and the group shots draw everyone
function world(t, c, only) { const on = (w) => !only || only.includes(w);
  const base = x2place("vd3", TF(BANNER[0], BANNER[1], BANNER[2], clinicBanner()), c) + pigeon(t, c);
  const basil = on("basil") ? x2bc(c, "basil", ...BAS, t, { in: -1, flip: !turned(t), poses: basilPoses(), look: t >= LT("c103") && t < LE("c103") ? 0 : 4 }) : "";
  const deskS = CAM(desk(t) + (on("spike") ? spikeAt(t, spikeO(t)) : ""), c[0], c[1], c[2]);
  const momo = on("momo") ? x2bc(c, "momo", ...MOM, t, { in: -1, poses: momoPoses(), look: 6 }) : "";
  const pip = on("pip") ? x2bc(c, "pip", ...PIP, t, { in: -1, flip: !turned(t), poses: pipPoses(), look: -6 }) : "";
  return base + basil + deskS + momo + pip + (on("glitch") ? glitch(t, c, { face: gFaceAt(t) }) : ""); }

/* ---------------------------------------------------------------- the shot list (the script's section 5b, cut-only) ---------------------------------------------------------------- */
// [start, label, camera c = [z, cx, cy] (camOn(p, z) puts the world point p at the frame's centre; STILL for the whole shot), only, insert]
const SHOTS = () => [
  [0, "Spike, close-up (the DING)", camOn([716, 676], 4.0), ["spike"]],
  [LT("c102") - .05, "Basil, close-up", camOn([1010, 750], 2.7), ["basil"]],
  [LT("c103") - .05, "WIDE: the Plant Clinic (establishing)", camOn([980, 600], .93), null],
  [LT("c104") - .05, "Momo + Spike, two-shot", camOn([600, 760], 2.2), ["momo", "spike"]],
  [MK("leaves4") - .05, "Spike's taped plastic leaves (close-up)", camOn([728, 664], 4.4), ["spike"]],
  [MK("turn"), "the desk + GLITCH: all turn (KOO!)", camOn([1250, 590], 1.5), null],
  [LT("c106") - .05, "GLITCH, close-up", camOn([1792, 930], 3.0), ["glitch"]],
  [LT("c107") - .05, "Momo + GLITCH, two-shot (split frame)", null, null, "momoGlitch"],
  [LT("c108") - .05, "GLITCH, close-up (proud)", camOn([1792, 930], 3.0), ["glitch"]],
  [MK("blade") - .45, "insert: his chest panel (USING LOG · ENTRY 2)", null, null, "panel"],
  [MK("installed") - .05, "insert: flashback, the lift lobby (SKRITCH!)", null, null, "flash"],
  [LT("c109") - .05, "Basil + Spike, two-shot", camOn([862, 730], 2.2), ["basil", "spike"]],
  [MK("rim") - .05, "Pip laughing (reaction)", camOn([1390, 800], 2.9), ["pip"]],
  [LT("c110") - .05, "Spike, close-up (indignant hop)", camOn([716, 690], 3.3), ["spike"]],
  [MK("title"), "title card", null, null, "title"]];
let _SH = null; const shots = () => _SH || (_SH = SHOTS());
function shotAt(t) { const L = shots(); let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k][0]) i = k; return { i, s: L[i] }; }
window.SHOTLIST = () => shots().map((s, i) => ({ i: i + 1, t0: s[0], t1: i + 1 < shots().length ? shots()[i + 1][0] : TL.END, label: s[1], cam: s[2] }));

// the bubbles: beside the speaker's head (its world point HEAD[who]), the tail at the mouth, inside the frame, never on a face
const HEAD = { spike: [SPK[0], 760], basil: [BAS[0], 690], momo: [MOM[0], 700], pip: [PIP[0], 700], glitch: [GX - 10, 940] };
const SB = { size: 40, maxW: 560 };
function bubPos(c, who, side, up = 230) { const [sx, sy] = camPt(c, HEAD[who]); return [clamp(sx + side * 400, 330, 1590), clamp(sy - up, 170, 860), sx]; }
const sayNear = (id, t, c, who, side, up) => { const [bx, by, sx] = bubPos(c, who, side, up); return say(id, bx, by, t, { ...SB, tail: clamp(sx - bx, -240, 240) }); };
const budNear = (c, who, side, up) => { const [bx, by] = bubPos(c, who, side, up); window._BUBAT = { ...(window._BUBAT || {}), [who]: [bx, by] }; return ""; };
function bubbles(t, i, c) {
  if (i === 0) return say("c101", 1570, 440, t, { ...SB, maxW: 500, tail: -240 });
  if (i === 1) return budNear(c, "basil", 1, 260);
  if (i === 3) return say("c104", 820, 170, t, { ...SB, maxW: 520, tail: 240 });
  if (i === 4) return sayNear("c104", t, c, "spike", 1, 230);
  if (i === 6) return sayNear("c106", t, c, "glitch", -1.2, 330);
  if (i === 8) return sayNear("c108", t, c, "glitch", -1.25, 330);
  if (i === 11) return budNear(c, "basil", 1, 330);
  if (i === 13) return sayNear("c110", t, c, "spike", 1, 300);
  return ""; }

/* ================================================================ COLD · THE PROBLEM: a prickly patient, and a robot with tape ================================================================ */
SC.cold = (t, s) => { const { i, s: sh } = shotAt(t); window._BUBAT = null; let body = "";
  if (sh[2]) body = world(t, sh[2], sh[3]);
  else if (sh[4] === "momoGlitch") {   // Momo + GLITCH: the frame split by the cut-away (they stand far apart on the set): Momo left, GLITCH right, each in a still frame
    const cM = camOn([MOM[0] + 40, 790], 2.3), cG = camOn([GX - 30, 900], 2.3);
    body = `<clipPath id="mgL"><rect width="958" height="1080"/></clipPath><clipPath id="mgR"><rect x="962" width="958" height="1080"/></clipPath>`
      + `<g clip-path="url(#mgL)"><g transform="translate(-480 0)">${world(t, cM, ["momo"])}</g></g><g clip-path="url(#mgR)"><g transform="translate(480 0)">${world(t, cG, ["glitch"])}</g></g><rect x="955" y="0" width="10" height="1080" fill="${P.ink}"/>`;
    body += say("c107", 640, 120, t, { ...SB, maxW: 520, tail: -240 }); }
  else if (sh[4] === "panel") {   // ■ full frame: his pop-out chest panel, the parts check on Spike (lesson 2, used); GLITCH's voice over it
    body = `<g filter="url(#b14)">${world(t, camOn([1480, 760], 1.6), ["pip", "glitch"])}</g><rect width="1920" height="1080" fill="#0E3A3A" opacity=".35"/>`
      + TF(960, 560, 1.72, chestPanel(t, 1, panelEntry2(t, MK("blade"), MK("stalk"), MK("nofood"), MK("nofood") + 1.0)));
    if (t >= MK("blade") - .1 && t < MK("blade") + 2.2) body += "";
  }
  else if (sh[4] === "flash") {   // ■ full frame: THIS MORNING at the lift lobby (a sepia-tinted memory, a film-strip border)
    const t0 = sh[0];
    body = `<g filter="url(#sepiaF)">${liftLobby(t, t0)}${TF(410, 1000, .62, glitchTape(t, { face: "happy", strip: clamp((t - t0 - .2) / .4) }), 0, .62)}</g>`
      + `<rect x="0" y="0" width="1920" height="70" fill="${P.ink}"/><rect x="0" y="1010" width="1920" height="70" fill="${P.ink}"/>` + [...Array(24)].map((_, k) => `<rect x="${20 + k * 80}" y="20" width="40" height="30" rx="6" fill="#FFF8EA" opacity=".8"/><rect x="${20 + k * 80}" y="1030" width="40" height="30" rx="6" fill="#FFF8EA" opacity=".8"/>`).join("")
      + tpill(700, 160, "THIS MORNING", 44, "#FFF8EA", INK4, { w: 700 }) + comicWord(t, t0 + .45, 1000, 330, "SKRITCH!", { size: 96, d: .9, rot: -6 });
  }
  // comic sound-words in the air (each beside the thing that makes it; never on a face)
  if (i === 0) body += comicWord(t, MK("ding") - .02, ...camPt(sh[2], [560, 730]), "DING!", { size: 96, d: .85, rot: 8 });
  if (i === 5) body += comicWord(t, MK("koo") + .05, ...camPt(sh[2], [PIG[0] - 20, PIG[1] - 150]), "KOO!", { size: 96, d: .9 });
  if (i === 6) body += comicWord(t, LE("c106") + .05, 1560, 260, "BEEP-BOOP!", { size: 64, d: .8, rot: -8 });
  if (i === 12) body += comicWord(t, MK("rim") + .02, 400, 860, "BA-DUM TSS!", { size: 70, d: 1.0, rot: -6 });
  if (i === 13) body += comicWord(t, MK("hop") + .2, 560, 760, "HOP!", { size: 80, d: .7, rot: -10 });
  // c104's two insets pop beside Spike as they are named (never on his face): EVERY DAY, the dark bathroom
  if (i === 3) body += inset3(t, MK("inWater") - .1, MK("leaves4") + .2, 1690, 330, "watered EVERY DAY", picEveryDay(t, MK("inWater")), P.spike, 400, 290) + inset3(t, MK("inDark") - .1, MK("leaves4") + .2, 1690, 680, "the dark bathroom", picDarkBath(), INK4, 400, 290);
  body += sh[2] ? bubbles(t, i, sh[2]) : "";   // (the inserts carry no bubble: the speaker is not in them; his voice goes on over them)
  if (sh[4] !== "flash") body += standInTag();
  return body + (sh[4] === "flash" ? logo(t) : HUD(t)); };
// the flashback's sepia tint
window.XDEFSE4B = () => `<filter id="sepiaF"><feColorMatrix type="matrix" values=".62 .38 .1 0 .02  .5 .46 .1 0 .02  .36 .32 .22 0 0  0 0 0 1 0"/></filter>`;

/* ================================================================ TITLE · the clinic clipboard chart over the blurred desk ================================================================ */
SC.title = (t, s) => { const u = t - MK("title"), k1 = clamp(u / .16), k2 = clamp((u - .35) / .16), ic = (i, x, y, inner) => TF(x, y, spring(t, MK("title") + .7 + i * .12, .4), inner);
  const chart = TF(960, 560, spring(t, MK("title") - .05, .4), `<g transform="rotate(-2)">${clipChart()}</g>`);
  return `<g filter="url(#b10)">${world(t, camOn([960, 640], 1.35))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>` + chart
    + ic(0, 560, 790, TF(0, 90, .44, spikeV4(t, { mood: "dry", talk: false })))
    + ic(1, 960, 800, `<g transform="rotate(-10)"><path d="M-70 -60 Q-80 40 0 50 Q80 40 70 -60" stroke="${INK4}" stroke-width="14" fill="none"/><path d="M0 50 V90 Q0 130 50 130" stroke="${INK4}" stroke-width="12" fill="none"/><circle cx="60" cy="130" r="26" fill="#B9C1CB" stroke="${INK4}" stroke-width="8"/><circle cx="-70" cy="-64" r="12" fill="${INK4}"/><circle cx="70" cy="-64" r="12" fill="${INK4}"/></g>`)
    + ic(2, 1360, 800, `<g transform="rotate(-14)"><path d="M-110 0 Q-90 -60 0 -56 Q100 -50 116 4 Q96 60 0 58 Q-96 56 -110 0Z" fill="#D9682B" stroke="${INK4}" stroke-width="8"/><path d="M-60 -20 q10 6 20 0 M10 10 q10 6 20 0" stroke="#A84E1C" stroke-width="5" fill="none"/><path d="M110 -6 q30 -30 20 -70 M110 -6 q40 -10 60 -50" stroke="#3F8F2E" stroke-width="8" fill="none" stroke-linecap="round"/></g>`)
    + slamV2("THE PRICKLY", 360, 124, "#fff", k1) + slamV2("PATIENT!", 530, 150, P.sun, k2)
    + OP(ramp(t, MK("title") + .9, .3), T(960, 650, "Plants with superpowers", 46, INK4, { w: 600 })) + logo(t); };
