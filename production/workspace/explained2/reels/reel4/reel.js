// reel.js: Instagram Reel 4 "Seeds and light" (Dr Shortcut, Momo, Basil). The look follows the teacher's reel-4-seed.mp4: the green
// gradient, the Water / Air / Warmth / Light diagram (three ticks, light crossed: needed later, to make food), plus a seed in the dark soil.
window.REEL = { bg: ["#28863B", "#196832", "#0C4929"] };
const X4 = { d: 320, b: 290, m: 790 };
// a seed (lying), centre (x, y), s = 1: about 150 px long; o.cut: the cut-away shows the stored food; o.glow 0..1
const seed = (x, y, s, o = {}) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)}) rotate(-12)">`
  + (o.glow ? `<ellipse cx="0" cy="0" rx="110" ry="80" fill="#FFE27A" opacity="${n2(.55 * o.glow)}" filter="url(#soft)"/>` : "")
  + `<ellipse cx="0" cy="0" rx="76" ry="50" fill="#C88A45" stroke="${C.ink}" stroke-width="6"/>`
  + (o.cut ? `<ellipse cx="6" cy="2" rx="54" ry="32" fill="#FFE7A0" stroke="#B5782F" stroke-width="4"/><path d="M-40 6 q10 -22 30 -18" stroke="#7BBF4A" stroke-width="8" fill="none" stroke-linecap="round"/>` : `<path d="M-46 -12 q40 -26 90 -6" stroke="#E6B57A" stroke-width="8" fill="none" stroke-linecap="round"/>`)
  + (o.sprout ? `<path d="M60 -26 q30 -40 10 -90" stroke="#3E9B3A" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M70 -110 q-46 -10 -50 -46 q40 0 50 46z M70 -110 q40 -24 74 -6 q-30 28 -74 6z" fill="#5BBF4A" stroke="${C.ink}" stroke-width="5"/>` : "")
  + `</g>`;
const drop = (x, y) => `<path d="M${x} ${y - 36} q30 34 22 52 a24 24 0 0 1 -44 0 q-8 -18 22 -52z" fill="#4FA8FF" stroke="${C.ink}" stroke-width="5"/>`;
const air = (x, y) => `<g stroke="#7FB3D9" stroke-width="8" fill="none" stroke-linecap="round"><path d="M${x - 40} ${y - 18} h46 a12 12 0 1 0 -12 -12"/><path d="M${x - 40} ${y + 2} h64 a14 14 0 1 1 -14 14"/><path d="M${x - 30} ${y + 22} h30"/></g>`;
const warm = (x, y) => `<rect x="${x - 9}" y="${y - 40}" width="18" height="58" rx="9" fill="#FFFFFF" stroke="${C.ink}" stroke-width="4"/><rect x="${x - 4}" y="${y - 14}" width="8" height="30" fill="${C.red}"/><circle cx="${x}" cy="${y + 24}" r="14" fill="${C.red}" stroke="${C.ink}" stroke-width="4"/>`;
const sun = (x, y) => `<g stroke="#F2A900" stroke-width="7" stroke-linecap="round">${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${n2(x + 30 * Math.cos(a))} ${n2(y + 30 * Math.sin(a))} L${n2(x + 44 * Math.cos(a))} ${n2(y + 44 * Math.sin(a))}"/>`; }).join("")}</g><circle cx="${x}" cy="${y}" r="22" fill="#FFC23A" stroke="${C.ink}" stroke-width="4"/>`;
function diagram(t) { const y0 = DY, M1 = LN.m1, B1 = LN.b1, M2 = LN.m2; let s = "";
  // left: the seed buried in the soil, in the dark
  s += `<rect x="110" y="${y0 + 150}" width="400" height="300" rx="20" fill="#6B4A2F"/><path d="M110 ${y0 + 170} q100 -30 200 0 t200 0 v-20 h-400z" fill="#86C25A"/>`;
  s += OP(ss(M1.sents[1][0] - .2, M1.sents[1][0] + .3, t), `<rect x="110" y="${y0 + 160}" width="400" height="290" rx="20" fill="#120A1E" opacity=".55"/>` + TX(310, y0 + 240, "dark", 40, "#E9E1FF", { w: 800 }));
  const cut = t >= M2.t - .1;
  s += seed(310, y0 + 350, 1.05, { cut, glow: cut ? ss(M2.t, M2.t + .5, t) * (1 - ss(M2.sents[1][0], M2.sents[1][0] + .4, t) * .5) : 0 });
  if (t >= B1.t && t < M2.t) s += OP(ss(B1.t, B1.t + .3, t), TX(420, y0 + 300, "?", 90, "#FFE27A", { w: 800 }));
  s += OP(ss(M2.t + .2, M2.t + .6, t), `<rect x="150" y="${y0 + 408}" width="320" height="52" rx="26" fill="#FFC23A"/>` + TX(310, y0 + 445, "stored food", 36, C.ink, { w: 800 }));
  // right: what a seed needs to germinate (water, air, warmth: yes; light: not yet)
  const cell = [[680, y0 + 120, "Water", drop], [880, y0 + 120, "Air", air], [680, y0 + 300, "Warmth", warm], [880, y0 + 300, "Light", sun]];
  cell.forEach(([x, y, lab, ic], i) => { s += ic(x, y) + TX(x, y + 76, lab, 34, C.ink, { w: 800 });
    const tm = i < 3 ? M2.t + .3 + .25 * i : M2.sents[1][0]; if (t >= tm) s += TF(x + 58, y - 34, spring(t, tm, .35), i < 3 ? tick(0, 0, 1.1) : xmark(0, 0, 1.1)); });
  s += OP(ss(M2.sents[1][0] + .3, M2.sents[1][0] + .7, t), TX(780, y0 + 470, "Light: later, to make food", 32, "#1F7A3A", { w: 800 }));
  return s; }

window.SCENE = (t) => { let s = "";
  // the cover: Momo and a seed; Momo then stays (smaller, in place) for the rest of the reel
  const mh = lerp(600, 360, ss(B.many - .25, B.many + .2, t));
  s += OP(1 - ss(B.many - .3, B.many, t), seed(330, 1370, 1.5, { sprout: 1 }));
  s += buddy("momo", X4.m, 1500, mh, t, { poses: [[0, "pointing"], [B.many - .1, "thinking"], [B.cross + .1, "surprised"], [B.cross + .9, "sit"], [LN.m2.end + .1, "pointing"], [B.exam + .1, "cheer"]], flip: 1, out: B.teaser - .2 });
  s += coverWords(t, "NEEDS", "LIGHT?");
  s += hookQuestion(t, "PLANTS", "Does a seed need **light** to start growing?");
  // Dr Shortcut: in at the wrong answer, shrinking in place as the cross lands
  const D1 = LN.dr1, dh = lerp(820, 520, ss(B.cross - .3, B.cross + .15, t));
  s += drShortcut(t, X4.d, 1500, dh, { in: B.many - .1, out: B.buddies - .3, gest: [[D1.sents[0][0] - .1, D1.sents[0][1] + .2, "up"], [D1.sents[1][0] - .1, D1.end + .4, "right"]] });
  if (t >= B.many - .2 && t < B.buddies) { const card = manyCard(t, "dr1"); s += fadeOut(t, B.buddies - .35, .25, card.svg + crossFix(t, "Most seeds start **in the dark!**", card.bottom)); }
  s += hereWhy(t, B.why, diagram(t));
  s += buddy("basil", X4.b, 1500, 360, t, { poses: [[B.buddies, "thinking"], [LN.b1.end + .05, "thinking"], [LN.m2.t + 1, "surprised"], [B.exam + .1, "cheer"]], in: B.buddies - .05, out: B.teaser - .2 });
  s += say(t, "m1", 600, 925, X4.m, 1125, { maxW: 820 });
  s += say(t, "b1", 420, 925, X4.b + 10, 1125, { maxW: 820 });
  s += say(t, "m2", 540, 925, X4.m, 1125, { maxW: 880, size: 44 });
  s += exam(t, "Most seeds need **water, air and warmth** to germinate, but not light. The young plant uses the **food stored in the seed** at first.");
  s += teaser(t, "One bulb blows. Do the others go out too?", [["basil", X4.b, 0], ["momo", X4.m, 1]]);
  return s; };
