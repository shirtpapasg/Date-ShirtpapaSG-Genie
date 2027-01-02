"""make_voice.py (Instagram Reels 2-7, 25 Dec 2026): reel 1's make_voice.py made shared. The buddies (Pip, Basil, Momo) with the Explained
kit's buddy recipe (characters/sprites/voice_maker.CHARACTERS, -18 dB RMS, the kit voices at their own pace); GLITCH with his recipe from the
newest Explained episode that has him (P4 EP8, p4ep08ex/make_voice.py: bm_lewis + bm_george, then glitch_fx: the pitch stepped to semitones,
a 3.1 ms comb, a faint 70 Hz ring); Dr Shortcut's Higgsfield "John" recording (voice_ext/<id>.mp3, one line per request; mono 48 kHz here).
  /home/user/heart-tts/venv/bin/python reels/common/make_voice.py <reel number> [speed factor, default 1.0]
Writes /home/user/render_store/reels/reel<N>/voice/<id>.wav + <id>.json {who, text, say, dur, fps, mouth, open, sents}."""
import os, sys, json, subprocess, re, numpy as np, soundfile as sf
H = os.path.dirname(os.path.abspath(__file__)); KIT = os.path.join(H, "..", ".."); SPR = os.path.join(KIT, "characters", "sprites")
sys.path.insert(0, SPR); sys.path.insert(0, KIT)
import voice_maker as vm, talk_voice as tv, parselmouth
from parselmouth.praat import call
from sg_pron import needs_fix, speak_line
REEL = int(sys.argv[1]); SPD = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
V = os.environ.get("VOICE", f"/home/user/render_store/reels/reel{REEL}/voice"); os.makedirs(V, exist_ok=True); D = "/home/user/heart-tts"
# (id, who, the words on screen [, the words spoken when they differ: "25 °C" is read out])
LINES = {
 2: [("g1", "glitch", "Torch moves closer. Shadow gets smaller. Computed!"),
     ("b1", "basil", "Yes! Closer is smaller!"),
     ("m1", "momo", "It's getting bigger!"),
     ("b2", "basil", "Oh. The toy is blocking more of the light now.")],
 3: [("b1", "basil", "Metal spoon feels colder. So metal is colder!"),
     ("p1", "pip", "Both spoons are 25 °C.", "Both spoons are twenty-five degrees Celsius."),
     ("m1", "momo", "Then why does the metal feel colder on my paw?"),
     ("p2", "pip", "Metal is a better conductor of heat. It takes heat from your paw faster.")],
 4: [("dr1", "dr", "All plants need light. Write that for every plant question!"),
     ("m1", "momo", "But seeds are buried in the soil. It's dark down there."),
     ("b1", "basil", "Then where does the seed get food at first?"),
     ("m2", "momo", "From the food stored inside it! Light matters once the green leaves come out.")],
 5: [("g1", "glitch", "One bulb blows. All bulbs go out. Always!"),
     ("p1", "pip", "Always? Look at these two circuits."),
     ("b1", "basil", "Here there's only one path. Break it and it all stops."),
     ("p2", "pip", "And in this one, each bulb has its own path. That path is still closed.")],
 6: [("b1", "basil", "Faster! Towels keep things warm."),
     ("m1", "momo", "Does a towel make heat?"),
     ("b2", "basil", "...No. It just stops heat from getting out of me.", "No. It just stops heat from getting out of me."),
     ("p1", "pip", "So it stops heat getting into the ice too. It traps air, and air is a poor conductor of heat.")],
 7: [("dr1", "dr", "Tell them: plants take in oxygen only at night."),
     ("g1", "glitch", "Only at night!"),
     ("p1", "pip", "Momo, when do you breathe?"),
     ("m1", "momo", "All the time! Even in the day."),
     ("p2", "pip", "Plants respire all the time too. In the light, they also photosynthesise.")]}[REEL]
vm.CHARACTERS["glitch"] = dict(desc="GLITCH the Robot: pompous, precise, a light vocoder edge", mix={"bm_lewis": .6, "bm_george": .4}, speed=1.0, formant=1.0, median=138, range=.55)
def glitch_fx(x, sr, step=1.0, comb=.28, ring=.10):   # p4ep08ex/make_voice.py, unchanged
    x = np.asarray(x, np.float64); snd = parselmouth.Sound(x, sr); mm = call(snd, "To Manipulation", 0.01, 70, 400); pt = call(mm, "Extract pitch tier")
    med = call(snd.to_pitch(time_step=0.01, pitch_floor=70, pitch_ceiling=400), "Get quantile", 0, 0, 0.5, "Hertz")
    call(pt, "Formula", f"{med} * 2 ^ (round(12 * log2(self / {med}) / {step}) * {step} / 12)"); call([pt, mm], "Replace pitch tier")
    y = call(mm, "Get resynthesis (overlap-add)").values[0]; d = int(.0031 * sr); yc = y.copy(); yc[d:] += comb * y[:-d]
    tt = np.arange(len(yc)) / sr; yc = yc * (1 - ring) + ring * yc * np.sin(2 * np.pi * 70 * tt)
    sp = yc[np.abs(yc) > .003]; return np.clip(yc * (10 ** (-18 / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98)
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
def buddy(who, text, gap=.16):
    c = dict(vm.CHARACTERS[who]); c["speed"] = c["speed"] * SPD
    x, sr = vm.speak(K(), text, c, gap=gap + .06, para_gap=0)
    idx = np.where(np.abs(x) > .01)[0]; x = x[max(0, idx[0] - 240): idx[-1] + 2400].astype(np.float64)
    sp = x[np.abs(x) > .003]; return np.clip(x * (10 ** (-18 / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98), sr
def up48(x, sr):
    if sr == 48000: return x
    n = int(len(x) * 48000 / sr); X = np.fft.rfft(x); Y = np.zeros(n // 2 + 1, complex); m = min(len(X), len(Y)); Y[:m] = X[:m]
    return np.fft.irfft(Y, n) * (n / len(x))
def sentences(x, sr, n):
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
only = os.environ.get("ONLY", "").split(",") if os.environ.get("ONLY") else None
for L in LINES:
    id, who, text = L[:3]; say = L[3] if len(L) > 3 else text
    if only and id not in only: continue
    f = f"{V}/{id}.wav"
    if who == "dr":
        src = f"{V}/../voice_ext/{id}.mp3"
        y = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", src, "-ac", "1", "-ar", "48000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
        x = np.frombuffer(y, np.float32).astype(np.float64); idx = np.where(np.abs(x) > .01)[0]; x = x[max(0, idx[0] - 480): idx[-1] + 4800]
        sp = x[np.abs(x) > .003]; x = np.clip(x * (10 ** (-18 / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98)
    else:
        x, sr = buddy(who, say)
        if who == "glitch": x = glitch_fx(x, sr)
        x = up48(np.asarray(x, np.float64), sr)
    sf.write(f, x.astype(np.float32), 48000, subtype="PCM_16")
    n = len([p for p in re.split(r"(?<=[.!?:])\s+", say) if p.strip()])
    op, lv = tv.envelope(x, 48000); lvl = tv.level(x, 48000, op)
    json.dump({"who": who, "text": text, "say": say, "dur": round(len(x) / 48000, 3), "fps": 30, "speed": SPD, "sents": sentences(x, 48000, n),
               "open": [round(float(v), 2) for v in op], "mouth": tv.mouth_track(lvl)}, open(f"{V}/{id}.json", "w"))
    print(REEL, id, who, round(len(x) / 48000, 2), "s", json.load(open(f"{V}/{id}.json"))["sents"], flush=True)
