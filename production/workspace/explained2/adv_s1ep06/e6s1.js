// e6s1.js: TheOneApp, ADVENTURE S1 EP6 "Seven Days to the Swarm" (the 2D build, 17 Dec 2026): THE COLD OPEN, THE TITLE and ACT 1
// "Where They Come From" (with ride 1, into the pot of rainwater), line for line from the approved script v2 (vault
// Plans/videos/Adventure/s1_ep06_seven_days_script.md, written for 3D: its shot directions are staged here as 2D shots). Staged shots
// (../kit/stage.js); cuts only in the gaps between lines; every shot under 10 s; the only camera moves are the two shrinks.
window.DEFSET = "gd";
const R1TXT = "ALL BUGS ARE MOSQUITOES: FOG THEM ALL", R2TXT = "KILL THE FLYING ONES AND IT'S OVER", R3TXT = "ALL STILL WATER IS BAD: DRAIN THE POND";
window.EP_RULES = () => [
  { id: "r1", txt: R1TXT, q: RQ("a103"), beat: LA("a107"), right: "DIFFERENT ANIMALS, DIFFERENT LIFE CYCLES" },
  { id: "r2", txt: R2TXT, q: RQ("a203"), beat: LB("a204") + .2, right: "THE YOUNG ARE IN THE WATER" },
  { id: "r3", txt: R3TXT, q: RQ("a304"), beat: LA("a317"), right: "PONDS WITH GUPPIES: KEEP THEM" },
];
const TRS = "flow";
// the clock in the corner (from the Medic's "about seven days" on), and the small second clock (the last pupa)
const DAYS = () => [[WA("c05", "seven") + 2.2, "SWARM IN 7 DAYS", "", ""], [MK("clk1"), "DAY 1 · 7 DAYS LEFT", "4 SICK", "7 DAYS"], [MK("clk2"), "DAY 3 · 5 DAYS LEFT", "9 SICK", "5 DAYS"], [MK("clk3"), "DAY 5 · 3 DAYS LEFT", "17 SICK", "3 DAYS"], [MK("clk4"), "DAY 6 · 9:00 P.M. · 1 DAY LEFT", "21 SICK", "1 DAY"], [MK("clk5"), "DAY 7 · SUNRISE", "", ""]];
window.HUDCLOCK = (t, s) => { if ((s.scene || "").startsWith("ride") || s.scene === "endc" || s.scene === "title") return ""; let d = null; for (const D of (window._DAYS = window._DAYS || DAYS())) if (t >= D[0]) d = D; if (!d) return "";
  const pupa = d[3] && t >= WA("a110", "seven") + 2.0 && t < MK("crick") ? `<g data-lab="1" transform="translate(1884 100)"><rect x="${n2(-tw("LAST PUPA: " + d[3], 24, 700) - 32)}" y="-20" width="${n2(tw("LAST PUPA: " + d[3], 24, 700) + 32)}" height="40" rx="10" fill="#12161F" stroke="#7FBF5A" stroke-width="3" opacity=".92"/>${T(-16, 9, "LAST PUPA: " + d[3], 24, "#A9E08A", { a: "end", ls: 1 })}</g>` : "";
  return dayPill(t, d[1], d[2]) + (pupa ? DHUD(pupa) : ""); };
const cap6 = (t, t0, txt, y = 150, size = 64, col = "#F0E6D2") => t < t0 ? "" : `<g data-lab="1">${OP(ramp(t, t0, .5), BIGT(960, y, txt, size, col, { ls: 4, sw: .16 }))}</g>`;
const chip6 = (t, t0, x, y, txt, size = 44) => chipIn(t, t0, x, y, txt, size, "#12161F", "#F0E6D2");
// a person in a MEDIUM (the head about 250 px wide) and in a CLOSE-UP
const pMD = (t, who, x, o = {}) => cast6(t, who, x, o.y || 1480, o.h || 1100, o);
const pCU = (t, who, x, o = {}) => cast6(t, who, x, o.y || 1930, o.h || 1500, o);
const eMD = (t, i, x, o = {}) => evac(t, i, x, o.y || 1480, o.h || 1100, o);
/* ---------------- the garden's things (world coordinates on the garden set) ---------------- */
const FOGT = () => WA("a102", "fogging");
function gardenLive6(t, o = {}) { const grey = t >= FOGT() ? 1 : 0; let s = "";
  [[470, 812, .8], [690, 800, .72], [1460, 800, .72]].forEach(([x, y, k], i) => { s += TF(x, y, k, limePlant(t, { grey, ph: i })); });
  s += TF(1290, 820, .86, limePlant(t, { grey: 0, ph: 5, limes: 1 }));   // the last lime plant (Basil shielded it)
  if (grey && !o.noDead) for (let i = 0; i < 7; i++) s += TF(900 + 300 * rnd(i, 61), 870 + 250 * rnd(i, 62), .5, i % 2 ? deadBee() : deadFly(i));
  if (o.fog) s += TF(700, 640, 1, fogCloud(t, 1100, 300, 12, o.fog));
  return s; }
const garden6 = (t, c, o = {}) => setv("garden", c, { blur: o.blur, dim: o.dim, live: () => gardenLive6(t, o) });
// the yard's things: the Fog Man's truck by the gate (world 1230, 930), fog
const yardLive = (t, o = {}) => (o.truck === 0 ? "" : TF(1240, 960, .9, fogTruck(t, o.tk || {}))) + (o.fog ? TF(700, 620, 1, fogCloud(t, 1500, 360, 14, o.fog)) : "");
const yard6 = (t, c, o = {}) => setv("yard", c, { blur: o.blur, dim: o.dim, live: () => yardLive(t, o) });
const hall = (t, c, o = {}) => setv("hall", c, { blur: o.blur, dim: o.dim, live: o.live });
// the wrecked kitchen with the pot (world 960, 1010)
const kitchen6 = (t, c, o = {}) => setv("rubble", c, { blur: o.blur, dim: o.dim, live: () => o.nopot ? "" : TF(960, 1010, o.pk || .9, cookPot(t, { ring: 1, tipped: o.tipped })) });
/* ================================================================ THE COLD OPEN ================================================================ */
const torchHeld = (t) => `<g transform="rotate(104)"><rect x="-14" y="-70" width="28" height="80" rx="8" fill="#3A3F45" ${OL(4)}/><rect x="-20" y="-92" width="40" height="26" rx="6" fill="#C9CED6" ${OL(4)}/><path d="M-20 -92 L-110 -420 H110 L20 -92 Z" fill="#FFF3C8" opacity="${n2(.3 + .05 * Math.sin(t * 7))}"/></g>`;
const gauzeLeg = () => `<g transform="translate(116 -74)"><rect x="-26" y="-46" width="52" height="92" rx="12" fill="#F4F1EA" ${OL(4)}/><path d="M-26 -20 H26 M-26 8 H26" stroke="#C9C3B5" stroke-width="3"/><path d="M-6 -34 q10 20 -2 40 q8 14 2 30" stroke="${BLOOD}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".85"/><ellipse cx="4" cy="-4" rx="13" ry="9" fill="${BLOOD}" opacity=".5"/></g>`;
const SH_COLD = () => [
  Mu(0, "INS", ["pot", "torch"], "cold", "a torch beam in the dark: a cooking pot lying in the rubble of a kitchen, still rainwater in it, tiny things wriggling (drip... drip...); the words TAMPINES · DAY 1 AFTER THE FLOODS",
    (t) => { const c = cam6(960, 900, 1.7), [px, py] = wp6(c, 960, 1010); return kitchen6(t, c, { dim: .3, pk: .9 }) + torchFX(px + 46 * Math.sin(t * .8), py - 150 + 14 * Math.sin(t * 1.3), 660) + cap6(t, .7, "TAMPINES · DAY 1 AFTER THE FLOODS", 140, 62); }, { noclock: 1 }),
  Ln("c01", "WIDE", ["estate", "dawn"], "a Tampines estate at dawn: the canal has burst its bank; ground-floor flats gutted, a mud line at door height; a slope has slid onto a row of terrace houses", (t) => setv("estate") + [0, 1, 2, 3, 4].map((i) => `<path d="M${n2(200 + i * 380 + 30 * Math.sin(t * .6 + i))} ${n2(880 + i * 34)} h${n2(120 + 40 * Math.sin(t + i))}" stroke="#E6C8A0" stroke-width="4" opacity=".35" stroke-linecap="round"/>`).join("")
    + chip6(t, WA("c01", "eighty"), 420, 930, "80 HOMES GONE", 54)),
  Mu(MK("hall1"), "WIDE", ["hall", "beds"], "cold", "the community-club hall, wall to wall with camp beds; a man with a bandaged head stares at the ceiling; the sign EVACUATION CENTRE · 312 PEOPLE (the script's 6-s track is two still shots here: only the shrinks move the camera)",
    (t) => hall(t, cam6(960, 560, 1)) + TF(560, 1040, 1.7, campBed(t, { lying: { name: "the evacuees", skin: "#C98F68", hair: "#2A2430", bandage: 1, shut: 0, mood: "worry", ph: 2 }, blanket: "#6F7C96" })) + evac(t, 3, 1420, 1050, 560, { pose: "sit", slump: 1, flip: true }) + evac(t, 5, 1690, 1060, 520, { pose: "sit", slump: 1 })),
  Mu(MK("hall1") + 3.1, "MED", ["boy", "medic", "cut-leg"], "cold", "a boy grips the bed frame while the Medic dresses a long cut on his leg; blood shows through the gauze",
    (t) => hall(t, cam6(1400, 800, 2.1), { blur: 4 }) + TF(820, 1068, 3, campBed(t, { blanket: "#8F7C7C" })) + TF(700, 1068, 740 / 440, person(t, { name: "the evacuees", skin: "#B07A55", hair: "#1F1B26", hairS: "short", shirt: "#C9A24A", pants: "#3B4658", pose: "sit", mood: "pain", aL: [-70, -150], aR: [40, -150], ph: 3 }) + gauzeLeg())
      + cast6(t, "medic", 1400, 1068, 800, { pose: "kneel", flip: true, mood: "calm", aR: [170, -150 + 6 * Math.sin(t * 5)], aL: [150, -100 - 6 * Math.sin(t * 5)] })),
  Ln("c02", "MED", ["lim", "pip", "camp-bed"], "Uncle Lim, flushed on a camp bed with Pip beside him, pushes himself up and grins; a line of blood runs from his nose",
    (t) => hall(t, cam6(500, 800, 2.0), { blur: 4 }) + TF(1180, 1074, 3, campBed(t, { blanket: "#7F9484" })) + TF(1080, 1074 - 60 * (1 - eo(clamp((t - LA("c02") + .3) / 1))), 1.78, person(t, { ...PPL.lim, pose: "sit", flush: 1, grin: 1, mood: "calm", nose: clamp((t - WA("c02", "tough") + .4) / 1.4), aL: [-80, -150], aR: [50, -150] }))
      + bMD("pip", t, 400, [[0, "sit"], [WA("c02", "tough") + .2, "surprised"]], { h: 640, y: 1160 })),
  Ln("c03", "TWO", ["momo", "lim", "red-paw"], "Momo reaches up and wipes his lip; her paw comes away red; blood on his gums; his hand shakes",
    (t) => hall(t, cam6(700, 760, 2.4), { blur: 6 }) + pMD(t, "lim", 1340, { pose: "sit", y: 1330, flush: 1, grin: 1, gums: 1, nose: 1, mood: "worry", aL: [-90 + 5 * Math.sin(t * 31), -190 + 4 * Math.sin(t * 27)], aR: [60, -150] })
      + bMD("momo", t, 560, [[0, "pointing"]], { h: 800, y: 1220 }) + (t >= LA("c03") + .6 ? redPaw(560, 1220, 800, poseAt6("momo", t, [[0, "pointing"]])) : "")),
  Ln("c04", "MED", ["medic", "lim", "torch"], "the Medic kneels, a torch on his gums; small print: the dengue warning signs",
    (t) => hall(t, cam6(1300, 720, 2.0), { blur: 4 }) + pMD(t, "lim", 1450, { pose: "sit", y: 1380, h: 1000, flush: 1, grin: 1, gums: 1, nose: 1, mood: "ill", flip: true })
      + cast6(t, "medic", 560, 1300, 1050, { pose: "kneel", mood: "stern", aR: [150, -300], heldR: torchHeld(t) }), { small: "Dengue warning signs: bleeding gums or nose, severe stomach pain, repeated vomiting. Go to hospital at once." }),
  Mu(MK("siren"), "WIDE", ["ambulance", "momo", "mud"], "cold", "the ambulance takes Uncle Lim away (siren); Momo stands in the mud with one red paw as it pulls away",
    (t) => { const u = clamp((t - MK("siren") - .9) / 2.9), x = lerp(1150, 2150, u * u); return yard6(t, cam6(960, 620, 1), { truck: 0 }) + TF(x, 960, .95, ambulance(t)) + blueLight(t, .1) + bWD("momo", t, 520, [[0, "sit"]], { h: 430, flip: false }) + redPaw(520, 1040, 430, "sit"); }),
  Ln("c05", "TWO", ["medic", "pip", "hall-door"], "the Medic and Pip at the hall door; outside: rubble, sagging tarpaulins, pails, tyres, every one holding water; the clock SWARM IN 7 DAYS",
    (t) => yard6(t, cam6(560, 660, 1.5), { blur: 2, truck: 0 }) + pMD(t, "medic", 1330, { y: 1560, mood: "stern", aR: [110, -200] }) + bMD("pip", t, 520, [[0, "thinking"]])
      + (t >= WA("c05", "seven") ? `<g data-lab="1">${TF(960, 170, spring(t, WA("c05", "seven"), .4), BIGT(0, 0, "SWARM IN 7 DAYS", 120, "#FFB52E", { ls: 6, sw: .16 }))}</g>` : ""), { noclock: 1, by: 420 }),
  Ln("c06", "CU", ["pip", "beds"], "Pip, looking down the rows of camp beds", (t) => hall(t, cam6(1300, 800, 1.9), { blur: 6 }) + bCU("pip", t, "L", [[0, "thinking"]], { look: 5 })),
  Ln("c07", "MED", ["fog", "truck", "gate"], "a hooded, masked man at the gate beside a small fogging truck, ONE-PUFF PEST GONE; a hi-vis vest covers his chest",
    (t) => yard6(t, cam6(1500, 700, 1.5), { truck: 0 }) + TF(560, 1030, 1.5, fogTruck(t)) + pMD(t, "fog", 1340, { aR: [100, -360 + 6 * Math.sin(t * 6)], heldR: `<g transform="translate(-20 -6) scale(1.1)">${loudhailer()}</g>`, aL: [-120, -260] })),
  Mu(MK("note1"), "INS", ["notebook", "upgrade-2"], "cold", "his notebook, half hidden on the truck seat: GLITCH: EASY TO UPGRADE ✓, and under it a new line, UPGRADE 2",
    (t) => ins6("yard", cam6(1500, 800, 2.2), ["#10151F", .62]) + `<rect x="120" y="700" width="1680" height="420" rx="60" fill="#2B2E3A" ${OL(10)}/>` + TF(960, 520, 1.3, notebook(t, { ticks: 1, up2: MK("note1") + 1.0 })), { noclock: 1 }),
  Ln("c08", "TWO", ["basil", "pip"], "Basil and Pip, watching the truck", (t) => yard6(t, cam6(700, 720, 1.7), { blur: 4, truck: 0 }) + bMD("pip", t, 520, [[0, "thinking"]], { look: 6 }) + bMD("basil", t, 1360, [[0, "arms_crossed"]], { flip: false, look: 5 })),
  Ln("c09", "CU", ["pip", "map"], "Pip unrolls a map of the centre and the wrecked blocks round it",
    (t) => hall(t, cam6(600, 820, 1.7), { blur: 6 }) + `<rect width="1920" height="1080" fill="#10151F" opacity=".25"/>` + bCU("pip", t, "L", [[0, "pointing"]], { x: 520, h: 1000, y: 1330 }) + TF(1340, 560, .95 * spring(t, LA("c09") - .1, .5), mapP(t, { t0: WA("c09", "water") - .2, dots: 15 }))),
];
/* ================================================================ THE TITLE ================================================================ */
function titleCard6(t) { const t0 = MK("title"), k1 = clamp((t - t0 - .9) / .16), k2 = clamp((t - t0 - 1.2) / .16); let s = hall(t, cam6(960, 620, 1.2), { blur: 8 }) + `<rect width="1920" height="1080" fill="#070A12" opacity=".72"/>`;
  for (let i = 0; i < 7; i++) { const f = clamp((t - t0 - .08 - i * .1) / .14), x = 360 + i * 200; s += `<g transform="translate(${x} 470) scale(1 ${n2(Math.max(.04, f))})"><rect x="-84" y="-100" width="168" height="200" rx="18" fill="#12161F" stroke="#F0E6D2" stroke-width="6"/><path d="M-84 0 H84" stroke="#000" stroke-width="5"/><g data-lab="1">${T(0, 44, String(i + 1), 120, i === 6 ? "#FF6B5E" : "#F0E6D2")}</g></g>`; }
  return s + `<g data-lab="1">${slamV2("SEVEN DAYS", 720, 120, "#F0E6D2", k1)}${slamV2("TO THE SWARM", 880, 150, "#FFB52E", k2)}</g>` + advCard(t, t0 + 1.9, 960, 170, .92, { ep: 6 }) + seasonTag(t, t0 + 2.3); }
const SH_TITLE = () => [Mu(MK("title"), "CARD", ["title"], "title", "SEVEN DAYS TO THE SWARM: seven day-counters flip across the screen over the dark hall, then the TheOneApp, Adventure card (EP6, SEASON 1)", (t) => titleCard6(t))];
/* ================================================================ ACT 1 · WHERE THEY COME FROM ================================================================ */
const clockShot = (mk, scene, set, c, day, left, sick, x = {}) => Mu(MK(mk), "CARD", ["clock", mk], scene, `the clock: ${day}${left ? " · " + left + (left === "1" ? " DAY LEFT" : " DAYS LEFT") : ""}${sick ? " · " + sick + " SICK" : ""}${x.time ? " · " + x.time : ""} (TICK)`,
  (t) => setv(set, c, { blur: 8 }) + `<rect width="1920" height="1080" fill="#070A12" opacity=".7"/>` + (x.rain ? rainFX(t, 60, .45) : "") + dayCard6(t, MK(mk) + .05, day, left, sick, x));
const trioPot = (t, o = {}) => kitchen6(t, cam6(960, 620, 1), { pk: .8 }) + bWD("momo", t, 330, o.mp || [[0, "pointing"]], { y: 1040 }) + bWD("pip", t, 640, o.pp || [[0, "thinking"]], { y: 1044 }) + bWD("basil", t, 1300, o.bp || [[0, "sit"]], { y: 1040 }) + (o.nog ? "" : g3(t, 1700, 1040, 270, { flip: true, faces: [[0, "surprised"]], held: gIcon(t, 1) }));
const potFloor = 985;
const ride1Wide = (t, o = {}) => setv("potw") + bubblesFX(t, 9, 100, 1400, 3) + [220, 560, 900, 1180].map((x, i) => TF(x, 92 - i * 3, .8, wrigglerP(t, i * 1.7))).join("")
  + bWD("momo", t, 330, o.mp || [[0, "surprised"]], { y: potFloor, h: 360 }) + bWD("pip", t, 650, o.pp || [[0, "thinking"]], { y: potFloor + 4, h: 350 }) + bWD("basil", t, 980, o.bp || [[0, "arms_crossed"]], { y: potFloor, h: 360, flip: false }) + (o.nog ? "" : g3(t, 1400, potFloor, 240, { flip: true, faces: [[0, "surprised"]], held: gIcon(t, 1) }));
const SH_A1 = () => [
  clockShot("clk1", "a1", "yard", cam6(960, 620, 1.1), "DAY 1", "7", "4"),
  Ln("a101", "MED", ["fog", "glitch", "wand"], "white fog hangs over the yard behind him; the Fog Man holds out a small fog wand to GLITCH, whose screen glows; small print",
    (t) => yard6(t, cam6(700, 660, 1.3), { fog: .6, truck: 0 }) + evac(t, 7, 250, 1000, 380, { aL: [-20, -250 + 8 * Math.sin(t * 9)], aR: [20, -250 - 8 * Math.sin(t * 9)], mood: "calm" }) + pMD(t, "fog", 760, { aR: [170, -250], heldR: `<g transform="rotate(30)">${fogWand(t)}</g>` })
      + `<circle cx="1420" cy="820" r="${n2(190 + 14 * Math.sin(t * 4))}" fill="#B8FFF0" opacity=".16" filter="url(#b30)"/>` + g3(t, 1420, 1040, 420, { flip: true, faces: [[0, "surprised"], [WA("a101", "upgrade"), "happy"]] }), { small: "Insecticide is for trained operators only." }),
  Ln("a102", "MED", ["glitch", "garden", "rule-1"], "GLITCH rolls into Auntie Mei's garden beside the hall, the wand already hissing over the lime plants; his header: ALL BUGS ARE MOSQUITOES: FOG THEM ALL (a small ? from its first frame)",
    (t) => { const x = lerp(520, 800, eo(clamp((t - CB("a102")) / 2.5))); return garden6(t, cam6(760, 700, 1.3), { fog: t >= FOGT() ? .5 * clamp((t - FOGT()) / 1) : 0, noDead: 1 }) + g3(t, x, 1050, 440, { faces: [[0, "happy"]], hop: [WA("a102", "accepted") + .1], held: gIcon(t, 1) }) + TF(x + 170, 880, 1.4, `<g transform="rotate(34)">${fogWand(t, { on: 1 })}</g>`)
      + g3Sign(t, CB("a102") + .15, 960, 150, R1TXT, { k: .82 }); }, { by: 330 }),
  Ln("a103", "CU", ["pip", "caterpillar-inset"], "COUNTER-EXAMPLE: Pip, at once; an inset: a caterpillar chewing a lime leaf; BUT WAIT!",
    (t) => garden6(t, cam6(600, 700, 2.0), { blur: 6, fog: .3 }) + bCU("pip", t, "L", [[0, "surprised"], [WA("a103", "that") - .1, "pointing"]], { x: 560 }) + inset(t, WA("a103", "that"), 1380, 640, 1.05, insCaterpillar(t)) + butWait(t, LA("a103") + .05, 1380, 330) + ruleTag(t, "r1", CB("a103"), 760, 92, { k: .7 })),
  Ln("a104", "CU", ["momo", "new-idea"], "NEW IDEA: Momo, already scanning the rubble past the garden fence",
    (t) => garden6(t, cam6(1400, 660, 2.0), { blur: 6, fog: .25 }) + bCU("momo", t, "R", [[0, "thinking"], [WA("a104", "so") - .1, "pointing"]], { x: 1340, flip: true }) + ideaTag(t, WA("a104", "so"), 600, 420, "WHERE DO THE YOUNG LIVE?", .82) + ruleTag(t, "r1", CB("a104"), 760, 92, { k: .7 })),
  Ln("a105", "TWO", ["basil", "glitch", "last-plant"], "Basil steps between GLITCH and the last lime plant, fog curling round him",
    (t) => { const c = cam6(1150, 720, 1.5); return garden6(t, c, { fog: .45 }) + g3(t, 300, 1080, 420, { faces: [[0, "surprised"]], poses: [[0, "out"]], held: gIcon(t, 1) }) + TF(470, 900, 1.3, `<g transform="rotate(${n2(34 + 50 * eo(clamp((t - WA("a105", "down")) / .6)))})">${fogWand(t, { on: t < WA("a105", "down") })}</g>`) + bMD("basil", t, 900, [[0, "arms_crossed"]], { flip: true, h: 720, y: 1170 }) + TF(960, 760, 1, fogCloud(t, 1500, 260, 8, .3)); }),
  Mu(MK("patter"), "INS", ["dead-butterflies", "mei"], "a1", "a soft patter: butterflies and bees lie on the path, legs up; Auntie Mei, a bandage round her head, kneels and lifts one in her palm",
    (t) => { const u = eio(clamp((t - MK("patter") - 1.4) / 1.4)); return garden6(t, cam6(1040, 960, 2.0), { noDead: 1 }) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const y = 760 + 260 * rnd(i, 72), x = 500 + 760 * rnd(i, 71), d = clamp((t - MK("patter") - i * .12) / .25); return TF(x, lerp(y - 500, y, d * d), 1.1, i % 3 ? deadFly(i) : deadBee()); }).join("")
      + cast6(t, "mei", 1500, 1090, 900, { pose: "kneel", flip: true, mood: "worry", aR: [150, lerp(-60, -250, u)], heldR: `<g transform="translate(0 -18) scale(.8)">${deadFly(3)}</g>` }); }),
  Ln("a106", "CU", ["mei", "dead-butterfly"], "Auntie Mei, the dead butterfly in her hand", (t) => garden6(t, cam6(700, 700, 2.2), { blur: 6 }) + pCU(t, "mei", 860, { mood: "worry", aR: [110, -330], heldR: `<g transform="translate(0 -22) scale(.9)">${deadFly(3)}</g>` })),
  Ln("a107", "CU", ["glitch", "wand-on-bench"], "GLITCH lays the wand on the bench; in the corner of his screen a small icon stays lit: UPGRADE 2: INSTALLED; nobody sees",
    (t) => garden6(t, cam6(1560, 760, 2.3), { blur: 3 }) + TF(1330, 640, 1.5, `<g transform="rotate(84)">${fogWand(t)}</g>`) + g3(t, 700, 1060, 760, { poses: [[0, "droop"]], faces: [[0, "sad"]], held: gIcon(t, 1) })
      + `<g data-lab="1">${chip6(t, WA("a107", "insufficient"), 1380, 930, "UPGRADE 2: INSTALLED", 40)}</g>`),
  Ln("a108", "INS", ["caterpillar-to-pupa", "mei"], "time-lapse: under the one leaf Basil was shielding, a fat caterpillar hangs in a J shape; its skin splits and slides up; a smooth green pupa hangs in its place",
    (t) => { const u = clamp((t - LA("a108") - .6) / 4.2); return ins6("garden", cam6(1290, 560, 2.6), ["#16241A", .42]) + TF(1250, 150, 3.6, limeLeaf(-120, 0, 260, 8, "#57A85A") + `<path d="M-110 4 L130 28" stroke="#2F6A3F" stroke-width="4"/>` + TF(20, 22, 1, jHang(t, u))) + pMD(t, "mei", 430, { mood: "calm", aR: [130, -260] }) + chip6(t, LA("a108") + .3, 1560, 980, "SPEEDED UP", 40); }),
  Ln("a109", "CARD", ["butterfly-loop"], "the word card BUTTERFLY: 4 STAGES, a loop with arrows and no numbers",
    (t) => ins6("garden", cam6(760, 620, 1.3), ["#10151F", .66]) + TF(960, 600, 1, cycleLoop(t, LA("a109"), "butterfly", { marks: [WA("a109", "egg"), WA("a109", "larva"), WA("a109", "pupa"), WA("a109", "adult")] })) + `<g data-lab="1">${BIGT(300, 130, "BUTTERFLY:", 70, "#F0E6D2")}${BIGT(300, 210, "4 STAGES", 70, "#FFB52E")}</g>`),
  Ln("a110", "TWO", ["mei", "basil", "last-pupa-clock"], "Auntie Mei and Basil; a second clock appears beside the first: LAST PUPA: 7 DAYS",
    (t) => garden6(t, cam6(1290, 700, 1.9), { blur: 4 }) + bMD("basil", t, 520, [[0, "thinking"]]) + pMD(t, "mei", 1360, { mood: "calm", aL: [-120, -240] }) + wordCard6(t, WA("a110", "seven"), ["LAST PUPA: 7 DAYS"], { x: 960, y: 930, size: 58 })),
  Ln("a111", "INS", ["momo", "pot-moving-water"], "Momo's paw points at the cooking pot in the wrecked kitchen; tiny dark things jerk about in the rainwater",
    (t) => kitchen6(t, cam6(640, 900, 1.9), { pk: 1 }) + bMD("momo", t, 400, [[0, "pointing"]], { h: 740 })),
  Ln("a112", "WIDE", ["trio", "glitch", "sparkle", "pot"], "a sparkle rings the trio and GLITCH (TWINKLE)", (t) => trioPot(t) + sparkRing(t, LA("a112") - .2, 960, 860, 900, 250)),
  TRX.shot("shrink", TRS, MK("shrinkmove1"), { src: (t) => trioPot(t, { nog: t >= MK("shrinkmove1") }), dst: (t) => ride1Wide(t), at: [960, 880], word: "WHOOSH!", scene: "a1", hud: false, label: "MOVE 1 (camera move 1 of 2): THE SHRINK into the pot of rainwater (WHOOSH!)" }),
  /* ---- ride 1: inside the pot ---- */
  Ln("a113", "WIDE", ["riders", "pot-world"], "under the silver skin of the water; the pot wall rises like a steel cliff", (t) => ride1Wide(t), { t0: MK("shrinkmove1") + TRX.dur(TRS, "shrink") }),
  Ln("a114", "INS", ["eggs", "waterline", "pip"], "tiny dark eggs on the pot wall at the waterline; some are hatching; the word card STAGNANT WATER = STILL WATER",
    (t) => { const c = cam6(1380, 190, 2.5), [ex, ey] = wp6(c, 1492, 96); return setv("potw", c) + TF(ex + 40, ey + 20, 3.4, `<g transform="rotate(84)">${eggsRow(15, 4)}</g>`) + [0, 1, 2].map((i) => TF(ex - 60 - i * 90, ey + 130 + i * 110, 1.1, `<g transform="rotate(${n2(40 * Math.sin(t * 5 + i))})">${wrigglerP(t, i * 2, { fast: 1 }).replace(/<path d="M0 0[^>]*>/, "")}</g>`)).join("")
      + bMD("pip", t, 440, [[0, "pointing"]], { h: 700 }) + wordCard6(t, WA("a114", "stagnant"), ["STAGNANT WATER", "= STILL WATER"], { x: 760, y: 250, size: 62 }); }, { by: 600, bx: 900 }),
  Mu(MK("wrig"), "WIDE", ["wrigglers-hanging"], "ride1", "dozens of larvae hang head-down from the surface, a little tube touching the air (wriggle, wriggle)",
    (t) => { const c = cam6(760, 400, 1.3); return setv("potw", c) + [...Array(17)].map((_, i) => { const wx = -40 + i * 92 + 30 * rnd(i, 5), [x, y] = wp6(c, wx, 88 - 20 * Math.sin((wx + 192) / 2304 * 3.1)); return TF(x, y + 6, 1.25 + .5 * rnd(i, 6), wrigglerP(t, i * 1.3)); }).join("") + bubblesFX(t, 8, 0, 1900, 9); }),
  Ln("a115", "CU", ["momo", "wriggler"], "Momo, a wriggler jerking past behind her",
    (t) => { const c = cam6(500, 420, 1.6); return setv("potw", c, { blur: 3 }) + TF(lerp(300, 760, clamp((t - CB("a115")) / 6)), 60, 4.2, wrigglerP(t, 1, { fast: 1 })) + bCU("momo", t, "R", [[0, "thinking"], [WA("a115", "wriggler") - .1, "pointing"]], { flip: true }); }),
  Ln("a116", "INS", ["snorkel", "ring", "pip"], "a wriggler's tube breaks the surface; a ring spreads",
    (t) => { const c = cam6(620, 170, 2.3), [x, y] = wp6(c, 700, 62); return setv("potw", c) + [0, 1].map((i) => { const u = ((t * .6) + i * .5) % 1; return `<ellipse cx="${n2(x)}" cy="${n2(y - 4)}" rx="${n2(40 + 330 * u)}" ry="${n2(6 + 26 * u)}" fill="none" stroke="#fff" stroke-width="5" opacity="${n2(.8 * (1 - u))}"/>`; }).join("")
      + TF(x, y, 4.4, wrigglerP(t, 2)) + partTag(t, WA("a116", "snorkel"), 1440, 330, "BREATHING TUBE", "it breathes air", "#2E6FB8", x + 16, y + 60) + chip6(t, WA("a116", "near"), 1440, 130, "NEAR THE WATER SURFACE", 42) + bMD("pip", t, 400, [[0, "thinking"], [WA("a116", "that") - .1, "pointing"]], { h: 640, y: 1160 }); }),
  Ln("a117", "INS", ["pupae", "momo"], "three comma-shaped pupae tumble down from the surface and float back up",
    (t) => { const c = cam6(1000, 330, 1.7); return setv("potw", c) + [0, 1, 2].map((i) => { const y = 250 + 240 * (.5 - .5 * Math.cos((t - CB("a117")) * 1.5 + i * 1.3)); return TF(330 + i * 300, y, 2.3 + .3 * i, `<g transform="rotate(${n2(60 * Math.sin((t - CB("a117")) * 1.5 + i * 1.3))})">${pupaP(t, i)}</g>`); }).join("")
      + bMD("momo", t, 1480, [[0, "pointing"]], { h: 700, flip: true }) + chip6(t, WA("a117", "swim") - .1, 620, 880, "THE MOSQUITO PUPA SWIMS", 44) + chip6(t, WA("a117", "neither") - .1, 620, 970, "A PUPA DOES NOT EAT", 44); }, { bx: 1100, by: 200 }),
  Mu(MK("crack"), "INS", ["adult-emerges"], "ride1", "crack... one pupa at the surface splits along its back; an adult mosquito pulls itself out and stands on the water",
    (t) => { const u = clamp((t - MK("crack") - .5) / 2.0), c = cam6(900, 162, 2.0), [x, y] = wp6(c, 900, 70); return setv("potw", c) + TF(x, y + 70, 2.6, `<g transform="rotate(-80)">${pupaP(0, 0)}</g><path d="M-30 -30 l20 14 l-16 12 l22 14" stroke="#E8E4DA" stroke-width="5" fill="none" opacity="${n2(clamp(u * 3))}"/>`)
      + `<clipPath id="emC"><rect x="0" y="0" width="1920" height="${n2(y + 8)}"/></clipPath><g clip-path="url(#emC)">${TF(x + 60, y + 6 + 300 * (1 - eo(u)), 1.35, mosquitoP(t))}</g>` + [0, 1].map((i) => { const v = ((t * .7) + i * .5) % 1; return `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(80 + 400 * v)}" ry="${n2(8 + 30 * v)}" fill="none" stroke="#fff" stroke-width="5" opacity="${n2(.7 * (1 - v))}"/>`; }).join(""); }),
  Ln("a118", "CARD", ["mosquito-loop"], "the word card MOSQUITO: 4 STAGES, a loop with arrows and no numbers",
    (t) => ins6("potw", cam6(700, 600, 1.2), ["#0E1A1F", .7]) + TF(960, 600, 1, cycleLoop(t, LA("a118"), "mosquito", { marks: [WA("a118", "egg"), WA("a118", "larva"), WA("a118", "pupa"), WA("a118", "adult")] })) + `<g data-lab="1">${BIGT(300, 130, "MOSQUITO:", 70, "#F0E6D2")}${BIGT(300, 210, "4 STAGES", 70, "#FFB52E")}</g>`),
  Ln("a119", "INS", ["loop-repeats", "pip"], "the loop turns; the arrow from adult back to egg glows red",
    (t) => { const a = (t - CB("a119")) * 1.6 - 1.57, hx = 1260 + .78 * 250 * Math.cos(a), hy = 560 + .78 * 250 * Math.sin(a); return ins6("potw", cam6(1300, 500, 1.5), ["#1A1420", .66]) + TF(1260, 560, .78, cycleLoop(t, -9, "mosquito", { red: WA("a119", "again") })) + `<circle cx="${n2(hx)}" cy="${n2(hy)}" r="20" fill="#FFE27A" stroke="${INK4}" stroke-width="6"/>`
      + bMD("pip", t, 400, [[0, "pointing"]], { h: 700 }) + chip6(t, WA("a119", "repeated"), 1260, 1010, "THE STAGES ARE REPEATED", 46); }, { bx: 560, by: 200 }),
  Mu(MK("vrrm"), "WIDE", ["adult-takes-off", "riders-flung"], "ride1", "VRRRRMMM! the adult towers over them like a helicopter, then takes off; the wind from its wings flings the trio across the water",
    (t) => { const u = clamp((t - MK("vrrm")) / 2.6), fl = eio(clamp((u - .35) / .55)), dx = 330 * fl, ro = 26 * Math.sin(fl * 3.1); return setv("potw", cam6(900, 560, 1.06)) + TF(760 + 500 * fl, 150 - 520 * fl * fl, 3.3, mosquitoP(t, { buzz: 1 })) + [0, 1, 2].map((i) => { const v = ((t * 1.6) + i / 3) % 1; return `<ellipse cx="760" cy="120" rx="${n2(160 + 800 * v)}" ry="${n2(14 + 50 * v)}" fill="none" stroke="#fff" stroke-width="6" opacity="${n2(.8 * (1 - v))}"/>`; }).join("")
      + `<g transform="translate(${n2(dx)} ${n2(-90 * Math.sin(fl * 3.1))}) rotate(${n2(ro)} 700 800)">` + bWD("momo", t, 380, [[0, "surprised"]], { y: potFloor, h: 330 }) + bWD("pip", t, 680, [[0, "surprised"]], { y: potFloor, h: 320 }) + bWD("basil", t, 980, [[0, "surprised"]], { y: potFloor, h: 330, flip: false }) + `</g>` + g3(t, 1420 + dx * .9, potFloor, 220, { flip: true, faces: [[0, "surprised"]], held: gIcon(t, 1) })
      + SFX(t, MK("vrrm") + .7, 1400, 330, "VRRRRMMM!", { size: 96, d: 1.6, col: "#F0E6D2" }); }),
  TRX.shot("pop", TRS, MK("popmove1"), { src: (t) => ride1Wide(t, { nog: 1, mp: [[0, "surprised"]], pp: [[0, "surprised"]], bp: [[0, "surprised"]] }), dst: (t) => trioPot(t, { nog: 1, mp: [[0, "surprised"]], pp: [[0, "surprised"]], bp: [[0, "surprised"]] }), from: [960, 880], scene: "a1b", hud: false, label: "POP! back (not a camera move): they are back, full size, in the rubble" }),
  Ln("a120", "TWO", ["pip", "momo", "door-board"], "Pip and Momo by the pot; Pip chalks the plan on a broken door: NO STILL WATER = NO YOUNG",
    (t) => kitchen6(t, cam6(500, 760, 1.6), { blur: 4, nopot: 1 }) + bMD("momo", t, 330, [[0, "thinking"]], { h: 600, y: 1130 }) + bMD("pip", t, 790, [[0, "pointing"]], { h: 620, y: 1140, flip: false }) + TF(1440, 520, .78, doorBoard(t, [WA("a120", "water") - .2, WA("a120", "swarm") - .6], ["NO STILL WATER", "= NO YOUNG"], { size: 84, gap: 130, alt: 1 })), { t0: MK("popmove1") + TRX.dur(TRS, "pop"), by: 250, bx: 560 }),
  Ln("a121", "INS", ["mei", "tipped-pot"], "Auntie Mei tips the pot onto dry rubble; the wrigglers flip in the dust and go still; small print",
    (t) => { const u = eio(clamp((t - LA("a121") - .2) / 1.0)), dec = Math.exp(-Math.max(0, t - LA("a121") - 1.2) * .9); return kitchen6(t, cam6(1160, 900, 1.6), { nopot: 1 }) + `<ellipse cx="1330" cy="990" rx="${n2(300 * u)}" ry="${n2(50 * u)}" fill="#4A3B2C" opacity=".8"/>`
      + [...Array(9)].map((_, i) => u < .5 ? "" : `<path d="M-14 0 Q0 ${n2(16 * dec * Math.sin(t * 22 + i * 2))} 14 0" stroke="#1A2226" stroke-width="6" fill="none" stroke-linecap="round" transform="translate(${n2(1130 + 400 * rnd(i, 81))} ${n2(960 + 60 * rnd(i, 82))}) rotate(${n2(180 * rnd(i, 83) + 60 * dec * Math.sin(t * 15 + i))})"/>`).join("")
      + TF(1040, 990, 1.25, `<g transform="rotate(${n2(96 * u)} 190 0)">${cookPot(t, { tipped: u > .6, n: 6 })}</g>`) + cast6(t, "mei", 500, 1200, 960, { pose: "kneel", mood: "stern", aR: [190, -210 + 60 * u], aL: [150, -150 + 60 * u] }); }, { small: "Ask before touching flood debris or drains." }),
];
