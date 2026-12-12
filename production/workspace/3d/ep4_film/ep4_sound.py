"""Sound for the EP4 film: every spoken line in the series' own voices, sound effects, rain and music beds.
Voices are the saved recipes of the Explained and Adventure 2D episodes (Kokoro, in /home/user/heart-tts):
Heart (af_heart .94, pitch swing x1.6), Pip / Momo / Basil (Character Voice Kit, 12% slower), Uncle Lim, GLITCH
(robot recipe + glitch_fx). The Farmer, Egg farmer, Ranger and Salesman are NEW guest voices chosen here.
Sound effects come from the 2D series' own library (sau/sfx_lib.py), read only.
  /home/user/heart-tts/venv/bin/python ep4_film/ep4_sound.py voices AUD_DIR          -> AUD_DIR/vNNN.wav + voices.json
  /home/user/heart-tts/venv/bin/python ep4_film/ep4_sound.py mix SHOTS.json AUD_DIR OUT.wav
voices.json holds, per shot, the line's length in seconds and its loudness 24 times a second (drives the mouths)."""
import sys, os, re, json, numpy as np, soundfile as sf, parselmouth
from parselmouth.praat import call
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.join(HERE, "..", ".."); sys.path.insert(0, os.path.join(W, "explained2")); sys.path.insert(0, os.path.join(W, "explained2", "characters", "sprites")); sys.path.insert(0, os.path.join(W, "sau")); sys.path.insert(0, os.path.join(W, "sau", "ep04"))
src = open(os.path.join(HERE, "ep4_script_rows.py")).read(); ns = {}; exec(src[src.index("ACTS = ["):src.index("head = open")], ns); ROWS = [(a, *r) for a, rs in ns["ACTS"] for r in rs]
D = "/home/user/heart-tts"; SR = 24000; MIX = 48000
def resample(x, sr, to):
    if sr == to: return x
    n = int(len(x) * to / sr); X = np.fft.rfft(x); Y = np.zeros(n // 2 + 1, complex); m = min(len(X), len(Y)); Y[:m] = X[:m]; return np.fft.irfft(Y, n) * (n / len(x))
def norm(x, dbv): sp = x[np.abs(x) > .003]; return np.clip(x * (10 ** (dbv / 20) / np.sqrt(np.mean(sp ** 2))), -.98, .98)
def voices(out):
    import voice_maker as vm
    from sg_pron import needs_fix, speak_line
    os.makedirs(out, exist_ok=True); k0 = vm.load(D + "/kokoro.onnx", D + "/voices.bin")
    class FixK:          # names on the teacher's pronunciation list are said her way
        def create(self, text, voice="af_heart", speed=1.0, lang="en-us", **kw):
            if not kw.get("is_phonemes") and needs_fix(text): return speak_line(k0, text, voice=voice, speed=speed, lang=lang)
            return k0.create(text, voice=voice, speed=speed, lang=lang, **kw)
        def __getattr__(self, n): return getattr(k0, n)
    k = FixK(); C = dict(vm.CHARACTERS)
    C["lim"] = dict(mix={"bm_george": .45, "am_michael": .55}, speed=.96, formant=.95, median=112, range=1.15)
    C["glitch"] = dict(mix={"bm_lewis": .6, "bm_george": .4}, speed=1.0, formant=1.0, median=138, range=.55)
    C["farmer"] = dict(mix={"am_eric": .6, "am_michael": .4}, speed=1.0, formant=1.0, median=128, range=1.25)          # new guests (this film)
    C["eggfarmer"] = dict(mix={"bf_emma": .6, "bf_isabella": .4}, speed=.95, formant=.97, median=188, range=1.2)
    C["ranger"] = dict(mix={"af_sarah": .6, "af_bella": .4}, speed=1.02, formant=1.0, median=212, range=1.15)
    C["salesman"] = dict(mix={"am_onyx": .6, "am_fenrir": .4}, speed=1.0, formant=.94, median=104, range=1.35)
    def heart(text):
        parts = []
        for p in [q for q in re.split(r"(?<=[.!?])\s+", text) if q.strip()]:
            a, sr = k.create(p, voice="af_heart", speed=.94, lang="en-us"); x = a.astype(np.float64); snd = parselmouth.Sound(x, SR); m = call(snd, "To Manipulation", 0.01, 120, 500); pt = call(m, "Extract pitch tier")
            med = call(snd.to_pitch(time_step=0.01, pitch_floor=120, pitch_ceiling=500), "Get quantile", 0, 0, 0.5, "Hertz"); call(pt, "Formula", f"{med} * 2 ^ (1.6 * log2(self / {med}))"); call([pt, m], "Replace pitch tier")
            x = call(m, "Get resynthesis (overlap-add)").values[0]; idx = np.where(np.abs(x) > 0.01)[0]; parts += [x[max(0, idx[0] - 120): idx[-1] + 240], np.zeros(int(SR * .5))]
        return norm(np.concatenate(parts[:-1]), -21.7 + 3.7)
    def glitch_fx(x, sr, step=1.0, comb=.28, ring=.10):
        x = np.asarray(x, np.float64); snd = parselmouth.Sound(x, sr); mm = call(snd, "To Manipulation", 0.01, 70, 400); pt = call(mm, "Extract pitch tier"); med = call(snd.to_pitch(time_step=0.01, pitch_floor=70, pitch_ceiling=400), "Get quantile", 0, 0, 0.5, "Hertz")
        call(pt, "Formula", f"{med} * 2 ^ (round(12 * log2(self / {med}) / {step}) * {step} / 12)"); call([pt, mm], "Replace pitch tier"); y = call(mm, "Get resynthesis (overlap-add)").values[0]; d = int(.0031 * sr); yc = y.copy(); yc[d:] += comb * y[:-d]
        tt = np.arange(len(yc)) / sr; return yc * (1 - ring) + ring * yc * np.sin(2 * np.pi * 70 * tt)
    def char(who, text):
        c = dict(C[who]); c["speed"] = c["speed"] * .88; x, sr = vm.speak(k, text, c, gap=.22, para_gap=0); x = resample(x.astype(np.float64), sr, SR)
        if who == "glitch": x = glitch_fx(x, SR)
        idx = np.where(np.abs(x) > 0.01)[0]; return norm(x[max(0, idx[0] - 120): idx[-1] + 480], -18)
    KEY = {"Pip": "pip", "Momo": "momo", "Basil": "basil", "GLITCH": "glitch", "Uncle Lim": "lim", "Farmer": "farmer", "Egg farmer": "eggfarmer", "Ranger": "ranger", "Salesman": "salesman"}; meta = {}
    for si, (act, dur, who, line, note) in enumerate(ROWS):
        if who not in KEY and who != "Heart" or not line.strip(): continue
        f = os.path.join(out, "v%03d.wav" % si); text = line.replace("GLITCH", "Glitch").replace("TheOneApp", "The One App")
        if not os.path.exists(f): sf.write(f, (heart(text) if who == "Heart" else char(KEY[who], text)).astype(np.float32), SR)
        x, _ = sf.read(f); h = SR // 24; env = [float(np.sqrt(np.mean(x[i:i + h] ** 2))) for i in range(0, len(x), h)]; pk = max(1e-6, float(np.percentile(env, 95)))
        meta[si] = dict(dur=round(len(x) / SR, 3), env=[round(min(1.0, e / pk), 3) for e in env], who=who); print("%3d %-10s %.2f s (row %.1f s) %s" % (si, who, len(x) / SR, dur, line[:60]), flush=True)
    json.dump(meta, open(os.path.join(out, "voices.json"), "w")); over = [s for s, m in meta.items() if m["dur"] + 0.45 > ROWS[s][1]]; print("VOICES done: %d lines, %d longer than their row (those shots are lengthened)" % (len(meta), len(over)))
def mix(shots_json, aud, outwav):
    import sfx_lib as L, sfx_ep04
    from sfx_lib import blip, put, fade, noise, filt
    d = json.load(open(shots_json)); fps = d["fps"]; total = d["total"] / fps; N = int((total + 1.0) * MIX); buf = np.zeros(N); vbuf = np.zeros(N); cache = {}
    def snd(name):
        if name not in cache: cache[name] = resample(np.asarray(L.render(name), np.float64), L.SR, MIX)
        return cache[name]
    def add(x, at, g=1.0):
        i = int(at * MIX); x = x[:max(0, N - i)]; buf[i:i + len(x)] += g * x
    def own(kind):          # small effects the library has no name for
        S = L.SR
        if kind == "squeak": x = np.zeros(int(.5 * S)); put(x, blip(2100, .11, .9), 0.0, .8); put(x, blip(2500, .13, .9), .2, .8)
        elif kind == "chirp": x = np.zeros(int(.25 * S)); put(x, blip(3300, .07, .9), 0.0, .6)
        elif kind == "rustle": t = np.arange(int(1.6 * S)) / S; x = filt(noise(1.6, "pink"), 1800, 9000) * (0.5 + 0.5 * np.sin(2 * np.pi * 3.1 * t) ** 2) * np.exp(-t / 1.0) * .5
        elif kind == "squelch": t = np.arange(int(.5 * S)) / S; x = filt(noise(.5, "brown"), 120, 900) * np.exp(-t / .12) * 1.2
        elif kind == "beat": t = np.arange(int(.9 * S)) / S; x = (np.sin(2 * np.pi * 55 * t) * np.exp(-t / .07) + .8 * np.sin(2 * np.pi * 50 * np.maximum(t - .28, 0)) * np.exp(-np.maximum(t - .28, 0) / .07) * (t > .28)) * .9
        return resample(fade(x, .002, .05), S, MIX)
    RULES = [("crack", [("thunder", 0, .8)]), ("splash...", [("splash", .3, .35), ("splash", 2.2, .3)]), ("splash", [("splash", .3, .6)]), ("squeak", [("@squeak", .3, .5), ("@squeak", 1.5, .5)]), ("rustle", [("@rustle", .2, .6)]), ("rumble", [("rumble", 0, .7)]),
             ("whoosh", [("whoosh", .2, .7)]), ("drip", [("drip", .5, .6), ("drip", 2.0, .6)]), ("click", [("lamp_click", .3, .6), ("hum", .8, .35)]), ("hiss", [("hiss", .2, .6)]), ("crunch", [("thud", .2, .8), ("crackle", .25, .6)]),
             ("chirp. chirp", [("@chirp", .4, .5), ("@chirp", 1.3, .5), ("@chirp", 2.2, .5)]), ("chirp", [("@chirp", .5, .5)]), ("heartbeat", [("@beat", .3, .8), ("@beat", 1.6, .8), ("@beat", 2.9, .8), ("@beat", 4.2, .8)]), ("thunk", [("thud", .3, .9)]),
             ("squelch", [("@squelch", .4, .7)]), ("hum", [("hum", .2, .4)]), ("bzzt", [("zap", .3, .5)])]
    V = json.load(open(os.path.join(aud, "voices.json"))); pads = {0: "pad_tension", 1: "pad_wonder", 2: "pad_wonder"}; mi = 0; rain = snd("rain")
    for s in d["shots"]:
        at = s["start"] / fps; ln = s["n"] / fps
        if s.get("rain", True) and not s["card"]:
            k = int(at * MIX); m = int(ln * MIX) + 1; idx = (np.arange(m) + k) % len(rain); buf[k:k + m] += .16 * rain[idx][:len(buf[k:k + m])]
        if str(s["shot"]) in V: x, _ = sf.read(os.path.join(aud, "v%03d.wav" % s["shot"])); x = resample(x, SR, MIX); i = int((at + 0.15) * MIX); x = x[:max(0, N - i)]; vbuf[i:i + len(x)] += x
        elif s["who"] == "(SFX)":
            l = s["line"].lower()
            for key, acts in RULES:
                if key in l:
                    for name, dt, g in acts: add(own(name[1:]) if name[0] == "@" else snd(name), at + dt, g)
                    break
        if s.get("flash") and "crack" not in s["line"].lower(): add(snd("thunder"), at + .15, .45)
        if s["card"] and "MONSTER" in s.get("words", "").upper(): add(snd("thunder"), at + .15, .85)          # the title: lightning and a roar of thunder
    # ---- music: one cue per act, louder and faster in the tense parts, ducked under every spoken line -----------------
    S = L.SR; from sfx_lib import tone, bell
    def note(n): return 440.0 * 2 ** ((n - 69) / 12)
    def kick(): t = np.arange(int(.22 * S)) / S; return np.sin(2 * np.pi * (42 * t + 60 * .03 * (1 - np.exp(-t / .03)))) * np.exp(-t / .10)
    def hat(): t = np.arange(int(.05 * S)) / S; return filt(noise(.05), 6000, 12000) * np.exp(-t / .012) * .35
    def steps(dur, bpm, div, fn):          # fn(step number) -> list of (sound, gain); div steps to a beat
        y = np.zeros(int((dur + 1.5) * S)); st = 60.0 / bpm / div
        for k in range(int(dur / st)):
            for x_, g_ in fn(k): put(y, x_, k * st, g_)
        return y[:int(dur * S)]
    def loop(name, dur): x_ = np.asarray(L.render(name), np.float64); return np.tile(x_, int(dur * S / len(x_)) + 1)[:int(dur * S)]
    def cue_sneak(dur):          # tiptoe plucks in D minor over a quiet tense pad
        pat = [50, None, 53, None, 57, None, 56, None, 55, None, 53, None, 52, None, None, None]
        return .55 * loop("pad_tension", dur) + steps(dur, 96, 2, lambda k: [(tone(note(pat[k % 16]), .32, K=8, mellow=9.0), .50)] if pat[k % 16] else [])
    def cue_chase(dur):          # the climax: driving bass, kick and hats, brass stabs
        bass = [38, 38, 41, 38, 45, 38, 48, 45]; roots = [0, 0, -4, -2]
        def f(k):
            bar = k // 8; r = roots[bar % 4]; out = [(tone(note(bass[k % 8] + r), .20, K=6, mellow=5.0), .75), (hat(), .8 if k % 2 else .35)]
            if k % 2 == 0: out.append((kick(), 1.0))
            if k % 8 == 0: out += [(tone(note(n_ + r), .34, K=10, mellow=4.0), .28) for n_ in (62, 65, 69)]
            if k % 16 == 12: out += [(tone(note(n_ + r), .16, K=10, mellow=4.0), .24) for n_ in (69, 72)]
            return out
        return steps(dur, 152, 2, f) + .35 * loop("pad_tension", dur)
    def cue_build(dur):          # the rescue against the clock: an ostinato that climbs and grows
        arp = [45, 52, 57, 52, 60, 52, 57, 52]
        def f(k):
            bar = k // 8; r = (0, 0, 3, 5)[bar % 4]; out = [(tone(note(arp[k % 8] + r), .20, K=7, mellow=7.0), .50)]
            if k % 4 == 0: out.append((kick(), .8))
            if k % 4 == 2: out.append((hat(), .6))
            return out
        y = steps(dur, 126, 2, f) + .5 * loop("pad_tension", dur); return y * np.linspace(.55, 1.15, len(y))
    def cue_fly(dur):            # the flight: open and lifting
        arp = [48, 55, 60, 64, 67, 64, 60, 55]
        return .8 * loop("pad_wonder", dur) + steps(dur, 104, 2, lambda k: [(tone(note(arp[k % 8] + (0, 5, 7, 0)[(k // 8) % 4]), .30, K=6, mellow=8.0), .32)])
    def cue_tender(dur):         # the twist and the dawn: warm pad, a slow bell tune
        mel = [76, 79, 84, 83, 79, 81, 79, 76]
        return loop("pad_wonder", dur) + steps(dur, 40, 1, lambda k: [(bell(note(mel[k % 8]), 2.2, tau=.8, bright=.6), .30)])
    CUES = {"COLD OPEN": (cue_sneak, .42), "ACT 1": (cue_sneak, .36), "ACT 2": (cue_fly, .42), "ACT 3": (cue_sneak, .40), "ACT 4": (cue_chase, .62), "ACT 5": (cue_tender, .40), "ACT 6": (cue_build, .55), "CLOSE": (cue_tender, .50)}
    mus = np.zeros(N); acts = []
    for s_ in d["shots"]:
        if not acts or acts[-1][0] != s_["act"]: acts.append([s_["act"], s_["start"] / fps, 0.0])
        acts[-1][2] = (s_["start"] + s_["n"]) / fps
    for name, t0, t1 in acts:
        key = next((k for k in CUES if name.startswith(k)), None)
        if not key: continue
        fn, g = CUES[key]; y = fade(resample(fn(t1 - t0), S, MIX), 1.0, 1.5); y = y / max(1e-6, np.sqrt(np.mean(y ** 2))) * 0.10; i = int(t0 * MIX); y = y[:max(0, N - i)]; mus[i:i + len(y)] += g / .42 * y; print("MUSIC %-34s %6.1f to %6.1f s  %s" % (name, t0, t1, fn.__name__))
    ti = next((s_ for s_ in d["shots"] if s_["card"]), None)
    if ti: add(snd("stinger"), ti["start"] / fps + .1, .5)
    add(snd("riser"), max(0, next(t0 for n_, t0, t1 in acts if n_.startswith("ACT 4")) - 2.2), .5)
    w = int(.25 * MIX); avg = lambda x_: (lambda c_: (c_[w:] - c_[:-w]) / w)(np.cumsum(np.concatenate([np.zeros(w // 2 + 1), x_, np.zeros(w - w // 2 - 1)])))          # a fast moving average
    env = avg(np.abs(vbuf)); duck = avg(1 - .55 * np.clip(env / .02, 0, 1))          # the music drops under speech
    sp_ = env > .01; qu = ~sp_; r = lambda x_, m_: 20 * np.log10(max(1e-9, float(np.sqrt(np.mean(x_[m_] ** 2)))))
    print("LEVELS while someone speaks (dB): voice %.1f, rain and effects %.1f, music %.1f | between lines: rain and effects %.1f, music %.1f" % (r(vbuf, sp_), r(buf, sp_), r(mus * duck, sp_), r(buf, qu), r(mus * duck, qu)))
    buf = buf + vbuf + mus * duck
    pk = np.abs(buf).max(); buf = buf / max(1.0, pk / .95); sf.write(outwav, buf.astype(np.float32), MIX); print("MIX done: %.1f s, peak %.2f before limiting" % (len(buf) / MIX, pk))
if sys.argv[1] == "voices": voices(sys.argv[2])
else: mix(*sys.argv[2:5])
