// e8fin.js: S1 EP8: the like-and-subscribe beat, the end card with the script's small print, and the whole episode's shot list, then the
// frame wrapper (advbase.js advFinish)
const SH_END = () => [
  { ...SUBX.shot(SCN.sub.t0, { scene: "sub", hud: false, like: MK("klike") - .55, bell: MK("klike") + .7, sub: MK("klike") + 1.95, bg: (t) => st("void", cam6(960, 600, 1.05), { blur: 6 }) + `<rect width="1920" height="1080" fill="#0B1020" opacity=".5"/>`,
    label: "WIDE: like and subscribe, for grown-ups: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (Heart: Grown-ups, if this helped, like and subscribe for the next adventure!)" }), noclock: 1 },
  Mu(SCN.endc.t0, "CARD", ["end-card"], "endc", "the end card, with the small print: Never walk, play or drive in flood water. Don't drink it. Wash with soap and clean water after touching it. See a doctor if a cut gets red or you feel ill after a flood.",
    (t) => { const t0 = SCN.endc.t0; return st("fields", cam6(960, 620, 1.2), { blur: 8 }) + `<rect width="1920" height="1080" fill="#070A12" opacity=".78"/>` + advCard(t, t0 + .2, 960, 250, 1.1, { ep: 8 }) + `<g data-lab="1">${OP(ramp(t, t0 + .6, .4), BIGT(960, 520, "THREE RIVERS RISING", 84, "#F0E6D2", { ls: 4, sw: .14 }))}`
      + ["Never walk, play or drive in flood water. Don't drink it.", "Wash with soap and clean water after touching it.", "See a doctor if a cut gets red or you feel ill after a flood."].map((l, i) => OP(ramp(t, t0 + 1.2 + i * .35, .35), T(960, 690 + i * 70, l, 44, "#F0E6D2", { w: 600 }))).join("") + `</g>`; }, { noclock: 1 }),
];
advFinish([...SH_COLD(), ...SH_TITLE(), ...SH_A1(), ...SH_MAN1(), ...SH_RIDE1(), ...SH_HOU1(), ...SH_BRK1(), ...SH_A2(), ...SH_RIDE2(), ...SH_MAN2(), ...SH_BRK2(), ...SH_A3(), ...SH_CLIM(), ...SH_CLOSE(), ...SH_VOID(), ...SH_ENDING(), ...SH_END()]);
