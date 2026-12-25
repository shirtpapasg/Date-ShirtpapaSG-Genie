// reel.js: Instagram Reel 3 "Metal spoon feels colder" (Basil, Pip, Momo). The look follows the teacher's reel-3-spoon.mp4: the red
// gradient, the Metal / Wood diagram (a hand on each spoon, "heat leaves fast" / "heat leaves slowly"). Shared parts: ../common/core.js.
window.REEL = { bg: ["#BF432B", "#962B26", "#6D1523"] };
const X3 = { p: 190, b: 540, m: 890 };
// a spoon: bowl centre (x, y), pointing up at angle a (deg from vertical), len = handle length
const spoon = (x, y, a, len, metal) => { const f = metal ? "#C9D2DB" : "#C8894E", d = metal ? "#7D8893" : "#8A5428";
  return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"><rect x="-11" y="${-len}" width="22" height="${len}" rx="11" fill="${f}" stroke="${C.ink}" stroke-width="5"/><ellipse cx="0" cy="0" rx="42" ry="56" fill="${f}" stroke="${C.ink}" stroke-width="5"/>`
    + `<ellipse cx="-10" cy="-14" rx="12" ry="20" fill="#FFFFFF" opacity="${metal ? .7 : .25}"/>${metal ? "" : `<path d="M-4 ${-len + 30} q6 40 0 80 M4 ${-len / 2} q-6 30 0 60" stroke="${d}" stroke-width="3" fill="none"/>`}</g>`; };
// a thermometer, bulb at (x, y), reading at the 25 mark; the reading label underneath
const thermo = (x, y, o) => `<g opacity="${n2(o)}"><rect x="${x - 14}" y="${y - 230}" width="28" height="230" rx="14" fill="#FFFFFF" stroke="${C.ink}" stroke-width="5"/><rect x="${x - 6}" y="${y - 120}" width="12" height="120" fill="${C.red}"/><circle cx="${x}" cy="${y}" r="24" fill="${C.red}" stroke="${C.ink}" stroke-width="5"/>`
  + [0, 1, 2, 3, 4].map((i) => `<path d="M${x + 14} ${y - 50 - i * 40} h-10" stroke="${C.ink}" stroke-width="3"/>`).join("") + TX(x, y + 66, "25 °C", 40, C.ink, { w: 800 }) + `</g>`;
// Momo's paw (seen from above), centre (x, y)
const paw = (x, y, s = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${s})"><ellipse cx="0" cy="8" rx="40" ry="34" fill="#F08A4B" stroke="${C.ink}" stroke-width="5"/><ellipse cx="0" cy="14" rx="18" ry="14" fill="#FFC9A8"/>${[-26, -9, 9, 26].map((dx) => `<ellipse cx="${dx}" cy="${-26 + Math.abs(dx) * .3}" rx="8" ry="9" fill="#FFC9A8"/>`).join("")}</g>`;
const heatUp = (x, y, t, ph) => { const u = ((t * .9 + ph) % 1), a = Math.sin(Math.PI * u); return `<g transform="translate(${n2(x)} ${n2(y - 40 * u)})" opacity="${n2(a)}"><path d="M0 0 V-62" stroke="${C.red}" stroke-width="9" stroke-linecap="round"/><path d="M-16 -50 L0 -72 L16 -50" stroke="${C.red}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; };
function diagram(t) { const y0 = DY; let s = "";
  const pill = (cx, txt, col) => `<rect x="${cx - 95}" y="${y0 + 28}" width="190" height="58" rx="29" fill="${col}"/>` + TX(cx, y0 + 70, txt, 36, "#FFFFFF", { w: 800 });
  s += pill(300, "Metal", "#8A96A3") + pill(780, "Wood", "#A8672E");
  s += spoon(250, y0 + 385, 18, 190, 1) + spoon(730, y0 + 385, 18, 190, 0);
  const th = ss(LN.p1.t, LN.p1.t + .4, t);
  s += thermo(410, y0 + 330, th) + thermo(890, y0 + 330, th);
  if (t >= B.heat) { const e = ss(B.heat, B.heat + .4, t);
    s += OP(e, paw(306, y0 + 228, .9) + paw(786, y0 + 228, .9));
    for (let i = 0; i < 3; i++) s += OP(e, heatUp(266 + i * 40, y0 + 188, t, i * .33));
    s += OP(e, heatUp(786, y0 + 188, t * .55, 0));
    s += OP(ss(B.heat + .3, B.heat + .7, t), TX(300, y0 + 470, "heat leaves fast", 36, "#D8353F", { w: 800 }) + TX(780, y0 + 470, "heat leaves slowly", 36, "#1F8F6A", { w: 800 })); }
  else if (t >= LN.p1.t + .3) s += OP(ss(LN.p1.t + .3, LN.p1.t + .7, t), TX(540, y0 + 470, "Both at room temperature", 38, C.ink, { w: 800 }));
  return s; }

window.SCENE = (t) => { let s = "";
  // Basil: big on the cover, holding up a metal spoon (drawn behind his raised paw), then smaller in place for his line
  const bh = lerp(640, 400, ss(B.many - .25, B.many + .2, t)) - 60 * ss(B.buddies - .3, B.buddies, t);
  const held = (name) => name === "basil_waving" ? spoon(560, 40, -8, 150, 1).replace(/stroke-width="5"/g, 'stroke-width="7"') : "";
  const bP = [[0, "waving"], [B.many - .1, "sit"], [B.cross + .1, "surprised"], [B.cross + .9, "thinking"], [LN.m1.t, "thinking"], [LN.p2.end + .1, "oops"], [B.exam + .1, "cheer"]];
  s += buddy("basil", X3.b, 1500, bh, t, { poses: bP, under: held, out: B.teaser - .2 });
  s += coverWords(t, "REALLY", "COLDER?");
  s += hookQuestion(t, "HEAT", "A metal spoon **feels colder** than a wooden one. Is it **really colder?**");
  if (t >= B.many - .2 && t < B.buddies) { const card = manyCard(t, "b1"); s += fadeOut(t, B.buddies - .35, .25, card.svg + crossFix(t, "Same room, **same temperature!**", card.bottom)); }
  // Pip reads the two thermometers; Momo asks; Pip explains
  s += hereWhy(t, B.why, diagram(t));
  s += buddy("pip", X3.p, 1500, 340, t, { poses: [[B.buddies, "thinking"], [LN.p1.end + .05, "sit"], [LN.p2.end + .1, "pointing"], [B.exam + .1, "cheer"]], in: B.buddies - .05, out: B.teaser - .2 });
  s += buddy("momo", X3.m, 1500, 340, t, { poses: [[B.buddies, "sit"], [LN.m1.end + .05, "thinking"], [LN.p2.end - 1.2, "surprised"], [B.exam + .1, "cheer"]], flip: 1, in: B.buddies + .12, out: B.teaser - .2 });
  s += say(t, "p1", 380, 925, X3.p, 1135);
  s += say(t, "m1", 640, 925, X3.m, 1135, { maxW: 820 });
  s += say(t, "p2", 540, 925, X3.p, 1135, { maxW: 880, size: 44 });
  s += exam(t, "Both spoons are at the **same temperature**. Metal is a **better conductor of heat**, so my hand **loses heat faster** to the metal spoon and it feels colder.");
  s += teaser(t, "Does a seed need light to start growing?", [["pip", X3.p, 0], ["basil", X3.b, 0], ["momo", X3.m, 1]]);
  return s; };
