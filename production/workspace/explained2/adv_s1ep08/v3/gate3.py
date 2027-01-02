"""gate3.py: the pre-render STILLS GATE for the EP8 v3 builder (House Rules section 8). The kit's checks in explained2/qa were written for
the SVG page engine; this wrapper feeds them the same facts from the PIL builder, without editing them:
  python3 gate3.py sheets <dir>          one still per shot (at the speaker's widest mouth; the bottle break gets 3), 12 per labelled sheet
  python3 gate3.py census <dir>          writes <dir>/census.json + <dir>/ep/tl_p1.json in qa/shot_rules.py's own format (run it on them)
  python3 gate3.py cover                 face_cover_scan, adapted: the share of every drawn face hidden by a caption, a key-word box, a badge,
                                         a title or a later sprite (FPS 5, fail at 12 % as the kit's scan)
  python3 gate3.py facing                facing_scan, adapted: every drawing that travels sideways must face its way (here: nothing travels)
  python3 gate3.py camera                the camera never moves: the framing of every talk shot is one fixed (zoom, x, y), and the painted set
                                         outside the water / screen masks is pixel-identical at the start, middle and end of the shot"""
import sys, os, json, math
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build3 as B
W, H = B.W, B.H
SCENE = {"B1_boat_deck": "boat deck", "B2_cabin": "cabin", "B3_open_sea": "open sea", "B4_raft_crossing": "raft", "B5_beach_rain": "island, rain",
         "B6_open_sand": "open sand", "B7_beach_night": "beach, night", "B8_glitch_room": "GLITCH's room"}
pl = json.load(open(B.OUT + "plan.json")); LINES = {L["id"]: L for L in pl["lines"]}
def mmss(t): return "%d:%04.1f" % (t // 60, t % 60)
def who_key(name):
    for k, p in B.WHO_SPRITE.items():
        if name.startswith(p): return k
    return name
def pages(sh):
    """the storm card is a run of pages, each its own picture: (start, end, label)"""
    e06b, e06d = LINES["e06b"], LINES["e06d"]; t0 = e06b["b"] + .3; cuts = [sh["a"]] + [t0 + 3.6 * i for i in range(len(B.FACTS))] + [e06d["a"] - .3, sh["b"]]
    return [(cuts[i], cuts[i + 1], "title" if i == 0 else "all facts" if i == len(cuts) - 2 else "fact %d" % i) for i in range(len(cuts) - 1)]
def still_time(sh):
    if not sh["ids"]: return (sh["a"] + sh["b"]) / 2
    L = LINES[sh["ids"][0]]; mid = (L["a"] + L["b"]) / 2; best = mid; bd = 1e9
    for k, m in enumerate(L["mouth"]):
        t = L["a"] + (k + .5) / 30
        if m == 2 and abs(t - mid) < bd: bd = abs(t - mid); best = t
    return best
def label(sh, i):
    sp = sh["spec"]; st = sh.get("stage") or {}
    if sp[0] == "clip": return "clip " + sp[1]
    if sp[0] == "card": return "card " + sp[1]
    if st.get("ins"): import inserts; return "INSERT " + inserts.NAMES[st["ins"]]
    k = st.get("k", "w"); nm = {"w": "WIDE", "A": "CLOSE-UP", "B": "MED CLOSE", "F": "ACTION"}[k]
    return SCENE[sp[1]] + " · " + nm + (" " + B.NAMES.get(st.get("who"), "") if st.get("who") else "")

def sheets(out):
    os.makedirs(out, exist_ok=True); fr = B.Frames(pl); items = []
    for i, sh in enumerate(pl["shots"]):
        if sh["spec"][0] == "card" and sh["spec"][1] == "storm": ts = [((a + min(b, a + 6)) / 2, lab) for a, b, lab in pages(sh)]
        elif "a08" in sh["ids"]: h = LINES["a08"]["a"] - .35; ts = [(sh["a"] + .8, "1 the rope comes in"), (sh["a"] + 1.6, "2 it winds round the bottles"), (sh["a"] + 2.4, "3 pulled tight"), (h - .12, "4 the end bottle tips"), (h + .12, "5 it smashes"), (sh["b"] - .5, "6 the pieces lie still")]
        elif (sh.get("stage") or {}).get("ins") == "knot": ts = [(sh["a"] + (sh["b"] - sh["a"]) * f, "%d of 5" % (n_ + 1)) for n_, f in enumerate((.12, .3, .5, .68, .9))]
        elif (sh.get("stage") or {}).get("ins"): ts = [(sh["a"] + (sh["b"] - sh["a"]) * .3, "early"), (sh["a"] + (sh["b"] - sh["a"]) * .8, "late")]
        else: ts = [(still_time(sh), "")]
        for t, extra in ts:
            if sh["spec"][0] == "clip": fr.rkey = None
            im = fr.frame(t).convert("RGB").resize((640, 360), Image.LANCZOS); tv = t + (18 if t >= pl["intro_at"] else 0)
            items.append((im, "#%d  %s (video %s)  %s" % (i + 1, mmss(t), mmss(tv), ",".join(sh["ids"])), label(sh, i) + (" · " + extra if extra else "")))
        print("still", i + 1, len(pl["shots"]), flush=True)
    n = 0
    for k in range(0, len(items), 12):
        sheet = Image.new("RGB", (4 * 640, 3 * 410), (18, 22, 32)); d = ImageDraw.Draw(sheet); f = B.F("Inter-700.ttf", 19)
        for j, (im, l1, l2) in enumerate(items[k:k + 12]):
            x, y = (j % 4) * 640, (j // 4) * 410; sheet.paste(im, (x, y)); d.text((x + 8, y + 362), l1, font=f, fill=(255, 230, 120)); d.text((x + 8, y + 385), l2, font=f, fill=(225, 232, 245))
        n += 1; p = os.path.join(out, "sheet_%02d.jpg" % n); sheet.save(p, quality=86); print(p)

def samples(fps=5):
    """(t, shot index, shot, line, z, x0, y0, [(char, im, pos)]) for every talk shot"""
    fr = B.Frames(pl)
    for i, sh in enumerate(pl["shots"]):
        if sh["spec"][0] != "talk": continue
        for k in range(int(math.ceil(sh["a"] * fps)), int(sh["b"] * fps)):
            t = k / fps; L = fr.line_at(t)
            if L and L["id"] not in sh["ids"]: L = None
            yield (t, i, sh, L) + B.placed(sh["spec"], t, L, sh)
def screen_head(c, z, x0, y0):
    b = B.head_box(c); return [(b[0] - x0) * z, (b[1] - y0) * z, (b[2] - x0) * z, (b[3] - y0) * z]

def census(out):
    os.makedirs(os.path.join(out, "ep"), exist_ok=True); shots = []; idx = {}
    CLIPWHO = {"K0": ["pip", "momo", "basil"], "K1": ["jun", "pip", "momo", "basil"], "K8": ["pip", "momo", "basil"], "K9": [], "K14": ["pip", "momo", "basil"], "NBphone": ["jun", "pip", "basil"], "NBphone2": ["jun", "pip", "basil"]}   # who is in each Kling clip (seen on its frames)
    for i, sh in enumerate(pl["shots"]):
        sp = sh["spec"]; st = sh.get("stage") or {}
        if sp[0] == "card" and sp[1] == "storm":
            for a, b, lab in pages(sh): shots.append(dict(t0=a, t1=b, kind="CARD", subj=["card " + lab], scene="card storm", label="the real storm: " + lab, src=i))
            continue
        if sp[0] == "clip": d = dict(kind="INS", subj=["clip " + sp[1]], scene="clip " + sp[1], label="clip " + sp[1])
        elif sp[0] == "card": d = dict(kind="CARD", subj=["card " + sp[1]], scene="card " + sp[1], label="card " + sp[1])
        else:
            z, x0, y0, vis = B.framing(sp, st); k = st.get("k", "w")
            if st.get("ins"): d = dict(kind="INS", subj=["insert " + st["ins"]], scene=sp[1], label=label(sh, i))
            else: d = dict(kind={"w": "WIDE", "A": "CU", "B": "MED", "F": "MED" if z > 1.5 else "WIDE"}[k], subj=sorted({who_key(c[0]) for c in vis}) if k in ("w", "F") else [st["who"]], scene=sp[1], label=label(sh, i))
        d.update(t0=sh["a"], t1=sh["b"], src=i); shots.append(d)
    for n, s in enumerate(shots): s["i"] = n + 1; idx.setdefault(s["src"], n + 1)
    S = []
    for t, i, sh, L, z, x0, y0, sprs in samples():
        chars = {}
        for c, im, (px, py) in sprs:
            chars[who_key(c[0])] = dict(head=screen_head(c, z, x0, y0), body=[px, py, px + im.width, py + im.height], sig="%s|%d|%d|%d|%s|%s" % (c[0], px, py, im.height, B.mouth_at(L, t) if L else 0, "" if c[0].split("_")[0] in ("pip", "momo", "basil", "glitch") else "sway%.4f" % B.stranger_sway(c[1], t) if c[0].startswith("stranger_") else __import__("eyes8").state(c[0], c[1], t, bool(sh["spec"][3].get("look")) if sh["spec"][0] == "talk" else False)), pose=c[0], rot=0, tx=px, ty=py)
        S.append(dict(t=t, shot=idx[i], kind=shots[idx[i] - 1]["kind"], chars=chars, bub=[], sfx=[], geyes=[]))
    for i, sh in enumerate(pl["shots"]):          # the clips: the speaker is in the clip (checked by eye on its frames); whole-frame boxes
        if sh["spec"][0] != "clip": continue
        for k in range(int(math.ceil(sh["a"] * 5)), int(sh["b"] * 5)):
            S.append(dict(t=k / 5, shot=idx[i], kind="INS", chars={w: dict(head=[0, 0, W, H]) for w in CLIPWHO.get(sh["spec"][1], [])}, bub=[], sfx=[], geyes=[]))
    S.sort(key=lambda s: s["t"])
    json.dump(dict(shots=shots, samples=S, END=pl["end"], errors=[]), open(os.path.join(out, "census.json"), "w"))
    tl = dict(order=[L["id"] for L in pl["lines"]], lines={L["id"]: dict(who=L["who"], words=[dict(a=L["a"] + w["a"], b=L["a"] + w["b"]) for w in L["words"]]) for L in pl["lines"]})
    json.dump(tl, open(os.path.join(out, "ep", "tl_p1.json"), "w")); print("census:", len(shots), "shots,", len(S), "samples ->", os.path.join(out, "census.json"))

def cover(MIN=.12):
    runs = {}; nf = 0; worst = 0
    for t, i, sh, L, z, x0, y0, sprs in samples():
        ov = Image.new("RGBA", (W, H), (0, 0, 0, 0)); B.overlays(ov, sh["spec"], t, L, sh, pl); B.caption(ov, L, t); oa = np.asarray(ov)[..., 3] > 40
        alphas = []
        for c, im, (px, py) in sprs:
            lay = Image.new("L", (W, H), 0); tmp = Image.new("RGBA", (W, H), (0, 0, 0, 0)); B.comp(tmp, im, px, py); alphas.append(np.asarray(tmp)[..., 3] > 128)
        for k, (c, im, pos) in enumerate(sprs):
            if c[0].startswith("stranger_"): continue                      # his face is hidden by design
            hb = [int(v) for v in screen_head(c, z, x0, y0)]; bx0, by0, bx1, by1 = max(0, hb[0]), max(0, hb[1]), min(W, hb[2]), min(H, hb[3])
            if bx1 <= bx0 or by1 <= by0: continue
            face = alphas[k][by0:by1, bx0:bx1]; n = face.sum()
            if n < 200: continue
            nf += 1
            for nm, m in [("caption / key word / title", oa)] + [("sprite " + sprs[j][0][0], alphas[j]) for j in range(k + 1, len(sprs))]:
                share = (face & m[by0:by1, bx0:bx1]).sum() / n; worst = max(worst, share)
                if share >= MIN: r = runs.setdefault((i, c[0], nm), [t, t, 0]); r[1] = t; r[2] = max(r[2], share)
    print("FACE COVER SCAN (adapted from qa/face_cover_scan.js; 5 fps, every talk shot): %d face samples, largest share of a face covered %.1f %%" % (nf, worst * 100))
    for (i, who, nm), (a, b, s) in sorted(runs.items()): print("  FAIL shot %d %s %s: %s covered %.0f %% by %s (%.1f-%.1f s)" % (i + 1, pl["shots"][i]["ids"], label(pl["shots"][i], i), who, s * 100, nm, a, b))
    print("  " + ("PASS: no face covered by 12 % or more" if not runs else "FAILS: %d" % len(runs))); return not runs

def facing():
    pos = {}
    for t, i, sh, L, z, x0, y0, sprs in samples():
        for c, im, (px, py) in sprs: pos.setdefault((i, c[0], c[1]), []).append((t, px + im.width / 2))
    movers = [(k, max(x for _, x in v) - min(x for _, x in v)) for k, v in pos.items()]; bad = [m for m in movers if m[1] >= 60]
    print("FACING SCAN (adapted from qa/facing_scan.js): %d drawings in %d talk shots; largest sideways travel inside a shot %.1f px (travel starts at 60 px)" % (len(movers), len({k[0] for k in pos}), max(m[1] for m in movers)))
    for (i, nm, x), d in bad: print("  MOVER shot %d %s: %.0f px" % (i + 1, nm, d))
    print("  " + ("PASS: nothing travels in the code-built shots, so nothing can travel backwards (the Kling clips are checked by eye on their frames)" if not bad else "REVIEW: %d movers" % len(bad))); return not bad

def camera():
    bad = 0; n = 0
    for i, sh in enumerate(pl["shots"]):
        sp = sh["spec"]
        if sp[0] != "talk": continue
        n += 1; ts = [sh["a"] + .02, (sh["a"] + sh["b"]) / 2, sh["b"] - .02]; fr_ = [B.framing(sp, sh.get("stage"))[:3] for _ in ts]
        fx = B.bg_fx(sp[1]); z, x0, y0 = fr_[0]; still = ~fx.get("mask", np.zeros((H, W), bool))
        import cv2
        still = cv2.erode(still.astype(np.uint8), np.ones((41, 41), np.uint8)) > 0          # well clear of anything that is meant to move
        wides = [B.bg_wide(sp[1], t) for t in ts]
        if z != 1.0: crop = lambda a: a[int(y0):int(y0 + H / z), int(x0):int(x0 + W / z)]
        else: crop = lambda a: a
        d = max(int(np.abs(crop(wides[0]).astype(int) - crop(w_).astype(int))[crop(still)].max()) if crop(still).any() else 0 for w_ in wides[1:])
        if len(set(fr_)) != 1 or d != 0: bad += 1; print("  FAIL shot %d %s: framing %s, still-set pixel change %d" % (i + 1, sh["ids"], set(fr_), d))
    rk = [(i, sh) for i, sh in enumerate(pl["shots"]) if sh["spec"][0] == "talk" and sh["spec"][1] in B.ROCK_SETS and not sh["spec"][3].get("norock")]
    print("ROCKING SET (the teacher's request, 2 Jan 2027: the cabin rolls with the swell; reported apart, not a camera move): %d shots: %s; roll up to %.1f degrees, heave up to 9 px" % (len(rk), ", ".join("#%d %s" % (i + 1, "/".join(sh["ids"])) for i, sh in rk), max(abs(B.rock(k / 20)[0]) for k in range(4000))))
    print("CAMERA CHECK: %d talk shots; each has ONE fixed framing (zoom, x, y) and its painted set, outside the moving water / screens, is pixel-identical at start, middle and end" % n)
    print("  " + ("PASS: no talk shot moves its background crop (0 of %d)" % n if not bad else "FAILS: %d" % bad)); return not bad

if __name__ == "__main__":
    c = sys.argv[1]
    if c == "sheets": sheets(sys.argv[2])
    elif c == "census": census(sys.argv[2])
    else: sys.exit(0 if {"cover": cover, "facing": facing, "camera": camera}[c]() else 1)
