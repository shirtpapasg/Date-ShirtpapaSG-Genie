#!/usr/bin/env python3
"""kit/plan_shots.py <epdir> [census_base.json] [part=1]: THE DIRECTOR's shot list for a whole episode (series rule 6y, the 10-second rule;
teacher, 28 Nov 2026: "not to have still frames or same scene for more than 10 seconds"). The shareable form of P4 EP3 v2's plan_shots.py
(p4ep03/), used for P4 EP2 v4 and P4 EP1 v3. Reads <epdir>/tl_p1.json (who speaks when, word by word), the census of the BASE staging
(kit/census.js ... nodir=1: where every character, card and label is, 4 samples a second) and the episode's <epdir>/shots_cfg.py; writes
<epdir>/director_p1.js (window.DIRSHOTS for kit/director.js) and <epdir>/qa/shotlist.txt (the readable shot list).

The rules it follows (SERIES_FORMAT.md 6y, MOTION_GUIDE.md 3):
  - a shot lasts at most MAXSHOT s (cfg, default 6.5); a long stretch is split at a speech-bubble page change, a line start or a word gap,
    never inside a word; a cut lands CUTLEAD s before a new speaker's first word;
  - the speaker is always in the shot: a SINGLE (medium, head near the top, a little off-centre towards the room), a TWO-SHOT with the
    nearest other character, the GROUP; Heart (the narrator, off screen) gets the group, the SUBJECT (cfg, e.g. Chilli) or a wide move;
  - every shot MOVES (a slow push-in, a pull-back or a pan; about 7 %), so even a held shot keeps changing;
  - consecutive shots differ clearly (no jump cut): the zoom by >= 18 % or the centre by >= 170 px;
  - framing checks on EVERY census sample of the shot (start and end of the move): the speaker's head wholly in frame; no head cut in half
    by the frame edge; no face under a screen-fixed card or the HUD (logo, score bar, shelf); every card or label that comes and goes
    (not set dressing) is wholly in frame or wholly out of it; the framing never leaves the base frame;
  - LOCK windows (cfg: full-frame inserts, freeze-frames, the base camera's own big moves) get no director shot;
  - OVERRIDE shots (cfg, hand-placed: pushes along a card, the read-along) take precedence;
  - FORCE cut times (cfg; e.g. a guest leaves on a cut).
shots_cfg.py defines (all optional): AUTO (scene names), KEEP {scene: [boxes]} (the narrator's shots keep these wholly in frame: a
look-closer panel), LOCK(ctx) -> [(t0, t1, why)], OV(ctx) -> [(t0, t1, (z, cx, cy), (z, cx, cy),
label, scene)], FORCE(ctx) -> [t], SUBJECT {scene: who}, HUDBOX [[l, t, r, b]], SHELF_ON {scenes}, MAXSHOT, ZMAX_SINGLE.
ctx has LT(id), LE(id), MK(name), SC(name) -> the scene dict, W(id, word) -> the word's start.
"""
import json, math, sys, os, importlib.util
D = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '.')
CP = sys.argv[2] if len(sys.argv) > 2 else f'{D}/out/census_base.json'
TL = json.load(open(f'{D}/tl_p1.json')); C = json.load(open(CP))
spec = importlib.util.spec_from_file_location('shots_cfg', f'{D}/shots_cfg.py'); CFG = importlib.util.module_from_spec(spec); spec.loader.exec_module(CFG)
g = lambda k, d: getattr(CFG, k, d)
M = TL['marks']; scenes = TL['scenes']
class Ctx:
    LT = staticmethod(lambda i: TL['lines'][i]['t']); LE = staticmethod(lambda i: TL['lines'][i]['end']); MK = staticmethod(lambda n: M[n])
    SC = staticmethod(lambda n: [s for s in scenes if s['name'] == n][0])
    @staticmethod
    def W(i, w):
        for x in TL['lines'][i]['words']:
            if x['w'].strip('.,!?…').lower().startswith(w.lower()): return x['a']
        raise KeyError((i, w))
ctx = Ctx()
AUTO = set(g('AUTO', [])); LOCK = g('LOCK', lambda c: [])(ctx); OVS = g('OV', lambda c: [])(ctx); FORCE = sorted(g('FORCE', lambda c: [])(ctx))
SUBJECT = g('SUBJECT', {}); KEEP = g('KEEP', {}); HUDBOX = g('HUDBOX', [[0, 0, 420, 90], [1430, 14, 1905, 116]]); SHELFBOX = g('SHELFBOX', [1600, 116, 1905, 380]); SHELF_ON = set(g('SHELF_ON', []))
MAXSHOT = g('MAXSHOT', 6.5); CUTLEAD = .2; MINSHOT = g('MINSHOT', 1.6); ZMAXS = g('ZMAX_SINGLE', 1.8); CHARS = ('pip', 'momo', 'basil', 'glitch', 'lim', 'chilli')
samples = {round(s['t'] * 4): s for s in C}
def samp(t): return samples.get(round(t * 4)) or min(C, key=lambda s: abs(s['t'] - t))
def clampv(z, cx, cy): z = max(1.0, z); return (z, min(max(cx, 960 / z), 1920 - 960 / z), min(max(cy, 540 / z), 1080 - 540 / z))
def mapb(V, b): z, cx, cy = V; return [(b[0] - cx) * z + 960, (b[1] - cy) * z + 540, (b[2] - cx) * z + 960, (b[3] - cy) * z + 540]
def inter(a, b): return min(a[2], b[2]) - max(a[0], b[0]) > 0 and min(a[3], b[3]) - max(a[1], b[1]) > 0
def visfrac(m):
    w, h = max(1, m[2] - m[0]), max(1, m[3] - m[1]); return max(0, min(m[2], 1920) - max(m[0], 0)) * max(0, min(m[3], 1080) - max(m[1], 0)) / (w * h)
def onscreen(b): return b[2] > 0 and b[0] < 1920 and b[3] > 0 and b[1] < 1080

# the persistent things of each scene (set dressing: on screen at about the same place for most of the scene)
scene_samples = {}
for s in C: scene_samples.setdefault(s['sc'], []).append(s)
def near(a, b, d=30): return all(abs(a[k] - b[k]) < d for k in range(4))
persist_cache = {}
def persistent(sc, b, kind):
    key = (sc, kind, tuple(b));
    if key in persist_cache: return persist_cache[key]
    S = scene_samples[sc][::4]; n = sum(1 for q in S if any(near(x, b) for x in (q['cards'] if kind == 'card' else q['labs'])))
    persist_cache[key] = r = n >= .6 * len(S); return r

def span(t0, t1):
    return [samp(t0 + k * .25) for k in range(max(1, int(round((t1 - t0) * 4))))]

def check(V0, V1, who, S, sc):
    """every sample of the shot, at the framing the move has reached by then"""
    n = len(S)
    for i, s in enumerate(S):
        u = i / max(1, n - 1); u = u * u * (3 - 2 * u)
        V = clampv(V0[0] + (V1[0] - V0[0]) * u, V0[1] + (V1[1] - V0[1]) * u, V0[2] + (V1[2] - V0[2]) * u)
        if V[0] <= 1.001: continue
        if who in (None, 'heart') and sc in KEEP and any(visfrac(mapb(V, kb)) < .97 for kb in KEEP[sc]): return f'the {sc} panel cut at {s["t"]}'
        ch = s['chars']
        if who in ch:
            hm = mapb(V, ch[who]['h'])
            if visfrac(hm) < .97: return f'{who} head out at {s["t"]}'
        fixed = [c[:4] for c in s['cards'] if len(c) == 5] + HUDBOX + ([SHELFBOX] if sc in SHELF_ON else [])
        for w, c in ch.items():
            if w == who: continue
            hm = mapb(V, c['h']); f = visfrac(hm)
            if .3 < f < .6: return f'{w} head cut at {s["t"]}'   # a neighbour at the frame edge is fine; half a face is not
            if f >= .6:
                core = [hm[0] + .2 * (hm[2] - hm[0]), hm[1] + .25 * (hm[3] - hm[1]), hm[2] - .2 * (hm[2] - hm[0]), hm[3]]
                if any(inter(core, fb) for fb in fixed): return f'{w} face under the HUD at {s["t"]}'
        if who in ch:
            hm = mapb(V, ch[who]['h']); core = [hm[0] + .2 * (hm[2] - hm[0]), hm[1] + .25 * (hm[3] - hm[1]), hm[2] - .2 * (hm[2] - hm[0]), hm[3]]
            if any(inter(core, fb) for fb in fixed): return f'{who} face under the HUD at {s["t"]}'
        for c in s['cards']:
            if len(c) == 5 or not onscreen(c) or persistent(s['sc'], c, 'card'): continue
            f = visfrac(mapb(V, c))
            if .02 < f < .97: return f'card {c} cut at {s["t"]}'
        for b in s['labs']:
            if (b[2] - b[0]) < 60 or b[1] > 990 or not onscreen(b) or persistent(s['sc'], b, 'lab'): continue   # (name tags at the bottom edge may go)
            f = visfrac(mapb(V, b))
            if .02 < f < .97: return f'label {b} cut at {s["t"]}'
    return None

def med_chars(S):
    acc = {}
    for s in S:
        for w, c in s['chars'].items():
            if onscreen(c['b']): acc.setdefault(w, []).append(c)
    out = {}
    for w, L in acc.items():
        if len(L) < .5 * len(S): continue
        L = sorted(L, key=lambda c: c['b'][0]); out[w] = L[len(L) // 2]
    return out

def single(c, side, zmax=None):
    b = c['b']; bh = b[3] - b[1]; Wh = max(bh * 1.25, 1080 / (zmax or ZMAXS)); z = min(zmax or ZMAXS, max(1.3, 1080 / Wh)); Wh = 1080 / z; Ww = 1920 / z
    return clampv(z, (b[0] + b[2]) / 2 + side * .16 * Ww, b[1] - .15 * Wh + Wh / 2)
def fitbox(bs, zmin=1.0, zmax=1.75, pad=.08):
    l = min(b[0] for b in bs); t = min(b[1] for b in bs); r = max(b[2] for b in bs); bb = max(b[3] for b in bs)
    w, h = (r - l) * (1 + 2 * pad), (bb - t) * (1 + 2 * pad); z = max(zmin, min(zmax, 1920 / max(w, 1), 1080 / max(h, 1)))
    return clampv(z, (l + r) / 2, (t + bb) / 2)
def moves(V, k, aim=None):
    """the camera moves to try for a framing (each a start and an end): push-in (towards aim), pull-back, pans"""
    z, cx, cy = V; out = []
    ax, ay = aim if aim else (cx, cy - 20)
    zi = z * 1.08; pin = clampv(zi, cx + (ax - cx) * .25, cy + (ay - cy) * .25 - 6)
    out.append(('push-in', clampv(z, cx, cy), pin)); out.append(('pull-back', pin, clampv(z, cx, cy)))
    if z >= 1.1:
        d = min(90, (1920 - 1920 / z) / 2 * .6)
        if d > 25: out.append(('pan right', clampv(z, cx - d, cy), clampv(z, cx + d, cy))); out.append(('pan left', clampv(z, cx + d, cy), clampv(z, cx - d, cy)))
    else:
        out.append(('slow pan right', clampv(1.12, 880, 530), clampv(1.12, 1040, 530))); out.append(('slow pan left', clampv(1.12, 1040, 530), clampv(1.12, 880, 530)))
    if k % 2: out = out[1:] + out[:1]
    return out
def differs(A, B):
    if A is None or B is None: return True
    return abs(math.log(A[0] / B[0])) >= .18 or math.hypot(A[1] - B[1], A[2] - B[2]) >= 170
def head_pt(c): h = c['h']; return ((h[0] + h[2]) / 2, (h[1] + h[3]) / 2)

def locked_parts(a, b):
    parts = [(a, b)]
    for la, lb, why in LOCK:
        nxt = []
        for x, y in parts:
            if lb <= x or la >= y: nxt.append((x, y)); continue
            if la > x: nxt.append((x, la))
            if lb < y: nxt.append((lb, y))
        parts = nxt
    return [(x, y) for x, y in parts if y - x >= .5]

lines = [(i, TL['lines'][i]) for i in TL['order'] if i in TL['lines'] and TL['lines'][i].get('who')]
def speaker_of(x, y):
    spk = [L for i, L in lines if L['t'] < y and L['end'] > x]
    if not spk: return None
    L = max(spk, key=lambda L: min(L['end'], y) - max(L['t'], x)); w = L['who']
    return w if w in CHARS else 'heart'
def word_gaps(a, b):
    out = []
    for i, L in lines:
        ws = L.get('words', [])
        for k, wd in enumerate(ws):
            if a < wd['a'] < b and (k == 0 or wd['a'] - ws[k - 1]['b'] > .12): out.append(wd['a'] - .05)
        if a < L['end'] + .1 < b: out.append(L['end'] + .1)
    return sorted(out)
def page_changes(a, b):
    out = []; prev = None
    for k in range(int((b - a) * 4)):
        t = a + k * .25; s = samp(t); cur = tuple(sorted(s.get('bub', [])))
        if prev is not None and cur != prev and cur: out.append(t - .05)
        prev = cur
    return out

shots = []; log = []
for s in scenes:
    if s['name'] not in AUTO: continue
    t0s, t1s = s['t0'], s['t1']; cuts = [t0s]; prevwho = None
    for i, L in lines:
        if not (t0s + .4 < L['t'] < t1s - .4): continue
        w = L['who'] if L['who'] in CHARS else 'heart'
        if w != prevwho and L['t'] - CUTLEAD - cuts[-1] >= MINSHOT: cuts.append(L['t'] - CUTLEAD)
        prevwho = w
    for f in FORCE:
        if t0s + .3 < f < t1s - .3 and all(abs(f - c) > .3 for c in cuts): cuts.append(f)
    cuts = sorted(cuts) + [t1s]
    segs = []
    for a, b in zip(cuts, cuts[1:]):
        n = max(1, math.ceil((b - a) / MAXSHOT)); pts = [a]
        if n > 1:
            pc = page_changes(a, b); wg = word_gaps(a, b)
            for k in range(1, n):
                want = a + (b - a) * k / n; best = None
                for pool, tol in ((pc, 1.6), (wg, 1.3)):
                    cand = [x for x in pool if pts[-1] + MINSHOT < x < b - MINSHOT and abs(x - want) < tol]
                    if cand: best = min(cand, key=lambda x: abs(x - want)); break
                pts.append(best if best is not None else want)
        pts.append(b); segs += list(zip(pts, pts[1:]))
    prev = None; k = 0
    for a, b in segs:
        for x, y in locked_parts(a, b):
            S = span(x, y); med = med_chars(S); who = speaker_of(x, y); k += 1
            cands = []
            if who in med:
                c = med[who]; cxs = (c['b'][0] + c['b'][2]) / 2; side = 1 if cxs < 960 else -1
                others = sorted([w for w in med if w != who], key=lambda w: abs((med[w]['b'][0] + med[w]['b'][2]) / 2 - cxs))
                sg = [(single(c, side), f'{who} single'), (single(c, -side), f'{who} single'), (single(c, side, 1.45), f'{who} medium')]
                tw = [(fitbox([c['b'], med[w]['b']], 1.15, 1.7), f'two-shot {who} + {w}') for w in others[:2]]
                if who in med and med[who].get('area', 0) and (c['b'][3] - c['b'][1]) > 700: sg = [(single(c, side, 1.35), f'{who} close')] + sg
                cands = (tw + sg) if (prev and prev[2].startswith(who)) else (sg + tw)
                aim = head_pt(c)
            else:
                aim = None
                for kb in KEEP.get(s['name'], []): cands.append((fitbox([kb], 1.0, 1.6, .02), 'the panel'))
                sub = SUBJECT.get(s['name'])
                if sub in med and k % 2 == 0: cands.append((single(med[sub], 1 if (med[sub]['b'][0] + med[sub]['b'][2]) / 2 < 960 else -1, 1.6), f'{sub} (the subject)')); aim = head_pt(med[sub])
            tr = []
            for q in S:
                tr += [c[:4] for c in q['cards'] if len(c) == 4 and onscreen(c) and not persistent(q['sc'], c, 'card')]
                tr += [b for b in q['labs'] if (b[2] - b[0]) >= 60 and b[1] <= 990 and onscreen(b) and not persistent(q['sc'], b, 'lab')]
            if tr:
                tb = [min(b[0] for b in tr), min(b[1] for b in tr), max(b[2] for b in tr), max(b[3] for b in tr)]
                hb = [med[who]['h']] if who in med else [med[sub_]['h'] for sub_ in [SUBJECT.get(s['name'])] if sub_ in med]
                cands.insert(1 if cands else 0, (fitbox([tb] + hb, 1.1, 1.6, .06), 'with the card' if who not in med else f'{who} with the card'))
            if med: cands.append((fitbox([m['b'] for m in med.values()], 1.1, 1.45, .05), 'group'))
            cands.append(((1.0, 960, 540), 'wide'))
            pick = None
            for V, lab in cands:
                for mv, A, B in moves(V, k, aim):
                    if not differs(A, prev[1] if prev else None): continue
                    why = check(A, B, who, S, s['name'])
                    if why: log.append(f'{x:7.2f} {lab} {mv}: {why}'); continue
                    pick = (A, B, f'{lab}, {mv}'); break
                if pick: break
            if not pick:   # the fallbacks: wide moves, checked like the rest (smallest last); a push-in, then a pull-back, alternating
                ax, ay = aim if aim else (960, 520); opts = []
                for zf in (1.12, 1.08, 1.05):
                    for fx in (.3, 0):
                        P = clampv(zf, 960 + (ax - 960) * fx, 540 + (ay - 540) * fx - 8 * (zf - 1) / .12)
                        opts += [((1.0, 960, 540), P, f'wide, push-in x{zf} (fallback)'), (P, (1.0, 960, 540), f'wide, pull-back x{zf} (fallback)')]
                if prev and prev[1][0] > 1.05: opts = [o for o in opts if 'pull' in o[2]] + [o for o in opts if 'push' in o[2]]
                for A_, B_, lab_ in opts:
                    why = check(A_, B_, who, S, s['name'])
                    if not why: pick = (A_, B_, lab_); break
                    log.append(f'{x:7.2f} {lab_}: {why}')
                if not pick: pick = ((1.0, 960, 540), (1.0, 960, 540), 'wide, held (the base staging; nothing else passed the checks)')
            A, B, lab = pick
            shots.append([round(x, 3), round(y, 3), *[round(v, 3) for v in A], *[round(v, 3) for v in B], lab, s['name'], who or '-'])
            prev = (A, B, lab)

OV = [[round(o[0], 3), round(o[1], 3), *o[2], *o[3], o[4], o[5], '-'] for o in OVS]
allshots = [x for x in shots if not any(o[0] < x[1] - .05 and o[1] > x[0] + .05 for o in OV)]
# a director shot that overlaps an override only partly keeps its part outside it
for x in shots:
    if x in allshots: continue
    for a, b in [(x[0], min([o[0] for o in OV if o[0] > x[0]] + [x[1]])), (max([o[1] for o in OV if o[1] < x[1]] + [x[0]]), x[1])]:
        if b - a > 1.0 and not any(o[0] < b - .05 and o[1] > a + .05 for o in OV): allshots.append([round(a, 3), round(b, 3), *x[2:]])
allshots += OV; allshots.sort(key=lambda x: x[0])
for i in range(len(allshots) - 1):
    if allshots[i][1] > allshots[i + 1][0]: allshots[i][1] = allshots[i + 1][0]
allshots = [x for x in allshots if x[1] - x[0] > .2]
open(f'{D}/director_p1.js', 'w').write('// director_p1.js: written by ../kit/plan_shots.py (do not edit by hand; edit shots_cfg.py). [t0, t1, z0, cx0, cy0, z1, cx1, cy1]\nwindow.DIRSHOTS = ' + json.dumps([x[:8] for x in allshots]) + ';\nwindow.DIRLABELS = ' + json.dumps([x[8:] for x in allshots]) + ';\n')
os.makedirs(f'{D}/qa', exist_ok=True)
with open(f'{D}/qa/shotlist.txt', 'w') as fo:
    fo.write('Shot list (kit/plan_shots.py: director shots; between them the base staging of each scene, with its own cuts and moves)\n')
    for x in allshots: fo.write(f'{x[0]:7.2f} - {x[1]:7.2f}  ({x[1] - x[0]:4.1f} s)  {x[9]:10s} {x[10]:7s} {x[8]}  [zoom {x[2]:.2f} -> {x[5]:.2f}]\n')
    fo.write('\nLOCK windows (no director shot):\n' + ''.join(f'{a:7.2f} - {b:7.2f}  {w}\n' for a, b, w in LOCK))
open(f'{D}/qa/shotplan_rejects.txt', 'w').write('\n'.join(log) + '\n')
print(len(allshots), 'shots;', len([x for x in allshots if 'fallback' in x[8]]), 'fallbacks; longest', round(max(x[1] - x[0] for x in allshots), 2), 's')
