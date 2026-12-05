// kit/adventure_card.js: THE "TheOneApp, Adventure" SERIES CARD (1 Dec 2026, first used by adv_s1ep04, the pilot's test clip).
// The teacher's plan (vault Plans/videos/Adventure/00_series_plan.md, accepted "ok" 1 Dec 2026): every Adventure episode opens on its own
// title slam with THE SAME TheOneApp, Adventure card, so the story series looks different from TheOneApp, Explained at a glance.
// The look, on purpose NOT Explained's (Explained: cream cards, the sun-yellow pills, the Heart logo pill as the only brand mark):
//   - a slanted night-navy banner (a comic "adventure" plate) with a gold rim, a dark ink outline and a soft drop shadow;
//   - a compass rose at the left (a gold ring, a navy face, the needle red and white, it settles with a small swing);
//   - "TheOneApp," in white on the top line; ADVENTURE big below it in an orange-to-gold fill with a thick dark ink outline, slanted;
//   - a dotted map trail under the word, ending in a small red X; an EP tag (red, white words) at the right end.
// All words are high contrast (white or gold on navy with dark outlines). Pure function of t (as every engine drawing).
// Needs lib.js / kit/style.js helpers: TF, T, OP, spring, clamp, eo, n2, tw, P.
// advCard(t, t0, x, y, k = 1, o = {}): the card slammed in at t0, centred on (x, y), scale k; o.ep (e.g. 4) shows the EP tag.
// Local size about 1060 x 260 at k = 1. Marked data-card="adventure" for the checks (it is a card, never on a face).
function advCard(t, t0, x, y, k = 1, o = {}) {
  if (t < t0 - .02) return "";
  const u = t - t0, s = spring(t, t0, .45), sw = 14 * Math.exp(-4 * u) * Math.sin(u * 16), tr = clamp((u - .25) / .5);
  const ink = "#120E2E", navy = "#1B2A5C", rim = "#F2C14E";
  const plate = `<path d="M-500 -96 L520 -112 L496 132 L-520 144 Z" fill="${navy}" stroke="${ink}" stroke-width="12" stroke-linejoin="round"/>`
    + `<path d="M-482 -78 L500 -93 L479 115 L-500 126 Z" fill="none" stroke="${rim}" stroke-width="5" stroke-linejoin="round" opacity=".9"/>`
    + `<path d="M-470 -70 L300 -82" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".18"/>`;
  // the compass rose (the needle swings and settles: north up)
  const compass = `<g transform="translate(-392 22)"><circle r="92" fill="${rim}" stroke="${ink}" stroke-width="9"/><circle r="72" fill="#22346E" stroke="${ink}" stroke-width="5"/>`
    + [0, 90, 180, 270].map((a) => `<path d="M0 -70 L0 -58" stroke="#fff" stroke-width="6" stroke-linecap="round" transform="rotate(${a})"/>`).join("")
    + `<g transform="rotate(${n2(sw)})"><path d="M0 -64 L16 0 L0 10 L-16 0 Z" fill="#E5484D" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/><path d="M0 64 L16 0 L0 -10 L-16 0 Z" fill="#fff" stroke="${ink}" stroke-width="5" stroke-linejoin="round"/></g>`
    + `<circle r="9" fill="${rim}" stroke="${ink}" stroke-width="4"/></g>`;
  const top = T(-270, -34, "TheOneApp,", 50, "#fff", { a: "start", ls: 2, x: `stroke="${ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` });
  const big = `<defs><linearGradient id="advGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset=".55" stop-color="#FFB53D"/><stop offset="1" stop-color="#FF7A2F"/></linearGradient></defs>`
    + `<g transform="skewX(-9)"><text x="-268" y="72" font-family="Fredoka" font-weight="700" font-size="112" letter-spacing="6" fill="url(#advGold)" stroke="${ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke">ADVENTURE</text></g>`;
  // the dotted map trail (draws itself), ending in a red X
  let trail = ""; const dots = 13;
  for (let i = 0; i < dots; i++) { if (i / dots > tr) break; const px = -250 + i * 48, py = 112 + 6 * Math.sin(i * .9); trail += `<circle cx="${n2(px)}" cy="${n2(py)}" r="5" fill="${rim}"/>`; }
  if (tr >= 1) trail += `<g transform="translate(400 110)"><path d="M-14 -14 L14 14 M14 -14 L-14 14" stroke="#E5484D" stroke-width="8" stroke-linecap="round"/></g>`;
  const ep = o.ep === undefined ? "" : TF(440, -70, spring(t, t0 + .3, .4), `<g transform="rotate(8)"><rect x="-74" y="-40" width="148" height="80" rx="18" fill="#E5484D" stroke="${ink}" stroke-width="8"/>${T(0, 18, "EP" + o.ep, 50, "#fff", { ls: 2 })}</g>`);
  return `<g data-card="adventure">` + TF(x, y, k * s, `<g filter="url(#drop)">${plate}</g>` + compass + top + big + trail + ep) + `</g>`;
}
