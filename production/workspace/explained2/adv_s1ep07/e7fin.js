// e7fin.js: S1 EP7: the like-and-subscribe beat, the end card with the script's small print, and the whole episode's shot list, then the
// frame wrapper (advbase.js advFinish)
const SH_END = () => [
  { ...SUBX.shot(SCN.sub.t0, { scene: "sub", hud: false, like: MK("klike") - .55, bell: MK("klike") + .7, sub: MK("klike") + 1.95, bg: (t) => st("dawn", cam6(960, 600, 1.05), { blur: 6 }) + `<rect width="1920" height="1080" fill="#0B1020" opacity=".5"/>`,
    label: "WIDE: like and subscribe, for grown-ups: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (Heart: Grown-ups, if this helped, like and subscribe for the next adventure!)" }), noclock: 1 },
  Mu(SCN.endc.t0, "CARD", ["end-card"], "endc", "the end card, with the small print: Climb Kinabalu only with a licensed guide. Turn back when the summit closes. Carry a real compass and a whistle. Make electromagnets with batteries only, never the mains.",
    (t) => { const t0 = SCN.endc.t0; return st("dawn", cam6(960, 620, 1.2), { blur: 8 }) + `<rect width="1920" height="1080" fill="#070A12" opacity=".78"/>` + advCard(t, t0 + .2, 960, 250, 1.1, { ep: 7 }) + `<g data-lab="1">${OP(ramp(t, t0 + .6, .4), BIGT(960, 520, "WHITEOUT ON KINABALU", 84, "#F0E6D2", { ls: 4, sw: .14 }))}`
      + ["Climb Kinabalu only with a licensed guide.", "Turn back when the summit closes.", "Carry a real compass and a whistle.", "Make electromagnets with batteries only, never the mains."].map((l, i) => OP(ramp(t, t0 + 1.2 + i * .35, .35), T(960, 680 + i * 64, l, 44, "#F0E6D2", { w: 600 }))).join("") + `</g>`; }, { noclock: 1 }),
];
advFinish([...SH_COLD(), ...SH_FLASH(), ...SH_COLD2(), ...SH_TITLE(), ...SH_A1(), ...SH_SLAB1(), ...SH_RIDE1(), ...SH_A2(), ...SH_RIDE2(), ...SH_A3(), ...SH_SLAB2(), ...SH_CLIM(), ...SH_CLOSE(), ...SH_FOREST(), ...SH_GATE(), ...SH_STING(), ...SH_END()]);
