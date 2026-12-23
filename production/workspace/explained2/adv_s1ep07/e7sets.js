// e7sets.js: TheOneApp, ADVENTURE S1 EP7 "Whiteout on Kinabalu" (the 2D build): THE SETS, all code art. Each set is drawn in WORLD
// coordinates (-192..2112 x -108..1188) and baked once to bg7/<name>.jpg by bake7.js; the page draws the baked picture through a camera
// (setv). ?nobake7 draws them live.
const E7SET = {}, E7LIVE = location.search.includes("nobake7");
const LG6 = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
const FULL = (fill) => `<rect x="-192" y="-108" width="2304" height="1296" fill="${fill}"/>`;
const cloudBand = (y, c, op, seed = 1, n = 9) => { let s = ""; for (let i = 0; i < n; i++) s += `<ellipse cx="${n2(-192 + 2304 * (i + rnd(i, seed)) / n)}" cy="${n2(y + 60 * (rnd(i, seed + 1) - .5))}" rx="${n2(240 + 200 * rnd(i, seed + 2))}" ry="${n2(50 + 50 * rnd(i, seed + 3))}" fill="${c}" opacity="${op}"/>`; return s; };

// helpers for the mountain
const skyG = (id, stops) => `<defs>${LG6(id, stops)}</defs><rect x="-192" y="-108" width="2304" height="1296" fill="url(#${id})"/>`;
const stars = (n, y1, seed = 3) => [...Array(n)].map((_, i) => `<circle cx="${n2(-192 + 2304 * rnd(i, seed))}" cy="${n2(-108 + (y1 + 108) * rnd(i, seed + 1))}" r="${n2(1.2 + 2.6 * rnd(i, seed + 2) ** 3)}" fill="#FFF8E0" opacity="${n2(.4 + .6 * rnd(i, seed + 3))}"/>`).join("");
const cracks = (x0, x1, y0, y1, n, seed) => [...Array(n)].map((_, i) => { const x = lerp(x0, x1, rnd(i, seed)), y = lerp(y0, y1, rnd(i, seed + 1)); return `<path d="M${n2(x)} ${n2(y)} l${n2(40 + 90 * rnd(i, seed + 2))} ${n2(14 * (rnd(i, seed + 3) - .5))} l${n2(30 + 60 * rnd(i, seed + 4))} ${n2(30 * rnd(i, seed + 5))}" stroke="#4E535C" stroke-width="${n2(2 + 3 * rnd(i, seed + 6))}" fill="none" opacity=".5"/>`; }).join("") + [...Array(n * 6)].map((_, i) => `<circle cx="${n2(lerp(x0, x1, rnd(i, seed + 7)))}" cy="${n2(lerp(y0, y1, rnd(i, seed + 8)))}" r="${n2(2 + 4 * rnd(i, seed + 9))}" fill="${i % 2 ? "#E9ECEF" : "#565B64"}" opacity=".45"/>`).join("");
const bolt7 = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="12" rx="34" ry="10" fill="#3A3F45" opacity=".4"/><rect x="-10" y="-30" width="20" height="44" rx="5" fill="#6E757D" ${OL(5)}/><circle cy="-36" r="18" fill="none" stroke="${INK4}" stroke-width="14"/><circle cy="-36" r="18" fill="none" stroke="#8C949C" stroke-width="7"/></g>`;
const whiteRope = (pts, w = 12) => { const d = "M" + pts.map((p) => p.join(" ")).join(" L"); return `<path d="${d}" stroke="${INK4}" stroke-width="${w + 7}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#F7F8F4" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#C3C8CC" stroke-width="3" fill="none" stroke-dasharray="16 14"/>`; };
const summitPeak = (x, y, k, c = "#4B505B") => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-420 0 L-250 -170 L-170 -190 L-60 -460 L0 -500 L46 -430 L90 -440 L170 -250 L300 -190 L440 0 Z" fill="${c}" ${OL(6)}/><path d="M-60 -460 L-30 -250 L-90 -60 M46 -430 L70 -260 L40 -100 M170 -250 L200 -80" stroke="#2F333C" stroke-width="7" fill="none" opacity=".5"/></g>`;
const bush = (x, y, k, c = "#1E3A2C") => `<g transform="translate(${x} ${y}) scale(${k})">` + [...Array(14)].map((_, i) => `<ellipse cx="${n2(-150 + 300 * rnd(i, 71))}" cy="${n2(-20 - 110 * rnd(i, 72))}" rx="${n2(50 + 30 * rnd(i, 73))}" ry="${n2(34 + 20 * rnd(i, 74))}" fill="${i % 3 ? c : "#2C5240"}" ${OL(4)}/>`).join("") + `</g>`;
// the dragon coiled round a pearl on a peak (the faded mural)
const dragonMural = () => `<rect x="-400" y="-280" width="800" height="560" rx="14" fill="#C9B48A" ${OL(10)}/><rect x="-380" y="-260" width="760" height="520" fill="#9DB7B4"/><path d="M-380 260 L-220 60 L-120 90 L0 -40 L120 80 L230 40 L380 260 Z" fill="#8C8578" ${OL(5)}/>`
  + `<circle cx="0" cy="-96" r="62" fill="#F6F1E2" ${OL(5)}/><circle cx="-18" cy="-116" r="18" fill="#fff"/>`
  + `<path d="M-250 110 C-320 -20 -200 -90 -96 -40 C0 6 110 -20 104 -96 C100 -170 -40 -200 -110 -140 C-170 -88 -100 -10 40 -18 C180 -26 250 -130 190 -196" stroke="${INK4}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M-250 110 C-320 -20 -200 -90 -96 -40 C0 6 110 -20 104 -96 C100 -170 -40 -200 -110 -140 C-170 -88 -100 -10 40 -18 C180 -26 250 -130 190 -196" stroke="#5E8C5A" stroke-width="42" fill="none" stroke-linecap="round"/><path d="M-250 110 C-320 -20 -200 -90 -96 -40 C0 6 110 -20 104 -96 C100 -170 -40 -200 -110 -140 C-170 -88 -100 -10 40 -18 C180 -26 250 -130 190 -196" stroke="#A9C48A" stroke-width="14" stroke-dasharray="4 22" fill="none" stroke-linecap="round"/>`
  + `<g transform="translate(196 -202) rotate(-30)"><path d="M-30 -34 Q30 -48 64 -14 L92 -6 L66 8 L86 24 Q30 46 -26 30 Z" fill="#5E8C5A" ${OL(5)}/><path d="M-10 -32 L-34 -70 L12 -40 M16 -38 L4 -82 L42 -32" stroke="${INK4}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="24" cy="-10" r="8" fill="#B8433F"/><circle cx="25" cy="-10" r="3" fill="${INK4}"/></g>`
  + `<rect x="-380" y="-260" width="760" height="520" fill="#C9B48A" opacity=".28"/>` + [...Array(26)].map((_, i) => `<ellipse cx="${n2(-370 + 740 * rnd(i, 81))}" cy="${n2(-250 + 500 * rnd(i, 82))}" rx="${n2(6 + 18 * rnd(i, 83))}" ry="${n2(4 + 10 * rnd(i, 84))}" fill="#D9CCAE" opacity=".55"/>`).join("");
/* ---- 1. Laban Rata rest house at night ---- */
E7SET.rest = () => { let s = skyG("rsk", [[0, "#0A1230"], [.6, "#1E2A52"], [1, "#2E3A5E"]]) + stars(140, 420) + summitPeak(1500, 560, 1.15, "#141B33") + summitPeak(300, 600, .8, "#18203A");
  s += `<rect x="-192" y="800" width="2304" height="390" fill="#3B3F4A"/>` + cracks(-192, 2112, 830, 1180, 18, 11);
  s += `<path d="M-60 300 L560 140 L1210 300 Z" fill="#3A2A2A" ${OL(8)}/><rect x="0" y="300" width="1150" height="540" fill="#7A5A40" ${OL(8)}/>` + [...Array(10)].map((_, i) => `<path d="M0 ${350 + i * 52} H1150" stroke="#5C422E" stroke-width="5"/>`).join("");
  s += `<rect x="760" y="440" width="220" height="400" fill="#4A3224" ${OL(8)}/><rect x="780" y="462" width="180" height="180" rx="10" fill="#FFD98A" ${OL(5)}/><path d="M870 462 V642 M780 552 H960" stroke="#4A3224" stroke-width="9"/><circle cx="945" cy="680" r="12" fill="#C9A24A" ${OL(4)}/>`;
  s += [[60, 420], [1010, 420]].map(([x, y]) => `<rect x="${x}" y="${y}" width="110" height="150" fill="#FFD98A" ${OL(7)}/><path d="M${x + 55} ${y} v150 M${x} ${y + 75} h110" stroke="#4A3224" stroke-width="8"/><ellipse cx="${x + 55}" cy="${y + 250}" rx="150" ry="60" fill="#FFD98A" opacity=".12"/>`).join("");
  s += TF(430, 540, .62, dragonMural()) + `<g data-lab="1"><rect x="756" y="352" width="228" height="60" rx="10" fill="#EFE6CC" ${OL(5)}/>${T(870, 394, "LABAN RATA", 34, "#3A2C22", { ls: 2 })}</g>`;
  s += `<ellipse cx="870" cy="860" rx="330" ry="50" fill="#FFD98A" opacity=".18" filter="url(#b10)"/>` + bush(1430, 900, 1.25) + bush(1760, 870, 1.5) + bush(2050, 940, 1.2);
  return s; };
/* ---- 2. far below: the lights of Laban Rata from the granite, the climb, the stars ---- */
const lights7 = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="120" ry="44" fill="#FFD98A" opacity=".25" filter="url(#b10)"/>` + [[-40, 6], [-14, -8], [10, 8], [30, -2], [48, 12], [-58, 18], [2, 22]].map(([a, b]) => `<rect x="${a}" y="${b}" width="11" height="9" rx="2" fill="#FFE9A8"/>`).join("") + `</g>`;
E7SET.climbn = () => { let s = skyG("csk", [[0, "#070D26"], [.7, "#1B2850"], [1, "#2A3860"]]) + stars(240, 620, 9);
  s += `<path d="M-192 1188 V900 L140 820 L420 700 L700 650 L980 520 L1180 470 L1320 320 L1420 300 L1520 420 L1760 500 L2112 560 V1188 Z" fill="#4A505C" ${OL(7)}/>` + cracks(200, 2000, 700, 1150, 22, 31);
  s += whiteRope([[60, 1120], [520, 860], [900, 720], [1180, 560], [1340, 420]], 9) + [[60, 1120], [520, 860], [900, 720], [1180, 560]].map(([x, y]) => bolt7(x, y)).join("");
  return s; };
E7SET.below = () => { let s = skyG("bsk", [[0, "#070D26"], [.55, "#1B2850"], [1, "#2F3D66"]]) + stars(220, 500, 19);
  s += `<path d="M-192 700 Q300 560 640 640 Q900 720 1180 600 Q1500 520 2112 660 V1188 H-192 Z" fill="#151E38"/><path d="M-192 860 Q500 700 1000 820 Q1500 920 2112 800 V1188 H-192 Z" fill="#101830"/>` + lights7(1240, 800, 1.3);
  s += `<path d="M-192 1188 V760 L120 800 L380 900 L560 1040 L760 1188 Z" fill="#454B56" ${OL(8)}/>` + cracks(-190, 500, 850, 1180, 8, 41);
  return s; };
/* ---- 3. the granite summit plateau in cloud ---- */
const plateau = (s0) => { let s = s0 + `<path d="M-192 640 Q200 590 560 630 Q900 580 1300 620 Q1700 570 2112 610 V1188 H-192 Z" fill="#8D939C" ${OL(7)}/><path d="M-192 780 Q600 720 1200 780 Q1700 830 2112 760 V1188 H-192 Z" fill="#9AA0A8"/>` + cracks(-190, 2100, 660, 1180, 40, 51);
  return s; };
E7SET.summit = () => { let s = plateau(skyG("ssk", [[0, "#565E6E"], [.5, "#9AA3B0"], [1, "#C9CFD6"]]) + summitPeak(1460, 650, .9, "#6C7380")) + cloudBand(560, "#DDE1E6", .5, 5) + cloudBand(300, "#C9CFD6", .5, 9);
  s += `<path d="M1210 830 l60 30 l-14 40 l70 46 l-6 60" stroke="#20242C" stroke-width="22" fill="none" stroke-linejoin="round"/>`;
  s += TF(330, 760, 1, bolt7(0, 0)) + TF(1780, 800, 1, bolt7(0, 0)) + [[120, 1000, 1.2], [1650, 1060, 1.5], [1900, 700, .7]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-120 0 Q-130 -90 -40 -110 Q60 -130 120 -60 Q150 -10 110 10 Z" fill="#7A808A" ${OL(6)}/></g>`).join("");
  return s; };
E7SET.boulder = () => { let s = plateau(skyG("blk", [[0, "#3E4656"], [1, "#8C95A4"]])) + cloudBand(420, "#B9C0CA", .55, 15) + cloudBand(620, "#C9CFD6", .5, 25);
  s += `<path d="M280 940 Q240 640 520 520 Q820 390 1120 470 Q1400 520 1500 700 Q1640 820 1580 940 Z" fill="#6C727C" ${OL(9)}/><path d="M520 540 Q700 600 760 760 M1120 480 Q1080 620 1180 720" stroke="#4A505A" stroke-width="9" fill="none"/>` + cracks(380, 1460, 560, 900, 9, 77);
  return s; };
/* ---- 4. the edge: the slab simply ends in cloud ---- */
E7SET.edge = () => { let s = skyG("esk7", [[0, "#4A5262"], [.55, "#AEB6C2"], [1, "#D9DEE4"]]) + cloudBand(820, "#EEF1F4", .8, 3) + cloudBand(980, "#FFFFFF", .7, 8) + cloudBand(660, "#C9CFD6", .6, 12);
  s += `<path d="M-192 700 Q300 660 700 700 Q960 690 1060 760 L1090 830 L1040 900 L1110 1000 L1060 1188 H-192 Z" fill="#8D939C" ${OL(9)}/><path d="M1060 760 L990 800 L1010 900 L960 1000 L1010 1188 H1060 L1110 1000 L1040 900 L1090 830 Z" fill="#565C66"/>` + cracks(-190, 960, 730, 1180, 20, 91);
  return s; };
/* ---- 5. the cliff face with the ledge 3 m below the lip ---- */
E7SET.ledge = () => { let s = skyG("lsk", [[0, "#3E4656"], [1, "#9AA3B0"]]) + cloudBand(900, "#E4E8EC", .8, 33) + cloudBand(1080, "#fff", .8, 34);
  s += `<path d="M-192 250 Q500 210 1000 250 Q1500 290 2112 230 V1188 H-192 Z" fill="#6E747E" ${OL(9)}/><path d="M-192 250 Q500 210 1000 250 Q1500 290 2112 230 V300 Q1500 360 1000 320 Q500 280 -192 320 Z" fill="#9AA0A8" ${OL(6)}/>`;
  for (let i = 0; i < 16; i++) s += `<path d="M${n2(-120 + i * 140 + 40 * rnd(i, 7))} ${n2(330 + 60 * rnd(i, 8))} q${n2(40 * (rnd(i, 9) - .5))} 200 ${n2(30 * (rnd(i, 10) - .5))} ${n2(420 + 300 * rnd(i, 11))}" stroke="#4A505A" stroke-width="${n2(4 + 6 * rnd(i, 12))}" fill="none" opacity=".55"/>`;
  s += `<path d="M330 860 Q700 830 1100 852 Q1480 876 1660 850 L1620 940 Q1200 990 760 960 Q450 950 330 860 Z" fill="#9AA0A8" ${OL(9)}/><path d="M340 866 Q700 838 1100 858 Q1460 880 1650 856" stroke="#C9CED4" stroke-width="10" fill="none"/>`;
  return s; };
/* ---- 6. the crack's lip and a slab close up (the mug, the needle, the flat rock) ---- */
E7SET.rock = () => { let s = `<defs>${LG6("rk7", [[0, "#7C828C"], [1, "#A4AAB2"]])}</defs>` + FULL("url(#rk7)") + cracks(-192, 2112, -100, 1180, 46, 121);
  s += `<path d="M-192 120 Q400 80 900 140 T2112 100" stroke="#5E646E" stroke-width="12" fill="none" opacity=".6"/>`;
  return s; };
/* ---- 7. the park gate stall ---- */
const gateScene = (open) => { let s = open ? skyG("gsk", [[0, "#F2A65A"], [.6, "#FFD49A"], [1, "#FFE9C2"]]) : skyG("gsk2", [[0, "#8FA8C4"], [.6, "#D9D2C4"], [1, "#EFE6CC"]]);
  s += summitPeak(1500, 620, 1.3, open ? "#8C6A74" : "#66758A") + cloudBand(520, open ? "#FFE4C0" : "#E9EEF2", .7, 41);
  for (let i = 0; i < 18; i++) { const x = -150 + i * 135; s += `<path d="M${x} 660 l70 -${n2(150 + 100 * rnd(i, 5))} l70 ${n2(150 + 100 * rnd(i, 5))} Z" fill="${open ? "#5E6A3E" : "#3F5A4A"}" ${OL(4)}/>`; }
  s += `<rect x="-192" y="650" width="2304" height="540" fill="${open ? "#B9946A" : "#9A8C78"}"/><path d="M-192 650 H2112" stroke="#6B5642" stroke-width="7"/>`;
  s += `<g transform="translate(150 700)"><rect x="-20" y="-360" width="34" height="380" fill="#6B4A2A" ${OL(6)}/><rect x="-130" y="-430" width="360" height="96" rx="12" fill="#3F5A3A" ${OL(7)}/><g data-lab="1">${T(50, -368, "PARK GATE", 46, "#F0E6D2", { ls: 3 })}</g></g>`;
  // the stall
  s += `<rect x="640" y="330" width="760" height="520" fill="#6B4A2A" ${OL(9)}/><rect x="680" y="420" width="680" height="300" fill="#2E2118" ${OL(6)}/><path d="M590 340 L660 220 H1380 L1450 340 Z" fill="#8F4A3A" ${OL(8)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${590 + i * 143} 340 q71 60 143 0" fill="${i % 2 ? "#EFE6CC" : "#B5452E"}" ${OL(5)}/>`).join("");
  s += `<g data-lab="1"><rect x="760" y="236" width="520" height="86" rx="10" fill="#12161F" ${OL(6)}/>${T(1020, 296, "GADGET SELLER", 56, "#FFB52E", { ls: 4 })}</g>`;
  if (!open) { s += `<rect x="680" y="420" width="680" height="300" fill="#8C949C" ${OL(6)}/>` + [...Array(9)].map((_, i) => `<path d="M680 ${450 + i * 32} H1360" stroke="#5A636B" stroke-width="6"/>`).join("") + `<rect x="990" y="690" width="60" height="24" rx="6" fill="#3A3F45" ${OL(4)}/>`; }
  s += `<rect x="610" y="716" width="820" height="62" rx="8" fill="#A8824F" ${OL(8)}/><rect x="650" y="778" width="740" height="150" fill="#7A5A36" ${OL(7)}/>`;
  return s; };
E7SET.gateeve = () => gateScene(true);
E7SET.gateam = () => gateScene(false);
/* ---- 8. Sayat-Sayat at dawn, a sea of clouds ---- */
E7SET.dawn = () => { let s = skyG("dsk", [[0, "#3A4A7A"], [.45, "#E58A6A"], [.62, "#FFD29A"], [1, "#FFF0D0"]]);
  s += `<circle cx="1420" cy="560" r="150" fill="#FFF3C0" opacity=".5" filter="url(#b30)"/><circle cx="1420" cy="560" r="78" fill="#FFF6D8"/>`;
  s += `<path d="M-192 640 H2112 V860 H-192 Z" fill="#F7D9C4" opacity=".7"/>` + cloudBand(620, "#FFE9DA", .95, 51, 14) + cloudBand(700, "#FFF6EE", .95, 52, 14) + cloudBand(780, "#F2D4C8", .9, 53, 14);
  s += `<path d="M-192 1188 V780 Q300 720 700 800 Q1200 860 2112 780 V1188 Z" fill="#8D8A92" ${OL(7)}/>` + cracks(-190, 2100, 830, 1170, 22, 131);
  s += `<rect x="150" y="520" width="480" height="290" fill="#8A6A4A" ${OL(8)}/><path d="M110 530 L390 390 L670 530 Z" fill="#5A3A34" ${OL(8)}/><rect x="330" y="640" width="120" height="170" fill="#4A3224" ${OL(6)}/><rect x="190" y="600" width="100" height="90" fill="#FFD98A" ${OL(5)}/><g data-lab="1"><rect x="210" y="480" width="360" height="62" rx="8" fill="#EFE6CC" ${OL(5)}/>${T(390, 523, "SAYAT-SAYAT", 40, "#3A2C22", { ls: 3 })}</g>`;
  return s; };
/* ---- 9. the mossy cloud forest (Mesilau) ---- */
E7SET.forest = () => { let s = skyG("fsk", [[0, "#6E8A84"], [1, "#B9CABA"]]);
  for (let i = 0; i < 16; i++) { const x = -160 + i * 150 + 60 * rnd(i, 3), w = 26 + 30 * rnd(i, 4); s += `<path d="M${n2(x)} 800 q${n2(60 * (rnd(i, 5) - .5))} -300 ${n2(90 * (rnd(i, 6) - .5))} -940" stroke="#5E7A68" stroke-width="${n2(w)}" fill="none" opacity=".55"/>`; }
  for (const [x, k] of [[60, 1.2], [620, .8], [1300, .9], [1900, 1.3]]) s += `<g transform="translate(${x} 780) scale(${k})"><path d="M-50 40 Q-20 -240 -90 -520 Q-60 -720 -130 -900 L60 -900 Q10 -640 40 -460 Q80 -220 70 40 Z" fill="#4A4436" ${OL(7)}/>` + [...Array(16)].map((_, i) => `<ellipse cx="${n2(-80 + 140 * rnd(i, x + 1))}" cy="${n2(-60 - 760 * rnd(i, x + 2))}" rx="${n2(26 + 30 * rnd(i, x + 3))}" ry="${n2(16 + 18 * rnd(i, x + 4))}" fill="${i % 2 ? "#5E7A3A" : "#7A9444"}" ${OL(3)}/>`).join("") + `</g>`;
  s += `<path d="M-192 760 Q500 700 1000 760 Q1500 820 2112 730 V1188 H-192 Z" fill="#4E6A38" ${OL(6)}/><path d="M760 760 Q900 900 520 1188 H1500 Q1180 900 1080 772 Z" fill="#8A7458" ${OL(5)}/>`;
  for (let i = 0; i < 40; i++) { const x = -180 + 2300 * rnd(i, 11), y = 780 + 390 * rnd(i, 12); if (x > 640 && x < 1340 && y > 850) continue; s += `<path d="M${n2(x)} ${n2(y)} q-20 -50 -50 -60 M${n2(x)} ${n2(y)} q4 -60 0 -80 M${n2(x)} ${n2(y)} q22 -46 52 -54" stroke="${i % 2 ? "#2F5A34" : "#6A8E3E"}" stroke-width="10" fill="none" stroke-linecap="round"/>`; }
  return s; };
/* ---- 10. inside the crack: two walls of wet granite ---- */
E7SET.crackin = () => { let s = FULL("#10141B"); s += `<path d="M-192 -108 H520 Q430 200 560 420 Q470 640 540 840 L420 1188 H-192 Z" fill="#6E747E" ${OL(10)}/><path d="M2112 -108 H1400 Q1500 240 1360 460 Q1470 700 1380 860 L1500 1188 H2112 Z" fill="#5E646E" ${OL(10)}/>`;
  s += cracks(-190, 420, -90, 1170, 22, 141) + cracks(1500, 2090, -90, 1170, 22, 151);
  for (let i = 0; i < 26; i++) { const l = i % 2, x = l ? 300 + 220 * rnd(i, 3) : 1400 + 220 * rnd(i, 3), y = -60 + 1100 * rnd(i, 4); s += `<path d="M${n2(x)} ${n2(y)} v${n2(60 + 150 * rnd(i, 5))}" stroke="#CFE2EE" stroke-width="${n2(3 + 4 * rnd(i, 6))}" stroke-linecap="round" opacity=".45"/>`; }
  s += `<path d="M420 1188 L540 920 Q960 870 1380 920 L1500 1188 Z" fill="#4A505A" ${OL(8)}/>` + cracks(560, 1340, 940, 1160, 8, 161);
  return s; };
/* ---- 11. inside the mug: the rainwater, the mug's walls, the cloud above ---- */
E7SET.mug = () => { let s = skyG("msk", [[0, "#3A4456"], [1, "#8C97A8"]]) + cloudBand(120, "#B9C0CA", .55, 61) + cloudBand(300, "#7C8696", .5, 62);
  s += `<path d="M-192 360 Q960 250 2112 360 V1188 H-192 Z" fill="#E0934A" ${OL(12)}/><path d="M-192 420 Q960 320 2112 420 V520 Q960 440 -192 520 Z" fill="#F0B070"/>`;
  s += `<path d="M-192 560 Q960 470 2112 560 V1188 H-192 Z" fill="#4E7E92" ${OL(8)}/><path d="M-192 700 Q960 620 2112 700 V1188 H-192 Z" fill="#3E6A80"/>`;
  return s; };
/* ---- 12. the old wind-bent tree at the granite's edge ---- */
E7SET.tree = () => { let s = plateau(skyG("tsk", [[0, "#2E3648"], [1, "#7C8696"]])) + cloudBand(560, "#AEB6C2", .55, 71);
  s += `<g transform="translate(1340 830)"><path d="M-70 40 Q-30 -90 -20 -200 Q30 -330 220 -380 Q400 -420 560 -370 L548 -340 Q390 -370 250 -330 Q100 -280 70 -170 Q60 -70 120 40 Z" fill="#4A3B2C" ${OL(9)}/><path d="M40 -290 Q160 -460 420 -500 M220 -370 Q330 -300 500 -290" stroke="#4A3B2C" stroke-width="28" fill="none" stroke-linecap="round"/>` + [[420, -500, 1], [500, -296, .9], [560, -380, 1.2], [300, -470, .8]].map(([x, y, k]) => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="0" rx="120" ry="34" fill="#3F5A3A" ${OL(6)}/><ellipse cx="60" cy="-18" rx="80" ry="24" fill="#52704A" ${OL(5)}/></g>`).join("")
    + [...Array(12)].map((_, i) => `<ellipse cx="${n2(-160 + 360 * rnd(i, 3))}" cy="${n2(30 + 40 * rnd(i, 4))}" rx="${n2(50 + 40 * rnd(i, 5))}" ry="${n2(20 + 10 * rnd(i, 6))}" fill="${i % 2 ? "#556B30" : "#6E8A3A"}" ${OL(4)}/>`).join("") + `</g>`;
  return s; };
/* ---- 13. the van in the car park ---- */
E7SET.van = () => { let s = skyG("vsk", [[0, "#1A2038"], [1, "#4A5270"]]) + summitPeak(400, 640, 1.1, "#232B44") + `<rect x="-192" y="630" width="2304" height="560" fill="#33363E"/><path d="M-192 630 H2112" stroke="#1F2228" stroke-width="8"/>`;
  s += `<g transform="translate(1000 880)"><path d="M-560 -40 V-520 Q-560 -560 -520 -560 H260 Q340 -560 390 -480 L520 -300 Q580 -280 580 -220 V-40 Z" fill="#59636B" ${OL(10)}/><path d="M250 -500 H320 Q350 -500 370 -470 L470 -320 H250 Z" fill="#1F2B33" ${OL(7)}/><rect x="-440" y="-500" width="560" height="450" fill="#15181F" ${OL(8)}/><circle cx="-340" cy="-20" r="84" fill="#22252B" ${OL(9)}/><circle cx="-340" cy="-20" r="32" fill="#8C96A2"/><circle cx="380" cy="-20" r="84" fill="#22252B" ${OL(9)}/><circle cx="380" cy="-20" r="32" fill="#8C96A2"/></g>`;
  return s; };
/* ---- 14. a dim table for the villain's notebook ---- */
E7SET.desk = () => { let s = FULL("#14100E"); s += `<rect x="-192" y="200" width="2304" height="990" fill="#4A3A2A"/>` + [...Array(12)].map((_, i) => `<path d="M-192 ${230 + i * 82} H2112" stroke="#3A2C20" stroke-width="7"/>`).join("") + `<ellipse cx="960" cy="560" rx="900" ry="520" fill="#FFD98A" opacity=".10" filter="url(#b30)"/>`; return s; };
if (!E7LIVE) for (const k of Object.keys(E7SET)) SPR["e7_" + k] = { file: "bg7/" + k + ".jpg", w: 2304, h: 1296 };
const setPic = (name) => E7LIVE ? E7SET[name]() : `<use href="#s_e7_${name}" x="-192" y="-108"/>`;
// a camera on a set: world point (cx, cy) at the frame's centre, zoom z, kept inside the picture. -> [z, cx, cy]
const cam6 = (cx = 960, cy = 540, z = 1) => { const hw = 960 / z, hh = 540 / z; return [z, clamp(cx, -192 + hw, 2112 - hw), clamp(cy, -108 + hh, 1188 - hh)]; };
const wp6 = (c, x, y) => [960 + (x - c[1]) * c[0], 540 + (y - c[2]) * c[0]];
const W6 = (c, inner) => `<g transform="translate(960 540) scale(${n2(c[0] * 1000) / 1000}) translate(${n2(-c[1])} ${n2(-c[2])})">${inner}</g>`;
// the set through a camera; o.blur (2, 3, 4, 6, 8), o.live(c) world things on the set (blurred with it), o.dim, o.tint [colour, opacity]
function setv(name, c = [1, 960, 540], o = {}) { return `<g data-layer="bg"${o.blur ? ` filter="url(#stB${o.blur})"` : ""}>${W6(c, setPic(name) + (o.live ? o.live(c) : ""))}</g>` + (o.dim ? `<rect width="1920" height="1080" fill="#0B1024" opacity="${o.dim}"/>` : "") + (o.tint ? `<rect width="1920" height="1080" fill="${o.tint[0]}" opacity="${o.tint[1]}"/>` : ""); }
