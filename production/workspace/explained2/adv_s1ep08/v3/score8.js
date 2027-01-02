// score8.js: the music of Adventure S1 EP8 "Shipwreck!" (v3 build), made with the Adventure series' own music engine (audio/dsp, audio/instruments,
// audio/mix and music.js of explained2/adv_s1ep07: the series instruments: music box, pizzicato, soft pads, timpani, electric piano).
// Teacher, 2 Jan 2027: "there is also missing background music... there's always a music at the background". So: music under the WHOLE episode,
// first second to the last, no silent gap; only its level changes (build3.py ducks it under every voice line).
// ORIGINAL notes written for this episode (not Kampong Walk, not a copy of an existing song). One bar clock for the whole film (112 BPM, as the
// series), every bed laid on the same grid, every change of bed a 0.8 s crossfade on that grid:
//   storm   A minor (Am | F | Dm | E): pizzicato in driving eighths, a soft kick on 1 and 3, a wood tick on 2 and 4, a low string pad that
//           rises over four bars, a timpani every four bars, a short falling music-box call every other four bars. Tense and driving.
//   island  D minor (Dm | Bb | Gm | A): a slow pad, pizzicato on 1 and 3, a three-note falling music-box figure every other bar. Calmer, uneasy.
//   calm    the series calm bed (one soft chord a bar, a pizzicato root, a music-box note on beat 3), here C | Am | F | G: under explanations.
//   warm    C major (C | G | Am | F | C | Em | F | G): electric-piano offbeats, a pizzicato bass that walks, a shaker, an 8-bar music-box tune.
//   node score8.js regions.json music.wav      regions.json = {end, beds: {storm: [[a, b], ...], island: [...], calm: [...], warm: [...]}}
const path = require('path'), fs = require('fs');
const ENG = process.env.ADV_ENGINE || '/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep07';
const { SR, Bus, reverb } = require(path.join(ENG, 'audio/dsp')); const I = require(path.join(ENG, 'audio/instruments')); const MIX = require(path.join(ENG, 'audio/mix')); const { m } = require(path.join(ENG, 'music'));
const REG = JSON.parse(fs.readFileSync(process.argv[2])), OUTF = process.argv[3];
const DUR = REG.end + .5, N = Math.ceil(DUR * SR), BPM = 112, BEAT = 60 / BPM, BAR = 4 * BEAT, FADE = .8;
const out = new Bus(N), verb = new Bus(N);
function envelope(regs) { const e = new Float32Array(N); for (const [a, b] of regs) { const i0 = Math.max(0, Math.round((a - FADE / 2) * SR)), i1 = Math.min(N, Math.round((b + FADE / 2) * SR));
    for (let i = i0; i < i1; i++) { const t = i / SR, g = Math.min(1, (t - (a - FADE / 2)) / FADE, ((b + FADE / 2) - t) / FADE); if (g > e[i]) e[i] = g; } } return e; }
const barsIn = (regs) => { const s = new Set(); for (const [a, b] of regs) for (let k = Math.floor((a - FADE) / BAR); k * BAR < b + FADE; k++) if (k >= 0) s.add(k); return [...s].sort((x, y) => x - y); };
const K = I.kick({ punch: .5, tail: .2 }), SH = [I.shaker(.6, 31), I.shaker(.9, 32)];
const mb = (bus, n, t, g, decay = 1.2, pan = .15) => { const x = I.musicBox(typeof n === 'number' ? n : m(n), { decay }); bus.addMono(x, t, g, pan); verb.addMono(x, t, g * .5); };
// ---------- storm (A minor)
const ST = [[45, [57, 60, 64], 3], [41, [57, 60, 65], 4], [38, [57, 62, 65], 3], [40, [56, 59, 64], 4]];
const CALL = [[['E6', 0], ['C6', 1], ['A5', 2], ['B5', 3.5]], [['F6', 0], ['E6', 1], ['C6', 2], ['A5', 3.5]]];
function stormBar(b, k) { const t0 = k * BAR, [root, ch, third] = ST[k % 4], lift = (k % 4) / 4;
  [0, 7, 12, 7, third, 7, 12, 7].forEach((iv, s) => b.addMono(I.pizz(root + 12 + iv, { seed: 70 + s }), t0 + s * BEAT / 2, s === 0 ? .5 : s % 2 ? .3 : .38));
  b.addMono(K, t0, .4); b.addMono(K, t0 + 2 * BEAT, .32);
  for (const s of [1, 3]) b.addMono(I.woodTick(s === 1 ? 1.15 : .8), t0 + s * BEAT, .2, .2);
  ch.forEach((n, i) => { const { L, R } = I.padNote(n - 12, BAR * 1.02, { cutoff: 600 + 900 * lift, attack: .4, release: .5 }); b.addStereo(L, R, t0 + i * .01, .075); });
  if (k % 4 === 0) b.addMono(I.timpani(root + 12, { decay: 1.0 }), t0, .34);
  if (k % 8 === 3 || k % 8 === 7) for (const [n, at] of CALL[k % 8 === 3 ? 0 : 1]) mb(b, n, t0 + at * BEAT, .1, .9); }
// ---------- island (D minor)
const IS = [[38, [62, 65, 69]], [34, [62, 65, 70]], [31, [62, 67, 70]], [33, [61, 64, 69]]];
const FIG = [['A5', 'F5', 'D5'], ['Bb5', 'F5', 'D5'], ['Bb5', 'G5', 'D5'], ['A5', 'E5', 'C#5']];
function islandBar(b, k) { const t0 = k * BAR, [root, ch] = IS[k % 4];
  ch.forEach((n) => { const { L, R } = I.padNote(n - 12, BAR * 1.0, { cutoff: 800, attack: .6, release: 1.1 }); b.addStereo(L, R, t0, .085); });
  b.addMono(I.pizz(root + 12, { seed: k }), t0, .36); b.addMono(I.pizz(root + 19, { seed: k + 3 }), t0 + 2 * BEAT, .26);
  if (k % 2 === 0) FIG[k % 4].forEach((n, i) => mb(b, n, t0 + (1 + i) * BEAT, .1, 1.5)); }
// ---------- calm (the series calm bed, C major)
const CA = [[36, [60, 64, 67]], [33, [60, 64, 69]], [29, [60, 65, 69]], [31, [59, 62, 67]]];
function calmBar(b, k) { const t0 = k * BAR, [root, ch] = CA[k % 4];
  for (const n of ch) { const { L, R } = I.padNote(n, BAR * .95, { cutoff: 900, attack: .5, release: 1.2 }); b.addStereo(L, R, t0, .085); }
  b.addMono(I.pizz(root + 12, { seed: k }), t0, .34); b.addMono(I.pizz(root + 24, { seed: k + 5 }), t0 + 3 * BEAT, .2); mb(b, ch[k % 3] + 12, t0 + 2 * BEAT, .13, 1.2, .2); }
// ---------- warm (C major, the ending)
const WA = [[36, [64, 67, 72]], [31, [62, 67, 71]], [33, [64, 69, 72]], [29, [65, 69, 72]], [36, [64, 67, 72]], [28, [64, 67, 71]], [29, [65, 69, 72]], [31, [62, 67, 71]]];
const TUNE = [[['E5', 0, 2], ['G5', 2, 2], ['C6', 4, 2], ['B5', 6, 2]], [['D6', 0, 3], ['B5', 3, 1], ['G5', 4, 4]], [['C6', 0, 2], ['A5', 2, 2], ['E5', 4, 2], ['A5', 6, 2]], [['A5', 0, 2], ['G5', 2, 1], ['F5', 3, 1], ['A5', 4, 4]],
  [['E5', 0, 2], ['G5', 2, 2], ['C6', 4, 2], ['E6', 6, 2]], [['D6', 0, 2], ['B5', 2, 2], ['G5', 4, 2], ['B5', 6, 2]], [['C6', 0, 2], ['A5', 2, 2], ['F5', 4, 2], ['A5', 6, 2]], [['G5', 0, 3], ['B5', 3, 1], ['D6', 4, 4]]];
function warmBar(b, k) { const t0 = k * BAR, [root, ch] = WA[k % 8];
  for (const s of [1, 3, 5, 7]) ch.forEach((n) => b.addMono(I.epiano(n, .3, { index: 1.3, decay: .7 }), t0 + s * BEAT / 2, .05, -.15));
  [[0, 0], [1.5, 7], [2, 12], [3, 7]].forEach(([at, iv], i) => b.addMono(I.pizz(root + 12 + iv, { seed: 40 + i }), t0 + at * BEAT, i === 0 ? .5 : .36));
  for (let s = 0; s < 8; s++) b.addMono(SH[s % 2], t0 + s * BEAT / 2, s % 2 ? .05 : .035, .3);
  for (const [n, s, d] of TUNE[k % 8]) mb(b, n, t0 + s * BEAT / 2, .15, .9 + .15 * d); }
// ---------- lay each bed on the one grid, shape it with its envelope, sum
const BEDS = { storm: [stormBar, 1.0], island: [islandBar, 1.9], calm: [calmBar, 1.7], warm: [warmBar, 1.0] };   // the sparse beds are lifted so that every bed is clearly heard between lines
const vsum = new Bus(N);
for (const [name, [fn, gain]] of Object.entries(BEDS)) { const regs = REG.beds[name] || []; if (!regs.length) continue;
  const b = new Bus(N), v0 = new Float32Array(verb.L), v1 = new Float32Array(verb.R); verb.L.fill(0); verb.R.fill(0);
  for (const k of barsIn(regs)) fn(b, k);
  const e = envelope(regs);
  for (let i = 0; i < N; i++) { const g = e[i] * e[i] * (3 - 2 * e[i]) * gain; out.L[i] += b.L[i] * g; out.R[i] += b.R[i] * g; vsum.L[i] += verb.L[i] * g; vsum.R[i] += verb.R[i] * g; }
  verb.L.set(v0); verb.R.set(v1); console.log(name, regs.length, 'regions,', barsIn(regs).length, 'bars'); }
reverb(vsum, { room: .7, damp: .4 }).mixInto(out, .9); MIX.highpass(out, 30);
// no silent gap: report the longest stretch where the music (before ducking) is under -60 dBFS
{ let run = 0, worst = 0, at = 0; const w = Math.round(.25 * SR); for (let i = 0; i + w < N - SR; i += w) { let s = 0; for (let j = i; j < i + w; j++) s += out.L[j] * out.L[j] + out.R[j] * out.R[j]; const q = Math.sqrt(s / (2 * w)) < .001;
    run = q ? run + .25 : 0; if (run > worst) { worst = run; at = i / SR; } } console.log('longest stretch of music under -60 dBFS: ' + worst.toFixed(2) + ' s' + (worst ? ' (ending at ' + at.toFixed(1) + ' s)' : '')); }
MIX.writeWav(OUTF, out); console.log('music written', OUTF, DUR.toFixed(1) + ' s');
