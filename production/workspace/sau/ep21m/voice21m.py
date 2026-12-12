"""ep21m/voice21m.py (ep24/voice24.py copied for EP21 "Monsoon Surge"): every spoken line -> <aud>/<id>.wav (24 kHz mono, as voice.py), plus ep21m/mouth21m.js (the buddies' lip-sync).
  Heart  = voice.py's recipe exactly (Kokoro af_heart, speed .94, pitch swing x1.6, .57 s between sentences, -21.7 dB; "excited": brighter).
           "soft" (the BE THE THING journey): speed .86, .9 s between sentences, 2.5 dB quieter.
  Pip / Momo / Basil = the saved Character Voice Kit recipes (explained2/characters/sprites/voice_maker.py CHARACTERS),
           12% slower and -18 dB RMS as in the Explained episodes, resampled to 24 kHz.
  Names on the teacher's pronunciation list go through explained2/sg_pron.py.
  EP21 FIXES (the voice step only; captions and alignment keep the real spelling; Kokoro phonemes checked 11 Dec 2026). The words below
  are given exact phonemes through explained2/sg_pron.py's own phoneme path (its FIX table is extended IN MEMORY here; sg_pron.py is not edited):
    "Bidadari"     Kokoro's own: baɪdɐdˈɑːɹɹi ("bye-duh-DAR-ee")  -> bˌiːdɑːdˈɑːɹi ("bee-dah-DAH-ree")
    "Kallang"      Kokoro's own: kˈælæŋ ("KAL-ang")              -> kˈɑːlɑːŋ ("KAH-lahng")
    "Pulau Tekong" Kokoro's own: pjˈʊlaʊ tˈɛkɑːŋ ("PYOO-lao")     -> pˈuːlaʊ, tɛkˈɔːŋ ("POO-lao, teh-KONG"; "Pulau" as approved for Pulau Semakau)
    "Tamil Nadu"   Kokoro's own: tˈæmɪl nˈɑːduː ("TAM-il")        -> tˈɑːmɪl nˈɑːduː ("TAH-mil NAH-doo", as EP24)
    "PUB's"        Kokoro's own: pˈʌbz ("pubs")                    -> pˌiːjˌuːbˈiːz ("P-U-B's", said as letters as the script asks)
    Kokoro's own sounds are right for: Pelton (pˈɛltən "PEL-tun"), Marina Barrage (mɚɹˈiːnə bɚɹˈɑːʒ "ba-RAHZH"), Chennai (tʃˈɛnaɪ "CHEN-eye"),
    monsoon (mɔnsˈuːn), Sure-O-Matic (ʃˈʊɹɹˈoʊmˈæɾɪk, as EP20), reservoir, Arizona, atmospheric. MSS and NOAA are never spoken (cards only).
  EP17-EP24 also keep the mouth of Heart's "Now you know!" (MOUTH.nyk, who "all"): the buddies say it with her at the end, then cheer.
    /home/user/heart-tts/venv/bin/python ep21m/voice21m.py ep21m/ep21m_segments.json ep21m/aud      (from workspace/sau)"""
import sys, json, os, re, hashlib, numpy as np, soundfile as sf, parselmouth
from parselmouth.praat import call
HERE = os.path.dirname(os.path.abspath(__file__)); EX = os.path.join(HERE, '..', '..', 'explained2')
sys.path.insert(0, EX); sys.path.insert(0, os.path.join(EX, 'characters', 'sprites'))
from sg_pron import needs_fix, speak_line
import voice_maker as vm
D = '/home/user/heart-tts'; SR = 24000; FPS = 30
k = vm.load(D + '/kokoro.onnx', D + '/voices.bin')
spec = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out + '/sent', exist_ok=True)
RESPELL = {}   # EP21: phonemes instead (below)
import sg_pron
sg_pron.FIX.update({'Bidadari': {'ph': 'bˌiːdɑːdˈɑːɹi'}, 'Kallang': {'ph': 'kˈɑːlɑːŋ'}, 'Pulau Tekong': {'ph': 'pˈuːlaʊ, tɛkˈɔːŋ'}, 'Tamil Nadu': {'ph': 'tˈɑːmɪl nˈɑːduː'}, "PUB's": {'ph': 'pˌiːjˌuːbˈiːz'}})   # EP21, in memory only
def say(t):
    for a, b in RESPELL.items(): t = t.replace(a, b)
    return t
def sents(t): return [p for p in re.split(r'(?<=[.!?])\s+', say(t).replace('TheOneApp', 'The One App')) if p.strip()]
def heart(s):
    ex, soft = bool(s.get('excited')), bool(s.get('soft'))
    speed, swing, shift, gain = (1.02, 2.2, 2 ** (3 / 12), 3.0) if ex else ((0.86, 1.6, 1.0, -2.5) if soft else (0.94, 1.6, 1.0, 0.0))
    gap = 0.9 if soft else 0.57; parts = []
    for i, p in enumerate(sents(s['text'])):
        f = f"{out}/sent/{s['id']}_{i:02d}_{'s' if soft else 'x' if ex else 'n'}_{hashlib.md5(p.encode()).hexdigest()[:8]}.wav"   # keyed by the sentence's words
        if not os.path.exists(f):
            a, sr = speak_line(k, p, voice='af_heart', speed=speed) if needs_fix(p) else k.create(p, voice='af_heart', speed=speed, lang='en-us')
            x = a.astype(np.float64); snd = parselmouth.Sound(x, SR); m = call(snd, 'To Manipulation', 0.01, 120, 500); pt = call(m, 'Extract pitch tier')
            med = call(snd.to_pitch(time_step=0.01, pitch_floor=120, pitch_ceiling=500), 'Get quantile', 0, 0, 0.5, 'Hertz')
            call(pt, 'Formula', f'{med * shift} * 2 ^ ({swing} * log2(self / {med}))'); call([pt, m], 'Replace pitch tier')
            x = call(m, 'Get resynthesis (overlap-add)').values[0]; idx = np.where(np.abs(x) > 0.01)[0]; x = x[max(0, idx[0] - 120): idx[-1] + 240]
            sf.write(f, x.astype(np.float32), SR)
        x, _ = sf.read(f); parts += [x, np.zeros(int(SR * gap))]
    x = np.concatenate(parts[:-1]); sp = x[np.abs(x) > 0.003]
    return np.clip(x * (10 ** ((-21.7 + gain) / 20) / np.sqrt(np.mean(sp ** 2))), -0.98, 0.98)
def resample(x, sr, to):
    if sr == to: return x
    n = int(len(x) * to / sr); X = np.fft.rfft(x); Y = np.zeros(n // 2 + 1, complex); m = min(len(X), len(Y)); Y[:m] = X[:m]
    return np.fft.irfft(Y, n) * (n / len(x))
def buddy(who, text):
    c = dict(vm.CHARACTERS[who]); c['speed'] = c['speed'] * .88
    x, sr = vm.speak(KB, say(text), c, gap=.22, para_gap=0); x = x.astype(np.float64)
    idx = np.where(np.abs(x) > .01)[0]; x = x[max(0, idx[0] - 240): idx[-1] + 2400]; x = resample(x, sr, SR)
    sp = x[np.abs(x) > .003]; return np.clip(x * (10 ** (-18 / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98)
def mouth(x):
    """0 closed, 1 half, 2 wide per frame (30 fps): loudness against the line's loud parts, with a 2-frame minimum hold"""
    hop = SR // FPS; n = int(np.ceil(len(x) / hop)); y = np.concatenate([x, np.zeros(n * hop - len(x) + hop)])
    db = np.array([20 * np.log10(np.sqrt(np.mean(y[i * hop:(i + 1) * hop] ** 2)) + 1e-9) for i in range(n)])
    top = np.percentile(db[db > -55], 90) if (db > -55).any() else -20; lv = np.clip((db - (top - 24)) / 24, 0, 1)
    m = np.where(lv > .62, 2, np.where(lv > .22, 1, 0)); o = m.copy()
    for i in range(1, n):
        if o[i] != o[i - 1] and i >= 2 and o[i - 1] != o[i - 2]: o[i] = o[i - 1]
    return [int(v) for v in o]
class _KB:   # the buddies' lines go through the same phoneme fixes
    def get_voice_style(self, v): return k.get_voice_style(v)
    def create(self, s, **kw):
        if needs_fix(s): return k.create(sg_pron.to_phonemes(s, kw.get('lang', 'en-us')), is_phonemes=True, **kw)
        return k.create(s, **kw)
KB = _KB()
MOUTH = {}
for s in spec['segments']:
    if s.get('silent'): continue
    who = s.get('who', 'heart'); f = f"{out}/{s['id']}.wav"; meta = f"{out}/{s['id']}.txt"; key = who + '|' + str(s.get('soft')) + '|' + s['text'] + ('|pad%s' % s['pad_to'] if s.get('pad_to') else '')
    if os.path.exists(f) and os.path.exists(meta) and open(meta).read() == key: x, _ = sf.read(f)
    else:
        x = heart(s) if who == 'heart' else buddy(who, s['text'])
        if s.get('pad_to'):   # 12 Dec: a line that lost its sound word keeps its old length: silence first, where the word was (the sfx plays there)
            x = np.concatenate([np.zeros(max(0, int(round(s['pad_to'] * SR)) - len(x))), x])
        sf.write(f, x.astype(np.float32), SR, subtype='PCM_16'); open(meta, 'w').write(key)
    if who != 'heart': MOUTH[s['id']] = {'who': who, 'm': mouth(x)}
    if s['id'] == 'nyk': MOUTH['nyk'] = {'who': 'all', 'm': mouth(x)}     # EP17-EP24: the buddies join in on "Now you know!"
    print(s['id'], who, round(len(x) / SR, 2), flush=True)
# EP21: one lip-sync file for the episode and both Shorts (Short 2 has its own cut of Pip's line, "pip2s"): merged by line id
MF = os.path.join(HERE, 'mouth21m.js'); OLD = {}
if os.path.exists(MF): src = open(MF).read(); OLD = json.loads(src[src.index('=') + 1: src.rindex(';')])
if os.path.basename(out.rstrip('/')) != 'aud': MOUTH = {k: v for k, v in MOUTH.items() if k not in OLD or k == 'nyk' and False}
OLD.update(MOUTH); open(MF, 'w').write('window.MOUTH = ' + json.dumps(OLD, separators=(',', ':')) + ';\n')
