"""EP8 v3 "Shipwreck!" builder: timeline, audio mix, and frames (painted backgrounds + cut-outs with moving mouths,
Kling clips, cards, captions). Usage: python3 build3.py plan | audio | render N K (worker N of K) | all"""
import os, sys, json, math, subprocess, re
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shots import SHOT, WHO_SPRITE
E = "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep08"
sys.path.insert(0, E)
VO = "/dev/shm/adv_s1ep08/voice"; BG = E + "/shipwreck/bg/"; CL = "/home/user/ep8work/clips/out/"; OUT = "/home/user/ep8work/v3/"
STILL = "/home/user/secondbrain/Plans/videos/Adventure/ep08_remake_inputs/"
FPS = 30; W, H = 1920, 1080
FONT = "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/short1/engine/fonts/"
def F(n, s): return ImageFont.truetype(FONT + n, s)
NAMES = {"pip": "Pip", "momo": "Momo", "basil": "Basil", "heart": "Heart", "glitch": "GLITCH", "jun": "Kuya Jun", "arun": "Arun", "lakshmi": "Ms Lakshmi",
         "okafor": "Ms Okafor", "bea": "Bea", "leo": "Leo", "lola": "Lola Nena", "stranger": "Stranger"}
COL = {"pip": (200, 210, 230), "momo": (255, 160, 90), "basil": (120, 220, 190), "heart": (255, 150, 180), "glitch": (90, 230, 230)}
STORM = ["A huge wave", ""]
FACTS = [("Super Typhoon Odette (Rai) strengthened very fast before landfall", "Manila Bulletin, 16 Dec 2021"),
         ("Last landfall at Roxas, Palawan, 17 Dec 2021", "Philstar, 17 Dec 2021"),
         ("Over 4,000 passengers stranded as sea trips stopped", "Manila Bulletin, 17 Dec 2021"),
         ("Power and phone lines down for days; satellite phones used to call for help", "ABS-CBN, 20 Dec 2021; Inquirer"),
         ("More than 400 people lost their lives; millions affected", "Inquirer, 1 Jan 2022")]

# ------------------------------------------------------------------ timeline
def OP(spec): return spec[3] if spec[0] == "talk" else spec[2]
def plan():
    import importlib; script = importlib.import_module("script")
    seq = [it for it in script.SEQS[1] if it[0] == "say"]
    T = []; t = 0.0
    shots = []   # (start, end, spec, line ids)
    def newshot(spec, start):
        if shots: shots[-1][1] = start
        shots.append([start, None, spec, []])
    # pre-hook: the wave slams the boat
    newshot(("clip", "K0", {"trim": 1.0}), 0.0); t = 3.4
    intro_at = None; cur = None
    for _, id, who, text, o in seq:
        v = json.load(open(f"{VO}/{id}.json")); dur = float(v["dur"])
        spec = SHOT.get(id)
        if spec is None: raise SystemExit("no shot for " + id)
        if id == "w01":      # the series intro goes here
            intro_at = t + .3; t = intro_at
        lead = OP(spec).get("lead", 0)
        pre = .35 if OP(spec).get("cont") else .45
        if not OP(spec).get("cont"): newshot(spec, t)
        start = t + max(pre, lead)
        if id == "e06d": start = t + 3.6 * len(FACTS) + .6
        T.append(dict(id=id, who=who, text=v["text"], a=start, b=start + dur, words=v["words"], mouth=v["mouth"]))
        shots[-1][3].append(id)
        t = start + dur + (1.0 if id in ("k07", "o06", "z09", "c04", "e06") else .25)
        if id == "a08": t += .6
    t += 3.5; shots[-1][1] = t
    # staged close-ups: alternate wide / close on runs of talk lines on the same set (a clear cut between lines)
    prev = None; k = 0
    for L in T:
        sp = SHOT[L["id"]]
        cur = (sp[1], tuple(c[0] for c in sp[2])) if sp[0] == "talk" and sp[3].get("cam") != "w" else None
        k = k + 1 if cur and cur == prev else 0
        L["close"] = bool(cur) and k % 2 == 1; prev = cur
    plan = dict(lines=T, shots=[dict(a=s[0], b=s[1], spec=s[2], ids=s[3]) for s in shots], intro_at=intro_at, end=t)
    json.dump(plan, open(OUT + "plan.json", "w"), indent=0)
    print("story length %.1f s + intro 18 s; %d lines, %d shots" % (t, len(T), len(shots)))
    return plan

# ------------------------------------------------------------------ audio
SR = 48000
def load_wav(p):
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
def lp(x, a):   # one-pole low pass
    from scipy.signal import lfilter
    return lfilter([1 - a], [1, -a], x)
def smooth(x, k):
    c = np.cumsum(np.concatenate([[0], x])); k = int(k); h = k // 2
    i = np.clip(np.arange(len(x)) - h, 0, len(x)); j = np.clip(np.arange(len(x)) + h, 0, len(x))
    return (c[j] - c[i]) / np.maximum(1, j - i)
def audio(pl):
    n = int((pl["end"] + 1) * SR); vo = np.zeros(n); rng = np.random.default_rng(8)
    for L in pl["lines"]:
        x = load_wav(f"{VO}/{L['id']}.wav")
        if L["who"] == "glitch": x = x * .95
        i = int(L["a"] * SR); vo[i:i + len(x)] += x[:n - i]
    # voice envelope for ducking
    env = np.sqrt(smooth(vo ** 2, 4800)); duck = 1 - .55 * np.clip(env / .03, 0, 1)
    duck = smooth(duck, 9600)
    tt = np.arange(n) / SR
    # ambience: storm level by story time
    lvl = np.zeros(n)
    def seg(a, b, v0, v1=None):
        i, j = int(a * SR), int(min(b, pl["end"] + 1) * SR); v1 = v0 if v1 is None else v1
        if j <= i: return
        lvl[i:j] = np.linspace(v0, v1, j - i)
    ids = {L["id"]: L for L in pl["lines"]}
    seg(0, ids["k07"]["b"] + 2, .9); seg(ids["k07"]["b"] + 2, ids["k08"]["a"], .9, .45)
    seg(ids["k08"]["a"], ids["x06"]["a"] - 1, .45); seg(ids["x06"]["a"] - 1, ids["z00"]["a"], .2)
    seg(ids["z00"]["a"], ids["z03"]["a"], .14); seg(ids["z03"]["a"], ids["z10"]["a"], 0); seg(ids["z10"]["a"], ids["e01"]["a"], .14)
    seg(ids["e01"]["a"], pl["end"] + 1, 0)
    lvl = smooth(lvl, SR)
    noise = rng.standard_normal(n); rain = noise - lp(noise, .6); wind = lp(noise, .995) * 18
    gust = .6 + .4 * np.sin(2 * np.pi * .07 * tt) * np.sin(2 * np.pi * .19 * tt + 1)
    waves = lp(rng.standard_normal(n), .998) * 30 * (.5 + .5 * np.sin(2 * np.pi * tt / 6.5) ** 2)
    amb = (.010 * rain + .05 * wind * gust + .06 * waves) * lvl
    # calm night: soft waves only
    calm = np.zeros(n); i0 = int(ids["x06"]["a"] * SR - SR)
    calm[i0:] = .05 * lp(rng.standard_normal(n - i0), .999) * 30 * (.5 + .5 * np.sin(2 * np.pi * tt[i0:] / 7) ** 2)
    calm[int(ids["z03"]["a"] * SR):int(ids["z10"]["a"] * SR)] = 0; calm[int(ids["e01"]["a"] * SR):] = 0
    # music: soft pads; minor and pulsing in the storm, warm at the end
    def pad(freqs, a, b, vol, pulse=0):
        i, j = int(a * SR), min(int(b * SR), n)
        if j - i < SR: return
        t2 = np.arange(j - i) / SR; y = np.zeros(j - i)
        for f in freqs:
            for d in (-.6, .6): y += np.sin(2 * np.pi * (f + d) * t2) + .3 * np.sin(4 * np.pi * (f + d) * t2)
        y /= len(freqs) * 2.6; fade = np.minimum(1, np.minimum(t2 / 1.5, (t2[-1] - t2) / 1.5 + 1e-9))
        if pulse: y *= .65 + .35 * (np.sin(2 * np.pi * pulse * t2) > 0)
        mus[i:j] += y * fade * vol
    mus = np.zeros(n)
    Am, F_, C_, G_, Dm, E_ = [110, 164.8, 220, 261.6], [87.3, 174.6, 220, 261.6], [130.8, 196, 261.6, 329.6], [98, 196, 246.9, 293.7], [146.8, 220, 293.7, 349.2], [82.4, 164.8, 246.9, 329.6]
    prog_storm = [Am, F_, Dm, E_]; prog_calm = [C_, G_, Am, F_]
    def run(prog, a, b, vol, bar=4.0, pulse=0):
        k = 0; t0 = a
        while t0 < b - .5:
            pad(prog[k % len(prog)], t0, min(b, t0 + bar + 1.0), vol, pulse); t0 += bar; k += 1
    run(prog_storm, 0, ids["c04"]["b"] + 1, .05, 2.0, 4)
    run(prog_storm, ids["w01"]["a"] - .5, ids["k08"]["a"], .035, 4.0, 2)
    run(prog_calm, ids["k08"]["a"], ids["z03"]["a"], .03, 5.0)
    run([Dm, Am, E_, Am], ids["z03"]["a"], ids["e01"]["a"], .035, 4.0)
    run(prog_calm, ids["e01"]["a"], ids["e06b"]["a"] - 1, .04, 3.0)
    run([F_, C_, G_, Am], ids["e06b"]["a"] - .5, pl["end"] + 1, .03, 5.0)
    # sound effects
    sfx = np.zeros(n)
    def boom(at, v=1.0, dur=2.5):
        i = int(at * SR); m = int(dur * SR); t2 = np.arange(m) / SR
        y = (np.sin(2 * np.pi * 45 * t2 * (1 - .3 * t2 / dur)) * .8 + lp(rng.standard_normal(m), .9) * 3) * np.exp(-t2 * 2.2)
        sfx[i:i + m] += y[:n - i] * .35 * v
    def crack(at, v=1.0):
        i = int(at * SR); m = int(.5 * SR); t2 = np.arange(m) / SR; y = rng.standard_normal(m) * np.exp(-t2 * 14)
        sfx[i:i + m] += y[:n - i] * .25 * v
    def glass(at):
        i = int(at * SR); m = int(1.2 * SR); t2 = np.arange(m) / SR; y = np.zeros(m)
        for k in range(18):
            s = int(rng.uniform(0, .35) * SR); f = rng.uniform(2500, 6500); d = np.arange(m - s) / SR
            y[s:] += np.sin(2 * np.pi * f * d) * np.exp(-d * rng.uniform(8, 20)) * rng.uniform(.2, .6)
        y += (rng.standard_normal(m) - lp(rng.standard_normal(m), .5)) * np.exp(-t2 * 10) * .6
        sfx[i:i + m] += y[:n - i] * .12
    def splash(at, v=1.0):
        x = load_wav(E + "/../advsfx/splash.wav") if os.path.exists(E + "/../advsfx/splash.wav") else load_wav("/home/user/ep8work/advsfx/splash.wav")
        i = int(at * SR); sfx[i:i + len(x)] += x[:n - i] * .5 * v
    boom(0.05, 1.3); crack(.15, 1.4); splash(.5, 1.0)
    glass(ids["a08"]["a"] - .6); splash(ids["m08"]["a"] - .9, .8); splash(ids["k07"]["a"] - .3, 1.2); boom(ids["k07"]["a"] - .2, .6)
    splash(ids["k03"]["a"] - .5, .6)
    mix = vo + (amb + calm) * duck + mus * duck + sfx
    # GLITCH sting
    pk = np.abs(mix).max(); mix = np.tanh(mix / max(pk, 1e-6) * 1.2) / np.tanh(1.2) * .89 if pk > .89 else mix
    st = np.stack([mix, mix], 1).astype(np.float32)
    import wave; wf = wave.open(OUT + "story.wav", "wb"); wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR); wf.writeframes((np.clip(st, -1, 1) * 32767).astype(np.int16).tobytes()); wf.close()
    print("audio written", len(mix) / SR)

# ------------------------------------------------------------------ pictures
SPR = {}
def sprite_file(name):
    if name.startswith("glitch_"): return E + "/../adv_s1ep02/art/" + name + ".png"
    return E + ("/bud8/" if name.split("_")[0] in ("pip", "momo", "basil") else "/gst8/") + name + ".png"
def sprite(name, h, flip, m=0):
    key = (name, h, flip, m)
    if key in SPR: return SPR[key]
    base = Image.open(sprite_file(name)).convert("RGBA"); bb = base.getbbox()
    f = sprite_file(name); alt = None
    has0 = os.path.exists(f[:-4] + "_m0.png"); has1 = os.path.exists(f[:-4] + "_m1.png")
    if m and has1:
        if has0: alt = {1: "_m1", 2: ""}[m]      # gasp poses: base is the open mouth, _m0 closed
        else: alt = {1: "_m1", 2: "_m2"}[m]
    elif m == 0 and has0: alt = "_m0"
    im = Image.open(f[:-4] + alt + ".png").convert("RGBA") if alt else base
    im = im.crop(bb); w = int(im.width * h / im.height); im = im.resize((w, h), Image.LANCZOS)
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    SPR[key] = im; return im
BGC = {}
def bgimg(n):
    if n in BGC: return BGC[n]
    im = Image.open(BG + n + ".png").convert("RGB"); w, h = im.size; th = int(w * 9 / 16)
    if th <= h: im = im.crop((0, (h - th) // 2, w, (h - th) // 2 + th))
    else: tw = int(h * 16 / 9); im = im.crop(((w - tw) // 2, 0, (w - tw) // 2 + tw, h))
    im = im.resize((int(W * 1.06), int(H * 1.06)), Image.LANCZOS); BGC[n] = im; return im
def speaker_of(name, who): return who in WHO_SPRITE and name.startswith(WHO_SPRITE[who])
def mouth_at(L, t):
    if not L or t < L["a"] or t > L["b"]: return 0
    k = int((t - L["a"]) * 30); mt = L["mouth"]
    return mt[k] if k < len(mt) else 0

def wrap(d, text, font, maxw):
    words = text.split(); lines = []; cur = ""
    for w_ in words:
        s = (cur + " " + w_).strip()
        if d.textlength(s, font=font) <= maxw: cur = s
        else: lines.append(cur); cur = w_
    if cur: lines.append(cur)
    return lines
CAPF = None
def caption(img, L, t):
    global CAPF
    if CAPF is None: CAPF = (F("Inter-800.ttf", 46), F("Inter-700.ttf", 30))
    if not L or t < L["a"] - .1 or t > L["b"] + .25: return
    d = ImageDraw.Draw(img); ws = L["words"]
    # chunks of at most ~58 characters, shown while their words are said
    chunks = []; cur = [];
    for w_ in ws:
        cur.append(w_)
        if len(" ".join(x["w"] for x in cur)) > 52 or w_["w"][-1:] in ".!?" and len(" ".join(x["w"] for x in cur)) > 30:
            chunks.append(cur); cur = []
    if cur: chunks.append(cur)
    rel = t - L["a"]; ch = chunks[0]
    for c in chunks:
        if rel >= c[0]["a"] - .15: ch = c
    text = " ".join(x["w"] for x in ch)
    lines = wrap(d, text, CAPF[0], 1500); y = H - 70 - 58 * len(lines)
    name = NAMES.get(L["who"], L["who"])
    d.text((W // 2, y - 40), name, font=CAPF[1], fill=COL.get(L["who"], (255, 230, 120)), anchor="mm", stroke_width=4, stroke_fill=(0, 0, 0))
    for i, s in enumerate(lines):
        d.text((W // 2, y + 58 * i + 24), s, font=CAPF[0], fill=(255, 255, 255), anchor="mm", stroke_width=5, stroke_fill=(0, 0, 0))

TERMF = None
def term_box(img, term, age):
    global TERMF
    if TERMF is None: TERMF = F("Inter-800.ttf", 54)
    s = min(1, age / .25); s = 1 + .15 * math.sin(s * math.pi) if age < .25 else 1
    d0 = ImageDraw.Draw(img); tw = d0.textlength(term, font=TERMF); bw, bh = int(tw + 80), 96
    box = Image.new("RGBA", (bw, bh), (0, 0, 0, 0)); d = ImageDraw.Draw(box)
    d.rounded_rectangle((0, 0, bw - 1, bh - 1), 26, fill=(255, 214, 70, 240), outline=(60, 40, 0, 255), width=5)
    d.text((bw // 2, bh // 2 + 2), term, font=TERMF, fill=(40, 30, 10), anchor="mm")
    if s != 1: box = box.resize((int(bw * s), int(bh * s)), Image.LANCZOS)
    img.alpha_composite(box, (W // 2 - box.width // 2, 60 - (box.height - bh) // 2))

def glitch_face(im, t, talk, red=False):
    """draw GLITCH's screen face onto a glitch sprite copy (eyes + mouth bar)"""
    im = im.copy(); d = ImageDraw.Draw(im); w, h = im.size
    cx, cy = w * .5, h * .40; sw = w * .30
    c = (255, 70, 70) if red else (90, 240, 235)
    blink = (t % 3.7) < .12
    for sx in (-1, 1):
        ex = cx + sx * sw * .38
        if blink: d.rectangle((ex - sw * .12, cy - sw * .03, ex + sw * .12, cy + sw * .03), fill=c)
        else: d.ellipse((ex - sw * .11, cy - sw * .17, ex + sw * .11, cy + sw * .17), fill=c)
    mo = [4, 14, 26][talk]; d.rounded_rectangle((cx - sw * .25, cy + sw * .32, cx + sw * .25, cy + sw * .32 + mo * w / 500), 4, fill=c)
    return im

def draw_talk(spec, t, L, sh):
    """Still camera. Wide = whole set. Close = a fixed closer framing with the sprites DRAWN at close-up scale (staged, not a crop)."""
    _, bgn, chars, o = spec
    bg = bgimg(bgn)
    spk = None
    for (name, x, foot, h, fl) in chars:
        if L and speaker_of(name, L["who"]): spk = (x, foot, h)
    close = bool(L and L.get("close") and spk and len(chars) >= 2 and L["id"] in sh["ids"])
    z = 1.42 if close else 1.0
    if close:
        cx, cy = spk[0], spk[1] - spk[2] * .62 + 90
        cw, chh = W / z, H / z; x0 = min(max(0, cx - cw / 2), W - cw); y0 = min(max(0, cy - chh / 2), H - chh)
    else: x0 = y0 = 0
    # background: fixed framing (the painted set is 6% larger than the frame; take its centre)
    bx, by = (bg.width - W) // 2, (bg.height - H) // 2
    key = (bgn, int(x0), int(y0), z)
    if key not in BGC:
        base = bg.crop((bx, by, bx + W, by + H))
        if close: base = base.crop((int(x0), int(y0), int(x0 + W / z), int(y0 + H / z))).resize((W, H), Image.LANCZOS)
        BGC[key] = base.convert("RGBA")
    img = BGC[key].copy()
    for (name, x, foot, h, fl) in chars:
        talk = speaker_of(name, L["who"]) if L else False
        m = mouth_at(L, t) if talk else 0
        hh = int(h * z); xx = (x - x0) * z; ff = (foot - y0) * z
        bob = int(3 * z * math.sin(2 * math.pi * (t * .45 + x / 700)))
        if name.startswith("glitch_"):
            im = glitch_face(sprite(name, hh, fl), t, m if talk else 0, o.get("red"))
            bob = int(10 * z * math.sin(2 * math.pi * t * .5))
        else: im = sprite(name, hh, fl, m)
        if xx + im.width / 2 < 0 or xx - im.width / 2 > W: continue
        img.alpha_composite(im, (int(xx - im.width / 2), int(ff - im.height + bob)))
    return img

RECAP = ["Shiny isn't strong.", "Heavy isn't sinking.", "Thick isn't waterproof.", "Clear isn't clean."]
def overlays(img, spec, t, L, sh, pl):
    o = spec[2] if spec[0] in ("clip", "card") else spec[3]
    if o.get("term") and L and L["id"] in sh["ids"]:
        age = t - L["a"] + .2
        if age > 0: term_box(img, o["term"], age)
    if o.get("recap") and L:
        d = ImageDraw.Draw(img); f = F("Inter-800.ttf", 50); e01 = [x for x in pl["lines"] if x["id"] == "e01"][0]
        for i, s in enumerate(RECAP):
            w0 = [w_ for w_ in e01["words"]][min(len(e01["words"]) - 1, [0, 3, 6, 9][i])]
            if t >= e01["a"] + w0["a"]:
                d.text((W // 2, 120 + 72 * i), s, font=f, fill=(255, 230, 90), anchor="mm", stroke_width=5, stroke_fill=(0, 0, 0))
    if o.get("sub"):
        d = ImageDraw.Draw(img); f = F("Bungee-Regular.ttf", 96); k = (t - sh["a"])
        if k > .5: d.text((W // 2, 170), "LIKE  &  SUBSCRIBE", font=f, fill=(255, 80, 80), anchor="mm", stroke_width=8, stroke_fill=(255, 255, 255))
    if o.get("gl") and L and L["who"] == "glitch": inset(img, t, L)

def inset(img, t, L):
    iw, ih = 560, 340; x0, y0 = W - iw - 40, 40
    room = bgimg("B8_glitch_room").resize((iw, ih)).convert("RGBA")
    g = glitch_face(sprite("glitch_v3idle", 280, False), t, mouth_at(L, t))
    room.alpha_composite(g, (iw // 2 - g.width // 2, ih - g.height + 20 + int(6 * math.sin(t * 3))))
    a = np.asarray(room).copy()
    if int(t * 8) % 7 == 0: a[:, :, :3] = np.clip(a[:, :, :3].astype(int) + np.random.randint(-40, 40, a[:, :, :3].shape), 0, 255)
    a[::4, :, :3] = (a[::4, :, :3] * .8).astype(np.uint8)
    room = Image.fromarray(a.astype(np.uint8)); d = ImageDraw.Draw(room)
    d.rectangle((0, 0, iw - 1, ih - 1), outline=(90, 240, 235), width=6)
    d.text((16, 12), "GLITCH LINK", font=F("Inter-800.ttf", 30), fill=(90, 240, 235), stroke_width=3, stroke_fill=(0, 0, 0))
    bars = 1 + int(2 * (.5 + .5 * math.sin(t * 2.3)))
    for i in range(3): d.rectangle((iw - 80 + i * 20, 40 - i * 10, iw - 66 + i * 20, 44), fill=(90, 240, 235) if i < bars else (60, 60, 60))
    img.alpha_composite(room, (x0, y0))

def draw_card(spec, t, L, sh, pl):
    kind = spec[1]; img = Image.new("RGBA", (W, H), (12, 24, 48, 255)); d = ImageDraw.Draw(img)
    if kind == "predict":
        bg = bgimg("B3_open_sea").crop((0, 0, W, H)).convert("RGBA"); img = Image.blend(bg, Image.new("RGBA", (W, H), (0, 0, 0, 255)), .55); d = ImageDraw.Draw(img)
        d.text((W // 2, 170), "PAUSE  AND  PREDICT", font=F("Bungee-Regular.ttf", 92), fill=(255, 214, 70), anchor="mm", stroke_width=6, stroke_fill=(0, 0, 0))
        items = ["Wooden plank", "Metal cover", "Closed jug", "Cracked jug"]
        for i, s in enumerate(items):
            x = 300 + i * 440; d.rounded_rectangle((x - 190, 380, x + 190, 620), 30, fill=(255, 255, 255, 235), outline=(0, 0, 0), width=5)
            d.text((x, 470), s, font=F("Inter-800.ttf", 44), fill=(20, 20, 20), anchor="mm")
            d.text((x, 555), "float or sink?", font=F("Inter-700.ttf", 32), fill=(90, 90, 90), anchor="mm")
        return img
    if kind == "storm":
        d.text((W // 2, 110), "THE REAL STORM", font=F("Bungee-Regular.ttf", 90), fill=(255, 214, 70), anchor="mm")
        d.text((W // 2, 190), "Super Typhoon Odette (Rai), Philippines, December 2021", font=F("Inter-700.ttf", 40), fill=(220, 230, 255), anchor="mm")
        e06b = [x for x in pl["lines"] if x["id"] == "e06b"][0]; t0 = e06b["b"] + .3
        for i, (fact, src) in enumerate(FACTS):
            k = t - (t0 + 3.6 * i)
            if k < 0: break
            a = min(1, k / .4); y = 270 + 128 * i
            col = tuple(int(c * a) for c in (255, 255, 255)); col2 = tuple(int(c * a) for c in (150, 170, 210))
            d.text((180, y), "%d." % (i + 1), font=F("Inter-800.ttf", 46), fill=(int(255 * a), int(214 * a), int(70 * a)))
            d.text((250, y), fact, font=F("Inter-800.ttf", 42), fill=col)
            d.text((250, y + 56), src, font=F("Inter-400.ttf", 32), fill=col2)
        d.text((W // 2, H - 22), "Our boat, island, families and buddies are made up. The storm was real.", font=F("Inter-400.ttf", 30), fill=(150, 170, 210), anchor="mm")
        return img
    return img

class ClipReader:
    def __init__(self, name, offset, trim=0):
        p = CL + name + ".mp4"; self.still = None
        if not os.path.exists(p) or name in os.environ.get("EP8_USE_STILL", "").split(","):
            s = {"K2": "S2", "K3": "S3", "K4": "S4", "K5": "S5", "K6": "S6", "K12": "S12", "K13": "S13"}.get(name)
            self.still = Image.open(STILL + s + "_in.jpg").convert("RGB").resize((W, H)); self.offset = offset; return
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout)
        self.dur = dur - trim - .05; ss = trim + min(offset, self.dur)
        self.p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", "%.3f" % ss, "-i", p, "-vf", f"fps={FPS},scale={W}:{H}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
        self.last = None; self.t = offset
    def frame(self, rel):
        if self.still is not None:
            return self.still
        if rel <= self.dur:
            b = self.p.stdout.read(W * H * 3)
            if len(b) == W * H * 3: self.last = Image.frombytes("RGB", (W, H), b)
        im = self.last
        return im

def render(part, parts):
    pl = json.load(open(OUT + "plan.json")); N = int(pl["end"] * FPS)
    a, b = N * part // parts, N * (part + 1) // parts
    lines = pl["lines"]; shots = pl["shots"]
    def line_at(t):
        best = None
        for L in lines:
            if L["a"] - .45 <= t <= L["b"] + .3: best = L
        return best
    os.makedirs("/dev/shm/ep8v3", exist_ok=True); out = f"/dev/shm/ep8v3/part{part}.mp4"
    enc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    reader = None; rkey = None
    for fi in range(a, b):
        t = fi / FPS
        si = max(i for i, s in enumerate(shots) if s["a"] <= t + 1e-6); sh = shots[si]; spec = sh["spec"]
        L = line_at(t)
        if L and L["id"] not in sh["ids"] and not (spec[0] == "clip"): L2 = L
        if spec[0] == "clip":
            # a clip shot spans its lines and any "cont" lines after it
            if rkey != si:
                if reader and getattr(reader, "p", None): reader.p.kill()
                reader = ClipReader(spec[1], t - sh["a"], spec[2].get("trim", 0)); rkey = si
            fr = reader.frame(t - sh["a"]); img = (fr if fr is not None else Image.new("RGB", (W, H))).convert("RGBA")
        elif spec[0] == "card": img = draw_card(spec, t, L, sh, pl)
        else: img = draw_talk(spec, t, L, sh)
        overlays(img, spec, t, L, sh, pl)
        if t < 4.0 and t > .3:   # fictional caption in the hook
            d = ImageDraw.Draw(img); d.text((W - 40, H - 30), "Inspired by a real storm. The characters and story are fictional.", font=F("Inter-700.ttf", 30), fill=(255, 255, 255), anchor="rs", stroke_width=3, stroke_fill=(0, 0, 0))
        else: caption(img, L, t)
        # fade to black at the very end
        if t > pl["end"] - 1.2:
            img = Image.blend(img, Image.new("RGBA", (W, H), (0, 0, 0, 255)), min(1, (t - (pl["end"] - 1.2)) / 1.0))
        enc.stdin.write(img.convert("RGB").tobytes())
        if fi % 300 == 0: print(part, fi, b, flush=True)
    enc.stdin.close(); enc.wait()

if __name__ == "__main__":
    c = sys.argv[1]
    if c == "plan": plan()
    elif c == "audio": audio(json.load(open(OUT + "plan.json")))
    elif c == "render": render(int(sys.argv[2]), int(sys.argv[3]))
    elif c == "still":
        pl = json.load(open(OUT + "plan.json")); t = float(sys.argv[2])
        import types
        # render one frame for a check
        N = 1; lines = pl["lines"]; shots = pl["shots"]
        si = max(i for i, s in enumerate(shots) if s["a"] <= t); sh = shots[si]; spec = sh["spec"]
        L = None
        for x in lines:
            if x["a"] - .45 <= t <= x["b"] + .3: L = x
        if spec[0] == "clip": img = ClipReader(spec[1], t - sh["a"], spec[2].get("trim", 0)).frame(0).convert("RGBA")
        elif spec[0] == "card": img = draw_card(spec, t, L, sh, pl)
        else: img = draw_talk(spec, t, L, sh)
        overlays(img, spec, t, L, sh, pl); caption(img, L, t); img.convert("RGB").save(sys.argv[3], quality=85)
