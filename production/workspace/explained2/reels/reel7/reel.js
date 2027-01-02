// reel.js: Instagram Reel 7 "Plants and oxygen" (Dr Shortcut tells GLITCH; Pip, Momo). The look follows the teacher's reel-7-plants.mp4:
// the green-teal gradient, the Day / Night panels (Respiration ticked in both; Photosynthesis ticked by day, crossed at night).
window.REEL = { bg: ["#098B67", "#066A57", "#034A47"] };
const X7 = { d: 300, g: 790, p: 290, m: 790 };
const plant = (x, y, s = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)})"><path d="M0 -40 C-6 -90 6 -130 0 -170" stroke="#2F8A3A" stroke-width="10" fill="none" stroke-linecap="round"/>`
  + [[-1, -80], [1, -110], [-1, -140], [1, -165]].map(([d, yy]) => `<path d="M0 ${yy} q${50 * d} -40 ${90 * d} -10 q${-40 * d} 34 ${-90 * d} 10z" fill="#5BBF4A" stroke="${C.ink}" stroke-width="5"/>`).join("")
  + `<path d="M-60 -40 h120 l-16 80 h-88z" fill="#D9774A" stroke="${C.ink}" stroke-width="6" stroke-linejoin="round"/><rect x="-70" y="-52" width="140" height="22" rx="8" fill="#E89366" stroke="${C.ink}" stroke-width="6"/></g>`;
const sunI = (x, y) => `<g stroke="#F2A900" stroke-width="8" stroke-linecap="round">${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${n2(x + 40 * Math.cos(a))} ${n2(y + 40 * Math.sin(a))} L${n2(x + 58 * Math.cos(a))} ${n2(y + 58 * Math.sin(a))}"/>`; }).join("")}</g><circle cx="${x}" cy="${y}" r="30" fill="#FFC23A" stroke="${C.ink}" stroke-width="5"/>`;
const moon = (x, y) => `<path d="M${x + 10} ${y - 34} a36 36 0 1 0 26 56 a28 28 0 1 1 -26 -56z" fill="#FFE9A8" stroke="${C.ink}" stroke-width="5"/>`;
function diagram(t) { const y0 = DY, M1 = LN.m1, P2 = LN.p2; let s = "";
  const tR = M1.end - .2, tP = P2.sents[1][0];
  const panel = (x0, fill, title, tcol, ic, night) => {
    let q = `<rect x="${x0}" y="${y0 + 30}" width="410" height="460" rx="24" fill="${fill}"/>` + TX(x0 + 205, y0 + 92, title, 44, tcol, { w: 800 }) + ic(x0 + 330, y0 + 140) + plant(x0 + 130, y0 + 300, .8);
    q += TX(x0 + 36, y0 + 380, "Respiration", 36, tcol, { w: 700, a: "start" }) + TX(x0 + 36, y0 + 450, "Photosynthesis", 36, tcol, { w: 700, a: "start" });
    if (t >= tR) q += TF(x0 + 370, y0 + 368, spring(t, tR, .35), tick(0, 0, 1.2, night ? "#5BE08A" : "#1FA45A"));
    if (t >= tP) q += TF(x0 + 370, y0 + 438, spring(t, tP + (night ? .35 : 0), .35), night ? xmark(0, 0, 1.2, "#FF6B6B") : tick(0, 0, 1.2));
    return q; };
  s += panel(90, "#FFF4CC", "Day", C.ink, sunI, 0) + panel(580, "#1D2B57", "Night", "#FFFFFF", moon, 1);
  return s; }

window.SCENE = (t) => { let s = "";
  // the cover: Momo and a potted plant; both go as the wrong answer starts
  s += OP(1 - ss(B.many - .3, B.many, t), plant(300, 1440, 1.9));
  s += buddy("momo", X7.m, 1500, 620, t, { poses: [[0, "thinking"]], flip: 1, out: B.many - .3 });
  s += coverWords(t, "OXYGEN", "BY DAY?");
  s += hookQuestion(t, "PLANTS", "Do plants take in **oxygen** in the daytime?");
  // Dr Shortcut tells GLITCH; GLITCH repeats it
  const D1 = LN.dr1, sh = ss(B.cross - .3, B.cross + .15, t);
  s += drShortcut(t, X7.d, 1500, lerp(760, 470, sh), { in: B.many - .1, out: B.buddies - .3, gest: [[D1.t - .1, D1.end + .3, "right"], [B.cross + .2, B.buddies, "shrug"]] });
  s += glitchBot(t, X7.g, 1500, lerp(470, 420, sh), { left: 1, in: B.many + .1, out: B.buddies - .3, face: t > B.cross ? "error" : "smug" });
  if (t >= B.many - .2 && t < B.buddies) { const card = manyCard(t, "dr1"); s += fadeOut(t, B.buddies - .35, .25, card.svg + crossFix(t, "They respire **all day and night!**", card.bottom)); }
  s += fadeOut(t, B.cross - .25, .2, say(t, "g1", 790, 880, X7.g - 10, 1060));
  s += hereWhy(t, B.why, diagram(t));
  s += buddy("pip", X7.p, 1500, 340, t, { poses: [[B.buddies, "sit"], [LN.p1.end + .05, "thinking"], [LN.m1.end + .05, "pointing"], [B.exam + .1, "cheer"]], in: B.buddies - .05, out: B.teaser - .2 });
  s += buddy("momo", X7.m, 1500, 340, t, { poses: [[B.buddies, "thinking"], [LN.m1.t - .05, "cheer"], [LN.m1.end + .1, "sit"], [LN.p2.t + 1.5, "surprised"], [B.exam + .1, "cheer"]], flip: 1, in: B.buddies + .12, out: B.teaser - .2 });
  s += say(t, "p1", 400, 925, X7.p, 1135);
  s += say(t, "m1", 640, 925, X7.m, 1135, { maxW: 820 });
  s += say(t, "p2", 540, 925, X7.p, 1135, { maxW: 880, size: 44 });
  s += exam(t, "Plants take in **oxygen** for **respiration** all the time, day and night. When there is **light**, they also take in carbon dioxide for **photosynthesis**.");
  s += teaser(t, "A new science question. See you there!", [["pip", X7.p, 0], ["momo", X7.m, 1]]);
  return s; };
