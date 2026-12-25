// reel.js: Instagram Reel 5 "One bulb blows" (GLITCH, Pip, Basil). The look follows the teacher's reel-5-bulbs.mp4: the blue gradient,
// the Series / Parallel circuits (a blown bulb crossed; in parallel the other bulb stays lit). Shared parts: ../common/core.js.
window.REEL = { bg: ["#1B4CB2", "#133381", "#091B51"] };
const X5 = { g: 640, p: 290, b: 790 };
// a bulb at (x, y): state "on" | "off" | "blown"
const bulb = (x, y, st, s = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)})">` + (st === "on" ? `<circle r="62" fill="#FFE27A" opacity=".55" filter="url(#soft)"/>` : "")
  + `<circle r="30" fill="${st === "on" ? "#FFE27A" : st === "blown" ? "#B9C2CC" : "#EEF2F6"}" stroke="${C.ink}" stroke-width="5"/><path d="M-10 4 q5 -14 10 0 q5 14 10 0" stroke="${st === "on" ? "#E07A00" : "#7D8893"}" stroke-width="4" fill="none"/>`
  + (st === "blown" ? `<path d="M-15 -15 L15 15 M15 -15 L-15 15" stroke="${C.red}" stroke-width="7" stroke-linecap="round"/>` : "") + `</g>`;
const cell = (x, y) => `<rect x="${x - 38}" y="${y - 20}" width="76" height="40" rx="10" fill="#2EB36B" stroke="${C.ink}" stroke-width="5"/><rect x="${x + 38}" y="${y - 9}" width="8" height="18" fill="${C.ink}"/>` + TX(x, y + 11, "cell", 26, "#FFFFFF", { w: 800 });
// current: dots moving along a closed polyline
function flow(t, pts, on, spd = 160) { if (on <= 0) return ""; let L = 0; const seg = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push([a, b, l, L]); L += l; }
  let s = ""; for (let d = (t * spd) % 46; d < L; d += 46) { const g = seg.find((q) => d >= q[3] && d < q[3] + q[2]), u = (d - g[3]) / g[2]; s += `<circle cx="${n2(g[0][0] + (g[1][0] - g[0][0]) * u)}" cy="${n2(g[0][1] + (g[1][1] - g[0][1]) * u)}" r="6" fill="#FFB020"/>`; }
  return OP(on, s); }
function diagram(t) { const y0 = DY, P1 = LN.p1, B1 = LN.b1, P2 = LN.p2; let s = "";
  const breakS = B1.sents[1][0], breakP = P2.t + .3, wire = (d) => `<path d="${d}" stroke="${C.ink}" stroke-width="7" fill="none" stroke-linejoin="round"/>`;
  // series: one loop, two bulbs on it, the cell at the bottom
  const sx0 = 150, sx1 = 470, sy0 = y0 + 110, sy1 = y0 + 370;
  s += wire(`M${sx0} ${sy0} H${sx1} V${sy1} H${sx0} Z`);
  const sOn = t < breakS; s += flow(t, [[sx0, sy0], [sx1, sy0], [sx1, sy1], [sx0, sy1]], sOn ? 1 : 0);
  s += bulb(240, sy0, t < breakS ? "on" : "blown") + bulb(380, sy0, t < breakS ? "on" : "off") + cell(310, sy1);
  // parallel: two rungs, each bulb on its own path
  const px0 = 610, px1 = 930, py0 = y0 + 110, pm = y0 + 240, py1 = y0 + 370;
  const live = t >= breakP ? ss(breakP, breakP + .4, t) : 0;
  s += wire(`M${px0} ${py0} H${px1} V${py1} H${px0} Z M${px0} ${pm} H${px1}`);
  if (live) s += OP(live, `<path d="M${px0} ${pm} H${px1} V${py1} H${px0} Z" stroke="#3DDC84" stroke-width="15" fill="none" opacity=".55" stroke-linejoin="round"/>`);
  s += flow(t, [[px0, py0], [px1, py0], [px1, py1], [px0, py1]], t < breakP ? 1 : 0) + flow(t + .13, [[px0, pm], [px1, pm], [px1, py1], [px0, py1]], 1);
  s += bulb(770, py0, t < breakP ? "on" : "blown") + bulb(770, pm, "on") + cell(770, py1);
  s += TX(310, y0 + 445, "Series", 40, C.ink, { w: 800 }) + TX(770, y0 + 445, "Parallel", 40, C.ink, { w: 800 });
  s += OP(ss(breakS + .2, breakS + .6, t), TX(310, y0 + 490, "one path: all stop", 30, "#D8353F", { w: 700 }));
  s += OP(ss(P2.sents[1][0], P2.sents[1][0] + .4, t), TX(770, y0 + 490, "this path still closed", 30, "#1F8F5A", { w: 700 }));
  return s; }

window.SCENE = (t) => { let s = "";
  const gh = lerp(760, 440, ss(B.many - .25, B.many + .2, t));
  s += OP(1 - ss(B.many - .3, B.many, t), bulb(250, 1250, "on", 2.6) + `<rect x="${250 - 30}" y="1325" width="60" height="70" rx="12" fill="#9AA6B2" stroke="${C.ink}" stroke-width="8"/>`);
  if (t < B.buddies) s += glitchBot(t, X5.g, 1500, gh, { left: 1, out: B.buddies - .3, face: t > B.cross ? "error" : "smug" });
  s += coverWords(t, "ALL GO", "OUT?");
  s += hookQuestion(t, "ELECTRICITY", "One bulb blows. Do the others **go out too?**");
  if (t >= B.many - .2 && t < B.buddies) { const card = manyCard(t, "g1"); s += fadeOut(t, B.buddies - .35, .25, card.svg + crossFix(t, "It **depends** on the circuit!", card.bottom)); }
  s += hereWhy(t, B.why, diagram(t));
  s += buddy("pip", X5.p, 1500, 360, t, { poses: [[B.buddies, "thinking"], [LN.p1.end + .05, "sit"], [LN.p2.end + .1, "pointing"], [B.exam + .1, "cheer"]], in: B.buddies - .05, out: B.teaser - .2 });
  s += buddy("basil", X5.b, 1500, 360, t, { poses: [[B.buddies, "thinking"], [LN.p1.end + .05, "pointing"], [LN.b1.end + .05, "pointing"], [LN.p2.t + 1.2, "surprised"], [B.exam + .1, "cheer"]], flip: 1, in: B.buddies + .12, out: B.teaser - .2 });
  s += say(t, "p1", 420, 925, X5.p, 1125);
  s += say(t, "b1", 600, 925, X5.b, 1125, { maxW: 820 });
  s += say(t, "p2", 540, 925, X5.p, 1125, { maxW: 880, size: 44 });
  s += exam(t, "In a parallel circuit, each bulb is on a **separate path**. When one bulb blows, the other path is still a **closed circuit**, so **electric current** still flows and that bulb stays lit.", 50);
  s += teaser(t, "Wrap ice in a towel. Does it melt faster or slower?", [["pip", X5.p, 0], ["basil", X5.b, 1]]);
  return s; };
