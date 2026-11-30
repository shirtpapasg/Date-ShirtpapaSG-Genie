// preview.js: the transition kit's PREVIEW on P4 EP13's real firefly ride (30 Nov 2026). Three styles, one after another, each opened by a
// big caption card: Style A (Sparkle Warp), B (Shrink Ray), C (Bubble Pop); each shows SHRINK IN (the trio by the hedge at night, Heart:
// "Shrink down, everyone, and ride a firefly!", the transition, the trio on the firefly's back) and POP! BACK (on the firefly, Pip: "Time to
// fly home!", the transition, the trio back at full size at the void-deck sorting board). The shelf slides aside for the ride and back in
// after the POP!, as in the episodes. Every transition sits between two voiced lines. EP13's files are only READ (nothing is changed there).
// window.render(t) draws preview second t; window.PV_AUDIO (voice clips, sound cues, cards) is read by render_preview.js -> preview_song.js.
(function () {
  const CARD = 1.3, LS = 2.85, HS = 1.2, LP = 1.5, HP = 1.3, ENDC = 1.2;
  // ?set=1 (default): the first three styles, A / B / C; ?set=2: the theme styles (Heat, Zap, Flow), 30 Nov 2026
  const SET = new URLSearchParams(location.search).get("set") === "2" ? 2 : 1, STYLES = SET === 2 ? TRX.themeStyles : TRX.styles;
  const SEG = []; let p = 0;
  STYLES.forEach((st, i) => { const ds = TRX.dur(st, "shrink"), dp = TRX.dur(st, "pop");
    SEG.push({ k: "card", st, i, t0: p, t1: (p += CARD) });
    SEG.push({ k: "shrink", st, i, t0: p, d: ds, t1: (p += LS + ds + HS) });
    SEG.push({ k: "pop", st, i, t0: p, d: dp, t1: (p += LP + dp + HP) }); });
  SEG.push({ k: "end", t0: p, t1: (p += ENDC) });
  const END = p, segAt = (t) => SEG.find((s) => t < s.t1) || SEG[SEG.length - 1];
  // EP13's times: the hedge wide runs on from 105.30 (Heart's r101 at 105.43); the riders' shot ends before Pip's r102 (109.38); Pip's r109
  // is heard from "Time" (137.01) to the end of "home!" (138.21 in the take; the aligner's word times run early): the transition IS the
// POP! (the voiced "POP!", 138.95-139.5 in the take, is left out); the sorting-board wide
  // ends before Heart's s101 (140.40).
  const SH0 = 105.30, SHD = 109.25, PO0 = 136.85, POD = 140.25;
  { const L = TL.lines.r109; L.words = L.words.filter((w) => w.a > 136.9 && !/POP/.test(w.w)); L.text = L.words.map((w) => w.w).join(" "); L.end = 138.26; }
  const sideShot = STAGE.shots.find((s) => s.scene === "side" && Math.abs(s.t0 - SCN.side.t0) < 1e-6);
  const noHud = (f) => (t) => { const h = window._noHud; window._noHud = true; try { return f(t); } finally { window._noHud = h; } };
  const sideWide = noHud((t) => sideShot.render(t));
  const ffAt = hedgeFF();
  function frameOf(t) { const s = segAt(t), u = t - s.t0; let body = "", te = 0, away = 0, scene = SCN.ride;
    if (s.k === "shrink") { const srcE = (q) => SH0 + (q - s.t0), dstE = (q) => SHD - (s.d + HS) + (q - s.t0 - LS);
      te = u < LS + s.d ? srcE(t) : dstE(t); away = u < LS ? 0 : eo((u - LS) / .3);
      body = u < LS ? hedgeSrc(srcE(t)) : TRX.shrinkIn(s.st, t, s.t0 + LS, { src: (q) => hedgeSrc(srcE(q)), dst: (q) => shotOnFF(dstE(q)), at: ffAt }); }
    else if (s.k === "pop") { const srcE = (q) => PO0 + (q - s.t0), dstE = (q) => POD - (s.d + HP) + (q - s.t0 - LP);
      te = u < LP + s.d ? srcE(t) : dstE(t); away = u < LP + s.d ? 1 : 1 - eo((u - LP - s.d) / .35); if (u >= LP + s.d) scene = SCN.side;
      body = u < LP ? shotOnFF0(srcE(t)) + say("r109", 1350, 200, srcE(t), { maxW: 560 }) : TRX.popBack(s.st, t, s.t0 + LP, { src: (q) => shotOnFF0(srcE(q)), dst: (q) => sideWide(dstE(q)) }); }
    else return { card: s.k === "end" ? endCard(t, s) : card(t, s) };
    return { body, te, away, scene }; }
  // the caption card between the styles: a sunburst, "Style A" big, the style's name, what it shows
  const LET = SET === 2 ? ["Heat", "Zap", "Flow"] : ["A", "B", "C"], CCOL = SET === 2 ? [["#A2401F", "#2A0E08"], ["#1C3D8C", "#081430"], ["#0D6A73", "#062834"]] : [["#3B2A8C", "#120E2E"], ["#0D5E73", "#082A3A"], ["#8C2A6B", "#2A0E2E"]];
  const THEME = ["for HEAT (P4 EP18-22)", "for ELECTRICAL SYSTEMS (P5 EP22-28)", "for PLANT and HUMAN SYSTEMS (P5 EP15-21)"];
  function burst(t, c0, c1) { let r = ""; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + t * .35; r += `<path d="M960 540 L${n2(960 + Math.cos(a - .09) * 1500)} ${n2(540 + Math.sin(a - .09) * 1500)} L${n2(960 + Math.cos(a + .09) * 1500)} ${n2(540 + Math.sin(a + .09) * 1500)}Z" fill="#fff" opacity=".07"/>`; }
    return `<defs><radialGradient id="pvC" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="${c0}"/><stop offset="1" stop-color="${c1}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#pvC)"/>${r}`; }
  const twinkles = (t, n = 16) => { let s = ""; for (let i = 0; i < n; i++) { const x = 120 + hash(i, 31) * 1680, y = 90 + hash(i, 33) * 900, ph = t * 2.2 + hash(i, 35) * 6; if (Math.abs(x - 960) < 620 && Math.abs(y - 520) < 330) continue;
    s += `<path transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(t * 90 + i * 20)}) scale(${n2(10 + 16 * (.5 + .5 * Math.sin(ph)))})" d="M0 -1 Q.16 -.16 1 0 Q.16 .16 0 1 Q-.16 .16 -1 0 Q-.16 -.16 0 -1Z" fill="${["#FFC83A", "#FF8FB1", "#7FE3C4", "#BFE6FF"][i % 4]}" opacity=".85"/>`; } return s; };
  const big = (x, y, txt, size, fill, sw = 16) => `<text x="${x}" y="${y}" font-family="Fredoka" font-weight="700" font-size="${size}" text-anchor="middle" fill="${fill}" stroke="${P.ink}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke" letter-spacing="3">${esc(txt)}</text>`;
  function card(t, s) { const u = t - s.t0, k = spring(t, s.t0 + .05, .5), k2 = spring(t, s.t0 + .22, .5), k3 = spring(t, s.t0 + .38, .5), [c0, c1] = CCOL[s.i];
    return burst(t, c0, c1) + twinkles(t) + (s.i === 0 ? OP(ramp(t, s.t0, .3), tpill(960, 150, SET === 2 ? "NEW: theme transitions" : "NEW: the SHRINK in + POP! back transitions", 40, P.sun, P.ink, { w: 700 })) : "")
      + TF(960, 470, k * (1 + .02 * Math.sin(u * 5)), big(0, 80, SET === 2 ? LET[s.i] : `Style ${LET[s.i]}`, 230, P.sun, 20)) + TF(960, 680, k2, big(0, 40, TRX.name(s.st).toUpperCase(), 104, "#fff", 14))
      + OP(clamp(k3), tpill(960, 860, SET === 2 ? THEME[s.i] : "SHRINK in, then POP! back", 44, "#fff", P.ink, { w: 700 })); }
  function endCard(t, s) { const u = t - s.t0; if (SET === 2) return burst(t, "#3B2A8C", "#120E2E") + twinkles(t) + TF(960, 330, spring(t, s.t0 + .05, .5), big(0, 50, "The theme map", 130, P.sun, 18))
      + [["LIGHT", "Shrink Ray"], ["WATER CYCLE · MATTER", "Bubble Pop"], ["LIFE CYCLES", "Sparkle Warp"], ["HEAT", "Heat Wave"], ["ELECTRICITY", "Spark Zap"], ["PLANT & BODY SYSTEMS", "Flow Rush"]].map(([a, b], i) =>
        TF(500 + (i % 2) * 920, 560 + Math.floor(i / 2) * 150, spring(t, s.t0 + .15 + .07 * i, .5) * (1 + .02 * Math.sin(u * 6 + i)), tpill(0, 0, `${a}: ${b}`, 44, ["#FFC83A", "#7FE3C4", "#FF8FB1", "#FF9838", "#BFF4FF", "#9FD8FF"][i], P.ink, { w: 700 }))).join("");
    return burst(t, "#3B2A8C", "#120E2E") + twinkles(t) + TF(960, 380, spring(t, s.t0 + .05, .5), big(0, 50, "Which one?", 150, P.sun, 18))
      + LET.map((l, i) => TF(480 + i * 480, 700, spring(t, s.t0 + .2 + .12 * i, .5) * (1 + .03 * Math.sin(u * 6 + i)), tpill(0, 0, `${l}  ${TRX.name(TRX.styles[i])}`, 54, ["#FFC83A", "#7FE3C4", "#FF8FB1"][i], P.ink, { w: 700 }))).join(""); }
  const dyn = () => document.getElementById("dyn");
  window.PV = { SEG, END, segAt };
  window.render = (t) => { t = Math.max(0, Math.min(END - .001, t)); const F = frameOf(t);
    if (F.card) { dyn().innerHTML = F.card; return; }
    window._S = F.scene; window._T = F.te; window._BP = {}; window._SAID = {}; window._BUBAT = null; window._DIR = null; window._DINV = null;
    window.SHELF_AWAY = () => F.away;
    dyn().innerHTML = F.body + HUD(F.te) + shelf(F.te, F.scene) + GRADE(); };
  // the soundtrack's plan (preview seconds): the voice clips (EP13's own takes), the transition sounds (TRX.cue), the card stings
  const V = [], X = [], CARDS = [];
  for (const s of SEG) { if (s.k === "card" || s.k === "end") CARDS.push(s.t0);
    if (s.k === "shrink") { const L = TL.lines.r101; V.push({ id: "r101", at: s.t0 + (L.t - SH0), from: 0, to: L.end - L.t + .05 }); X.push(TRX.cue("shrink", s.st, s.t0 + LS)); }
    if (s.k === "pop") { const L = TL.lines.r109, a = L.words[0].a - .06; V.push({ id: "r109", at: s.t0 + (a - PO0), from: a - L.t, to: L.end - L.t }); X.push(TRX.cue("pop", s.st, s.t0 + LP)); } }
  window.PV_AUDIO = { END, voice: V, sfx: X, cards: CARDS, seg: SEG.map((s) => ({ k: s.k, st: s.st, t0: s.t0, t1: s.t1, trx: s.k === "shrink" ? s.t0 + LS : s.k === "pop" ? s.t0 + LP : null, d: s.d || 0 })) };
})();
