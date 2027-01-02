import random
"""EP8 v3 "Shipwreck!" builder: timeline, audio mix, and frames (painted backgrounds + cut-outs with moving mouths,
Kling clips, cards, captions). Usage: python3 build3.py plan | audio | render N K (worker N of K) | all"""
import os, sys, json, math, subprocess, re
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont, ImageFilter
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shots import SHOT, WHO_SPRITE
E = "/home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep08"
sys.path.insert(0, E)
VO = "/dev/shm/adv_s1ep08/voice"; BG = E + "/shipwreck/bg/"; CL = "/home/user/ep8work/clips/out/"; OUT = "/home/user/ep8work/v3/"
STILL = "/home/user/secondbrain/Plans/videos/Adventure/ep08_remake_inputs/"
FPS = 60; W, H = 1920, 1080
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
def speaker_of(name, who): return who in WHO_SPRITE and name.startswith(WHO_SPRITE[who])
def plan():
    import importlib; script = importlib.import_module("script")
    seq = [it for it in script.SEQS[1] if it[0] == "say"]
    # (teacher, 2 Jan 2027) after o02: a card "One hour later...", the rain stops, and Pip's new line (its voice: make_line8.py)
    k = [i for i, it in enumerate(seq) if it[1] == "o02"][0]; seq.insert(k + 1, ("say", "o02b", "pip", "Finally, clear sky!", {}))
    T = []; t = 0.0
    shots = []   # (start, end, spec, line ids)
    def newshot(spec, start):
        if shots: shots[-1][1] = start
        shots.append([start, None, spec, []])
    # pre-hook: the wave slams the boat
    # (teacher, 2 Jan 2027: the wave clip "should be after the person shouted hold on": the film now OPENS on Kuya Jun's shout, c01, and
    #  the wave K0 hits right after it; see below)
    wave_at = 0.0; later = None; sink = None; wire = None
    intro_at = None
    for _, id, who, text, o in seq:
        v = json.load(open(f"{VO}/{id}.json")); dur = float(v["dur"])
        spec = SHOT.get(id)
        if spec is None: raise SystemExit("no shot for " + id)
        if id == "w01":      # the series intro goes here
            intro_at = t + .3; t = intro_at
        lead = OP(spec).get("lead", 0)
        pre = OP(spec).get("pre", .35 if OP(spec).get("cont") else .45)
        if id == "m08":      # (teacher, 2 Jan 2027) before Kuya Jun's "Oh no!": the water crate goes into the sea and sinks to the bottom (two shots, no line)
            sink = [t]; newshot(SHOT["_sink1"], t); t += 1.9; sink.append(t); newshot(SHOT["_sink2"], t); t += 4.4; sink.append(t)
        if id == "z09":      # (teacher, 2 Jan 2027) "show a wire connected to Glitch before its eyes turned red": a shot with no line, the pulse runs down the wire and his eyes turn red
            wire = [t]; newshot(SHOT["_wire"], t); t += 2.4; wire.append(t)
        if id == "o02b":     # the card, then the rain stopping (no line over either)
            later = [t]; newshot(SHOT["_later"], t); t += 2.4; later.append(t); newshot(SHOT["_clear"], t); t += 3.4; later.append(t)
        if not OP(spec).get("cont"): newshot(spec, t)
        start = t + max(pre, lead)
        if id == "e06d": start = t + 3.6 * len(FACTS) + .6
        T.append(dict(id=id, who=who, text=v["text"], a=start, b=start + dur, words=v["words"], mouth=v["mouth"]))
        shots[-1][3].append(id)
        t = start + dur + (1.0 if id in ("k07", "o06", "z09", "c04", "e06") else .25)
        if id == "a08": t += .6
        if id == "c01":      # the wave slams the boat right after the shout (no line over it: boom, crack and splash)
            wave_at = t; newshot(("clip", "K0", {"trim": 1.0}), t); t += 3.0
    t += 3.5; shots[-1][1] = t
    # STAGING (teacher, 2 Jan 2027: "after 1:20 shots stop focusing on the speaker"). One opening WIDE per scene (a new set); after it EVERY
    # spoken line cuts to a staged close-up of its speaker, drawn at close-up scale. Two close stagings (A = close-up, B = medium close-up,
    # the speaker to one side) alternate, so two shots in a row always differ. Heart (the narrator) plays over the wide, or over a close-up
    # of a listener (on=). GLITCH is far away: his lines cut to a close-up of him in his room (the GLITCH LINK). Cuts lie between lines only.
    who_of = {L["id"]: L["who"] for L in T}; scene = None; alt = 0; galt = 1; out = []
    for s in shots:
        spec = s[2]; d = dict(a=s[0], b=s[1], spec=spec, ids=s[3]); out.append(d)
        if spec[0] != "talk": continue
        who = who_of[s[3][0]] if s[3] else None; o = spec[3]; chars = spec[2]
        if o.get("gl") and who == "glitch":
            galt += 1; d["spec"] = ("talk", "B8_glitch_room", [("glitch_v3idle", 960, 1000, 520, False)], {"link": True, "wire": "idle"}); d["stage"] = dict(k="AB"[galt % 2], who="glitch"); continue
        if o.get("ins"): d["stage"] = dict(k="F", frame=o.get("frame", (0, 0, 1.0)), ins=o["ins"]); continue      # an object shot: it does not change the set we are on
        new = spec[1] != scene; scene = spec[1]
        spk = any(speaker_of(c[0], who) for c in chars)
        if o.get("frame"): d["stage"] = dict(k="F", frame=o["frame"])
        elif o.get("cam") == "w" or (new and not o.get("cam") == "c") or not (spk or o.get("on")): d["stage"] = dict(k="w")
        else: alt += 1; d["stage"] = dict(k="AB"[alt % 2], who=o.get("on") or who)
    pl = dict(lines=T, shots=out, intro_at=intro_at, end=t, wave_at=wave_at, later=later, sink=sink, wire=wire)
    json.dump(pl, open(OUT + "plan.json", "w"), indent=0)
    print("story length %.1f s + intro 18 s; %d lines, %d shots" % (t, len(T), len(out)))
    return pl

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
def phone_break(x, L, rng):
    """Kuya Jun's "...west of...": the words as the failing line sends them (a narrow phone band, a little grit, short drop-outs that get longer).
    His "Hello? Hello?" after it is left as it is."""
    from scipy.signal import butter, lfilter
    e = int((L["words"][1]["b"] + .18) * SR); y = x[:e].copy(); b, a = butter(2, [420 / (SR / 2), 2900 / (SR / 2)], "band"); y = lfilter(b, a, y) * 1.6
    y = np.round(y * 14) / 14 * .6 + y * .4; t = 0
    while t < e:
        on = int(rng.uniform(.05, .11) * SR * (1 - .5 * t / e)); off = int(rng.uniform(.02, .05) * SR * (.6 + 1.2 * t / e)); y[t + on:t + on + off] *= .08; t += on + off
    f = int(.03 * SR); y[-f:] *= np.linspace(1, 0, f); out = x.copy(); out[:e] = y; out[e - f:e] += x[e - f:e] * np.linspace(0, 1, f) * 0; return out
EERIE_GAIN = 0.2      # the eerie bed sits at the level of the series music between lines
MUSIC_GAIN = 0.63   # matched to the series-engine mix of EP8 v1 (music between lines against the voice level)
def audio(pl):
    n = int((pl["end"] + 1) * SR); vo = np.zeros(n); rng = np.random.default_rng(8)
    for L in pl["lines"]:
        x = load_wav(f"{VO}/{L['id']}.wav")
        if L["who"] == "glitch": x = x * .95
        if L["id"] == "o06": x = phone_break(x, L, rng)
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
    la = pl.get("later") or [ids["x06"]["a"] - 1] * 3       # the rain dies away under the "One hour later..." card and the clearing shot
    seg(ids["k08"]["a"], la[0], .45); seg(la[0], la[2], .45, .16); seg(la[2], ids["x06"]["a"] - 1, .16); seg(ids["x06"]["a"] - 1, ids["z00"]["a"], .2)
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
    # MUSIC (teacher, 2 Jan 2027: "there is also missing background music ... there's always a music at the background"): the score is made by
    # score8.js with the Adventure series' own music engine (music box, pizzicato, pads). It plays under the WHOLE episode; it only ducks
    # under the voices. Beds: storm (tense, driving) to the island, island (calmer, uneasy) to the ending, warm for the ending, and the
    # series calm bed under each run of explanation lines.
    EXPL = "a10 a11 a12 a13 m05 m06 m11 r01 r02 r03 r04 b04 b05 s01 s02 s03 s04 s05 x03 x04 n04 n04b n05 n06 n09 x07 x08".split()
    calm_r = []; order = [L["id"] for L in pl["lines"]]
    for k, id in enumerate(order):
        if id not in EXPL: continue
        a, b = ids[id]["a"] - .3, ids[id]["b"] + .3
        if calm_r and k and order[k - 1] in EXPL: calm_r[-1][1] = b
        else: calm_r.append([a, b])
    calm_r = [r for r in calm_r if r[1] - r[0] >= 5.0]; endt = pl["end"] + 1
    def minus(a, b):
        out = []; t0 = a
        for c, d in calm_r:
            if d <= a or c >= b: continue
            if c > t0: out.append([t0, c])
            t0 = max(t0, d)
        if t0 < b: out.append([t0, b])
        return out
    beds = dict(storm=minus(0, ids["k08"]["a"] - .4), island=minus(ids["k08"]["a"] - .4, ids["e01"]["a"] - .4), warm=[[ids["e01"]["a"] - .4, endt]], calm=calm_r)
    json.dump(dict(end=endt, beds=beds), open(OUT + "music_regions.json", "w"))
    r = subprocess.run(["node", os.path.join(os.path.dirname(os.path.abspath(__file__)), "score8.js"), OUT + "music_regions.json", OUT + "music.wav"], capture_output=True, text=True)
    print(r.stdout.strip()); assert r.returncode == 0, r.stderr
    mus = load_wav(OUT + "music.wav"); mus = np.pad(mus, (0, max(0, n - len(mus))))[:n] * MUSIC_GAIN
    mduck = smooth(1 - .62 * np.clip(env / .03, 0, 1), 7200)          # the series' ducking depth (song.js: depth .62)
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
    wv = pl.get("wave_at", 0.0); boom(wv + .05, 1.3); crack(wv + .15, 1.4); splash(wv + .5, 1.0)      # the wave hit, with its picture (K0)
    glass(ids["a08"]["a"] - .1); splash(ids["k07"]["a"] - .3, 1.2); boom(ids["k07"]["a"] - .2, .6)
    # the water crate goes into the sea and sinks (teacher, 2 Jan 2027): the splash as it hits, then UNDER WATER the storm is heard dull and far away,
    # bubbles run up, and a soft thud as it lands on the sand
    uw = np.zeros(n); sk = pl.get("sink")
    if sk:
        splash(sk[0] + .5, 1.25); boom(sk[0] + .5, .45, 1.2); i, j = int(sk[1] * SR), int(sk[2] * SR); uw[i:j] = 1; uw = smooth(uw, 2400); m = j - i; t2 = np.arange(m) / SR
        sfx[i:j] += lp(rng.standard_normal(m), .9985) * 26 * .05 * (.7 + .3 * np.sin(2 * np.pi * t2 * .6))                    # the deep rumble of the sea
        tb = 0.05
        while tb < 4.3:                                                                                                       # bubbles: short rising blips, thick at first, then a few
            k = int(.07 * SR); d2 = np.arange(k) / SR; f0 = rng.uniform(380, 820); y = np.sin(2 * np.pi * (f0 * d2 + f0 * 2.2 * d2 * d2 / .14)) * np.sin(np.pi * d2 / .07) ** 2
            p = i + int(tb * SR); sfx[p:p + k] += y[:max(0, n - p)] * rng.uniform(.02, .05); tb += rng.uniform(.03, .09) if tb < 2.9 else rng.uniform(.18, .4)
        boom(sk[1] + 2.9, .42, 1.4)
    splash(ids["k03"]["a"] - .5, .6)
    # the satellite call breaks up (teacher, 2 Jan 2027: "add a distorted sound, leading to him saying Hello, hello"): static and crackle creep in
    # under the end of o05, a broken digital stutter over "...west of...", then the line drops with a click; "Hello? Hello?" is clean
    o5, o6 = ids["o05"], ids["o06"]; h0 = o6["a"] + o6["words"][2]["a"]; s0 = o5["b"] - 1.6; s1 = h0 - .22; i, j = int(s0 * SR), int(s1 * SR); m = j - i; u = np.arange(m) / m
    st = rng.standard_normal(m); st = st - lp(st, .85); crk = (rng.random(m) < .0009 + .004 * u) * rng.uniform(-1, 1, m) * 6; crk = lp(crk, .55)
    gate = (np.sin(2 * np.pi * (7 + 9 * u) * np.arange(m) / SR) > (.55 - .9 * u)).astype(float); gate = smooth(gate, 90)
    tone = np.sin(2 * np.pi * 1180 * np.arange(m) / SR) * (np.sin(2 * np.pi * 13 * np.arange(m) / SR) > .72) * np.clip((u - .55) * 3, 0, 1)
    sfx[i:j] += (st * gate * .05 + crk * .10 + tone * .03) * (.12 + .88 * u ** 1.6)
    k = int(.09 * SR); t2 = np.arange(k) / SR; sfx[j:j + k] += (rng.standard_normal(k) * np.exp(-t2 * 70) * .22 + np.sin(2 * np.pi * 620 * t2) * np.exp(-t2 * 45) * .10)      # the line drops
    # the WIRE and the EERIE MUSIC (teacher, 2 Jan 2027: "Put some eerie music when Glitch turned evil"): a click as the plug goes in and a low drone creeps
    # in under the Stranger's offer; as the pulse runs down the wire the series music gives way to an eerie bed made here (low detuned drones, a slow
    # heartbeat, a music box playing out of tune, dissonant swells) until the scene ends; the series music is back for Pip on the beach (z10).
    eer = np.zeros(n); wr = pl.get("wire"); z7 = [s for s in pl["shots"] if "z07" in s["ids"]]
    if wr and z7:
        pa = z7[0]["a"] + OP(z7[0]["spec"]).get("plug_at", .5); k = int(.06 * SR); t2 = np.arange(k) / SR; i = int(pa * SR)
        sfx[i:i + k] += (rng.standard_normal(k) * np.exp(-t2 * 90) * .16 + np.sin(2 * np.pi * 1900 * t2) * np.exp(-t2 * 60) * .07)          # the plug clicks in
        o_ = OP(SHOT["_wire"]); p0, p1 = wr[0] + o_.get("pulse_at", .35), wr[0] + o_.get("red_at", 1.6); i, j = int(p0 * SR), int(p1 * SR); m = j - i; u = np.arange(m) / m; t2 = np.arange(m) / SR
        sfx[i:j] += (np.sin(2 * np.pi * (90 * t2 + 260 * t2 * t2)) * .05 + (rng.standard_normal(m) - lp(rng.standard_normal(m), .7)) * .012 * (np.sin(2 * np.pi * 31 * t2) > 0)) * u ** 1.5      # the pulse: a rising hum with a crackle
        k = int(.5 * SR); t2 = np.arange(k) / SR; sfx[j:j + k] += (np.sin(2 * np.pi * 58 * t2) * .20 + rng.standard_normal(k) * .05 * np.exp(-t2 * 30)) * np.exp(-t2 * 7)                    # it arrives: his eyes turn red
        e0, e1 = pa, [s for s in pl["shots"] if "z09" in s["ids"]][0]["b"]; i, j = int(e0 * SR), min(n, int((e1 + .9) * SR)); m = j - i; t2 = np.arange(m) / SR
        full = np.clip((t2 - (p0 - e0)) / 1.2, 0, 1)                                                                       # 0 before the pulse, 1 once his eyes are red
        y = np.zeros(m)
        for f, g in ((55.0, .5), (55.9, .4), (82.1, .22), (116.9, .12), (36.7, .35)): y += np.sin(2 * np.pi * f * t2 + f) * g * (.75 + .25 * np.sin(2 * np.pi * (.11 + f / 900) * t2))    # low detuned drones (they beat slowly)
        y *= .30 + .70 * full
        hb = np.zeros(m); tb = (p1 - e0)                                                                                 # a slow heartbeat from the moment he turns
        while tb < m / SR - .6:
            for dt_, g in ((0, 1.0), (.27, .65)):
                p = int((tb + dt_) * SR); k = int(.32 * SR); d2 = np.arange(k) / SR; hb[p:p + k] += (np.sin(2 * np.pi * 47 * d2 * (1 - .4 * d2)) * np.exp(-d2 * 15) * g)[:max(0, m - p)]
            tb += 1.12
        y += hb * 1.5
        for q, ts_ in enumerate(np.arange(p1 - e0 + .4, m / SR - 1.5, 3.4)):                                             # dissonant swells: a cluster a semitone apart, and a tritone
            k = int(3.2 * SR); d2 = np.arange(k) / SR; env_ = np.sin(np.pi * d2 / 3.2) ** 2; c = np.zeros(k)
            for f in ((220.0, 233.1, 311.1) if q % 2 == 0 else (207.7, 220.0, 293.7)): c += np.sin(2 * np.pi * f * d2 * (1 + .003 * np.sin(2 * np.pi * 4.5 * d2)))
            p = int(ts_ * SR); y[p:p + k] += (c * env_ * .10)[:max(0, m - p)]
        notes = [880.0, 1046.5, 1244.5, 830.6, 987.8, 1174.7, 739.99, 932.3, 1318.5, 880.0, 1244.5, 698.5]; tb = (p0 - e0) + .2; q = 0      # a music box, out of tune, slowing down
        while tb < m / SR - 1.2:
            f = notes[q % len(notes)] * 2 ** (rng.uniform(-.35, .35) / 12); k = int(1.3 * SR); d2 = np.arange(k) / SR; f_ = f * (1 - .012 * d2)
            tone = (np.sin(2 * np.pi * f_ * d2) + .45 * np.sin(2 * np.pi * f_ * 1.012 * d2 + 1) + .28 * np.sin(2 * np.pi * f_ * 2.76 * d2)) * np.exp(-d2 * 3.6)
            p = int(tb * SR); y[p:p + k] += (tone * .085)[:max(0, m - p)]; tb += (.46 + .05 * q * .5) * rng.uniform(.85, 1.25); q += 1
        f_in = np.clip(t2 / 1.5, 0, 1); f_out = np.clip((m / SR - t2) / .9, 0, 1); eer[i:j] = y * f_in * f_out * EERIE_GAIN
        xf = np.ones(n); a_, b_ = int((p0 - .3) * SR), int(e1 * SR); xf[a_:b_] = 0; xf = smooth(xf, int(.9 * SR)); mus = mus * xf          # the series music steps aside for it
    amb = amb * (1 - .75 * uw) + lp(amb, .97) * 2.2 * uw                                                                 # under water the rain and wind are dull and far
    mix = vo + (amb + calm) * duck + mus * mduck * (1 - .45 * uw) + eer * mduck + sfx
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
def sprite(name, h, flip, m=0, eye=(0, 0)):
    key = (name, h, flip, m, eye)
    if key in SPR: return SPR[key]
    base = Image.open(sprite_file(name)).convert("RGBA"); bb = base.getbbox()
    f = sprite_file(name); alt = None
    has0 = os.path.exists(f[:-4] + "_m0.png"); has1 = os.path.exists(f[:-4] + "_m1.png")
    if m and has1:
        if has0: alt = {1: "_m1", 2: ""}[m]      # gasp poses: base is the open mouth, _m0 closed
        else: alt = {1: "_m1", 2: "_m2"}[m]
    elif m == 0 and has0: alt = "_m0"
    im = Image.open(f[:-4] + alt + ".png").convert("RGBA") if alt else base
    if eye != (0, 0):
        import eyes8; im = Image.fromarray(eyes8.apply(name + (alt or ""), np.array(im), eye[0], eye[1]))
    im = im.crop(bb); w = int(round(base.crop(bb).width * h / (bb[3] - bb[1]))); im = im.resize((w, h), Image.LANCZOS)
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    if len(SPR) > 400: SPR.clear()
    SPR[key] = im; return im
BGC = {}
def bgimg(n):
    if n in BGC: return BGC[n]
    im = Image.open(BG + n + ".png").convert("RGB"); w, h = im.size; th = int(w * 9 / 16)
    if th <= h: im = im.crop((0, (h - th) // 2, w, (h - th) // 2 + th))
    else: tw = int(h * 16 / 9); im = im.crop(((w - tw) // 2, 0, (w - tw) // 2 + tw, h))
    im = im.resize((int(W * 1.06), int(H * 1.06)), Image.LANCZOS); BGC[n] = im; return im
def mouth_at(L, t):
    if not L or t < L["a"] or t > L["b"]: return 0
    k = int((t - L["a"]) * 30); mt = L["mouth"]
    return mt[k] if k < len(mt) else 0

# ---- moving backgrounds (teacher, 2 Jan 2027: "background ALL not moving"). The CAMERA never moves: the framing of a shot is fixed, and
# only the water (a small wobble inside a water mask), the rain (streaks in front of everything) and GLITCH's screens (flicker) move.
G2W = lambda x, y: ((x - 960) * 1.06 + 960, (y - 540) * 1.06 + 540)      # a point read off the painting (1920x1080) -> the builder's wide frame
def _poly(pts):
    m = Image.new("L", (W, H), 0); ImageDraw.Draw(m).polygon([G2W(*p) for p in pts], fill=255); return np.asarray(m) > 0
def _water_mask(n, a):
    r, g, b = [a[..., i].astype(np.int16) for i in range(3)]; Y, X = np.mgrid[0:H, 0:W]; gy = (Y - 540) / 1.06 + 540; gx = (X - 960) / 1.06 + 960
    notwood = ~(r > b + 8)
    if n == "B1_boat_deck": return _poly([(250, 292), (1920, 292), (1920, 650), (1215, 432), (1010, 345), (800, 442), (250, 565)]) & notwood
    if n == "B2_cabin": return (b > r + 6) & (gy > 150)
    if n == "B3_open_sea": return (gy > 338) & notwood
    if n == "B4_raft_crossing": return (gy > 392) & notwood & ~(g > b + 14) & ~_poly([(940, 1080), (1120, 905), (1250, 868), (1640, 868), (1790, 950), (1920, 1040), (1920, 1080)])
    if n == "B5_beach_rain": return _poly([(1040, 765), (1700, 765), (1700, 905), (1040, 905)]) & (b > r + 10)
    if n == "B6_open_sand": return (gy > 362) & (gy < 600) & (b > r + 10) & (b > g - 25)
    if n == "B7_beach_night": return (gy > 884) & (b > r + 12)
    return None
WATER = {"B1_boat_deck": (5.0, .55, 90, 150), "B2_cabin": (4.0, .33, 80, 170), "B3_open_sea": (6.0, .5, 100, 170), "B4_raft_crossing": (5.0, .45, 90, 160),
         "B5_beach_rain": (2.2, .6, 40, 60), "B6_open_sand": (2.6, .22, 60, 140), "B7_beach_night": (2.8, .2, 60, 140)}   # amplitude px, Hz, wavelengths
RAINY = {"B1_boat_deck": 1.0, "B3_open_sea": 1.0, "B4_raft_crossing": .85, "B5_beach_rain": .7}
FXC = {}
def bg_fx(n):
    if n in FXC: return FXC[n]
    bg = bgimg(n); bx, by = (bg.width - W) // 2, (bg.height - H) // 2; a = np.ascontiguousarray(np.asarray(bg.crop((bx, by, bx + W, by + H))))
    fx = dict(base=a)
    if n in WATER:
        m = _water_mask(n, a); ys, xs = np.nonzero(m); y0, y1, x0, x1 = max(0, ys.min() - 12), min(H, ys.max() + 13), max(0, xs.min() - 12), min(W, xs.max() + 13)
        M = cv2.GaussianBlur(m[y0:y1, x0:x1].astype(np.float32), (0, 0), 5); amp, hz, l1, l2 = WATER[n]
        Yg, Xg = np.mgrid[y0:y1, x0:x1].astype(np.float32); p1 = 2 * np.pi * (Yg / l1 + Xg / (l2 * 4)); p2 = 2 * np.pi * (Xg / l2 + Yg / (l1 * 3))
        if n == "B2_cabin":      # the flood water also SLOSHES as the boat rolls (build3.rock): the water line tilts the other way, so a wider band round the water moves
            md = cv2.dilate(m.astype(np.uint8), np.ones((71, 71), np.uint8)); ys, xs = np.nonzero(md); y0, y1, x0, x1 = max(0, ys.min() - 30), min(H, ys.max() + 31), max(0, xs.min() - 30), min(W, xs.max() + 31)
            M = cv2.GaussianBlur(m[y0:y1, x0:x1].astype(np.float32), (0, 0), 5); Yg, Xg = np.mgrid[y0:y1, x0:x1].astype(np.float32); p1 = 2 * np.pi * (Yg / l1 + Xg / (l2 * 4)); p2 = 2 * np.pi * (Xg / l2 + Yg / (l1 * 3))
            fx["SH"] = -(Xg - W / 2) / (W / 2) * cv2.GaussianBlur(md[y0:y1, x0:x1].astype(np.float32), (0, 0), 14); m = cv2.dilate(md, np.ones((61, 61), np.uint8)) > 0
        fx.update(box=(x0, y0, x1, y1), X=Xg - x0, Y=Yg - y0, s1=np.sin(p1) * M * amp, c1=np.cos(p1) * M * amp, s2=np.sin(p2) * M * amp * .6, c2=np.cos(p2) * M * amp * .6, hz=hz, mask=m)
    if n == "B8_glitch_room":
        lum = a.astype(np.float32).mean(2); fx["screen"] = cv2.GaussianBlur((lum > 72).astype(np.float32), (0, 0), 3)[..., None]; fx["mask"] = lum > 60
    FXC[n] = fx; return fx
def bg_wide(n, t):
    """the whole set at time t (numpy RGB, W x H): the painting, with its water wobbling / its screens flickering. Nothing else changes."""
    fx = bg_fx(n); a = fx["base"]
    if "box" in fx:
        x0, y0, x1, y1 = fx["box"]; w = 2 * np.pi * fx["hz"] * t; sw, cw_ = math.sin(w), math.cos(w); sw2, cw2 = math.sin(w * .8 + 1), math.cos(w * .8 + 1)
        mx = (fx["X"] + fx["s1"] * cw_ + fx["c1"] * sw).astype(np.float32); my = (fx["Y"] + fx["s2"] * cw2 + fx["c2"] * sw2).astype(np.float32)
        if "SH" in fx: my = my + fx["SH"] * (30 * rock(t - .45)[0] / ROCK_DEG)      # the water lags the roll a little and piles up on the low side
        a = a.copy(); a[y0:y1, x0:x1] = cv2.remap(np.ascontiguousarray(fx["base"][y0:y1, x0:x1]), mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    if "screen" in fx:
        rnd = random.Random(int(t * 12)); fl = .05 * math.sin(t * 9.1) + (rnd.uniform(-.07, .07) if rnd.random() < .5 else 0)
        band = np.exp(-(((np.arange(H) - (t * 260) % (H + 300) + 150) / 38.0) ** 2))[:, None, None] * .22
        a = np.clip(a.astype(np.float32) * (1 + fx["screen"] * (fl + band)), 0, 255).astype(np.uint8)
    return a
# ---- the cabin ROCKS (teacher, 2 Jan 2027: "Rock the inner boat scene a bit as the ocean during raining days will be really bumpy"). This is the one
# set that moves as a whole, at the teacher's request: the cabin, its things and the people in it roll together like a boat in a heavy swell
# (a slow, uneven roll of about 2 degrees each way with a little heave; drawn larger than the frame so no edge shows), and the flood water
# sloshes the other way. Captions and key-word boxes do not move. Every other set keeps the still camera.
ROCK_DEG, ROCK_SETS = 2.2, ("B2_cabin",)
def rock(t):
    """-> (roll in degrees, + = anticlockwise; heave in px) at story time t: two slow swells that drift in and out of step (periods 4.3 s and 3.1 s)"""
    return ROCK_DEG * (.62 * math.sin(2 * math.pi * t / 4.3) + .38 * math.sin(2 * math.pi * t / 3.1 + 1.3)), 9 * math.sin(2 * math.pi * t / 3.7 + .7)
def rock_fx(img, t):
    ang, dy = rock(t); M = cv2.getRotationMatrix2D((W / 2, H / 2 + 120), ang, 1.11); M[1, 2] += dy + 6      # 1.11 overscan: the rolled picture never shows past its own edge (smallest margin 6 px)
    return Image.fromarray(cv2.warpAffine(np.asarray(img.convert("RGB")), M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT)).convert("RGBA")
def rain_fx(img, amount, t, seed=0):
    """slanted rain streaks in front of the whole picture (screen space; two depths)"""
    d = ImageDraw.Draw(img, "RGBA"); rnd = random.Random(77 + seed)
    for i in range(int(150 * amount)):
        far = i % 3 == 0; sp = rnd.uniform(1.5, 2.1) * (.7 if far else 1); ph = rnd.random(); x = rnd.uniform(-200, W + 500); ln = rnd.uniform(38, 70) * (.6 if far else 1.25)
        u = (t * sp + ph) % 1.0; y = -120 + u * (H + 240); xx = x - (y + 120) * .28
        d.line([(xx, y), (xx - ln * .28, y + ln)], fill=(225, 238, 245, 55 if far else 95), width=2 if far else 3)

# ---- staging: where the head of each picture is (fractions of the sprite box: x0, y0, x1, y1, before any flip)
HEADS = {"momo_tell": (.25, 0, .95, .56), "momo_halt": (.22, 0, .86, .56), "momo_calm": (.26, 0, .99, .56), "arun_kneel_work": (.12, 0, .78, .50), "bea_kneel_cup": (.44, 0, 1, .60), "bea_sit": (0, 0, .78, .52), "lola_nena_kneel_reach": (0, 0, .62, .46),
         "lola_nena_sit": (0, 0, .66, .46), "kuya_jun_hands_head": (0, 0, 1, .40), "arun_palm": (0, 0, .66, .32), "kuya_jun_front": (.1, 0, .9, .34), "bea_front": (0, 0, 1, .42),
         "paolo_front": (0, 0, .8, .40), "leo_front": (0, 0, 1, .40), "lakshmi_front": (0, 0, 1, .34), "okafor_front": (0, 0, 1, .34), "kuya_jun_side": (0, 0, 1, .33), "kuya_jun_push": (.26, 0, .76, .37), "arun_side": (0, 0, 1, .36)}
def head_box(c):
    name, x, foot, h, fl = c; base = name.split("+")[0]; base = base[:-2] if base.endswith("_w") else base; w = sprite(name.split("+")[0], h, fl).width   # a held thing (+prop) does not move the head
    f = HEADS.get(base) or ((0, 0, 1, .62) if name.startswith("glitch_") else (0, 0, 1, .32) if name.startswith("stranger_") else (.02, 0, .98, .56) if base.split("_")[0] in ("pip", "momo", "basil") else (0, 0, 1, .34))
    if fl: f = (1 - f[2], f[1], 1 - f[0], f[3])
    return (x - w / 2 + f[0] * w, foot - h + f[1] * h, x - w / 2 + f[2] * w, foot - h + f[3] * h)
CAPTOP = 840      # captions live under this line: no face below it
def framing(spec, stage):
    """-> (z, x0, y0, [characters drawn]). Fixed for the whole shot: the camera never moves."""
    chars = spec[2]; k = stage["k"] if stage else "w"
    if k == "w": return 1.0, 0.0, 0.0, list(chars)
    if k == "F": x0, y0, z = stage["frame"]; return z, x0, y0, list(chars)
    spk = [c for c in chars if c[0].startswith(WHO_SPRITE[stage["who"]])][0]; hb = head_box(spk); hh = hb[3] - hb[1]; hx, hy = (hb[0] + hb[2]) / 2, (hb[1] + hb[3]) / 2
    zb = min(2.0, max(1.2, .27 * H / hh)); za = max(min(2.7, .42 * H / hh), zb + .35)
    if k == "A": z = za; fx_, fy_ = .5, .40
    else:
        z = zb; others = [c[1] for c in chars if c is not spk]; fx_ = .34 if (others and sum(others) / len(others) > spk[1]) or (not others and spk[1] <= W / 2) else .66; fy_ = .38
    cw, ch = W / z, H / z; x0 = min(max(0, hx - cw * fx_), W - cw); y0 = min(max(0, hy - ch * fy_), H - ch)
    vis = []
    for c in chars:
        if c is spk: vis.append(c); continue
        b = head_box(c); sx0, sy0, sx1, sy1 = (b[0] - x0) * z, (b[1] - y0) * z, (b[2] - x0) * z, (b[3] - y0) * z
        if k == "B" and sx0 >= 10 and sx1 <= W - 10 and sy0 >= 10 and sy1 <= CAPTOP: vis.append(c)      # a listener is in the shot only with the whole head in frame, clear of the captions
    return z, x0, y0, vis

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
    img.alpha_composite(box, (W // 2 - box.width // 2, 40 - (box.height - bh) // 2))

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

# ---- the glass bottles (teacher, 2 Jan 2027, 2:02: the broken bottle came from nowhere). Physics: nothing appears from nowhere, things keep
# their size, gravity applies. FOUR glass bottles stand in a row on the deck, tied together with two rope bands, in EVERY deck shot from the
# first one. At a08 the boat lurches: the end bottle tips, knocks its neighbour and smashes; its pieces fall, slide a little and STAY there
# (with the broken base) in every later deck shot. Drawn in deck (wide-frame) coordinates, so a close-up shows them at its own scale.
BOTX = [262, 310, 358, 406]; BOTY = 906; BH, BW = 108, 36          # the bottles' feet (x, y), their height and width
GLASS, GLINE, GHI = (196, 232, 218, 170), (34, 78, 72, 255), (255, 255, 255, 215)
def _rot(p, c, a): s, co = math.sin(a), math.cos(a); x, y = p[0] - c[0], p[1] - c[1]; return (c[0] + x * co - y * s, c[1] + x * s + y * co)
def _bottle(d, S, bx, by, ang=0.0, h=BH, cut=None):
    """one upright bottle with a neck and a cap, foot at (bx, by), leaning `ang` radians about its foot. cut = a jagged top at that height (the broken base)."""
    w2 = BW / 2; T_ = lambda pts: [S(_rot(p, (bx + (w2 if ang > 0 else -w2), by), ang)) if ang else S(p) for p in pts]
    if cut:
        pts = [(bx - w2, by), (bx - w2, by - cut)] + [(bx - w2 + BW * k / 6, by - cut - (16 if k % 2 else 2) - (6 if k == 3 else 0)) for k in range(1, 6)] + [(bx + w2, by - cut), (bx + w2, by)]
        d.polygon(T_(pts), fill=GLASS, outline=GLINE); d.line(T_(pts) + [T_(pts)[0]], fill=GLINE, width=S.lw); return
    body = [(bx - w2 + 4, by), (bx - w2, by - 5), (bx - w2, by - h * .56), (bx - w2 + 3, by - h * .64), (bx - 7, by - h * .76), (bx - 7, by - h * .93),
            (bx + 7, by - h * .93), (bx + 7, by - h * .76), (bx + w2 - 3, by - h * .64), (bx + w2, by - h * .56), (bx + w2, by - 5), (bx + w2 - 4, by)]
    d.polygon(T_(body), fill=GLASS); d.line(T_(body) + [T_(body)[0]], fill=GLINE, width=S.lw, joint="curve")
    d.line(T_([(bx - w2 + 7, by - 12), (bx - w2 + 7, by - h * .54)]), fill=GHI, width=max(2, int(S.k * 4)))                       # the shine down one side
    d.line(T_([(bx + w2 - 8, by - h * .30), (bx + w2 - 8, by - h * .50)]), fill=GHI[:3] + (130,), width=max(1, int(S.k * 2.5)))
    cap = [(bx - 9, by - h * .93), (bx - 9, by - h), (bx + 9, by - h), (bx + 9, by - h * .93)]
    d.polygon(T_(cap), fill=(196, 64, 52, 255)); d.line(T_(cap) + [T_(cap)[0]], fill=GLINE, width=S.lw)
def _rope(d, S, pts, w=7):
    d.line([S(p) for p in pts], fill=(92, 62, 30, 255), width=int(S.k * (w + 3)), joint="curve"); d.line([S(p) for p in pts], fill=(214, 174, 106, 255), width=int(S.k * w), joint="curve")
    n = int(sum(math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) for i in range(len(pts) - 1)) / 7)      # the twist of the rope
    for k in range(1, n):
        u = k / n * (len(pts) - 1); i = min(int(u), len(pts) - 2); f = u - i; x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f; y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f
        d.line([S((x - 2, y + w / 2 - .5)), S((x + 2, y - w / 2 + .5))], fill=(140, 100, 52, 255), width=max(1, int(S.k * 1.6)))
def _shards(end=10.0):
    """the pieces of the smashed bottle: (polygon, ...) at `end` seconds after the hit. They fly up and out, fall back (gravity) and lie still."""
    rnd = random.Random(8); out = []; x4 = BOTX[3]
    for k in range(13):
        tx = x4 + rnd.uniform(-40, 130); ty = BOTY + rnd.uniform(12, 64); sz = rnd.uniform(20, 36); r0 = rnd.uniform(0, 6.28); n = rnd.choice((3, 3, 4))
        tf = rnd.uniform(.30, .55); u = min(1, end / tf)                       # time of flight
        sx, sy = x4 - 12, BOTY - BH * .55; x = sx + (tx - sx) * u; y = sy + (ty - sy) * u - 90 * math.sin(math.pi * u) * (1 if u < 1 else 0)
        rot = r0 + (1 - u) * 6 * (1 if k % 2 else -1); sq = .55 if u >= 1 else 1.0        # lying flat on the deck: seen at an angle
        out.append([(x + sz * math.cos(rot + q * 6.28 / n + (.5 if q == 1 else 0)), y + sq * sz * math.sin(rot + q * 6.28 / n + (.5 if q == 1 else 0))) for q in range(n)])
    return out
BOTC = {}
def bottles_fx(img, z, x0, y0, state, t, hit):
    """state 'whole' = the four tied bottles; 'break' = the end bottle tips at `hit`-0.4 s, knocks its neighbour at `hit` and smashes;
    'broken' = three bottles, the broken base and the pieces where they stopped."""
    gx0, gy0, gx1, gy1 = 200, 740, 640, 1020                                   # the part of the deck the bottles and the pieces ever touch
    if (gx1 - x0) * z < 0 or (gx0 - x0) * z > W or (gy1 - y0) * z < 0 or (gy0 - y0) * z > H: return
    dt = None if state == "whole" else 10.0 if state == "broken" else t - hit
    key = (state, z) if state != "break" else None
    if key and key in BOTC: lay = BOTC[key]
    else:
        SS = 2; k = z * SS; lay = Image.new("RGBA", (int((gx1 - gx0) * k), int((gy1 - gy0) * k)), (0, 0, 0, 0)); d = ImageDraw.Draw(lay, "RGBA")
        class S_:
            def __call__(self, p): return ((p[0] - gx0) * k, (p[1] - gy0) * k)
        S = S_(); S.k = k; S.lw = max(2, int(round(k * 3)))
        smashed = dt is not None and dt >= 0; tip = 0.0 if dt is None else min(1, max(0, (dt + .4) / .4)) ** 2 * -.42      # the lurch tips the end bottle towards its neighbour
        sh = Image.new("RGBA", lay.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(sh)
        ds.ellipse([S((BOTX[0] - 34, BOTY - 9)), S((BOTX[3 if not smashed else 2] + 40, BOTY + 13))], fill=(20, 24, 30, 90)); lay.alpha_composite(sh.filter(ImageFilter.GaussianBlur(3 * k)))
        d = ImageDraw.Draw(lay, "RGBA")
        wob = 0.0 if not smashed else -.10 * math.exp(-dt * 5) * math.cos(dt * 22)                                      # the neighbour rocks from the knock, then stands
        for i in (0, 1, 2): _bottle(d, S, BOTX[i], BOTY, wob if i == 2 else 0.0)
        if not smashed: _bottle(d, S, BOTX[3], BOTY, tip)
        else: _bottle(d, S, BOTX[3] + 4, BOTY + 2, 0.0, cut=20)
        last = 3 if dt is None else 2                                                                                 # the lurch has pulled the end bottle out of the bands
        xe = BOTX[last] + BW / 2 + 4
        for yy in (BOTY - BH * .22, BOTY - BH * .46): _rope(d, S, [(BOTX[0] - BW / 2 - 4, yy), (xe, yy)])            # two rope bands round the row
        _rope(d, S, [(xe, BOTY - BH * .22), (xe + 14, BOTY - BH * .14), (xe + 20, BOTY - 4), (xe + 56, BOTY + 7), (xe + 92, BOTY + 3)], 6)   # the loose end lies on the deck
        if smashed:
            for P_ in _shards(dt):
                d.polygon([S(p) for p in P_], fill=(206, 240, 228, 215)); d.line([S(p) for p in P_] + [S(P_[0])], fill=GLINE, width=max(2, int(k * 2.2)))
                d.line([S(((P_[0][0] * 2 + P_[1][0]) / 3, (P_[0][1] * 2 + P_[1][1]) / 3)), S(((P_[0][0] + P_[2][0]) / 2, (P_[0][1] + P_[2][1]) / 2))], fill=GHI, width=max(1, int(k * 1.5)))
            if dt < .22:                                                                                                  # the crack of the hit
                c = S((BOTX[3] - 14, BOTY - BH * .55))
                for q in range(9):
                    a_ = q * .7 + .2; r1, r2 = (26 + dt * 220) * k, (50 + dt * 330) * k
                    d.line([(c[0] + r1 * math.cos(a_), c[1] + r1 * math.sin(a_) * .7), (c[0] + r2 * math.cos(a_), c[1] + r2 * math.sin(a_) * .7)], fill=(255, 255, 255, int(255 * (1 - dt / .22))), width=max(2, int(k * 3)))
        lay = lay.resize((lay.width // SS, lay.height // SS), Image.LANCZOS)
        if key: BOTC[key] = lay
    px, py = int(round((gx0 - x0) * z)), int(round((gy0 - y0) * z)); tmp = Image.new("RGBA", (W, H), (0, 0, 0, 0)); tmp.paste(lay, (px, py)); img.alpha_composite(tmp)

# ---- the WIRE (teacher, 2 Jan 2027: "The last scene, show a wire connected to Glitch before it's eyes turned red"). A data cable hangs from a socket
# on the console in GLITCH's room in EVERY room shot, its plug lying on the floor (nothing comes from nowhere). The Stranger holds the plug to
# the port in GLITCH's ear piece and pushes it in (z07); it stays in from then on. A pulse runs from the console down the wire into GLITCH,
# and only then do his eyes turn red (_wire); after that slow red pulses keep running into him (z09, e05, e06).
SOCK = (1332, 742); EAR = (852, 592)      # the socket on the console (set coordinates); the port on GLITCH's ear piece (in his pictures' own pixels)
def wire_fx(img, z, x0, y0, state, t, sh, o, sprs):
    import inserts
    g = [(c, im, pos) for c, im, pos in sprs if c[0].startswith("glitch_")]; ear = None
    if g and state != "idle":
        c, im, (px, py) = g[0]; bb = Image.open(sprite_file(c[0])).getbbox() if c[0] not in WBB else WBB[c[0]]; WBB[c[0]] = bb; s_ = im.height / (bb[3] - bb[1])
        ear = ((px + (EAR[0] - bb[0]) * s_) / z + x0, (py + (EAR[1] - bb[1]) * s_) / z + y0)      # back in set coordinates (it bobs with him)
    u = t - sh["a"]; out = 0.0
    if state == "hand": out = 26 * (1 - inserts.ease(inserts.seg(u, o.get("plug_at", .5) - .18, o.get("plug_at", .5))))      # the plug is pushed the last little way in
    if ear is None: pts = [SOCK, (SOCK[0] - 5, SOCK[1] + 62), (SOCK[0] - 40, SOCK[1] + 118), (SOCK[0] - 75, SOCK[1] + 150), (1210, 912), (1150, 936), (1096, 930)]; tip = (1060, 930)
    else:
        ex, ey = ear[0] + out, ear[1]; fx_ = ex + 62; pts = [SOCK, (SOCK[0] - 5, SOCK[1] + 62), (SOCK[0] - 40, SOCK[1] + 118), ((SOCK[0] - 75 + fx_) / 2 + 30, 905), (fx_ + 40, 902), (fx_ + 4, 868), (ex + 44, ey + 120), (ex + 38, ey + 34), (ex + 30, ey + 4)]; tip = (ex, ey)
    path = inserts.dense(inserts.spline(pts, 10), 6); SS = 2; k = z * SS; lay = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(lay, "RGBA"); T = lambda p: ((p[0] - x0) * k, (p[1] - y0) * k)
    live = state in ("pulse", "live"); body = (214, 220, 232, 255)
    d.rounded_rectangle((T((SOCK[0] - 17, SOCK[1] - 15)), T((SOCK[0] + 17, SOCK[1] + 15))), 5 * k, fill=(30, 26, 52, 255), outline=(150, 240, 190, 255), width=max(2, int(3 * k)))          # the socket on the console
    d.ellipse((T((SOCK[0] + 24, SOCK[1] - 5)), T((SOCK[0] + 34, SOCK[1] + 5))), fill=(255, 70, 60, 255) if live and int(t * 5) % 2 else (130, 250, 170, 255))                          # its light
    P_ = [T(p) for p in path + [(path[-1][0] * .5 + (tip[0] + 18) * .5, path[-1][1] * .5 + tip[1] * .5)]]; d.line(P_, fill=(18, 16, 34, 255), width=int(13 * k), joint="curve"); d.line(P_, fill=body, width=int(7 * k), joint="curve")
    a_ = math.atan2(tip[1] - path[-1][1], tip[0] - path[-1][0]) if ear is None else math.pi; ca, sa = math.cos(a_), math.sin(a_)                                                   # the plug: a dark body and two metal pins
    R = lambda lx, ly: T((tip[0] - lx * ca + ly * sa, tip[1] - lx * sa - ly * ca))
    d.polygon([R(30, -11), R(8, -11), R(8, 11), R(30, 11)], fill=(44, 40, 70, 255), outline=(18, 16, 34, 255)); d.line([R(30, -11), R(8, -11), R(8, 11), R(30, 11), R(30, -11)], fill=(18, 16, 34, 255), width=max(2, int(2.5 * k)))
    d.polygon([R(8, -6), R(-4, -6), R(-4, 6), R(8, 6)], fill=(226, 206, 120, 255), outline=(18, 16, 34, 255))
    if state == "hand" and 0 <= u - o.get("plug_at", .5) < .3:                   # the click: a small spark at the port
        f = (u - o.get("plug_at", .5)) / .3; c = T((tip[0] + 2, tip[1]))
        for q in range(8): a2 = q * .785 + .3; r1, r2 = (12 + 50 * f) * k, (26 + 80 * f) * k; d.line([(c[0] + r1 * math.cos(a2), c[1] + r1 * math.sin(a2)), (c[0] + r2 * math.cos(a2), c[1] + r2 * math.sin(a2))], fill=(255, 250, 200, int(255 * (1 - f))), width=max(2, int(4 * k)))
    if live and ear is not None:                                                 # the pulse: a red light that runs from the console down the wire into GLITCH
        n = len(path); ph = []
        if state == "pulse": ph = [inserts.seg(u, o.get("pulse_at", .35), o.get("red_at", 1.6))] + ([((u - o.get("red_at", 1.6)) / 1.0) % 1.0] if u > o.get("red_at", 1.6) else [])
        else: ph = [((t * .85) + q * .5) % 1.0 for q in range(2)]
        glow = Image.new("RGBA", lay.size, (0, 0, 0, 0)); dg = ImageDraw.Draw(glow, "RGBA")
        for f in ph:
            if not 0 < f < 1: continue
            i = min(n - 1, int(f * (n - 1))); tail = path[max(0, i - 16):i + 1]
            if len(tail) > 1: d.line([T(p) for p in tail], fill=(255, 84, 70, 255), width=int(9 * k), joint="curve")
            c = T(path[i])
            for rr, al in ((46, 60), (30, 110), (17, 255)): dg.ellipse((c[0] - rr * k, c[1] - rr * k, c[0] + rr * k, c[1] + rr * k), fill=(255, 70, 56, al))
            d.ellipse((c[0] - 8 * k, c[1] - 8 * k, c[0] + 8 * k, c[1] + 8 * k), fill=(255, 236, 220, 255))
        lay = Image.alpha_composite(glow.filter(ImageFilter.GaussianBlur(5 * k)), lay)
    img.alpha_composite(lay.resize((W, H), Image.LANCZOS))
WBB = {}
DRC = {}
def dress_fx(img, z, x0, y0, items):
    """things that stand in the set (wide-frame coordinates, drawn at this shot's scale): the first-aid kit on the deck (closed / open), the
    open case on the cabin shelf the satellite phone and the torch came out of. They are there from the first shot of the set."""
    items = [tuple(i) for i in items]; key = (z, x0, y0, tuple(items))
    if key not in DRC:
        SS = 2; lay = Image.new("RGBA", (W * SS, H * SS), (0, 0, 0, 0)); d = ImageDraw.Draw(lay, "RGBA"); INK = (30, 42, 52, 255); lw = max(3, int(2.6 * z * SS))
        T = lambda pts: [((p[0] - x0) * z * SS, (p[1] - y0) * z * SS) for p in pts]
        def box(pts, fill): d.polygon(T(pts), fill=fill); d.line(T(pts + [pts[0], pts[1]]), fill=INK, width=lw, joint="curve")
        for kind, x, y in items:
            if kind in ("kit", "kit_open"):
                w, h = 112, 64; d.ellipse(T([(x - w * .6, y - 8)]) + T([(x + w * .6, y + 10)]), fill=(20, 24, 30, 80))
                if kind == "kit_open":
                    box([(x - w / 2 + 6, y - h), (x - w / 2 + 22, y - h - 58), (x + w / 2 + 22, y - h - 58), (x + w / 2 + 6, y - h)], (236, 240, 236, 255))      # the lid, up
                    for k in range(3): xx = x - 28 + k * 30; d.line(T([(xx, y - h - 40), (xx + 18, y - h - 40)]), fill=(236, 200, 160, 255), width=int(7 * z * SS))   # plasters in the lid
                box([(x - w / 2, y), (x - w / 2, y - h), (x + w / 2, y - h), (x + w / 2, y)], (52, 150, 96, 255))
                if kind == "kit_open": box([(x - w / 2 + 8, y - h + 4), (x + w / 2 - 8, y - h + 4), (x + w / 2 - 8, y - h + 16), (x - w / 2 + 8, y - h + 16)], (24, 60, 44, 255))
                d.rectangle(T([(x - 7, y - h * .78)]) + T([(x + 7, y - h * .22)]), fill=(255, 255, 255, 255)); d.rectangle(T([(x - 20, y - h * .5 - 7)]) + T([(x + 20, y - h * .5 + 7)]), fill=(255, 255, 255, 255))   # the white cross
                if kind == "kit": d.line(T([(x - 18, y - h), (x - 18, y - h - 12), (x + 18, y - h - 12), (x + 18, y - h)]), fill=INK, width=lw)
            if kind == "crate":                                                           # the crate of drinking water (the same drawing as in the shots where it sinks)
                import inserts; inserts.crate(inserts.Map(d, lambda p: ((p[0] - x0) * z * SS, (p[1] - y0) * z * SS), z * SS), x, y, .6)
            if kind == "case_open":                                                       # the orange case on the cabin shelf, lid up, empty
                box([(x - 70, y - 92), (x - 62, y - 168), (x + 62, y - 168), (x + 70, y - 92)], (214, 110, 44, 255)); box([(x - 56, y - 100), (x - 50, y - 158), (x + 50, y - 158), (x + 56, y - 100)], (60, 40, 32, 255))
                box([(x - 72, y - 92), (x + 72, y - 92), (x + 72, y - 76), (x - 72, y - 76)], (40, 28, 24, 255))
        DRC[key] = lay.resize((W, H), Image.LANCZOS)
        if len(DRC) > 60: DRC.pop(next(iter(DRC)))
    img.alpha_composite(DRC[key])
def comp(img, im, x, y):
    """lay a sprite on the frame at (x, y), cut at the frame edge"""
    x, y = int(x), int(y); sx, sy = max(0, -x), max(0, -y); ex, ey = min(im.width, W - x), min(im.height, H - y)
    if ex > sx and ey > sy: img.alpha_composite(im, (x + sx, y + sy), (sx, sy, ex, ey))
def stranger_sway(x, t): return .009 * math.sin(2 * math.pi * t / 3.1 + x / 300) + .004 * math.sin(2 * math.pi * t / 1.7 + 1)      # the shear of his coat (px sideways per px down)
def placed(spec, t, L, sh):
    """-> (z, x0, y0, [(character, its picture at this shot's scale, (left, top))]) for the characters drawn in this shot at time t"""
    _, bgn, chars, o = spec; z, x0, y0, vis = framing(spec, sh.get("stage")); out = []
    for c in chars:
        if c not in vis: continue
        name, x, foot, h, fl = c
        talk = speaker_of(name, L["who"]) if L and L["id"] in sh["ids"] else False
        m = mouth_at(L, t) if talk else 0
        br = 1 + .006 * math.sin(2 * math.pi * (t * .3 + x / 500))                    # breathing
        hh = int(round(h * z * br / 2)) * 2; xx = (x - x0) * z; ff = (foot - y0) * z
        bobf = 2.5 * z * math.sin(2 * math.pi * (t * .45 + x / 700)); bob = math.floor(bobf)
        if name.startswith("glitch_"):
            red = o.get("red") and t >= sh["a"] + o.get("red_at", 0)
            if o.get("red") and o.get("red_at") and -.45 < t - sh["a"] - o["red_at"] < 0: red = int((t - sh["a"]) * 14) % 2 == 0      # his eyes flicker as the pulse arrives, then stay red
            im = glitch_face(sprite(name, int(h * z), fl), t, m if talk else 0, red)
            bob = int(10 * z * o.get("gbob", 1) * math.sin(2 * math.pi * t * .5))
        elif name.split("_")[0] in ("pip", "momo", "basil"):
            im = sprite(name, hh, fl, m); fr_ = bobf - bob      # the bob is drawn to a fraction of a pixel, so it moves on every one of the 60 frames a second (not in whole-pixel steps)
            if fr_ > .02: im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, -fr_), resample=Image.BICUBIC)
        elif name.startswith("stranger_"):      # the Stranger has no face to blink with: his long coat stirs a little from side to side (never up and down), so he is never a frozen picture
            bob = 0; im = sprite(name, int(round(h * z / 2)) * 2, fl, m); k = stranger_sway(x, t); pad = 10
            big = Image.new("RGBA", (im.width + 2 * pad, im.height), (0, 0, 0, 0)); big.paste(im, (pad, 0)); im = big.transform(big.size, Image.AFFINE, (1, k, -k * big.height * .30, 0, 1, 0), resample=Image.BICUBIC)
        else:      # a HUMAN never bobs or breathes up and down (teacher, 2 Jan 2027): the kids' eyes glance, everyone blinks, each on its own clock (eyes8.py)
            import eyes8; bob = 0; im = sprite(name, int(round(h * z / 2)) * 2, fl, m, eyes8.state(name, x, t, bool(o.get("look"))))
        if xx + im.width / 2 < 0 or xx - im.width / 2 > W: continue
        out.append((c, im, (int(xx - im.width / 2), int(ff - im.height + bob))))
    return z, x0, y0, out
def draw_talk(spec, t, L, sh, layers=None):
    """A STILL camera: the framing (z, x0, y0) of a shot never changes. Wide = the whole set. Close = the speaker staged and DRAWN at close-up
    scale (the sprites are drawn from the paintings at that size; the set behind is the same set, seen closer and a little soft)."""
    _, bgn, chars, o = spec
    z, x0, y0, sprs = placed(spec, t, L, sh)
    a = bg_wide(bgn, t)
    if z != 1.0:
        a = a[int(y0):int(y0 + H / z), int(x0):int(x0 + W / z)]; a = cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC); a = cv2.GaussianBlur(a, (0, 0), .9 + .8 * (z - 1))
    img = Image.fromarray(a).convert("RGBA")
    if layers == "bg": return img
    if o.get("bottles"): bottles_fx(img, z, x0, y0, o["bottles"], t, sh["a"] + o.get("hit", .45))
    if o.get("dress"): dress_fx(img, z, x0, y0, o["dress"])
    if bgn == "B8_glitch_room": wire_fx(img, z, x0, y0, o.get("wire", "idle"), t, sh, o, sprs)
    if o.get("ins"):                                                            # an object / effect shot (inserts.py), drawn over the set
        if o.get("dim"): img.alpha_composite(Image.new("RGBA", (W, H), (8, 14, 24, o["dim"])))
        import inserts; inserts.draw(o["ins"], img, t - sh["a"], sh["b"] - sh["a"], t, sys.modules[__name__], o, PL[0], sh)
    for c, im, (px, py) in sprs: comp(img, im, px, py)
    if bgn in RAINY and not o.get("norain"): rain_fx(img, RAINY[bgn], t)
    if o.get("clearing"):      # the storm passes: the grey light lifts and the rain thins out and stops (the light changes; the camera does not move)
        u = min(1, max(0, (t - sh["a"]) / max(.1, sh["b"] - sh["a"] - .5))); g = (1 - u * u * (3 - 2 * u)) * .55
        if g > 0: img = Image.blend(img, Image.new("RGBA", (W, H), (72, 86, 102, 255)), g)
        r = max(0, 1 - u * 1.7)
        if r > 0: rain_fx(img, .75 * r, t)
    if bgn in ROCK_SETS and not o.get("norock"): img = rock_fx(img, t)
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
    if o.get("link"):
        d = ImageDraw.Draw(img); d.rounded_rectangle((40, 40, 330, 104), 14, fill=(8, 20, 30, 215), outline=(90, 240, 235), width=4)
        d.text((58, 52), "GLITCH LINK", font=F("Inter-800.ttf", 30), fill=(90, 240, 235)); bars = 1 + int(2 * (.5 + .5 * math.sin(t * 2.3)))
        for i in range(3): d.rectangle((262 + i * 20, 84 - i * 10, 276 + i * 20, 90), fill=(90, 240, 235) if i < bars else (60, 70, 80))
    if o.get("sub"):
        d = ImageDraw.Draw(img); f = F("Bungee-Regular.ttf", 96); k = (t - sh["a"])
        if k > .5: d.text((W // 2, 170), "LIKE  &  SUBSCRIBE", font=f, fill=(255, 80, 80), anchor="mm", stroke_width=8, stroke_fill=(255, 255, 255))

BACK = {}
def backdrop(n, dim):
    """a soft, dimmed picture of a place, behind a card"""
    if (n, dim) not in BACK:
        bg = bgimg(n); im = bg.crop(((bg.width - W) // 2, (bg.height - H) // 2, (bg.width - W) // 2 + W, (bg.height - H) // 2 + H)).filter(ImageFilter.GaussianBlur(14)).convert("RGBA")
        BACK[(n, dim)] = Image.blend(im, Image.new("RGBA", (W, H), (6, 12, 26, 255)), dim)
    return BACK[(n, dim)].copy()
PAGES = [("B3_open_sea", .55), ("B1_boat_deck", .30), ("B7_beach_night", .45), ("B5_beach_rain", .25), ("B6_open_sand", .42), ("B2_cabin", .5), ("B7_beach_night", .2)]
def draw_card(spec, t, L, sh, pl):
    kind = spec[1]; img = Image.new("RGBA", (W, H), (12, 24, 48, 255)); d = ImageDraw.Draw(img)
    if kind == "later":      # a plain dark card: only the words
        img = Image.new("RGBA", (W, H), (8, 12, 22, 255)); a = min(1, (t - sh["a"]) / .35, (sh["b"] - t) / .3); lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(lay).text((W // 2, H // 2), "One hour later...", font=F("Inter-800.ttf", 84), fill=(255, 255, 255, int(255 * max(0, a))), anchor="mm")
        img.alpha_composite(lay); return img
    if kind == "predict":
        img = backdrop("B3_open_sea", .55); d = ImageDraw.Draw(img)
        d.text((W // 2, 170), "PAUSE  AND  PREDICT", font=F("Bungee-Regular.ttf", 92), fill=(255, 214, 70), anchor="mm", stroke_width=6, stroke_fill=(0, 0, 0))
        items = ["Wooden plank", "Metal cover", "Closed jug", "Cracked jug"]
        for i, s in enumerate(items):
            x = 300 + i * 440; d.rounded_rectangle((x - 190, 380, x + 190, 620), 30, fill=(255, 255, 255, 235), outline=(0, 0, 0), width=5)
            d.text((x, 470), s, font=F("Inter-800.ttf", 44), fill=(20, 20, 20), anchor="mm")
            d.text((x, 555), "float or sink?", font=F("Inter-700.ttf", 32), fill=(90, 90, 90), anchor="mm")
        return img
    if kind == "storm":
        # one page per fact, each on its own soft backdrop (no page is held longer than 10 s)
        e06b = [x for x in pl["lines"] if x["id"] == "e06b"][0]; e06d = [x for x in pl["lines"] if x["id"] == "e06d"][0]; t0 = e06b["b"] + .3
        i = -1 if t < t0 else min(len(FACTS) - 1, int((t - t0) / 3.6))
        if t >= e06d["a"] - .3: i = len(FACTS)
        img = backdrop(*PAGES[i + 1]); d = ImageDraw.Draw(img)
        d.text((W // 2, 120), "THE REAL STORM", font=F("Bungee-Regular.ttf", 90), fill=(255, 214, 70), anchor="mm", stroke_width=6, stroke_fill=(0, 0, 0))
        d.text((W // 2, 205), "Super Typhoon Odette (Rai), Philippines, December 2021", font=F("Inter-700.ttf", 40), fill=(235, 240, 255), anchor="mm", stroke_width=4, stroke_fill=(0, 0, 0))
        if 0 <= i < len(FACTS):
            fact, src = FACTS[i]; a = min(1, (t - (t0 + 3.6 * i)) / .3); f = F("Inter-800.ttf", 62); lines = wrap(d, fact, f, 1500); y = 500 - 40 * len(lines)
            d.rounded_rectangle((150, y - 120, W - 150, y + 80 * len(lines) + 130), 36, fill=(8, 16, 34, 215), outline=(255, 214, 70), width=5)
            d.text((W // 2, y - 62), "%d of %d" % (i + 1, len(FACTS)), font=F("Inter-800.ttf", 40), fill=(255, 214, 70), anchor="mm")
            for k, s in enumerate(lines): d.text((W // 2, y + 80 * k + 30), s, font=f, fill=(255, 255, 255), anchor="mm")
            d.text((W // 2, y + 80 * len(lines) + 62), src, font=F("Inter-400.ttf", 38), fill=(170, 190, 230), anchor="mm")
        elif i == len(FACTS):
            for k, (fact, src) in enumerate(FACTS):
                d.text((190, 300 + 104 * k), "%d.  %s" % (k + 1, fact), font=F("Inter-800.ttf", 38), fill=(255, 255, 255), stroke_width=3, stroke_fill=(0, 0, 0))
                d.text((250, 300 + 104 * k + 50), src, font=F("Inter-400.ttf", 30), fill=(190, 205, 235), stroke_width=2, stroke_fill=(0, 0, 0))
        d.text((W // 2, H - 22), "Our boat, island, families and buddies are made up. The storm was real.", font=F("Inter-400.ttf", 30), fill=(200, 210, 235), anchor="mm", stroke_width=2, stroke_fill=(0, 0, 0))
        return img
    return img

class ClipReader:
    def __init__(self, name, offset, trim=0, fps=None, cut=None, length=None):
        p = CL + name + ".mp4"; self.still = None; self.fps = fps or FPS; p60 = CL.rstrip("/") + "60/" + name + ".mp4"; hi = CL.rstrip("/") + "60/" + name + "_hi.mp4"; pre = []
        if os.path.exists(p60) and not os.environ.get("EP8_CLIPS24"): p = p60      # the 60 fps copy (motion-interpolated, clips/mk60.sh): real 60 fps motion
        if not os.path.exists(p) or name in os.environ.get("EP8_USE_STILL", "").split(","):
            s = {"K2": "S2", "K3": "S3", "K4": "S4", "K5": "S5", "K6": "S6", "K12": "S12", "K13": "S13"}.get(name)
            self.still = Image.open(STILL + s + "_in.jpg").convert("RGB").resize((W, H)); self.offset = offset; return
        dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p], capture_output=True, text=True).stdout)
        self.dur = dur - trim - .05; ss = trim + min(offset, self.dur); vf = f"fps={self.fps},scale={W}:{H}"
        if cut:        # only `cut` seconds of the clip (from trim) are used, played slower so that they last the whole shot (the cut stays between lines)
            slow = max(1.0, length / cut); self.dur = cut * slow - .02; ss = trim + min(offset, self.dur) / slow; end = trim + cut
            if slow > 1.8 and os.path.exists(hi) and not os.environ.get("EP8_CLIPS24"): p = hi; ss -= HI_AT; end -= HI_AT; smooth60 = True      # slow motion: the 240 fps copy of that part
            else: smooth60 = False
            pre = ["-t", "%.3f" % (end - ss)]
            vf = "setpts=%.4f*PTS," % slow + (vf.replace("fps=%s," % self.fps, "framerate=fps=%s:interp_start=0:interp_end=255:scene=100," % self.fps) if slow > 1.8 and not smooth60 else vf)
        self.p = subprocess.Popen(["ffmpeg", "-loglevel", "error", "-ss", "%.3f" % ss] + pre + ["-i", p, "-vf", vf, "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], stdout=subprocess.PIPE)
        self.last = None; self.t = offset
    def frame(self, rel):
        if self.still is not None:
            return self.still
        if rel <= self.dur:
            b = self.p.stdout.read(W * H * 3)
            if len(b) == W * H * 3: self.last = Image.frombytes("RGB", (W, H), b)
        im = self.last
        return im

PL = [None]
HI_AT = 0.5      # where K1_hi.mp4 starts inside K1 (clips/mk60.sh)
class Frames:
    """draws the frame at any time t (used by the render, the stills and the checks)"""
    def __init__(self, pl, fps=None): PL[0] = pl; self.pl = pl; self.reader = None; self.rkey = None; self.fps = fps or FPS
    def shot_at(self, t):
        shots = self.pl["shots"]; si = max(i for i, s in enumerate(shots) if s["a"] <= t + 1e-6); return si, shots[si]
    def line_at(self, t):
        best = None
        for L in self.pl["lines"]:
            if L["a"] - .45 <= t <= L["b"] + .3: best = L
        return best
    def frame(self, t):
        pl = self.pl; si, sh = self.shot_at(t); spec = sh["spec"]; L = self.line_at(t)
        if L and L["id"] not in sh["ids"]: L = None                     # a caption never crosses a cut
        if spec[0] == "clip" and spec[2].get("paint"):      # a painted picture brought to life in code (paint8.py): one fixed framing, no camera move
            import paint8; img = paint8.draw(BG + spec[2]["paint"] + ".png", t, mouth_at(L, t) if L and L["who"] == "jun" else 0, spec[2].get("frame"))
        elif spec[0] == "clip":
            if self.rkey != si:
                if self.reader and getattr(self.reader, "p", None): self.reader.p.kill()
                self.reader = ClipReader(spec[1], t - sh["a"], spec[2].get("trim", 0), self.fps, spec[2].get("cut"), sh["b"] - sh["a"]); self.rkey = si
            fr = self.reader.frame(t - sh["a"]); img = (fr if fr is not None else Image.new("RGB", (W, H))).convert("RGBA")
        elif spec[0] == "card": img = draw_card(spec, t, L, sh, pl)
        else: img = draw_talk(spec, t, L, sh)
        overlays(img, spec, t, L, sh, pl)
        if pl.get("wave_at", 0) + .2 < t < pl.get("wave_at", 0) + 3.0:   # fictional caption in the hook, over the wave (no line there)
            d = ImageDraw.Draw(img); d.text((W - 40, H - 30), "Inspired by a real storm. The characters and story are fictional.", font=F("Inter-700.ttf", 30), fill=(255, 255, 255), anchor="rs", stroke_width=3, stroke_fill=(0, 0, 0))
        else: caption(img, L, t)
        if t > pl["end"] - 1.2:   # fade to black at the very end
            img = Image.blend(img, Image.new("RGBA", (W, H), (0, 0, 0, 255)), min(1, (t - (pl["end"] - 1.2)) / 1.0))
        return img

def render(part, parts):
    pl = json.load(open(OUT + "plan.json")); N = int(pl["end"] * FPS)
    a, b = N * part // parts, N * (part + 1) // parts
    os.makedirs("/dev/shm/ep8v3", exist_ok=True); out = f"/dev/shm/ep8v3/part{part}.mp4"
    enc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    fr = Frames(pl)
    for fi in range(a, b):
        enc.stdin.write(fr.frame(fi / FPS).convert("RGB").tobytes())
        if fi % 300 == 0: print(part, fi, b, flush=True)
    enc.stdin.close(); enc.wait()

def proxy(out, fps=4, size=(480, 270)):
    """a small, low-frame-rate copy of the whole story for the hold and camera checks (NOT the episode render)"""
    pl = json.load(open(OUT + "plan.json")); N = int(pl["end"] * fps); fr = Frames(pl, fps)
    enc = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", "%dx%d" % size, "-r", str(fps), "-i", "-",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", out], stdin=subprocess.PIPE)
    for fi in range(N):
        enc.stdin.write(fr.frame(fi / fps).convert("RGB").resize(size, Image.BILINEAR).tobytes())
        if fi % 200 == 0: print("proxy", fi, N, flush=True)
    enc.stdin.close(); enc.wait()

if __name__ == "__main__":
    c = sys.argv[1]
    if c == "plan": plan()
    elif c == "audio": audio(json.load(open(OUT + "plan.json")))
    elif c == "render": render(int(sys.argv[2]), int(sys.argv[3]))
    elif c == "proxy": proxy(sys.argv[2], float(sys.argv[3]) if len(sys.argv) > 3 else 4)
    elif c == "still":     # one frame for a check
        pl = json.load(open(OUT + "plan.json")); Frames(pl).frame(float(sys.argv[2])).convert("RGB").save(sys.argv[3], quality=85)
