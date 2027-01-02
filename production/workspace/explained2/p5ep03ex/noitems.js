// noitems.js (P4 EP18 Explained: copied unchanged from P4 EP17 Explained v2, 30 Nov 2026): THE BUDDIES WEAR NO ITEMS. The teacher, 30 Nov: "you can return back to the pet buddies
// not wearing any items" (after "fix the scarf. EP17": in the live EP17 Momo's oops (paw on her head) and waving poses showed a teal band
// running out flat over her raised arm). Loaded after items_options.js, before the art and the scenes.
// THE CAUSE OF THE BROKEN SCARF: spr/momo_nkt_oops.png and spr/momo_nkt_waving.png (../p4ep02/nk_talk.py, 27 Nov) are NOT paintings: the
// teacher painted the neckerchief only on arms_crossed / thinking / pointing / cheer / surprised (momo_nk_*); for oops and waving the script
// cut the scarf out of the arms-crossed painting by pixel difference and pasted it onto the plain paintings at a fixed offset. In the
// arms-crossed painting the band's right end is tucked under her crossed arm; on oops / waving that arm is raised, so the pasted band's end
// runs straight out across the arm as a flat strip (mirrored: out to the LEFT, as the teacher saw it in shot 53's close-up).
// THE FIX (no redrawing in code): every buddy is his / her own painted pose with nothing on.
//  * Momo: the manifest's momo_* entries point at the teacher's plain paintings (spr/momo_<pose>.png, the same files and anchors as ep00's
//    manifest; the momo_nk_* / momo_nkt_* files stay as they are for the earlier episodes, the shared manifest is NOT changed).
//  * Pip: no code-drawn goggles; Basil: no code-drawn badge, helmet or hat; Momo: no code-drawn scarf, medal or magnifier: itemsOf draws
//    nothing (ep3art.js's wrappers still run on top of this, and add nothing: window.CAP = null in s1.js, ITEM_OPT.pip is not "C").
//  Pip's and Basil's manifest entries are already their plain paintings (pip_<pose>.png, basil_<pose>.png).
(function () {
  const MOMO_PLAIN = { sit_closed: [768, 768, 488.2, 633.8], sit_half: [768, 768, 488.2, 633.8], sit_wide: [768, 768, 488.2, 633.8],
    sit_blink: [768, 768, 488.2, 633.8], sit_half_blink: [768, 768, 488.2, 633.8], sit_wide_blink: [768, 768, 488.2, 633.8],
    oops: [495, 641, 265.8, 623.2], waving: [524, 641, 264.9, 623.2], thinking: [474, 641, 267.1, 623.2], surprised: [474, 641, 267.1, 623.2],
    cheer: [521, 641, 264.7, 623.2], pointing: [536, 641, 264.7, 623.2], arms_crossed: [499, 641, 317.9, 623.2] };
  for (const [p, [w, h, ax, ay]] of Object.entries(MOMO_PLAIN)) SPR["momo_" + p] = { file: `spr/momo_${p}.png`, w, h, ax, ay, bh: 605.2 };
  window.ITEM_OPT = { pip: "none", momo: "none", basil: "none" }; window.BASIL_HELMET = false; window.PIP_HELMET = false;
  itemsOf = function () { return ""; };
})();
