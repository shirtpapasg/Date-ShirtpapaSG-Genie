// helmets.js (P4 EP1 v3, the teacher's rule of 28 Nov 2026: "bike helmets ONLY when the buddies are cycling"; SERIES_FORMAT 6z). EP1 is
// the bike episode, but most of it is spent standing round the bike: Basil wears his orange bike helmet ONLY while he is on the bike (the
// ride-off in the bell scene, the whole race, the victory lap); otherwise his P4 LAB badge, bare-headed. Pip never rides in EP1 (he starts
// the race): goggles only (items_options.js option C: band behind his ears, lenses up on his crown). Momo: her neckerchief and medal.
// Uncle Lim is a human guest with his own painted helmet: unchanged. The windows are checked by ../kit/staging_check.py (census 'hel').
window.RIDE_BASIL = () => [[MK("rideoff"), MK("flap") + 1.0], [RSCN("race").t0, RSCN("race").t1], [RSCN("ride").t0, LT("e1101") - .5]];
const RSCN = (n) => TL.scenes.find((s) => s.name === n);
window.basilHelmetOn = () => { const t = window._T || 0; return window.RIDE_BASIL().some(([a, b]) => t >= a && t < b); };
window.ITEM_OPT.pip = "C"; window.PIP_HELMET = false;
