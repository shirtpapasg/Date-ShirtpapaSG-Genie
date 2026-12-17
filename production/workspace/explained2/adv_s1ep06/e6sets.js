// e6sets.js: TheOneApp, ADVENTURE S1 EP6 "Seven Days to the Swarm" (the 2D build, 17 Dec 2026): THE SETS, all code art (no 3D sets in
// this build). Each set is drawn in WORLD coordinates (-192..2112 x -108..1188, the visible frame 0..1920 x 0..1080) and baked once to
// bg6/<name>.jpg (2304 x 1296) by bake6.js; the page draws the baked picture through a camera (setv). ?nobake6 draws them live.
// The place: a Tampines estate beside a canal after the floods (fiction; no real block is named).
const E6SET = {}, E6LIVE = location.search.includes("nobake6");
const LG6 = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ""}/>`).join("")}</linearGradient>`;
const FULL = (fill) => `<rect x="-192" y="-108" width="2304" height="1296" fill="${fill}"/>`;
// an HDB slab block: x, y (top), w, h, floors; the ground floor gutted with a mud line at door height (o.mud)
function hdb(x, y, w, h, fl, o = {}) { const c = o.col || "#B9B2A6", fh = h / fl; let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${OL(6)}/>`;
  for (let f = 0; f < fl; f++) { const yy = y + f * fh; s += `<rect x="${x}" y="${n2(yy + fh * .62)}" width="${w}" height="${n2(fh * .12)}" fill="#000" opacity=".12"/>`;
    for (let i = 0; i < Math.floor(w / (o.ww || 70)); i++) { const xx = x + 16 + i * (o.ww || 70), lit = rnd(i + f * 13, o.seed || 1) > (o.lit === undefined ? .93 : o.lit), gut = o.mud && f === fl - 1; s += `<rect x="${xx}" y="${n2(yy + fh * .18)}" width="${(o.ww || 70) - 30}" height="${n2(fh * (gut ? .82 : .4))}" fill="${gut ? "#1B1A1E" : lit ? "#E9C46A" : "#4A5568"}" stroke="${INK4}" stroke-width="2.5" opacity="${gut ? 1 : .9}"/>`; } }
  if (o.mud) s += `<rect x="${x}" y="${n2(y + h - fh * .52)}" width="${w}" height="${n2(fh * .52)}" fill="${MUD}" opacity=".78"/><path d="M${x} ${n2(y + h - fh * .52)} H${x + w}" stroke="${MUDD}" stroke-width="5"/>`;
  return s; }
const cloudBand = (y, c, op, seed = 1, n = 9) => { let s = ""; for (let i = 0; i < n; i++) s += `<ellipse cx="${n2(-192 + 2304 * (i + rnd(i, seed)) / n)}" cy="${n2(y + 60 * (rnd(i, seed + 1) - .5))}" rx="${n2(240 + 200 * rnd(i, seed + 2))}" ry="${n2(50 + 50 * rnd(i, seed + 3))}" fill="${c}" opacity="${op}"/>`; return s; };
/* ---- 1. the estate at dawn: the burst canal, gutted ground floors, a slid slope on a row of terrace houses ---- */
E6SET.estate = () => { let s = `<defs>${LG6("esk", [[0, "#2E3A52"], [.55, "#8A8794"], [1, "#E6A66E"]])}${LG6("ewt", [[0, "#8A7C68"], [1, "#55483A"]])}</defs><rect x="-192" y="-108" width="2304" height="760" fill="url(#esk)"/>` + cloudBand(120, "#232C40", .55, 3) + cloudBand(300, "#5A5F72", .4, 7);
  s += `<ellipse cx="1180" cy="640" rx="330" ry="90" fill="#FFD9A0" opacity=".5" filter="url(#b30)"/>`;
  for (let i = 0; i < 7; i++) s += `<rect x="${-150 + i * 330}" y="${n2(330 + 90 * rnd(i, 5))}" width="${n2(170 + 80 * rnd(i, 6))}" height="400" fill="#565E72" opacity=".85"/>`;
  s += hdb(-192, 170, 820, 590, 6, { mud: 1, seed: 4, lit: .97 });
  // the slope that slid, and the terrace houses under it
  s += `<path d="M1240 700 Q1500 300 2112 250 V760 H1240 Z" fill="#4F6A4A" ${OL(6)}/><path d="M1560 400 Q1700 360 1880 330 Q1980 520 2060 760 H1330 Q1420 560 1560 400 Z" fill="${MUD}" ${OL(6)}/><path d="M1600 470 q80 60 60 180 M1760 420 q70 120 100 300" stroke="${MUDD}" stroke-width="7" fill="none" opacity=".6"/>`;
  for (let i = 0; i < 4; i++) { const x = 1250 + i * 190, caved = i > 0; s += `<rect x="${x}" y="640" width="180" height="130" fill="#C9BBA4" ${OL(5)}/><rect x="${x + 22}" y="686" width="44" height="84" fill="#1B1A1E"/><rect x="${x + 100}" y="676" width="52" height="40" fill="#2B3340" ${OL(3)}/>`
      + (caved ? `<path d="M${x - 8} 640 L${x + 50} ${600 + 20 * i} L${x + 84} 652 L${x + 130} ${612 - 10 * i} L${x + 188} 640 Z" fill="#8F4A3A" ${OL(5)}/><path d="M${x + 40} 640 L${x + 96} 700 M${x + 150} 640 L${x + 110} 690" stroke="${INK4}" stroke-width="5"/>` : `<path d="M${x - 10} 640 L${x + 90} 580 L${x + 190} 640 Z" fill="#A8553F" ${OL(5)}/>`); }
  s += `<path d="M1330 770 Q1480 600 1700 640 Q1900 690 2080 770 Z" fill="${MUD2}" ${OL(5)}/>`;
  // the canal with its burst bank, and the sheet of still brown water over the whole foreground
  s += `<rect x="-192" y="752" width="2304" height="436" fill="url(#ewt)"/><path d="M-192 752 H2112" stroke="${MUDD}" stroke-width="5" opacity=".6"/>`;
  s += `<path d="M740 752 L900 752 L1120 1188 H330 Z" fill="#4F4638"/>` + [...Array(9)].map((_, i) => `<path d="M${n2(780 + 12 * i - i * i * 3)} ${n2(790 + i * 44)} q${n2(20 + i * 6)} 10 ${n2(60 + i * 14)} 0" stroke="#A39880" stroke-width="${n2(3 + i * .5)}" fill="none" opacity=".45"/>`).join("");
  s += `<path d="M740 752 L330 1188" stroke="${INK4}" stroke-width="34" stroke-linecap="round"/><path d="M740 752 L330 1188" stroke="#C7C2B4" stroke-width="24" stroke-linecap="round"/>`;   // the left wall, whole
  s += `<path d="M900 752 L962 874" stroke="${INK4}" stroke-width="34" stroke-linecap="round"/><path d="M900 752 L962 874" stroke="#C7C2B4" stroke-width="24" stroke-linecap="round"/><path d="M1052 1054 L1120 1188" stroke="${INK4}" stroke-width="34" stroke-linecap="round"/><path d="M1052 1054 L1120 1188" stroke="#C7C2B4" stroke-width="24" stroke-linecap="round"/>`;   // the right wall, burst in the middle
  s += `<path d="M966 884 Q1300 860 1560 960 Q1300 1010 1046 1044 Z" fill="#6E6250" opacity=".9"/>` + [...Array(6)].map((_, i) => `<path d="M${1010 + i * 80} ${n2(930 + i * 10 + 14 * rnd(i, 3))} q40 -10 80 4" stroke="#B9AE96" stroke-width="5" fill="none" opacity=".5"/>`).join("");
  s += [[985, 900, 20], [1030, 968, -24], [1100, 1010, 40], [1010, 1030, 10]].map(([x, y, r]) => `<rect x="${x - 34}" y="${y - 20}" width="68" height="40" rx="5" fill="#C7C2B4" ${OL(5)} transform="rotate(${r} ${x} ${y})"/>`).join("");
  for (let i = 0; i < 14; i++) s += `<path d="M${n2(-150 + 2200 * rnd(i, 21))} ${n2(800 + 360 * rnd(i, 22))} h${n2(80 + 160 * rnd(i, 23))}" stroke="#C9B89A" stroke-width="4" opacity=".3" stroke-linecap="round"/>`;
  // a car half under the water, a leaning lamp post
  s += `<g transform="translate(1420 850) rotate(-7)"><path d="M-150 30 V-20 Q-146 -40 -110 -44 L-70 -90 H60 L110 -44 Q150 -40 150 -10 V30 Z" fill="#8C3A3A" ${OL(6)}/><path d="M-60 -80 H-6 V-44 H-96 Z M8 -80 H54 L92 -44 H8 Z" fill="#2B3340" ${OL(4)}/></g><rect x="1240" y="852" width="380" height="70" fill="url(#ewt)"/><path d="M1250 856 q170 -14 350 4" stroke="#C9B89A" stroke-width="5" fill="none" opacity=".6"/>`;
  s += `<g transform="translate(640 800) rotate(-14)"><rect x="-7" y="-330" width="14" height="330" fill="#59616B" ${OL(4)}/><path d="M0 -330 q60 -30 110 0" stroke="${INK4}" stroke-width="12" fill="none"/><rect x="92" y="-336" width="44" height="14" rx="6" fill="#C9CED6" ${OL(3)}/></g>`;
  s += TF(200, 930, .8, sofa()) + `<rect x="60" y="906" width="290" height="60" fill="url(#ewt)"/>` + TF(1720, 1080, 1, rubbleHeap(3, 1.3)) + TF(1840, 900, .7, tyre()) + TF(60, 1120, 1.1, rubbleHeap(8, 1.2)) + `<path d="M1160 1100 l150 -30 l10 30 l-150 34 Z" fill="#7A5C3E" ${OL(4)}/>`;
  s += `<rect x="-192" y="400" width="2304" height="360" fill="#E6A66E" opacity=".1"/>`;
  return s; };
/* ---- 2. the community-club hall: camp beds wall to wall, the stage, the sign ---- */
E6SET.hall = () => { let s = `<defs>${LG6("hfl", [[0, "#8E7350"], [1, "#B4946A"]])}${LG6("hwl", [[0, "#93A39A"], [1, "#B5C1B4"]])}</defs><rect x="-192" y="-108" width="2304" height="800" fill="url(#hwl)"/>`;
  // the ceiling: panels and beams
  s += `<rect x="-192" y="-108" width="2304" height="250" fill="#D6D1C4" ${OL(5)}/>` + [...Array(13)].map((_, i) => `<path d="M${-192 + i * 192} -108 V142" stroke="#A9A496" stroke-width="5"/>`).join("") + `<path d="M-192 20 H2112" stroke="#A9A496" stroke-width="5"/><rect x="-192" y="130" width="2304" height="26" fill="#7C8A80" ${OL(5)}/>`;
  s += [180, 1500].map((x) => `<g transform="translate(${x} 60)"><rect x="-70" y="-10" width="140" height="20" rx="8" fill="#F4F1EA" ${OL(4)}/></g>`).join("");
  // high windows
  for (let i = 0; i < 6; i++) { const x = -110 + i * 390 + (i > 2 ? 60 : 0); if (i === 2 || i === 3) continue; s += `<rect x="${x}" y="210" width="230" height="250" rx="8" fill="#CDD6DA" ${OL(6)}/><path d="M${x + 115} 210 V460 M${x} 335 H${x + 230}" stroke="${INK4}" stroke-width="5"/><rect x="${x}" y="210" width="230" height="250" fill="#8FA3AE" opacity=".35"/>`; }
  // the stage, the curtain, the speakers, the microphone
  s += `<rect x="540" y="250" width="840" height="330" fill="#4A2E36" ${OL(7)}/>` + [...Array(10)].map((_, i) => `<path d="M${580 + i * 84} 250 V580" stroke="#3A222A" stroke-width="10"/>`).join("") + `<rect x="500" y="580" width="920" height="84" fill="#6B4A2A" ${OL(7)}/><rect x="500" y="580" width="920" height="18" fill="#8A6238"/>`;
  s += [470, 1380].map((x) => `<rect x="${x}" y="470" width="80" height="140" rx="8" fill="#1F2228" ${OL(5)}/><circle cx="${x + 40}" cy="510" r="20" fill="#3A3F48"/><circle cx="${x + 40}" cy="570" r="26" fill="#3A3F48"/>`).join("");
  s += `<g data-lab="1"><rect x="560" y="176" width="800" height="62" rx="8" fill="#F4F1EA" ${OL(5)}/>${T(960, 221, "EVACUATION CENTRE · 312 PEOPLE", 40, "#7A2A1E", { ls: 2 })}</g>`;
  // the floor and the rows of camp beds (sleepers under blankets), an aisle down the middle
  s += `<rect x="-192" y="664" width="2304" height="524" fill="url(#hfl)"/>` + [...Array(9)].map((_, i) => `<path d="M${960 + (i - 4) * 150} 664 L${960 + (i - 4) * 620} 1188" stroke="#7A6040" stroke-width="3" opacity=".5"/>`).join("") + `<path d="M-192 664 H2112" stroke="${INK4}" stroke-width="6"/>`;
  const BL = ["#7C8FA3", "#8F7C7C", "#7F9484", "#A39A7C", "#6F7C96", "#96849A"];
  for (let r = 0; r < 4; r++) { const y = 742 + r * 122 + r * r * 10, k = .36 + r * .16, n = 5 - (r > 2 ? 1 : 0); for (let i = 0; i < n * 2; i++) { const side = i < n ? -1 : 1, j = i % n, x = 960 + side * (230 * k / .36 * .52 + 150 + j * 470 * k); if (x < -260 || x > 2180) continue; s += TF(x, y, k, campBed(0, { lump: (i + r) % 4 !== 0, folded: (i + r) % 4 === 0, blanket: BL[(i * 3 + r) % 6] })); } }
  return s; };
/* ---- 3. the yard outside the hall door: rubble, sagging tarpaulins, pails, tyres, every one holding water; the gate ---- */
E6SET.yard = () => { let s = `<defs>${LG6("ysk", [[0, "#6E7888"], [1, "#B9B4AC"]])}${LG6("ygr", [[0, "#7C6A54"], [1, "#5E4E3C"]])}</defs>` + FULL("url(#ysk)") + cloudBand(80, "#4E5868", .5, 5) + cloudBand(240, "#8A8E96", .4, 9);
  s += hdb(1200, 150, 520, 540, 6, { mud: 1, col: "#A9A39A", seed: 9 }) + hdb(1760, 250, 400, 440, 5, { mud: 1, col: "#9A948C", seed: 12 });
  // the hall's wall and door, the sign
  s += `<rect x="-192" y="-20" width="1180" height="760" fill="#C7C0AE" ${OL(7)}/><rect x="-192" y="-108" width="1210" height="100" fill="#8C5A44" ${OL(7)}/><rect x="-192" y="660" width="1180" height="80" fill="${MUD}" opacity=".7"/><path d="M-192 660 H988" stroke="${MUDD}" stroke-width="5"/>`;
  s += `<rect x="330" y="300" width="380" height="440" fill="#1B1A1E" ${OL(8)}/><rect x="318" y="290" width="70" height="450" fill="#6B4A2A" ${OL(6)}/><rect x="652" y="290" width="70" height="450" fill="#6B4A2A" ${OL(6)}/><rect x="400" y="380" width="240" height="360" fill="#2B2A30"/><path d="M400 600 L640 560 V740 H400 Z" fill="#B4946A" opacity=".35"/>`;
  s += `<g data-lab="1"><rect x="150" y="170" width="740" height="96" rx="10" fill="#F4F1EA" ${OL(6)}/>${T(520, 214, "EVACUATION CENTRE", 44, "#7A2A1E", { ls: 3 })}${T(520, 254, "312 PEOPLE", 34, INK4, { ls: 4 })}</g>`;
  s += [20, 800].map((x) => `<rect x="${x}" y="330" width="200" height="170" rx="6" fill="#55606A" ${OL(6)}/><path d="M${x + 100} 330 V500" stroke="${INK4}" stroke-width="5"/>`).join("");
  // the ground: mud, puddles, rubble, tarpaulins, pails, tyres
  s += `<rect x="-192" y="736" width="2304" height="452" fill="url(#ygr)"/><path d="M-192 736 H2112" stroke="${INK4}" stroke-width="6"/>`;
  s += [[250, 1010, 260, 40], [1250, 920, 200, 28], [1700, 1090, 300, 44], [760, 1120, 220, 30]].map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="#8FA3A8" opacity=".55"/><ellipse cx="${x - a * .3}" cy="${y - b * .2}" rx="${a * .4}" ry="${b * .3}" fill="#DCEAF2" opacity=".3"/>`).join("");
  // the gate and fence at the right
  s += `<path d="M1500 736 V560 M2112 600 H1500" stroke="${INK4}" stroke-width="14"/>` + [...Array(12)].map((_, i) => `<path d="M${1540 + i * 52} 600 V736" stroke="#4A5058" stroke-width="8"/>`).join("") + `<rect x="1380" y="540" width="60" height="200" fill="#8C8A84" ${OL(6)}/><rect x="1480" y="540" width="60" height="200" fill="#8C8A84" ${OL(6)}/>`;
  s += TF(1060, 800, .9, rubbleHeap(2, 1.1)) + TF(1130, 780, .55, tyre()) + TF(120, 800, .85, tarp(0)) + TF(900, 800, .6, pail({ col: "#D9534F" })) + TF(40, 890, .7, pail()) + TF(760, 800, .5, pail({ col: "#E0A12A" })) + TF(1900, 980, 1, rubbleHeap(6, 1.2)) + TF(1830, 900, .8, tyre()) + TF(-90, 1060, 1.1, rubbleHeap(11, 1.1));
  return s; };
/* ---- 4. Auntie Mei's garden beside the hall: lime plants, a bench, a gate; the wrecked kitchens beyond the fence ---- */
E6SET.garden = () => { let s = `<defs>${LG6("gsk", [[0, "#7C8898"], [1, "#C9C2B4"]])}${LG6("ggr", [[0, "#6F8A5A"], [1, "#55704A"]])}</defs>` + FULL("url(#gsk)") + cloudBand(120, "#5E6878", .45, 4) + hdb(900, 180, 600, 470, 5, { mud: 1, col: "#A39C92", seed: 6 }) + hdb(1560, 260, 560, 400, 4, { mud: 1, col: "#948E86", seed: 8 });
  s += `<rect x="-192" y="60" width="520" height="640" fill="#C7C0AE" ${OL(7)}/><rect x="-192" y="610" width="520" height="90" fill="${MUD}" opacity=".6"/><rect x="60" y="300" width="180" height="160" rx="6" fill="#55606A" ${OL(6)}/>`;
  s += TF(1180, 700, .8, rubbleHeap(4, 1.5)) + TF(1640, 706, .8, rubbleHeap(7, 1.4));
  // the fence and the gate
  s += [...Array(30)].map((_, i) => `<rect x="${330 + i * 62}" y="${560 + (i % 2) * 6}" width="44" height="170" rx="6" fill="#D9D2C0" ${OL(4)}/>`).join("") + `<path d="M330 620 H2112 M330 690 H2112" stroke="${INK4}" stroke-width="6" opacity=".5"/>`;
  s += `<rect x="-192" y="724" width="2304" height="464" fill="url(#ggr)"/><path d="M-192 724 H2112" stroke="${INK4}" stroke-width="6"/><path d="M760 1188 Q820 900 980 724 H1120 Q1040 900 1180 1188 Z" fill="#C9BFA8" ${OL(5)}/>`;
  for (let i = 0; i < 26; i++) s += `<path d="M${n2(-150 + 2200 * rnd(i, 31))} ${n2(760 + 400 * rnd(i, 32))} q8 -22 16 0" stroke="#4A6A40" stroke-width="4" fill="none"/>`;
  // the bench
  s += `<g transform="translate(1640 860)"><rect x="-190" y="-70" width="380" height="26" rx="8" fill="#8A6238" ${OL(5)}/><rect x="-190" y="-150" width="380" height="50" rx="8" fill="#8A6238" ${OL(5)}/><path d="M-160 -44 V30 M160 -44 V30 M-170 -100 V-44 M170 -100 V-44" stroke="${INK4}" stroke-width="12" stroke-linecap="round"/></g>`;
  return s; };
/* ---- 5. the park and its pond (full); the hall and the field beside it far behind ---- */
E6SET.pond = () => { let s = `<defs>${LG6("psk", [[0, "#7E8C9E"], [1, "#CFC8B8"]])}${LG6("pgr", [[0, "#6F8A5A"], [1, "#4F6A44"]])}${LG6("pwt", [[0, "#5E8A84"], [1, "#3A5F5C"]])}</defs>` + FULL("url(#psk)") + cloudBand(100, "#5E6878", .45, 14);
  s += hdb(1500, 240, 620, 330, 4, { mud: 1, col: "#A39C92", seed: 16 }) + `<rect x="-192" y="330" width="760" height="250" fill="#C7C0AE" ${OL(6)}/><rect x="-192" y="290" width="790" height="50" fill="#8C5A44" ${OL(6)}/><rect x="300" y="430" width="100" height="150" fill="#1B1A1E" ${OL(5)}/>`;
  s += [700, 880, 1240, 1400].map((x, i) => `<g transform="translate(${x} 580)"><rect x="-12" y="-150" width="24" height="150" fill="#5A4630" ${OL(4)}/><ellipse cx="0" cy="-190" rx="${90 + i * 8}" ry="80" fill="#4F7A4A" ${OL(5)}/></g>`).join("");
  s += `<rect x="-192" y="576" width="2304" height="612" fill="url(#pgr)"/><path d="M-192 576 H2112" stroke="${INK4}" stroke-width="5"/>`;
  s += `<ellipse cx="1060" cy="900" rx="800" ry="210" fill="#A9A294" ${OL(7)}/><ellipse cx="1060" cy="896" rx="760" ry="186" fill="url(#pwt)" ${OL(5)}/>`;
  for (let i = 0; i < 9; i++) { const x = 1060 + (rnd(i, 41) - .5) * 1200, y = 896 + (rnd(i, 42) - .5) * 230, r = 40 + 26 * rnd(i, 43); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r)}" ry="${n2(r * .36)}" fill="#4F8F5A" ${OL(3)}/><path d="M${n2(x)} ${n2(y)} l${n2(r * .8)} ${n2(-r * .1)}" stroke="${INK4}" stroke-width="3"/>` + (i % 3 === 0 ? `<circle cx="${n2(x - 8)}" cy="${n2(y - 12)}" r="12" fill="#F4C6D8" ${OL(3)}/>` : ""); }
  s += `<path d="M560 850 q200 -30 420 -6" stroke="#DCEAF2" stroke-width="5" fill="none" opacity=".4"/>`;
  for (let i = 0; i < 20; i++) s += `<path d="M${n2(-150 + 2200 * rnd(i, 51))} ${n2(1100 + 80 * rnd(i, 52))} q8 -26 16 0" stroke="#3F5A38" stroke-width="5" fill="none"/>`;
  return s; };
/* ---- 6. the wrecked kitchen where the cooking pot lies ---- */
E6SET.rubble = () => { let s = `<defs>${LG6("rsk", [[0, "#6E7888"], [1, "#B9B4AC"]])}</defs>` + FULL("url(#rsk)");
  s += `<path d="M-192 -108 H900 L860 60 L940 180 L880 400 L960 640 H-192 Z" fill="#D5D8D2" ${OL(7)}/>` + [...Array(9)].map((_, i) => `<path d="M-192 ${-60 + i * 80} H${900 - (i % 3) * 30}" stroke="#A9AEA8" stroke-width="3"/>`).join("") + [...Array(12)].map((_, i) => `<path d="M${-150 + i * 90} -108 V640" stroke="#A9AEA8" stroke-width="3"/>`).join("");
  s += `<rect x="-192" y="470" width="1140" height="170" fill="${MUD}" opacity=".7"/><path d="M-192 470 H930" stroke="${MUDD}" stroke-width="5"/>`;
  s += `<path d="M1500 -108 L1460 200 L1560 420 L1520 640 H2112 V-108 Z" fill="#C9C2B4" ${OL(7)}/><rect x="1640" y="120" width="300" height="240" fill="#55606A" ${OL(6)}/><path d="M1640 120 L1940 360 M1790 120 V360" stroke="${INK4}" stroke-width="5"/>`;
  s += `<rect x="60" y="250" width="560" height="30" fill="#8A6238" ${OL(5)} transform="rotate(14 60 250)"/><rect x="100" y="420" width="420" height="220" fill="#7A858C" ${OL(6)}/><rect x="130" y="450" width="160" height="150" rx="6" fill="#59616B" ${OL(4)}/><rect x="320" y="450" width="170" height="150" rx="6" fill="#59616B" ${OL(4)}/>`;
  s += `<rect x="-192" y="636" width="2304" height="552" fill="#6E5E4A"/><path d="M-192 636 H2112" stroke="${INK4}" stroke-width="6"/>` + TF(300, 760, 1.5, rubbleHeap(21, 1.3)) + TF(1620, 800, 1.6, rubbleHeap(23, 1.3)) + TF(1000, 700, 1.1, rubbleHeap(25, 1.6)) + `<ellipse cx="960" cy="1010" rx="560" ry="80" fill="#5E4E3C"/>` + TF(120, 1100, 1.3, rubbleHeap(27, 1.2)) + TF(1840, 1120, 1.3, rubbleHeap(29, 1.2));
  return s; };
/* ---- 7. inside the pot of rainwater: under the silver skin of the water; the pot wall like a steel cliff ---- */
E6SET.potw = () => { let s = `<defs>${LG6("ptw", [[0, "#B9CFCB"], [.25, "#7FA39E"], [1, "#3F5F60"]])}${LG6("pst", [[0, "#DDE3E8"], [.5, "#9AA3AD"], [1, "#6B747E"]], 1, 0)}</defs>` + FULL("url(#ptw)");
  s += `<path d="M-192 -108 H2112 V70 Q1600 110 1100 76 Q500 40 -192 96 Z" fill="#E6F0F2"/><path d="M-192 96 Q500 40 1100 76 Q1600 110 2112 70" stroke="#fff" stroke-width="10" fill="none" opacity=".9"/><path d="M-192 120 Q500 64 1100 100 Q1600 134 2112 94" stroke="#DCEFF2" stroke-width="5" fill="none" opacity=".5"/>`;
  for (let i = 0; i < 7; i++) s += `<path d="M${200 + i * 260} 90 L${80 + i * 270} 1188" stroke="#fff" stroke-width="${30 + 40 * rnd(i, 61)}" opacity=".05"/>`;
  s += `<path d="M1500 -108 Q1380 500 1560 1188 H2112 V-108 Z" fill="url(#pst)" ${OL(8)}/><path d="M1560 -108 Q1450 500 1620 1188" stroke="#fff" stroke-width="12" fill="none" opacity=".35"/><path d="M1484 84 q30 14 70 4" stroke="#6B5A44" stroke-width="10" fill="none" opacity=".6"/>` + [200, 520, 840].map((y) => `<circle cx="${1640 + y * .04}" cy="${y}" r="16" fill="#7B848E" ${OL(4)}/>`).join("");
  s += `<path d="M-192 960 Q700 900 1600 980 V1188 H-192 Z" fill="#59616B" ${OL(7)}/>` + [...Array(16)].map((_, i) => `<ellipse cx="${n2(-100 + 1650 * rnd(i, 71))}" cy="${n2(990 + 150 * rnd(i, 72))}" rx="26" ry="10" fill="#F4F1EA" ${OL(3)} transform="rotate(${n2(60 * rnd(i, 73) - 30)} ${n2(-100 + 1650 * rnd(i, 71))} ${n2(990 + 150 * rnd(i, 72))})"/>`).join("");
  return s; };
/* ---- 8. under the pond: green water, lily stems like tree trunks, water snails ---- */
E6SET.pondw = () => { let s = `<defs>${LG6("pdw", [[0, "#A9D0A6"], [.3, "#5E9A7A"], [1, "#24483F"]])}</defs>` + FULL("url(#pdw)");
  s += `<path d="M-192 -108 H2112 V40 Q1500 80 1000 50 Q400 20 -192 66 Z" fill="#DFF0DC"/><path d="M-192 66 Q400 20 1000 50 Q1500 80 2112 40" stroke="#fff" stroke-width="10" fill="none" opacity=".85"/>`;
  for (let i = 0; i < 8; i++) s += `<path d="M${100 + i * 250} 60 L${-20 + i * 270} 1188" stroke="#fff" stroke-width="${30 + 50 * rnd(i, 81)}" opacity=".06"/>`;
  s += [[-60, 150], [420, 110], [1480, 130], [1900, 100]].map(([x, w], i) => `<path d="M${x} 1188 Q${x + 60 * (i % 2 ? 1 : -1)} 600 ${x + 30} 40 h${w} Q${x + w + 60 * (i % 2 ? 1 : -1)} 600 ${x + w + 10} 1188 Z" fill="#3F7A4A" ${OL(7)}/><path d="M${x + w * .3} 1188 Q${x + w * .3 + 60 * (i % 2 ? 1 : -1)} 600 ${x + w * .3 + 30} 60" stroke="#5E9A5A" stroke-width="14" fill="none" opacity=".6"/><ellipse cx="${x + w / 2 + 30}" cy="46" rx="${w * 1.6}" ry="26" fill="#2F6A3F" ${OL(5)}/>`).join("");
  s += `<path d="M-192 930 Q500 880 1100 940 Q1700 990 2112 920 V1188 H-192 Z" fill="#4A4234" ${OL(7)}/>` + [...Array(14)].map((_, i) => `<ellipse cx="${n2(-150 + 2200 * rnd(i, 91))}" cy="${n2(980 + 160 * rnd(i, 92))}" rx="${n2(30 + 40 * rnd(i, 93))}" ry="14" fill="#5E5444" ${OL(3)}/>`).join("");
  s += TF(1240, 950, .9, snailShell()) + TF(250, 960, .5, snailShell());
  return s; };
/* ---- 9. the flat roof of the hall at night in the storm: a knee-deep black lake, the parapet, the drain ---- */
E6SET.roofn = () => { let s = `<defs>${LG6("rns", [[0, "#0E1320"], [1, "#2E3A4E"]])}${LG6("rnw", [[0, "#1A2230"], [1, "#0C1018"]])}</defs>` + FULL("url(#rns)") + cloudBand(60, "#05070D", .8, 17) + cloudBand(260, "#3A4658", .5, 19);
  for (let i = 0; i < 6; i++) s += `<rect x="${-150 + i * 400}" y="${n2(300 + 90 * rnd(i, 95))}" width="${n2(190 + 80 * rnd(i, 96))}" height="400" fill="#1A2030"/>` + [...Array(5)].map((_, j) => rnd(i * 7 + j, 97) > .7 ? `<rect x="${-130 + i * 400 + j * 34}" y="${n2(340 + 90 * rnd(i, 95) + 40 * (j % 3))}" width="14" height="18" fill="#E9C46A" opacity=".5"/>` : "").join("");
  s += `<path d="M-192 560 H2112 V1188 H-192 Z" fill="#3A4048" ${OL(7)}/><path d="M-192 520 H1700 L2112 600 V676 L1700 600 H-192 Z" fill="#59616B" ${OL(7)}/><path d="M-192 520 H1700 L2112 600" stroke="#8C96A2" stroke-width="8" fill="none"/>`;
  s += `<path d="M-192 640 H1640 L2112 760 V1188 H-192 Z" fill="url(#rnw)" ${OL(6)}/>`;
  for (let i = 0; i < 16; i++) s += `<path d="M${n2(-150 + 2000 * rnd(i, 101))} ${n2(700 + 420 * rnd(i, 102))} h${n2(70 + 140 * rnd(i, 103))}" stroke="#8FA3B8" stroke-width="4" opacity=".28" stroke-linecap="round"/>`;
  return s; };
/* ---- 10. outside the hall's wall at night: three storeys up to the parapet, the downpipe, the storm drain ---- */
E6SET.walln = () => { let s = `<defs>${LG6("wns", [[0, "#0E1320"], [1, "#2A3446"]])}</defs>` + FULL("url(#wns)") + cloudBand(40, "#05070D", .8, 27) + cloudBand(200, "#343E50", .5, 29);
  for (let i = 0; i < 4; i++) s += `<rect x="${1300 + i * 240}" y="${n2(330 + 80 * rnd(i, 105))}" width="200" height="500" fill="#1A2030"/>`;
  s += `<rect x="-192" y="60" width="1300" height="860" fill="#59605E" ${OL(8)}/><rect x="-192" y="20" width="1340" height="70" fill="#7A807C" ${OL(7)}/>` + [310, 600].map((y) => `<path d="M-192 ${y} H1108" stroke="#3E4442" stroke-width="6"/>`).join("") + [[120, 160], [520, 160], [120, 420], [520, 420], [820, 420], [820, 160]].map(([x, y]) => `<rect x="${x}" y="${y}" width="170" height="110" rx="5" fill="#1F2630" ${OL(5)}/>`).join("");
  s += `<rect x="1020" y="80" width="34" height="840" fill="#3A4048" ${OL(5)}/><path d="M1037 900 q0 50 60 50 h60" stroke="${INK4}" stroke-width="40" fill="none"/><path d="M1037 900 q0 50 60 50 h60" stroke="#3A4048" stroke-width="28" fill="none"/>`;
  s += `<rect x="-192" y="916" width="2304" height="272" fill="#2E343A"/><path d="M-192 916 H2112" stroke="${INK4}" stroke-width="6"/><rect x="1130" y="960" width="330" height="90" rx="8" fill="#12161C" ${OL(6)}/>` + [...Array(7)].map((_, i) => `<path d="M${1160 + i * 44} 964 V1046" stroke="#59616B" stroke-width="8"/>`).join("");
  s += [[300, 1030, 240], [1650, 1100, 260], [820, 1120, 200]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="30" fill="#59708A" opacity=".4"/>`).join("");
  return s; };
/* ---- 11. the covered court beside the hall: camp beds moved under its roof; the hall behind ---- */
E6SET.court = () => { let s = `<defs>${LG6("csk", [[0, "#8CA0B8"], [.7, "#E8C9A0"], [1, "#F0D8B0"]])}${LG6("cfl", [[0, "#8F9A8C"], [1, "#6E7A70"]])}</defs>` + FULL("url(#csk)") + cloudBand(200, "#C9B8B0", .5, 33);
  s += hdb(1300, 250, 520, 420, 5, { mud: 1, col: "#B4A898", seed: 36 }) + `<rect x="-192" y="250" width="700" height="450" fill="#C7C0AE" ${OL(7)}/><rect x="-192" y="210" width="730" height="50" fill="#8C5A44" ${OL(6)}/><rect x="120" y="430" width="200" height="270" fill="#1B1A1E" ${OL(6)}/><path d="M60 520 L380 600 M60 610 L380 520" stroke="#E9C46A" stroke-width="14"/><path d="M60 520 L380 600 M60 610 L380 520" stroke="${INK4}" stroke-width="14" stroke-dasharray="26 26"/>`;
  s += `<path d="M-192 -108 H2112 V90 L2000 150 H-80 L-192 90 Z" fill="#4A6A7A" ${OL(8)}/>` + [...Array(12)].map((_, i) => `<path d="M${-100 + i * 190} -108 L${-60 + i * 184} 150" stroke="#3A5462" stroke-width="5"/>`).join("") + [-60, 620, 1300, 1980].map((x) => `<rect x="${x}" y="150" width="44" height="560" fill="#B9C1CB" ${OL(6)}/>`).join("");
  s += `<rect x="-192" y="700" width="2304" height="488" fill="url(#cfl)"/><path d="M-192 700 H2112" stroke="${INK4}" stroke-width="6"/><path d="M200 700 L-100 1188 M1720 700 L2020 1188 M960 700 V1188" stroke="#E8E4DA" stroke-width="6" opacity=".5"/><ellipse cx="960" cy="900" rx="260" ry="70" fill="none" stroke="#E8E4DA" stroke-width="6" opacity=".5"/>`;
  const BL = ["#7C8FA3", "#8F7C7C", "#7F9484", "#A39A7C"]; for (let i = 0; i < 6; i++) s += TF(140 + i * 330, 770 + (i % 2) * 14, .42, campBed(0, { folded: 1, blanket: BL[i % 4] }));
  return s; };
// the baked pictures as sprites, or the live drawings
if (!E6LIVE) for (const k of Object.keys(E6SET)) SPR["e6_" + k] = { file: "bg6/" + k + ".jpg", w: 2304, h: 1296 };
const setPic = (name) => E6LIVE ? E6SET[name]() : `<use href="#s_e6_${name}" x="-192" y="-108"/>`;
// a camera on a set: world point (cx, cy) at the frame's centre, zoom z, kept inside the picture. -> [z, cx, cy]
const cam6 = (cx = 960, cy = 540, z = 1) => { const hw = 960 / z, hh = 540 / z; return [z, clamp(cx, -192 + hw, 2112 - hw), clamp(cy, -108 + hh, 1188 - hh)]; };
const wp6 = (c, x, y) => [960 + (x - c[1]) * c[0], 540 + (y - c[2]) * c[0]];
const W6 = (c, inner) => `<g transform="translate(960 540) scale(${n2(c[0] * 1000) / 1000}) translate(${n2(-c[1])} ${n2(-c[2])})">${inner}</g>`;
// the set through a camera; o.blur (2, 3, 4, 6, 8), o.live(c) world things on the set (blurred with it), o.dim, o.tint [colour, opacity]
function setv(name, c = [1, 960, 540], o = {}) { return `<g data-layer="bg"${o.blur ? ` filter="url(#stB${o.blur})"` : ""}>${W6(c, setPic(name) + (o.live ? o.live(c) : ""))}</g>` + (o.dim ? `<rect width="1920" height="1080" fill="#0B1024" opacity="${o.dim}"/>` : "") + (o.tint ? `<rect width="1920" height="1080" fill="${o.tint[0]}" opacity="${o.tint[1]}"/>` : ""); }
