"""make_voice.py (Instagram Reel 1 "Wet clothes and wind", 25 Dec 2026): Pip's and Momo's lines with the Explained kit's own buddy recipe
(p6ep08ex/make_voice.py buddy(): characters/sprites/voice_maker.CHARACTERS, -18 dB RMS), plus Dr Shortcut's Higgsfield "John" recording
(dropped in as voice_ext/dr1.mp3 by hand: text2speech_v2, elevenlabs, preset John; converted here to mono 48 kHz wav).
  /home/user/heart-tts/venv/bin/python make_voice.py [speed factor, default 1.0 = the kit voices at their own pace; the episodes use .88]
Writes $VOICE (default /home/user/render_store/reels/reel1/voice)/<id>.wav + <id>.json {who, text, dur, fps, mouth, open, sents: [[a, b], ...]}."""
import os, sys, json, subprocess, re, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); KIT = os.path.join(H, "..", ".."); SPR = os.path.join(KIT, "characters", "sprites")
sys.path.insert(0, SPR); sys.path.insert(0, KIT)
import voice_maker as vm, talk_voice as tv
from sg_pron import needs_fix, speak_line
V = os.environ.get("VOICE", "/home/user/render_store/reels/reel1/voice"); os.makedirs(V, exist_ok=True); D = "/home/user/heart-tts"; SR = 24000
SPD = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0
LINES = [("dr1", "dr", "Why do clothes dry faster on a windy day? Easy. Because it is windy. Done!"),
         ("p1", "pip", "The question says why. What does the wind do?"),
         ("m1", "momo", "Look, the shirt in the wind dried first."),
         ("p2", "pip", "The wind carries the water vapour away, so more water can evaporate!")]
class _FixK:
    def __init__(self, k): self.k = k
    def create(self, text, voice="af_heart", speed=1.0, lang="en-us", **kw):
        if not kw.get("is_phonemes") and needs_fix(text): return speak_line(self.k, text, voice=voice, speed=speed, lang=lang)
        return self.k.create(text, voice=voice, speed=speed, lang=lang, **kw)
    def __getattr__(self, n): return getattr(self.k, n)
_k = None
def K():
    global _k
    if _k is None: _k = _FixK(vm.load(D + "/kokoro.onnx", D + "/voices.bin"))
    return _k
def buddy(who, text, gap=.16):   # the kit's recipe (p6ep08ex make_voice.py buddy()), speed x SPD instead of x .88
    c = dict(vm.CHARACTERS[who]); c["speed"] = c["speed"] * SPD
    x, sr = vm.speak(K(), text, c, gap=gap + .06, para_gap=0)
    idx = np.where(np.abs(x) > .01)[0]; x = x[max(0, idx[0] - 240): idx[-1] + 2400].astype(np.float64)
    sp = x[np.abs(x) > .003]; return np.clip(x * (10 ** (-18 / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98), sr
def up48(x, sr):
    if sr == 48000: return x
    n = int(len(x) * 48000 / sr); X = np.fft.rfft(x); Y = np.zeros(n // 2 + 1, complex); m = min(len(X), len(Y)); Y[:m] = X[:m]
    return np.fft.irfft(Y, n) * (n / len(x))
def sentences(x, sr, n):
    """the n sentence spans, found as the n-1 longest pauses (the sentences are separated by the recipe's gaps)"""
    hop = sr // 100; e = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)]); on = e > 10 ** (-42 / 20)
    idx = np.where(on)[0]; a0, b0 = idx[0], idx[-1]; gaps = []; i = a0
    while i < b0:
        if not on[i]:
            j = i
            while j < b0 and not on[j]: j += 1
            gaps.append((j - i, i, j)); i = j
        else: i += 1
    cut = sorted(sorted(gaps, reverse=True)[: n - 1], key=lambda g: g[1]); spans = []; s = a0
    for _, i, j in cut: spans.append([round(s / 100, 3), round(i / 100, 3)]); s = j
    spans.append([round(s / 100, 3), round((b0 + 1) / 100, 3)]); return spans
for id, who, text in LINES:
    f = f"{V}/{id}.wav"
    if who == "dr":
        src = f"{V}/../voice_ext/{id}.mp3"
        y = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
        x = np.frombuffer(y, np.float32).astype(np.float64); idx = np.where(np.abs(x) > .01)[0]; x = x[max(0, idx[0] - 480): idx[-1] + 4800]
        sp = x[np.abs(x) > .003]; x = np.clip(x * (10 ** (-18 / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98)
    else:
        x, sr = buddy(who, text); x = up48(np.asarray(x, np.float64), sr)
    sf.write(f, x.astype(np.float32), 48000, subtype="PCM_16")
    n = len([p for p in re.split(r"(?<=[.!?])\s+", text) if p.strip()])
    op, lv = tv.envelope(x, 48000); lvl = tv.level(x, 48000, op)
    json.dump({"who": who, "text": text, "dur": round(len(x) / 48000, 3), "fps": 30, "speed": SPD, "sents": sentences(x, 48000, n),
               "open": [round(float(v), 2) for v in op], "mouth": tv.mouth_track(lvl)}, open(f"{V}/{id}.json", "w"))
    print(id, who, round(len(x) / 48000, 2), "s", json.load(open(f"{V}/{id}.json"))["sents"], flush=True)
