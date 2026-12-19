// s3.js: P4 EP2 Explained: SIDE BY SIDE (three panels ROOTS · STEM · LEAVES, each red-traced, two jobs each; Basil glancing at his biscuit
// packet: no food from the soil?; FROM THE SOIL: WATER · MINERAL SALTS vs MADE IN THE LEAVES: FOOD; Momo: all three parts work together),
// SPOT THE MISTAKE (Momo's MY NOTES easel, one mistake: "The stem only holds the plant upright."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the
// arms-crossed ring (5 s); "only holds the plant upright." struck through in red, "holds the plant upright and transports water, mineral salts
// and food." written under it in green (Pip says why: the ride); Momo shy through the whole fix, Pip and Basil arms crossed; the cream MARK
// SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 1; a sunlit leaf with its FOOD chip, the
// biscuit on a plate: BUDDY SNACK; YOU +1, Momo +1; Pip: water is not food; Basil: show-off! (RIMSHOT)), MARK SENTENCE CARD 4, THE PAYOFF (back
// in the corridor: the soil biscuit into the bin, the pot in the sun by the railing on the floor; then the close: he waters the soil (SPLOSH!)
// and eats a clean biscuit from the packet himself (CRUNCH!)), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 37: three panels ROOTS · STEM · LEAVES, each picture red-traced as it is named, two chips each
const PAN3 = [["ROOTS", "sroots", "#8A5A2B", "#F4E3CC", ["HOLD FIRMLY", "ABSORB"]], ["STEM", "sstem", "#3E8A2E", "#E3F4D6", ["HOLDS UPRIGHT", "TRANSPORTS"]], ["LEAVES", "sleaves", "#2E8B3A", "#FFF6D0", ["MAKE FOOD", "GASES IN AND OUT"]]];
const PX3 = [330, 960, 1590], PY0 = 470, PY1 = 1056, PW = 290;
function panelPic(t, i) { const x = PX3[i];
  if (i === 0) return TF(x, 600, .85, soilX02(t, { w: 260, h: 330, pot: false }) + roots02(t, {}));
  if (i === 1) return TF(x, 1010, 1.05, `<path d="${stemD02(t, .82)}" stroke="#2C6A1C" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${stemD02(t, .82)}" stroke="url(#e02Stem)" stroke-width="15" fill="none" stroke-linecap="round"/>` + leaves02(t).filter((q) => q.i === 1).map((q) => leafOne02(q)).join("") + `<path d="M-90 0 H90" stroke="#5A3D25" stroke-width="14" stroke-linecap="round"/>`);
  return TF(x, 840, 1.15, [-1, 1].map((sg) => leafOne02({ x: 0, y: 0, a: -90 + sg * 55 + 3 * Math.sin(t * 1.5), L: 150 })).join("") + `<path d="M0 0 V90" stroke="#2C6A1C" stroke-width="18" stroke-linecap="round"/><path d="M0 0 V90" stroke="#6CC04A" stroke-width="11" stroke-linecap="round"/>`) + sunBeams(t, x + 190, 600, 3, 220); }
function panelTrace(t, i, u) { const x = PX3[i];
  if (i === 0) return TF(x, 600, .85, redTrace(ROOTS02.slice(0, 5).join(" "), u, 8, .85));
  if (i === 1) return TF(x, 1010, 1.05, redTrace(stemD02(t, .82), u, 9, 1.05));
  return TF(x, 840, 1.15, redTrace([-1, 1].map((sg) => { const a = (-90 + sg * 55) * Math.PI / 180, L = 150, W = L * .46, c = Math.cos(a), sn = Math.sin(a), P_ = (xx, yy) => `${n2(xx * c - yy * sn)} ${n2(xx * sn + yy * c)}`;
    return `M${P_(0, 0)} C${P_(L * .18, -W * 1.05)} ${P_(L * .72, -W)} ${P_(L, 0)} C${P_(L * .74, W * .88)} ${P_(L * .2, W * .95)} ${P_(0, 0)}`; }).join(" "), u, 8, 1.15)); }
function shotThree(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#FFF8EC"/>`;
  s += PAN3.map(([lab, mk, col, bgc], i) => `<rect x="${PX3[i] - PW}" y="${PY0}" width="${2 * PW}" height="${PY1 - PY0}" rx="30" fill="${bgc}"/>`).join("");
  s += [0, 1, 2].map((i) => `<g clip-path="url(#pan3c${i})">${panelPic(t, i)}</g>`).join("") + `<defs>${[0, 1, 2].map((i) => `<clipPath id="pan3c${i}"><rect x="${PX3[i] - PW}" y="${PY0}" width="${2 * PW}" height="${PY1 - PY0}" rx="30"/></clipPath>`).join("")}</defs>`;
  if (o.bare) return s;
  s += PAN3.map(([lab, mk, col, bgc, jobs], i) => { const a = MK(mk) - .15; return (t > a ? panelTrace(t, i, clamp((t - a) / .7)) : "") + chip(t, a, PX3[i], PY0 + 60, lab, 50, "#fff", col)
    + chip(t, MK("sjobs") - .2 + i * .25, PX3[i], 920, jobs[0], 38, P.sun) + chip(t, MK("sjobs") + i * .25, PX3[i], 1000, jobs[1], 38, "#fff", P.ink); }).join("");
  return s + chip(t, MK("sside") - .1, 760, 330, "SIDE BY SIDE: TWO JOBS EACH", 46, P.sun); }
// 38: Basil close, thinking, glancing at his biscuit packet (the corridor blurred)
function shotBasilSoil(t) { return corCU(820, 900, 2.0, 6) + TF(1560, 1050, 1.1, packet02()) + stageCast("basil", 720, 1420, 1150, t, { look: 3, poses: [[0, "thinking"]] }) + say("s102", 1200, 330, t, { maxW: 540 }); }
// 39: FROM THE SOIL: WATER · MINERAL SALTS | MADE IN THE LEAVES: FOOD (red traces round the root tips and round the leaves)
function shotSoilLeaf(t) { const a = MK("ssoil") - .15, b = MK("sleaves2") - .15;
  let s = `<rect width="1920" height="1080" fill="#2A3A58"/><rect x="60" y="470" width="880" height="580" rx="30" fill="#5A3D25"/><rect x="980" y="470" width="880" height="580" rx="30" fill="#DDF3C8"/>`;
  s += `<clipPath id="slc"><rect x="60" y="470" width="880" height="580" rx="30"/></clipPath><g clip-path="url(#slc)">${TF(500, 560, 1.15, soilX02(t, { w: 420, h: 460, pot: false }) + roots02(t, {}))}`
    + [...Array(8)].map((_, i) => { const u = ((t * .4 + i / 8) % 1), x = 150 + i * 95, y = lerp(1030, 900, u); return i % 2 ? `<path d="M${x} ${n2(y - 22)} q18 24 0 38 q-18 -14 0 -38Z" fill="#5CB8F0" stroke="#fff" stroke-width="3"/>` : `<path d="M${x} ${n2(y - 13)} l13 13 l-13 13 l-13 -13Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3"/>`; }).join("") + `</g>`;
  s += `<clipPath id="slc2"><rect x="980" y="470" width="880" height="580" rx="30"/></clipPath><g clip-path="url(#slc2)">` + sunBeams(t, 1790, 540, 3, 380) + TF(1360, 1000, 1.3, [-1, 1].map((sg) => leafOne02({ x: 0, y: 0, a: -90 + sg * 50, L: 170 })).join("") + `<path d="M0 0 V80" stroke="#2C6A1C" stroke-width="18" stroke-linecap="round"/>`)
    + [...Array(7)].map((_, i) => { const x = 1140 + hash(i, 91) * 450, y = 640 + hash(i, 93) * 260, tw2 = .7 + .3 * Math.sin(t * 6 + i); return t < b + .3 ? "" : `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(14 * tw2)}" fill="#FFC21A" stroke="#8A5A00" stroke-width="3"/>`; }).join("") + `</g>`;
  s += (t > a ? TF(500, 560, 1.15, redTrace(ROOTTIPS02.slice(0, 5).map(([x, y]) => `M${x - 26} ${y} A26 26 0 1 1 ${x + 26} ${y} A26 26 0 1 1 ${x - 26} ${y}`).join(" "), clamp((t - a) / .8), 7, 1.15)) : "")
    + (t > b ? TF(1360, 1000, 1.3, redTrace([-1, 1].map((sg) => { const an = (-90 + sg * 50) * Math.PI / 180, L = 170, W = L * .46, c = Math.cos(an), sn = Math.sin(an), P_ = (xx, yy) => `${n2(xx * c - yy * sn)} ${n2(xx * sn + yy * c)}`;
      return `M${P_(0, 0)} C${P_(L * .18, -W * 1.05)} ${P_(L * .72, -W)} ${P_(L, 0)} C${P_(L * .74, W * .88)} ${P_(L * .2, W * .95)} ${P_(0, 0)}`; }).join(" "), clamp((t - b) / .8), 7, 1.3)) : "");
  return s + chip(t, a, 500, 300, "FROM THE SOIL", 50, "#fff", "#8A5A2B") + chip(t, a + .4, 500, 400, "WATER · MINERAL SALTS", 40, P.sun)
    + chip(t, b, 1200, 300, "MADE IN THE LEAVES", 46, "#fff", "#2E8B3A") + chip(t, MK("smade") - .1, 1200, 400, "FOOD", 52, P.sun); }
// 40: Momo, paws out to the three panels (small behind her): all three parts work together
function shotMomoSys(t) { return `<g filter="url(#stB4)">${shotThree(t, { bare: 1 })}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".35"/>`
  + stageCast("momo", 1360, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("ssystem") + .2, "sit"]] }) + say("s104", 660, 260, t, { maxW: 640 }) + chip(t, MK("ssystem") - .1, 600, 880, "A PLANT IS A SYSTEM", 50, P.sun); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["three-parts"], scene: "side", label: "INSERT: side by side: ROOTS · STEM · LEAVES, three panels, each red-traced, two jobs each", render: (t) => shotThree(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil, thinking, glancing at his biscuit packet: but no food?", render: (t) => shotBasilSoil(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["soil-vs-leaves"], scene: "side", label: "INSERT: FROM THE SOIL: WATER · MINERAL SALTS | MADE IN THE LEAVES: FOOD (red traces round the root tips and the leaves)", render: (t) => shotSoilLeaf(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "MED", subj: ["momo", "panels"], scene: "side", label: "MEDIUM: Momo, paws out to the three panels: a plant is a system", render: (t) => shotMomoSys(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelE02(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "Leaves make food", "for the plant."], ["2", "The stem only holds", "the plant upright."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="44" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 70}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="44" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 300, 1080, 320, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("cor02", [wx, 760], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 34, keys, x }) + OP(a, TF(x - tw(L.text, 34, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 44, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, pre = "The stem ", wp = tw(pre, z, 700, f), wb = tw("only holds the plant upright.", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -170, pre) + row(-470 + wp, -170, "only holds the plant upright.", "#8E86A8") + `<path d="M${n2(-476 + wp)} -186 H${n2(-464 + wp + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, -80, "holds the plant upright and", "#1F8A4C", 46) + row(-470, -14, "transports water, mineral salts", "#1F8A4C", 46) + row(-470, 52, "and food.", "#1F8A4C", 46) + T(430, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easelE02(t, { lit: noteLit(t) })) + stageCast("momo", 470, 1350, 900, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Momo small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelE02(t, { lit: noteLit(t) })) + stageCast("momo", 1730, 1092, 310, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 300, t, { maxW: 560, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Momo small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'only holds the plant upright.' struck through in red; the green rewrite under it; Pip says why (the ride)", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1140, 1190, .78, easelE02(t, { lit: [0, 0], ...fixState(t) })) + stageCast("pip", 220, 1080, 330, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 330, 260, t, { maxW: 460, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops), the corrected line beside her",
    render: (t) => spotBG(t, 1300) + LAB(TF(560, 640, .84, fixedCard())) + stageCast("momo", 1320, 1500, 1040, t, { flip: true, look: -2, poses: [[0, "oops"]], keepPose: true }) + say("n105", 760, 170, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easelE02(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["holds", "upright", "transports", "water,", "mineral", "salts", "food."], 960)
      + stageCast("basil", 250, 900, 360, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1500, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1730, 900, 340, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 190, t, { maxW: 700, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelE02(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 50: a sunlit leaf with its FOOD chip; beside it, the biscuit on a small plate: BUDDY SNACK
function shotAnsLeaf(t, o = {}) { const a = MK("afood") - .1;
  let s = `<rect width="1920" height="1080" fill="#BFE3F5"/><rect x="0" y="880" width="1920" height="200" fill="#E7D8BE"/>` + sunBeams(t, 220, 140, 5, 760)
    + TF(720, 860, 1.6, [-1, 1].map((sg) => leafOne02({ x: 0, y: 0, a: -90 + sg * 52 + 2 * Math.sin(t * 1.5 + sg), L: 190 }, { lit: o.bare ? 0 : .4 * clamp((t - a) / .4) })).join("") + `<path d="M0 0 V60" stroke="#2C6A1C" stroke-width="18" stroke-linecap="round"/><path d="M0 0 V60" stroke="#6CC04A" stroke-width="11" stroke-linecap="round"/>`)
    + TF(1470, 920, 1.6, plate02() + `<g transform="translate(0 -40)">${biscuit02({ r: 62 })}</g>`);
  if (o.bare) return s;
  s += [...Array(6)].map((_, i) => { const x = 560 + hash(i, 95) * 330, y = 420 + hash(i, 97) * 260, tw2 = .7 + .3 * Math.sin(t * 6 + i); return t < a + .2 ? "" : `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(12 * tw2)}" fill="#FFC21A" stroke="#8A5A00" stroke-width="3"/>`; }).join("");
  return s + chip(t, a, 720, 230, "FOOD: made in its LEAVES", 46, P.sun) + chip(t, MK("alight") - .1, 720, 340, "using LIGHT", 44, "#fff", P.ink) + chip(t, MK("abisc") - .1, 1470, 640, "BUDDY SNACK", 50, "#fff", "#C2410C"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (it makes its own) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["sunlit-leaf", "biscuit-plate"], scene: "answer", label: "INSERT: a sunlit leaf with its FOOD chip; the biscuit on a plate: BUDDY SNACK", render: (t) => shotAnsLeaf(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 560, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: water is not food; the roots absorb it, the stem carries it up (oops, then a grin)",
    render: (t) => corCU(1250, 900, 2.0, 6) + stageCast("pip", 640, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [MK("aroots") - .2, "sit"]] }) + say("a104", 1150, 330, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil laughing: my plant makes its own lunch? Show-off! (RIMSHOT)",
    render: (t) => corCU(600, 900, 2.0, 6) + stageCast("basil", 1280, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("a105") - .2, "laughing"]] }) + say("a105", 640, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back in the corridor: the soil biscuit goes in the bin (Basil, his pointing painting flipped, holds it over the bin: PLOP); the pot already
   stands in the sun on the floor by the railing (never on the ledge); then the close: he waters the soil (SPLOSH!) and eats a clean biscuit
   from the packet himself (CRUNCH!): "So THAT's how! Light for the leaves, water for the roots. The biscuits are mine!". A wide, then a
   close: a real change of shot, never one long hold. */
const BIN = [250, 1040];
function shotPayoff(t) { const drop = MK("ybin") + 1.1, inBin = t >= drop;
  let s = corW() + TF(...BIN, .9, bin02()) + TF(POT_SUN[0], POT_SUN[1], .72, potPlant02(t, { dent: [-100] })) + TF(1300, 1052, .62, packet02());
  s += stageCast("basil", 520, 1064, 380, t, { flip: true, poses: [[0, "pointing"]], held: inBin ? null : heldBiscuit02({ soil: 1 }), keepPose: true, noreact: true, look: -4 });
  if (inBin && t < drop + .5) { const u = (t - drop) / .5; s += TF(BIN[0], BIN[1] - 170 * .9 + 60 * u * u, .9, biscuit02({ r: 30, soil: 1 })); }
  s += stageCast("pip", 900, 1066, 320, t, { flip: false, poses: [[0, "sit"]], look: 2 }) + stageCast("momo", 1080, 1068, 330, t, { poses: [[0, "sit"]], look: 2 });
  return s + sfxWord(t, drop + .3, 300, 640, "PLOP!", { size: 64, d: 1.0, rot: -6 }) + chipA(t, MK("ybin") + .3, 1250, 640, "IN THE SUN", 46, P.sun) + LOGO(t); }
// the close: Basil beside the pot in the sun; the watering can in his pointing paw pours onto the soil (SPLOSH!); then his laughing painting
// with a clean biscuit from the packet at his mouth (CRUNCH!)
function shotPayoffCU(t) { const px = 1150, py = 1040, k = .7, w0 = MK("ywater") - .5, w1 = MK("ymine") - .4, pour = clamp((t - w0) / .3) * (1 - clamp((t - w1 + .3) / .3)), wet = clamp((t - w0 - .3) / .8);
  const h = 700, s0 = h * (SIZE_K.basil || 1) / BSPR.bh, tip = canTip02(30), bx = px - 60 - (tip[0] - BSPR.ax) * s0, by = py + 6, soilY = py - k * POTH, fallTo = BSPR.ay - (by - soilY) / s0;
  let s = corCU(1650, 860, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3C0" opacity=".22"/>` + `<ellipse cx="1200" cy="1050" rx="760" ry="90" fill="#FFF1B8" opacity=".55"/>`
    + TF(px, py, k, potPlant02(t, { wet })) + TF(1350, 1050, .7, packet02());
  s += stageCast("basil", bx, by, h, t, { poses: [[0, "pointing"], [w1, "laughing"]], held: t < w1 ? heldCan02({ pour, fallTo }) : heldBite02({ crumbs: MK("ymine") }), keepPose: true, noreact: true, look: 0 });
  s += TF(px, py, k, potLip02());   // the rim in front of the stream
  return s + sfxWord(t, MK("ywater") + .1, 1450, 610, "SPLOSH!", { size: 70, d: 1.3, rot: 7 }) + sfxWord(t, MK("ymine") + .05, 1250, 380, "CRUNCH!", { size: 64, d: 1.3, rot: -7 })
    + chipA(t, MK("ylight") - .1, 1660, 860, "LIGHT for the leaves", 42, P.sun) + chipA(t, MK("ywater") - .1, 1660, 960, "WATER for the roots", 42, "#fff", "#1F5FD0") + say("y101", 760, 230, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "bin", "plant-sun"], scene: "payoff", label: "WIDE (the payoff): back in the corridor: the soil biscuit into the bin; the pot in the sun by the railing", render: (t) => shotPayoff(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "plant-watered"], scene: "payoff", label: "MEDIUM: Basil waters the soil (SPLOSH!), then eats a clean biscuit himself (CRUNCH!): So THAT's how!", render: (t) => shotPayoffCU(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Pip pops big into his purple disc
   and says "Say it with me!", then the card alone, read by Pip (lib.js markCard), held about 2.5 s. Card 1 after Momo's gases line, card 2
   after the roots, card 3 straight after the ride, card 4 after the answer. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [2, 3, 4, 5, 6, 7, 9, 10], bgc: "#2F7A3A", size: 60, set: "under" },
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [2, 3, 4, 5, 10, 11, 12, 13, 14], bgc: "#7A4A22", size: 56, others: ["momo", "basil"], set: "tip" },
  { sid: "m3s", id: "m103", who: "pip", disc: P.pip, keyAt: [2, 3, 4, 5, 7, 8, 9, 10, 11, 12], bgc: "#1F4E8A", size: 58, set: "see" },
  { sid: "m4s", id: "m104", who: "pip", disc: P.pip, keyAt: [2, 3, 4, 5, 8, 10], bgc: "#B0451F", size: 62, others: ["momo", "basil"], set: "leaf" }];
const MSFOOT = "Primary 4 Science · Systems · Plant system";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "under" ? shotUnder(t, { bare: 1 }) : m.set === "tip" ? shotTip(t, { bare: 1 }) : m.set === "see" ? shotSee(t, { bare: 1 }) : shotAnsLeaf(t, { bare: 1 })}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "zoom", "ride", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_stem", "hk_transport"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("momo", 300, 1410, 640, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1600, 1410, 620, t, { flip: true, poses: [[0, "sit"]] }) + stageCast("basil", 960, 1300, 460, t, { poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_roots", "hk_absorb"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 1330, 1070, 300, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("pip", 1525, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 300, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 900, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 430) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P4 spelling list 2 (TheOneApp spell-words.js: leaves, stem, transport,
   roots, absorb, mineral salts), spelt the same; = script.py KEYWORDS (the read-along), in the order first said: LEAVES (z103, the leaves),
   STEM (z105), TRANSPORT (z106, the see-through stem), ROOTS (z108), ABSORB and MINERAL SALTS (z109, the root tip). Each pops where the shot
   keeps a space free (o.at), with the chime. */
[["LEAVES", "kwleaves", { at: [1440, 470], size: 100 }], ["STEM", "kwstem", { at: [1400, 430], size: 100 }], ["TRANSPORT", "kwtransport", { at: [1440, 440], size: 92 }],
 ["ROOTS", "kwroots", { at: [1500, 420], size: 96 }], ["ABSORB", "kwabsorb", { at: [1500, 520], size: 96 }], ["MINERAL SALTS", "kwmineral", { at: [1510, 800], size: 74 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_leaves", "hk_stem", "hk_transport", "hk_roots", "hk_absorb", "hk_mineral_salts");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 112, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_ZOOM2(), ...msCard(1, MK("card2") + .05), ...SH_RIDE(), ...msCard(2, MK("card3") + .05),
  ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, MK("card4") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
