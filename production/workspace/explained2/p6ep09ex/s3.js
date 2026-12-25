// s3.js: P6 EP9 Explained: SIDE BY SIDE (the battery torch, the hand-crank torch and the radio plugged in at the wall on one table; Basil's
// guess (both torches, the same chain: GREY); the two chains built chip by chip (Momo, Pip): the same ending, a different start; the radio:
// Momo's guess (kinetic: GREY); it is still but we hear music: ELECTRICAL -> SOUND (and heat); the desk fan (its cover on): blades spinning:
// kinetic; a thermometer by its motor 2 degrees warmer, its hum: a little sound and heat too; name every form, in order, with arrows; Basil's
// guess (three forms: GREY); the count: six forms; card 2 (Basil)), SPOT THE MISTAKE (Pip's MY NOTES, line 2 "When you let go of a slingshot,
// kinetic energy is converted to elastic potential energy."; the ring; Basil spots it; the test: a slingshot clamped on a stand, its band held
// back by a CATCH (no hand), a soft pom-pom, a PAPER TARGET, nobody in the way: still and stretched = elastic potential; let go (TWANG!): it
// flies = kinetic; the fix in green; Momo reads the mark sentence; YOU +1), THE ANSWER (card 3; card 1 skips a step; card 2 the wrong start;
// each arrow means IS CONVERTED TO; YOU +1, Pip +1), THE PAYOFF (the whiteboard: Basil's one-step chain rubs out and the full chain writes
// itself, SQUEAK!), the MARK SENTENCE cards (2, both Basil), THE CLOSE, the KEY-WORD SHELF and the shot list.
// DRAWING RULES: nobody walks; nobody reaches; no hand holds a thing; the radio's plug is already in, no paw near the socket.
/* a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance and a small nod-hop every 2-3 s */
const idleBud606 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- SIDE BY SIDE (the table) ---------------------------------------------------------------- */
const cCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "chains" });
const FANIN = () => MK("sfan") - .3;
const fanU = (t) => clamp((t - FANIN()) / .5);
const crankAng = (t) => t * 200;
const table = (t, o = {}) => tableTop909(t, { ang: crankAng(t), fan: o.fan !== undefined ? o.fan : fanU(t), spin: t * 900, ...o });
const tableZ = (t, c, z, o = {}) => BV(c, z, table(t, o));
const TBP = (c, z, o = {}) => fullPic((t) => table(t, o), c[0], c[1], z);
const radioPic = TBP([1290, 640], .95, { fan: 0 }), fanPic = (o = {}) => fullPic((t) => table(t, { fan: 1, labels: false }) + (o.temp ? thermT909(TT909.fn[0] + 190, TT909.fn[1] - 300, .3, o.temp) : ""), TT909.fn[0] - 60, 560, 1.1);
const torchesPic = TBP([560, 700], .85, { fan: 0 });
// two chain rows on the class board (o.n1 / o.n2 the chips shown), the torches drawn small at the left of each row
function buildRows(t, o = {}) { const sh = (ms) => (i) => ms[i] === undefined ? 0 : clamp((t - MK(ms[i]) + .15) / .3), ar = (ms) => (i) => ms[i + 1] === undefined ? 0 : clamp((t - MK(ms[i + 1]) + .25) / .3);
  return (o.noBg ? "" : softGround(o.g0 || "#FFF4E6", o.g1 || "#F2D3B0", o.seed || 391))
    + TF(o.x0 || 330, 380, .4, torch808(t, { on: 1, beam: 200 })) + TF(o.x0 || 330, 740, .4, crank909(t, { ang: crankAng(t), light: 1, beam: 180 }))
    + T(o.x0 || 330, 480, "BATTERY TORCH", 30, P.ink, { ls: 2 }) + T(o.x0 || 330, 850, "HAND-CRANK TORCH", 30, P.ink, { ls: 2 })
    + TF(o.cx || 1140, 380, 1, chain909(t, CH_BT909, { z: 40, aw: 110, show: o.all ? () => 1 : sh(["sb1", "sb2", "sb3"]), arr: o.all ? () => 1 : ar(["sb1", "sb2", "sb3"]), hi: o.hi1 }))
    + TF(o.cx || 1140, 740, 1, chain909(t, CH_CT909, { z: 40, aw: 110, show: o.all ? () => 1 : sh(["sh1", "sh2", "sh3"]), arr: o.all ? () => 1 : ar(["sh1", "sh2", "sh3"]), hi: o.hi2 })); }
const rowsPic = (o = {}) => fullPic((t) => buildRows(t, { all: 1, ...o }), 1000, 560, .62);
// the four chains, one under the other (battery torch, hand-crank torch, radio, fan); o.hi(row, i, j) a glow; o.count the forms counted
const CH4 = [["BATTERY TORCH", CH_BT909], ["HAND-CRANK TORCH", CH_CT909], ["RADIO", CH_RD909], ["DESK FAN", CH_FN909]];
function fourChains(t, o = {}) { const ys = [230, 440, 650, 860];
  return (o.bg || softGround("#E4F3FF", "#FFFFFF", 401)) + CH4.map(([lab, ch], r) => tpill(330, ys[r], lab, 32, "#fff", P.ink, { w: 700 })
    + TF(o.cx || 1160, ys[r], o.k || .95, chain909(t, ch, { z: 40, aw: 110, hi: o.hi ? (i, j) => o.hi(r, i, j) : undefined }))).join(""); }
const fourPic = fullPic((t) => fourChains(t), 1000, 560, .62);
// Momo's count: each new form glows as she names it, a number badge pops on it
const COUNT6 = [["sk1", 0, 0, 0], ["sk2", 1, 0, 0], ["sk3", 0, 1, 0], ["sk4", 0, 2, 0], ["sk5", 2, 1, 0], ["sk6", 0, 2, 1]];
const countHi = (t) => (r, i, j) => { let v = 0; COUNT6.forEach(([mk, rr, ii, jj]) => { if (r === rr && i === ii && j === jj && t >= MK(mk) - .1) v = 1; }); return v; };
function countBadges(t, cx, k) { const ys = [230, 440, 650, 860]; let s = "";
  COUNT6.forEach(([mk, r, i, j], n) => { if (t < MK(mk) - .1) return; const ch = CH4[r][1], { cw, W } = chainW909(ch, 40, 110); let x = -W / 2; for (let q = 0; q < i; q++) x += cw[q] + 110; x += cw[i] / 2;
    const zz = ch[i].length > 1 ? 32 : 40, y = (j - (ch[i].length - 1) / 2) * (zz * 1.75 + 10);
    const side = ch[i].length > 1; s += TF(cx + (x + (side ? cw[i] / 2 + 40 : 0)) * k, ys[r] + y * k - (side ? 0 : 52), spring(t, MK(mk) - .1, .35), `<g filter="url(#dropS)"><circle r="30" fill="${P.sun}" stroke="${P.ink}" stroke-width="6"/></g>` + T(0, 13, String(n + 1), 38, P.ink)); });
  return s; }
// the cross-your-arms sign: a yellow badge with a bold cross (a sign, not drawn arms)
const armsX = () => `<circle r="118" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/><path d="M-52 -52 L52 52 M52 -52 L-52 52" stroke="${P.ink}" stroke-width="34" stroke-linecap="round"/>`;
const SH_CHAINS = () => [
  /* WIDE (the scene opens on its wide): the table: the battery torch (on), the hand-crank torch (its handle turning by itself on its stand), the radio plugged in at the wall (the plug already in) */
  { t0: SCN.chains.t0, kind: "WIDE", subj: ["table"], scene: "chains", label: "WIDE: side by side on one table: the battery torch (on), the hand-crank torch (its handle turning), the radio plugged in at the wall (the plug already in, nobody near the socket); each labelled",
    render: (t) => table(t, { fan: 0 }) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["two-torches"], scene: "chains", label: "INSERT: the two torches close: DO THE TWO TORCHES HAVE THE SAME CHAIN?",
    render: (t) => tableZ(t, [570, 640], 1.6, { fan: 0 }) + askChip(t, MK("ssame") - .1, 960, 140, "DO THE TWO TORCHES HAVE THE SAME CHAIN?") + HUD(t) },
  cCU("s102", "s102b", "basil", "same-chain-guess", "the two torches", { g0: "#123A2C", g1: "#1E5A44", seed: 1001, pic: torchesPic, pbg: "#EAF2F8", pre: "arms_crossed", post: "arms_crossed", over: chipOver("sboth", "BOTH TORCHES: THE SAME CHAIN?", 38, "#fff", GREY) }),
  { t0: gapCut("s102b", "s102c"), kind: "INS", subj: ["rows-empty"], scene: "chains", label: "INSERT: two empty chain rows, the battery torch and the hand-crank torch drawn at the left: CAN YOU BUILD EACH ONE, CHIP BY CHIP?",
    render: (t) => buildRows(t, { g0: "#E4F3FF", g1: "#FFFFFF" }) + askChip(t, MK("sbuild") - .1, 1140, 140, "CAN YOU BUILD EACH ONE, CHIP BY CHIP?") + HUD(t) },
  /* Momo builds row 1 (she stands still at the right; the chips pop in by themselves) */
  { t0: gapCut("s102c", "s102d"), kind: "MED", subj: ["momo", "row-1"], scene: "chains", label: "MEDIUM: Momo at the right, still; the battery torch's chain pops in chip by chip: CHEMICAL POTENTIAL -> ELECTRICAL -> LIGHT and HEAT",
    render: (t) => TF(-60, 0, .86, buildRows(t, { g0: "#FFF4E6", g1: "#F2D3B0" })) + stageCast("momo", 1720, 1180, 560, t, { flip: true, look: -3, poses: act("s102d", "cheer", "cheer") }) + say("s102d", 900, 170, t, { maxW: 700, size: 40 }) + HUD(t) },
  /* Pip builds row 2 (he stands still at the left) */
  { t0: gapCut("s102d", "s102e"), kind: "MED", subj: ["pip", "row-2"], scene: "chains", label: "MEDIUM: Pip at the left, still; the hand-crank torch's chain pops in chip by chip: KINETIC -> ELECTRICAL -> LIGHT and HEAT",
    render: (t) => softGround("#E6F0FF", "#B8CCF0", 393) + TF(260, 90, .86, buildRows(t, { noBg: 1 })) + stageCast("pip", 200, 1180, 540, t, { look: 3, poses: act("s102e", "thinking", "cheer") }) + say("s102e", 1100, 150, t, { maxW: 700, size: 40 }) + HUD(t) },
  cCU("s102e", "s102f", "basil", "same-end", "the two chains", { side: "R", g0: "#26324A", g1: "#34425E", seed: 1003, pic: rowsPic({ hi1: (i) => i === 2 ? 1 : 0, hi2: (i) => i === 2 ? 1 : 0 }), pbg: "#FFF4E6", pre: "thinking", post: "thinking", over: chipOver2(["send", "THE SAME ENDING", 40, P.sun], ["sstart", "A DIFFERENT START", 40, "#fff", "#2F6FD6"]) }),
  /* the radio, plugged in at the wall */
  { t0: gapCut("s102f", "s103"), kind: "INS", subj: ["radio"], scene: "chains", label: "INSERT: the radio close, its plug already in the wall socket (no paw near it), music notes and sound rings: WHAT DOES IT GIVE OUT?",
    render: (t) => tableZ(t, [1250, 600], 1.5, { fan: 0 }) + askChip(t, MK("splug") - .1, 960, 130, "THE RADIO, PLUGGED IN AT THE WALL. WHAT DOES IT GIVE OUT?", 38) + HUD(t) },
  cCU("s103", "s103b", "momo", "kinetic-guess", "the radio", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 1005, pic: radioPic, pbg: "#EAF2F8", pre: "cheer", post: "cheer", over: chipOver(LA("s103b") + .4, "KINETIC ENERGY?", 46, "#fff", GREY) }),
  { t0: gapCut("s103b", "s103c"), kind: "INS", subj: ["radio-still"], scene: "chains", label: "INSERT: the radio close, red-ringed: it does not move; the music rings: IS THE RADIO MOVING? LOOK AND LISTEN.",
    render: (t) => tableZ(t, [1290, 660], 1.9, { fan: 0, labels: false }) + redTrace(ringTrace(960, 640, 330), clamp((t - MK("smoving")) / .6), 9) + askChip(t, MK("smoving") - .1, 960, 130, "IS THE RADIO MOVING? LOOK AND LISTEN.") + HUD(t) },
  cCU("s103c", "s103d", "basil", "elec-sound", "the radio's chain", { g0: "#123A2C", g1: "#1E5A44", seed: 1007, pic: objPic((t) => TF(0, -90, .5, radio909(t, { sound: 1 })) + TF(0, 130, .45, chain909(t, CH_RD909, { z: 46, aw: 110 })), "#FFF8EC", 1), pre: "thinking", post: "arms_crossed", over: chipOver2(["smusic", "STILL, BUT I HEAR MUSIC", 38, "#fff", "#2B2147"], ["sr1", "ELECTRICAL -> SOUND (AND HEAT)", 34, P.sun]) }),
  /* the desk fan joins the table */
  cCU("s103d", "s104", "pip", "fan-guess", "the desk fan", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 1009, pic: fanPic(), pbg: "#EAF2F8", pre: "thinking", post: "thinking", over: chipOver2(["sfan", "AND A DESK FAN?", 40, "#fff", "#2F6FD6"], ["sf1", "ELECTRICAL -> KINETIC?", 40, "#fff", GREY]) }),
  { t0: gapCut("s104", "s104b"), kind: "INS", subj: ["fan-blades"], scene: "chains", label: "INSERT: the desk fan close, its cover on, the blades spinning behind the guard: LOOK AT THE FAN'S BLADES. IS PIP RIGHT?",
    render: (t) => softGround("#EAF2F8", "#FFFFFF", 403) + TF(960, 1000, 1.25, fan909(t, { spin: t * 900 })) + askChip(t, MK("sblades") - .1, 960, 110, "LOOK AT THE FAN'S BLADES. IS PIP RIGHT?") + HUD(t) },
  cCU("s104b", "s104c", "momo", "spinning", "the spinning blades", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 1011, pic: objPic((t) => TF(0, 200, .5, fan909(t, { spin: t * 900 })), "#EAF2F8", 1), pre: "surprised", post: "cheer", over: chipOver("sspin", "SPINNING: KINETIC ENERGY!", 42, "#fff", "#2F6FD6") }),
  cCU("s104c", "s104d", "basil", "nothing-else-guess", "the fan", { side: "R", g0: "#26324A", g1: "#34425E", seed: 1013, pic: fanPic(), pbg: "#EAF2F8", pre: "arms_crossed", post: "arms_crossed", over: chipOver("snothing", "NOTHING ELSE COMES OUT?", 40, "#fff", GREY) }),
  { t0: gapCut("s104d", "s104e"), kind: "INS", subj: ["fan-therm"], scene: "chains", label: "INSERT: the fan close, its cover on; its hum (WHIRR!); a thermometer standing by its motor (not touching): 28 then 30 °C",
    render: (t) => softGround("#FFF3DC", "#FFFFFF", 405) + TF(860, 1000, 1.2, fan909(t, { spin: t * 900 })) + thermT909(1430, 420, .5, lerp(28, 30, eio(clamp((t - MK("stherm") - .3) / 3))))
      + sfxWord(t, MK("slisten2") + .1, 420, 300, "WHIRR...", { size: 56, d: 1.4, rot: -6 }) + askChip(t, MK("stherm") - .1, 960, 110, "LISTEN TO THE FAN. LOOK AT THE THERMOMETER BY ITS MOTOR.", 36) + HUD(t) },
  cCU("s104e", "s104f", "pip", "hear-warm", "the fan's thermometer", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 1015, pic: fanPic({ temp: 30 }), pbg: "#EAF2F8", pre: "thinking", post: "surprised", over: chipOver2(["shear", "I CAN HEAR IT", 40, "#fff", "#8B5CF6"], ["swarm", "2 DEGREES WARMER!", 42, "#fff", "#E8473B"]) }),
  cCU("s104f", "s104g", "basil", "fan-chain", "the fan's chain", { g0: "#123A2C", g1: "#1E5A44", seed: 1017, pic: objPic((t) => TF(0, 0, .42, chain909(t, CH_FN909, { z: 46, aw: 110, hi: (i) => i === 2 && t >= MK("sf3") - .1 ? 1 : 0 })), "#FFF8EC", 1), pre: "thinking", post: "arms_crossed", over: chipOver2(["sf3", "A LITTLE SOUND AND HEAT TOO", 34, P.sun], ["snotuse", "NOT USEFUL FOR COOLING", 38, "#fff", "#2B2147"]) }),
  /* how to write any chain */
  { t0: gapCut("s104g", "s105"), kind: "INS", subj: ["four-chains"], scene: "chains", label: "INSERT: the four chains one under the other (battery torch, hand-crank torch, radio, desk fan): SO HOW DO WE WRITE ANY CHAIN?",
    render: (t) => fourChains(t) + askChip(t, MK("show") - .1, 1160, 100, "SO HOW DO WE WRITE ANY CHAIN?") + HUD(t) },
  cCU("s105", "s105b", "momo", "every-form", "the four chains", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 1019, pic: fourPic, pbg: "#E4F3FF", pre: "thinking", post: "cheer", over: chipOver2(["severy", "NAME EVERY FORM", 42, P.sun], ["sorder", "IN ORDER, WITH ARROWS!", 40, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("s105b", "s106"), kind: "INS", subj: ["four-chains-ask"], scene: "chains", label: "INSERT: the four chains on a dark board: HOW MANY FORMS OF ENERGY ARE ON THESE CHAINS?",
    render: (t) => fourChains(t, { bg: softGround("#1A2350", "#2A3570", 407) }) + askChip(t, MK("smany") - .1, 1160, 100, "HOW MANY FORMS OF ENERGY ARE ON THESE CHAINS?", 40) + HUD(t) },
  cCU("s106", "s106b", "basil", "three-guess", "the four chains", { g0: "#26324A", g1: "#34425E", seed: 1021, pic: fourPic, pbg: "#E4F3FF", pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("s106b") + .2, "THREE FORMS?", 46, "#fff", GREY) }),
  { t0: gapCut("s106b", "s106c"), kind: "INS", subj: ["four-chains-count"], scene: "chains", label: "INSERT: the four chains, a red trace along each row: LOOK ALONG EVERY CHAIN AND COUNT.",
    render: (t) => fourChains(t, { bg: softGround("#FFF4E6", "#F2D3B0", 409) }) + [230, 440, 650, 860].map((y, r) => redTrace(`M640 ${y + 70} H1700`, clamp((t - MK("scount") - r * .25) / .5), 6)).join("") + askChip(t, MK("scount") - .1, 1160, 100, "LOOK ALONG EVERY CHAIN AND COUNT.") + HUD(t) },
  /* Momo counts six: each new form glows and gets its number */
  { t0: gapCut("s106c", "s106d"), kind: "MED", subj: ["momo", "count"], scene: "chains", label: "MEDIUM: Momo at the left, still; the four chains small at the right; each new form glows and gets its number as she names it: 1 chemical potential, 2 kinetic, 3 electrical, 4 light, 5 sound, 6 heat",
    render: (t) => softGround("#E4F3FF", "#FFFFFF", 401) + TF(470, 340, .74, fourChains(t, { bg: "", cx: 1160, k: .9, hi: countHi(t) }) + countBadges(t, 1160, .9)) + stageCast("momo", 260, 1180, 560, t, { look: 3, poses: act("s106d", "cheer", "cheer") }) + say("s106d", 640, 150, t, { maxW: 560, size: 38 }) + HUD(t) },
  cCU("s106d", "s106e", "basil", "six-forms", "the six forms", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 1023, pic: fullPic((t) => fourChains(t, { hi: countHi(1e9) }), 1000, 560, .62), pbg: "#E4F3FF", pre: "surprised", post: "arms_crossed", over: chipOver2(["ssix", "SIX DIFFERENT FORMS!", 42, P.sun], ["skind", "CHEMICAL POTENTIAL: A KIND OF POTENTIAL ENERGY", 28, "#fff", "#1F8A4C"]) }),
];
/* ---------------------------------------------------------------- SPOT THE MISTAKE (Pip's notes) ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .9), fix: clamp((t - MK("fixw") + .1) / 1.3) });
const spotBG = (t, c0 = "#FFF3DC", c1 = "#F2D3B0", seed = 1101) => softGround(c0, c1, seed);
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP909(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 800, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${armsX()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM909}" font-weight="700" font-size="36" fill="${c}">${esc(s)}</text>`;
  const ys = [330, 500, 760];
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="760" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "PIP'S NOTES", 44, "#2F6FD6", { a: "start", ls: 4 })
    + N909.map((rows, i) => `<circle cx="108" cy="${ys[i] - 12}" r="28" fill="#2F6FD6"/>` + T(108, ys[i] + 1, String(i + 1), 38, "#fff") + rows.map((r, k) => tx(160, ys[i] + k * 54, r)).join("")).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${armsX()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 1800, 1080, 260, t, { flip: true, look: -2, poses: [[0, "thinking"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
const SHY = (ids) => act(ids, "oops", "oops", "oops");   // Pip shy from the strike to the score (his own notes)
const GO = () => MK("ngo") + .25, FLY = 1.0;
const flyU = (t) => clamp((t - GO()) / FLY);
const slingPic = (o) => fullPic((t) => sling909(t, o.fly === "t" ? { fly: flyU(t) } : o), 1060, 560, .62);
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelP909(t, { lit: noteLit(t) })) + stageCast("pip", 430, 1350, 800, t, { look: 3, poses: act("n101", "thinking", "sit") }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (when you let go of a slingshot, kinetic energy is converted to elastic potential energy), Pip small at the side, reading", away: 1,
    render: (t) => spotBG(t, "#E6F0FF", "#B8CCF0", 1103) + TF(EZ.x, EZ.y - 30 * clamp((t - gapCut("n101", "n102")) / 9), EZ.k * (1 + .035 * eio(clamp((t - gapCut("n101", "n102")) / 9))), easelP909(t, { lit: noteLit(t) })) + stageCast("pip", 1735, 1058, 300, t, { flip: true, look: -3, poses: act("n102", "sit", "sit") }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n102b"), kind: "MED", subj: ["pip", "easel-line3"], scene: "spot", label: "MEDIUM: Pip at the left, still, beside his easel (right); line 3 lit as he reads it",
    render: (t) => spotBG(t, "#FFF1DC", "#F0CFA8", 1107) + TF(1200, 1150, .64, easelP909(t, { lit: noteLit(t) })) + stageCast("pip", 430, 1350, 800, t, { look: 3, poses: act("n102b", "sit", "thinking") }) + say("n102b", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of Pip's notes big beside it; Pip small, thinking", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-strike", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 struck through in red; Basil at the side: Line two. I think it is backwards.", away: 1,
    render: (t) => spotBG(t, "#E4F3FF", "#FFFFFF", 1105) + TF(EZ.x, EZ.y, EZ.k, easelP909(t, { strike: fixState(t).strike, fix: 0 })) + stageCast("basil", 1735, 1058, 310, t, { flip: true, look: -3, poses: act("n104", "thinking", "arms_crossed") }) + say("n104", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n104b"), kind: "INS", subj: ["sling-still"], scene: "spot", label: "INSERT: the test: a slingshot clamped on a stand, its band stretched back and held by a CATCH (no hand), a soft pom-pom in the pouch; a PAPER TARGET at the right; nobody in the way: IS THIS STRETCHED SLINGSHOT MOVING?", away: 1,
    render: (t) => sling909(t, { pull: 1 }) + askChip(t, MK("ncheck") - .1, 960, 130, "IS THIS STRETCHED SLINGSHOT MOVING?") + HUD(t) },
  CU("n104b", "n104c", "momo", "not-moving", "the stretched slingshot", { scene: "spot", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 1107, pic: slingPic({ pull: 1 }), pbg: "#E9F4EC", pre: "thinking", post: "thinking", over: chipOver("nno", "NOT MOVING: NO KINETIC ENERGY YET", 34, "#fff", "#2B2147") }),
  CU("n104c", "n104d", "basil", "stretched-epe", "the stretched band", { scene: "spot", g0: "#123A2C", g1: "#1E5A44", seed: 1109, pic: slingPic({ pull: 1 }), pbg: "#E9F4EC", pre: "thinking", post: "arms_crossed", over: chipOver2(["nband", "THE BAND IS STRETCHED", 40, "#fff", "#2F6FD6"], ["nepe", "ELASTIC POTENTIAL ENERGY", 40, "#fff", "#0F8C8C"]) }),
  { t0: gapCut("n104d", "n104e"), kind: "INS", subj: ["sling-go"], scene: "spot", label: "INSERT: nobody in the way: the catch lets go (TWANG!): the soft pom-pom flies to the paper target",
    render: (t) => sling909(t, { pull: 1, fly: flyU(t) }) + chipA(t, MK("nway") - .1, 1180, 130, "NOBODY IN THE WAY", 42, "#fff", "#1F8A4C") + sfxWord(t, GO(), 640, 300, "TWANG!", { size: 80, d: .9, rot: -8 }) + HUD(t) },
  CU("n104e", "n104f", "momo", "flies-ke", "the pom-pom on the target", { scene: "spot", side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 1111, pic: slingPic({ fly: 1 }), pbg: "#E9F4EC", pre: "surprised", post: "cheer", over: chipOver2(["nflies", "IT FLIES TO THE TARGET!", 40, P.sun], ["nke", "NOW: KINETIC ENERGY", 40, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("n104f", "n104g"), kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: the easel close: the green rewrite under line 2 (elastic potential energy is converted to kinetic energy); Basil at the side says it", away: 1,
    render: (t) => spotBG(t, "#FFF4E6", "#F2D3B0", 1113) + TF(EZ.x, EZ.y, EZ.k, easelP909(t, { strike: 1, fix: fixState(t).fix })) + stageCast("basil", 1735, 1058, 310, t, { flip: true, look: -3, poses: act("n104g", "thinking", "arms_crossed") }) + say("n104g", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  CU("n104g", "n105", "pip", "other-way-shy", "the slingshot's chain", { scene: "spot", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 1115, pic: objPic((t) => TF(0, 0, .5, chain909(t, [["ELASTIC POTENTIAL"], ["KINETIC"]], { z: 46, aw: 130 })), "#FFF8EC", 1), pre: "oops", post: "oops", over: chipOver("narrow", "THE ARROW GOES THE OTHER WAY", 36, P.sun) }),
  { t0: gapCut("n105", "n105b"), kind: "INS", subj: ["easel-fixed"], scene: "spot", label: "INSERT: the corrected easel, line 2 struck, the green fix: MOMO, CAN YOU READ THE MARK SENTENCE?", away: 1,
    render: (t) => spotBG(t, "#E4F3FF", "#FFFFFF", 1117) + TF(960, 1240, 1.0, easelP909(t, { strike: 1, fix: 1 })) + askChip(t, MK("nread") - .1, 1200, 110, "MOMO, CAN YOU READ THE MARK SENTENCE?", 38) + HUD(t) },
  { t0: gapCut("n105b", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the corrected easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, "#FFF3DC", "#F2D3B0", 1119) + TF(920, 800, .4, easelP909(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["stretched", "compressed,", "potential", "energy."], 960, 6)
      + stageCast("momo", 230, 900, 300, t, { look: 3, poses: act("n106", "thinking", "cheer") }) + stageCast("basil", 1420, 900, 300, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 4, -3) }) + stageCast("pip", 1740, 902, 300, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 6, -3) })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelP909(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 380, t, { poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 2, 3) }) + stageCast("basil", 1080, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 5, -3) }) + stageCast("momo", 1360, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 7, -3) })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- THE ANSWER ---------------------------------------------------------------- */
const stripPic = (n, o = {}) => objPic((t) => TF(0, 0, .3, strip909(t, n, typeof o === "function" ? o(t) : o)), "#FFF8EA", 1);
const ARROWT = (t) => (i) => clamp((t - MK("abetween") - i * .5) / .5);
const convLabels = (t, k, cx, cy, a0) => { const { cw, W } = chainW909(CH_BT909, 38, 100); let x = -W / 2, s = ""; for (let i = 0; i < 2; i++) { x += cw[i]; s += OP(clamp((t - a0 - i * .4) / .3), T(cx + (x + 50 + 75) * k, cy + 150 * k, "is converted to", 30 * k, "#E8473B")); x += 100; } return s; };
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: the three chain cards again: SO, WHICH CHAIN IS RIGHT?", away: 1,
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + strips3(t, [330, 570, 810], .86, {}) + stageQ(t, QTXT) + HUD(t) },
  CU("a101", "a101b", "basil", "change-answer", "card 3", { scene: "answer", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 1201, pic: stripPic(3), pre: "thinking", post: "arms_crossed", over: chipOver2(["achange", "I CHANGE MY ANSWER", 40, P.sun], [LB("a101b") - .9, "CARD THREE!", 44, "#fff", STRIPC909[2]]) }),
  { t0: gapCut("a101b", "a101c"), kind: "INS", subj: ["card-3-answer"], scene: "answer", label: "INSERT: card 3 big, glowing, stamped THE ANSWER: chemical potential, to electrical, to light and heat", away: 1,
    render: (t) => plainBackdrop({ c0: "#E6F0FF", c1: "#B8CCF0" }) + stageQ(t, QTXT) + TF(960, 560, 1.12, strip909(t, 3, { glow: 1, stamp: ["THE ANSWER", MK("a3") + .3], hi: (i) => pulse(t, LA("a101c") + 1.6 + i * 1.1, .05, .7) })) + HUD(t) },
  { t0: gapCut("a101c", "a102"), kind: "INS", subj: ["cards-1-2"], scene: "answer", label: "INSERT: cards 1 and 2 big: WHAT IS WRONG WITH EACH?", away: 1,
    render: (t) => plainBackdrop({ c0: "#F3E6FF", c1: "#D6C2F0" }) + TF(960, 420, 1, strip909(t, 1, {})) + TF(960, 720, 1, strip909(t, 2, {})) + askChip(t, MK("acards") - .1, 960, 150, "LOOK AT CARDS 1 AND 2. WHAT IS WRONG WITH EACH?", 40) + HUD(t) },
  CU("a102", "a102b", "basil", "skips-step", "card 1", { scene: "answer", g0: "#26324A", g1: "#34425E", seed: 1203, pic: stripPic(1, (t) => ({ x: t >= MK("askip") - .1 ? "SKIPS A STEP" : null })), pre: "thinking", post: "thinking", over: chipOver2(["askip", "CARD 1 SKIPS ELECTRICAL", 38, "#fff", TRACE_RED], [LB("a102b") - 1.2, "THE MIDDLE STEP", 42, P.sun]) }),
  CU("a102b", "a102c", "momo", "wrong-start", "card 2", { scene: "answer", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 1205, pic: stripPic(2, (t) => ({ x: t >= MK("astart") - .1 ? "WRONG START" : null })), pre: "thinking", post: "cheer", over: chipOver2(["astart", "CARD 2: THE WRONG START", 38, "#fff", TRACE_RED], [LB("a102c") - 2.2, "THE BATTERY STORES CHEMICAL POTENTIAL", 30, "#fff", "#1F8A4C"]) }),
  { t0: gapCut("a102c", "a103"), kind: "INS", subj: ["arrows-ask"], scene: "answer", label: "INSERT: card 3 big, its two arrows red-ringed: AND WHAT DOES EACH ARROW MEAN?", away: 1,
    render: (t) => plainBackdrop({ c0: "#E4F3FF", c1: "#FFFFFF" }) + TF(960, 560, 1.12, strip909(t, 3, {})) + askChip(t, MK("aarrow") - .1, 960, 200, "AND WHAT DOES EACH ARROW MEAN?") + HUD(t) },
  CU("a103", "a103b", "pip", "and-then-guess", "card 3", { scene: "answer", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 1207, pic: stripPic(3), pre: "thinking", post: "thinking", over: chipOver(LA("a103b") + .6, "JUST: AND THEN?", 46, "#fff", GREY) }),
  { t0: gapCut("a103b", "a103c"), kind: "INS", subj: ["arrows-trace"], scene: "answer", label: "INSERT: card 3 big, each arrow red-traced in turn: LOOK BETWEEN TWO CHIPS. WHAT HAPPENS TO THE ENERGY THERE?", away: 1,
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + TF(960, 600, 1.12, strip909(t, 3, { trace: ARROWT(t) })) + askChip(t, MK("abetween") - .1, 960, 200, "LOOK BETWEEN TWO CHIPS. WHAT HAPPENS TO THE ENERGY THERE?", 38) + HUD(t) },
  CU("a103c", "a103d", "momo", "is-converted-to", "card 3", { scene: "answer", g0: "#5A2A5A", g1: "#7A3E7A", seed: 1209, pic: stripPic(3, { trace: () => 1 }), pre: "surprised", post: "cheer", over: chipOver2(["aform", "IT CHANGES FORM!", 42, P.sun], ["aconv", "EACH ARROW: IS CONVERTED TO", 36, "#fff", "#E8473B"]) }),
  { t0: gapCut("a103d", "a104"), kind: "INS", subj: ["exam-chain"], scene: "answer", label: "INSERT: card 3 big with IS CONVERTED TO written under each arrow: SO, IN THE EXAM, HOW DO YOU WRITE A CHAIN?", away: 1,
    render: (t) => plainBackdrop({ c0: "#EAF6DC", c1: "#C9E6B0" }) + TF(960, 520, 1.12, strip909(t, 3, {})) + convLabels(t, 1.12, 960 + 75 * 1.12, 520, LA("a104") - .4) + askChip(t, MK("aexam") - .1, 960, 200, "SO, IN THE EXAM, HOW DO YOU WRITE A CHAIN?") + HUD(t) },
  CU("a104", "a104b", "pip", "every-form", "card 3", { scene: "answer", side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 1211, pic: stripPic(3), pre: "thinking", post: "cheer", over: chipOver2(["aevery", "EVERY FORM, IN ORDER", 40, P.sun], ["aeach", "AN ARROW BETWEEN EACH", 40, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("a104b", "a105"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1 (he picked card 3)",
    render: (t) => bg("stage") + stageCast("basil", 480, 1040, 400, t, { poses: [[0, "thinking"]], ...idleBud606(t, 3, 3) }) + stageCast("momo", 860, 1040, 390, t, { poses: [[0, "thinking"]], ...idleBud606(t, 9, 0) }) + stageCast("pip", 1240, 1040, 380, t, { flip: true, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  CU("a105", "a106", "basil", "middle-matters", "card 3", { scene: "answer", g0: "#123A2C", g1: "#1E5A44", seed: 1213, pic: stripPic(3, { hi: (i) => i === 1 ? 1 : 0 }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("a106") + .5, "THE MIDDLE STEP MATTERS", 40, P.sun) }),
];
/* ---------------------------------------------------------------- THE PAYOFF (the whiteboard) ----------------------------------------------------------------
   The same whiteboard (a cut): at yta Basil's one-step chain rubs out by itself (no hand), and the full chain writes itself chip by chip
   with SQUEAK!s on y1, y2, y3; Basil says it; Pip and Momo watch. */
const PYA = () => MK("yta");
const fullAt = (t) => [clamp((t - MK("y1") + .2) / .3), clamp((t - MK("y2") + .2) / .3), clamp((t - MK("y3") + .2) / .3), clamp((t - MK("y2") + .45) / .3), clamp((t - MK("y3") + .45) / .3)];
function shotPayoff(t) { return boardWide(t, { board: { rub: clamp((t - PYA()) / .9), full: fullAt(t), title: t >= MK("yevery") - .1 }, pp: [[0, "thinking"], [MK("y3") + .3, "cheer"]], mp: [[0, "thinking"], [MK("y3") + .5, "cheer"]], bp: act("y101", "thinking", "arms_crossed"), po: { noreact: true }, mo: { noreact: true } })
    + sfxWord(t, MK("y1") - .1, 420, 300, "SQUEAK!", { size: 52, d: .7, rot: -6 }) + sfxWord(t, MK("y3") - .1, 1500, 300, "SQUEAK!", { size: 52, d: .7, rot: 6 }) + say("y101", 960, 690, t, { maxW: 720, size: 38 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.boardfix.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "board-fixed"], scene: "boardfix", label: "WIDE (the payoff): the whiteboard: Basil's one-step chain rubs out by itself; the full chain writes itself (SQUEAK!): CHEMICAL POTENTIAL -> ELECTRICAL -> LIGHT AND HEAT; Basil: So THAT's how! Every step!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (2, both read by Basil) ---------------------------------------------------------------- */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [0, 3], bgc: "#2A4A7A", size: 58, others: ["pip", "momo"], set: "torch" },
  { sid: "m2s", id: "m102", id2: "m102b", who: "basil", disc: P.basil, keyAt: [3, 8, 10, 12, 14, 16, 19], bgc: "#2A5A3A", size: 46, others: ["pip", "momo"], set: "table", cf: .9 }];
const MSFOOT = "Primary 6 Science · Energy · Energy Conversion";
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump, flip: true });
const msSetArt = (t, m) => m.set === "torch" ? softGround("#16122E", "#241E4A", 301) + torch909(t, { closed: 1, spread: 1 }) : tableTop909(t, { ang: t * 200, fan: 1, spin: t * 900 });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${m.bgc}" opacity=".5"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["torch", "chains"];
// after card 2 is read: the four chains again, all six forms numbered (a short beat, so the card shot stays under 10 s)
const MSC_TAIL = () => ({ t0: LB("m102b") + .6, kind: "INS", subj: ["four-chains-done"], scene: "chains", label: "INSERT: the four chains again, all six forms numbered (a beat before Pip's notes)",
  render: (t) => fourChains(t, { hi: countHi(1e9) }) + countBadges(1e9, 1160, .95) + HUD(t) });
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP9 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if one is added, replaces this local chip, as in P6 EP1-EP3)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(44, 11, "EP9", 30, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud606(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_energy_conversion", "hk_chemical_potential"), kind: "WIDE", subj: ["kw-1b", "momo", "pip"], scene: "kwrecap", label: "WIDE: Pip and Momo read along (2)",
    render: (t) => `<rect width="1920" height="1080" fill="#B4542A"/>` + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 5)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="#FFD9A0"/>`).join("")}</g>`
      + stageCast("pip", 250, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud606(t, 11, 3) }) + stageCast("momo", 1680, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 12, -3) }) + logo(t) },
  { t0: gapCut("uk_chemical_potential", "hk_electrical_energy"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud606(t, 6, 0) }) + stageCast("basil", 1590, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_converted", "hk_light_energy"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud606(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 962, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP9 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP9 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (KEYWORDS), spelt the same. Each pops
   where it is first said: ELECTRICAL ENERGY (o003, Momo), ENERGY CONVERSION (l102), CHEMICAL POTENTIAL (l103), CONVERTED (z102g), LIGHT
   ENERGY (z105g); KWLINE lists the read lines in the POP order (KWLINE[i] = the read line of KW[i]); lib.js stands the pills in the order
   Heart reads them. Each pops where the shot keeps a space free (o.at), never over a face. */
[["ELECTRICAL ENERGY", "kwee", { at: [700, 960], size: 76 }], ["ENERGY CONVERSION", "kwec", { at: [1260, 300], size: 72 }], ["CHEMICAL POTENTIAL", "kwcp", { at: [960, 990], size: 70 }],
 ["CONVERTED", "kwconv", { at: [960, 900], size: 92 }], ["LIGHT ENERGY", "kwle", { at: [960, 960], size: 92 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_electrical_energy", "hk_energy_conversion", "hk_chemical_potential", "hk_converted", "hk_light_energy");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM().filter((s) => s.t0 < MK("card1")), ...msCard(0, MK("card1") + .05), ...SH_ZOOM().filter((s) => s.t0 > MK("card1")), ...SH_RIDE(), ...SH_CHAINS(), ...msCard(1, MK("card2") + .05), MSC_TAIL(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
// every insert keeps its own chips clear of the key-word shelf: the shelf slides away on each INS shot (as on the MOVE and CARD shots)
for (const s of STAGE.shots) if (s.kind === "INS") s.away = 1;
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

