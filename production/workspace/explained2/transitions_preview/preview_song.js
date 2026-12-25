// preview_song.js: the preview's soundtrack. out/pv_cues.json (written by render_preview.js from the page's window.PV_AUDIO) ->
// out/pv_mix.wav (-16 LUFS): EP13's own voice takes (Heart's r101, Pip's r109 up to "home!"), the kit's transition sounds
// (../transitions_sfx.js), a soft two-chord pad under the scenes (ducked under the voices) and a marimba sting on each caption card.
const path = require('path'), fs = require('fs');
const { SR, Bus, reverb } = require('./audio/dsp'); const I = require('./audio/instruments'); const MIX = require('./audio/mix'); const { m } = require('../p4ep13ex/music');
const PRE = (process.env.PVSET || '1') === '1' ? 'pv' : 'pv' + process.env.PVSET, C = JSON.parse(fs.readFileSync(path.join(__dirname, 'out', PRE + '_cues.json'))), DUR = C.END + .3, N = Math.ceil(DUR * SR), bus = () => new Bus(N);
const voice = bus(), game = bus(), verb = bus(), pad = bus(), sting = bus();
// voices: a slice [from, to] of each take, 15 ms fades, at its preview time
const VOICE = path.join(__dirname, '..', 'p4ep13ex', 'voice');
for (const v of C.voice) { const b = MIX.loadAudio(path.join(VOICE, v.id + '.wav')), i0 = Math.round(v.from * SR), i1 = Math.min(b.n, Math.round(v.to * SR)), f = Math.round(.015 * SR), L = new Float32Array(i1 - i0), R = new Float32Array(i1 - i0);
  for (let i = i0; i < i1; i++) { const g = Math.min(1, (i - i0) / f, (i1 - i) / f); L[i - i0] = b.L[i] * g; R[i - i0] = b.R[i] * g; } voice.addStereo(L, R, v.at, v.id.startsWith('h') || v.id === 'r101' ? 1 : .78); }
// the transition sounds
const FX = require('../transitions_sfx')(I, { SR, game, verb, m }); for (const e of C.sfx) { if (!FX[e.k]) throw new Error('no sound ' + e.k); FX[e.k](e.t); }
// the cards: a bright marimba run and a music-box ping; the scenes: a soft pad (F, then Bb), never under a card
for (const t of C.cards) { ['C5', 'E5', 'G5', 'C6'].forEach((n, k) => sting.addMono(I.marimba(m(n)), t + .05 + .06 * k, .2)); const x = I.musicBox(m('G6'), { decay: 1.2 }); sting.addMono(x, t + .3, .1); verb.addMono(x, t + .3, .1); }
for (const s of C.seg) if (s.k === 'shrink' || s.k === 'pop') { const ch = s.k === 'shrink' ? ['F3', 'A3', 'C4'] : ['A#2', 'D3', 'F3'];
  ch.forEach((n) => { const x = I.padNote(m(n), s.t1 - s.t0 + .2, { cutoff: 900, attack: .4, release: .4, seed: 7 + m(n) }); pad.addStereo(x.L, x.R, s.t0, .06); }); }
MIX.duck([pad], voice, { depth: .5, release: .3 }); MIX.duck([game], voice, { depth: .2, release: .2 });
const mix = MIX.mixdown({ voice, game, pad, sting, verb: reverb(verb, { room: .7, damp: .4 }) }, { voice: 2.3, game: .75, pad: 1.2, sting: .9, verb: .9 }); MIX.highpass(mix, 30);
MIX.fadeOut(mix, C.END - .35, C.END - .02); const M = MIX.master(mix, .8, .66, { lufs: -16 });
MIX.writeWav(path.join(__dirname, 'out', PRE + '_mix.wav'), mix); console.log('wrote out/' + PRE + '_mix.wav', DUR.toFixed(2), 's', M && M.lufs !== undefined ? M.lufs.toFixed(1) + ' LUFS' : '');
