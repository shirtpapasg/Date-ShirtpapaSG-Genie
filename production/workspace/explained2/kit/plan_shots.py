#!/usr/bin/env python3
"""kit/plan_shots.py <epdir> --cuts <camprobe.json>             phase 1: the CUT LIST (times only) -> director_p1.js with still base shots
   kit/plan_shots.py <epdir> <census.json> <camprobe.json>      phase 2: the FRAMING of every shot -> director_p1.js + qa/shotlist.txt

THE CUT-BASED DIRECTOR (teacher, 28 Nov 2026, on P4 EP2/EP3: "I do not like the panning camera shots. They are terrible. Is either zoom in
immediately to show the characters speaking, or at most, 2 scene doing the panning camera shots. They are really poor at directing who to
direct the user's direction to. ... Stop doing that."; SERIES_FORMAT.md 6y, MOTION_GUIDE.md 3, the vault's House-Rules):
  - every shot is a STILL framing; a new shot is an instant hard CUT. No pans, drifts, creeping push-ins or racks between characters;
  - the base staging's own camera moves are frozen too (kit/director.js CAMHOOK): each becomes a cut from its start framing to its end
    framing (on the nearest line start, or at once);
  - at most 2 deliberate MOVES in an episode, each with a purpose (shots_cfg.py MOVES; kit/motion_check.py fails on more);
  - a cut lands CUTLEAD (.2 s, 6 frames) before a new speaker's first word, to a single (close-up / medium) of whoever is SPEAKING; an
    exchange inside one shot gets a two-shot of the speakers; Heart (the narrator, off screen) gets the group, the subject (cfg), the
    look-closer panel whole (cfg KEEP) or the wide shot;
  - the 10-second rule (no same shot > 10 s; qa/hold_check.py): no shot longer than MAXSHOT (6.5 s); a long line is split at a bubble
    page change or a word gap, never inside a word; consecutive framings differ clearly (no jump cut);
  - no shot shorter than MINCUT (1.5 s) except where the base staging itself cuts (a scene change, a base cut);
  - framing checks on EVERY census sample of the shot: the speaker's head wholly in frame with headroom; no face cut in half by the frame
    edge; no face under a screen-fixed card or the HUD (logo, score bar, shelf); a card or label that comes and goes is wholly in or out;
    a COMIC SOUND-WORD (data-sfx: SPROING!, CLANG!, KOO! ...) is always wholly in frame; the framing never leaves the base frame.
The census for phase 2 must be taken with phase 1's director_p1.js (the base camera frozen as the final picture will have it).

shots_cfg.py (all optional): AUTO [scenes framed by speaker; the others keep the (frozen) base framing], KEEP {scene: [boxes]}, LOCK(ctx) ->
[(t0, t1, why)] (base framing, frozen), OV(ctx) -> [(t0, t1, (z, cx, cy), (z, cx, cy), label, scene)] (hand-placed STILL framings: the first
set; the second is ignored unless the window is one of the MOVES), MOVES(ctx) -> [(t0, t1, why)] (the <= 2 deliberate moves: the base
camera plays live there, or an OV's move), FORCE(ctx) -> [t], SUBJECT {scene: who}, HUDBOX, SHELF_ON, MAXSHOT, ZMAX_SINGLE, MINCUT.
ctx has LT(id), LE(id), MK(name), SC(name) -> the scene dict, W(id, word) -> the word's start.
"""
import json, math, sys, os, importlib.util
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import basecam
D = os.path.abspath(sys.argv[1]); PHASE1 = sys.argv[2] == '--cuts'
if PHASE1: PROBE = json.load(open(sys.argv[3])); C = None
else: C = json.load(open(sys.argv[2])); PROBE = json.load(open(sys.argv[3]))
TL = json.load(open(f'{D}/tl_p1.json'))
spec = importlib.util.spec_from_file_location('shots_cfg', f'{D}/shots_cfg.py'); CFG = importlib.util.module_from_spec(spec); spec.loader.exec_module(CFG)
g = lambda k, d: getattr(CFG, k, d)
M = TL['marks']; scenes = TL['scenes']; END = TL['END']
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
MOVES = g('MOVES', lambda c: [])(ctx)
assert len(MOVES) <= 2, 'at most 2 deliberate camera moves in an episode (teacher, 28 Nov 2026)'
SUBJECT = g('SUBJECT', {}); KEEP = g('KEEP', {}); HUDBOX = g('HUDBOX', [[0, 0, 420, 90], [1430, 14, 1905, 116]]); SHELFBOX = g('SHELFBOX', [1600, 116, 1905, 380]); SHELF_ON = set(g('SHELF_ON', []))
MAXSHOT = g('MAXSHOT', 6.5); CUTLEAD = .2; MINCUT = g('MINCUT', 1.5); ZMAXS = g('ZMAX_SINGLE', 1.8); CHARS = ('pip', 'momo', 'basil', 'glitch', 'lim', 'chilli')
FPS = 30
def fr(t): return round(round(t * FPS) / FPS - .0004, 4)   # a cut just before a frame (frame k is the first frame of the new shot)
def scene_at(t):
    for s in reversed(scenes):
        if t >= s['t0']: return s
    return scenes[0]
inwin = lambda t, W: any(a - 1e-6 <= t < b - 1e-6 for a, b, *_ in W)

# ---------------- phase 1: the cut list ----------------
bcuts, bmoves = basecam.events(PROBE)
lines = [(i, TL['lines'][i]) for i in TL['order'] if i in TL['lines'] and TL['lines'][i].get('who')]
def who_of(L): return L['who'] if L['who'] in CHARS else 'heart'
cand = []   # (t, priority, why): 0 must, 1 strong, 2 move->cut, 3 speaker, 4 split
for s in scenes: cand.append((s['t0'], 0, 'scene'))
for t in bcuts: cand.append((t, 0, 'base cut'))
for a, b, *_ in MOVES: cand += [(a, 0, 'move'), (b, 0, 'move end')]
for a, b, *_ in LOCK: cand += [(a, 1, 'lock'), (b, 1, 'lock end')]
for o in OVS: cand += [(o[0], 1, 'ov'), (o[1], 1, 'ov end')]
for f in FORCE: cand.append((f, 1, 'force'))
starts = [L['t'] - CUTLEAD for i, L in lines]
for a, b in bmoves:   # a base move becomes a cut: on a line start near it, else at once (the move's start)
    if inwin((a + b) / 2, MOVES): continue
    near = [x for x in starts if a - 1.0 <= x <= b + 1.0]
    cand.append((min(near, key=lambda x: abs(x - a)) if near else a, 2, 'base move -> cut'))
prev = None
for i, L in lines:
    w = who_of(L)
    if w != prev and scene_at(L['t'])['name'] in AUTO: cand.append((L['t'] - CUTLEAD, 3, f'{w} speaks'))
    prev = w
kept = [(0.0, 0, 'start')]
for pr in range(5):
    for t, p, why in sorted(cand):
        if p != pr or t <= .01 or t >= END - .05: continue
        t = t if why == 'scene' else fr(t)   # a scene starts at its own time (render.js: sceneAt), the other cuts on a frame
        if pr == 0 or all(abs(t - k[0]) >= MINCUT for k in kept): kept.append((t, p, why))
# no shot over MAXSHOT inside AUTO scenes: split at a bubble-page-free word gap (a line start, a sentence end), never inside a word
def word_gaps(a, b):
    out = []
    for i, L in lines:
        ws = L.get('words', [])
        for k, wd in enumerate(ws):
            if a < wd['a'] - .05 < b and (k == 0 or wd['a'] - ws[k - 1]['b'] > .12): out.append(wd['a'] - .05)
        if a < L['end'] + .1 < b: out.append(L['end'] + .1)
    return sorted(out)
kept.sort()
bounds = [k[0] for k in kept] + [END]
why_at = {0.0: 'start'}; why_at.update({k[0]: k[2] for k in kept})
out = []
for a, b in zip(bounds, bounds[1:]):
    if b - a < .02: continue
    sc = scene_at(a + .01)['name']; pts = [a]
    if sc in AUTO and b - a > MAXSHOT and not inwin((a + b) / 2, MOVES):
        n = math.ceil((b - a) / MAXSHOT); wg = word_gaps(a, b)
        for k in range(1, n):
            want = a + (b - a) * k / n; c = [x for x in wg if pts[-1] + MINCUT < x < b - MINCUT and abs(x - want) < 1.4]
            x = fr(min(c, key=lambda x: abs(x - want)) if c else want); pts.append(x); why_at[x] = 'split (10-second rule)'
    pts.append(b); out += list(zip(pts, pts[1:]))
SEG = [(a, b) for a, b in out if b - a > .02]
def tf_of(a, b):
    """the base camera's freeze time: where a base move ENDS inside the shot (the move becomes a cut to its end framing); a shot that lies
    inside a longer move takes the framing at its own end; a move that only STARTS in this shot is left to the next one (this shot keeps
    the framing from before the move: never a frame from the middle of a move); else the shot's start"""
    tf = a
    for ma, mb in bmoves:
        if ma < b and mb > a:
            if mb <= b + 1e-3: tf = max(tf, min(mb, b - 1 / FPS))
            elif ma <= a + 1e-3: tf = max(tf, b - 1 / FPS)
    return round(tf, 4)

def write(shots, extra=''):
    js = [[round(x[0], 4), round(x[1], 4), *[round(v, 3) for v in x[2]], *[round(v, 3) for v in x[3]], x[4], x[5]] for x in shots]
    open(f'{D}/director_p1.js', 'w').write('// director_p1.js: written by ../kit/plan_shots.py (do not edit by hand; edit shots_cfg.py). THE CUT-BASED DIRECTOR (kit/director.js):\n'
        '// [t0, t1, z0, cx0, cy0, z1, cx1, cy1, flags (1 = one of the <= 2 deliberate MOVES), tf (the base camera frozen at this time)]\n'
        'window.DIRSHOTS = ' + json.dumps(js) + ';\nwindow.DIRLABELS = ' + json.dumps([x[6:] for x in shots]) + ';\n' + extra)

if PHASE1:
    I = (1.0, 960, 540); shots = []
    for a, b in SEG:
        mv = 1 if inwin((a + b) / 2, MOVES) else 0
        shots.append([a, b, I, I, mv, tf_of(a, b), 'base (phase 1)', scene_at(a + .01)['name'], '-', why_at.get(a, '')])
    write(shots); print(len(shots), 'shots (phase 1: cuts only);', len(bcuts), 'base cuts,', len(bmoves), 'base moves frozen into cuts'); sys.exit(0)

# ---------------- phase 2: the framing ----------------
samples = {round(s['t'] * 4): s for s in C}
def samp(t): return samples.get(round(t * 4)) or min(C, key=lambda s: abs(s['t'] - t))
def clampv(z, cx, cy): z = max(1.0, z); return (z, min(max(cx, 960 / z), 1920 - 960 / z), min(max(cy, 540 / z), 1080 - 540 / z))
def mapb(V, b): z, cx, cy = V; return [(b[0] - cx) * z + 960, (b[1] - cy) * z + 540, (b[2] - cx) * z + 960, (b[3] - cy) * z + 540]
def inter(a, b): return min(a[2], b[2]) - max(a[0], b[0]) > 0 and min(a[3], b[3]) - max(a[1], b[1]) > 0
def visfrac(m):
    w, h = max(1, m[2] - m[0]), max(1, m[3] - m[1]); return max(0, min(m[2], 1920) - max(m[0], 0)) * max(0, min(m[3], 1080) - max(m[1], 0)) / (w * h)
def onscreen(b): return b[2] > 0 and b[0] < 1920 and b[3] > 0 and b[1] < 1080
scene_samples = {}
for s in C: scene_samples.setdefault(s['sc'], []).append(s)
def near(a, b, d=30): return all(abs(a[k] - b[k]) < d for k in range(4))
persist_cache = {}
def persistent(sc, b, kind):
    key = (sc, kind, tuple(b))
    if key in persist_cache: return persist_cache[key]
    S = scene_samples[sc][::4]; n = sum(1 for q in S if any(near(x, b) for x in (q['cards'] if kind == 'card' else q['labs'])))
    persist_cache[key] = r = n >= .6 * len(S); return r
def span(t0, t1):
    k0, k1 = math.ceil(t0 * 4 - 1e-6), math.floor((t1 - 1e-6) * 4)
    S = [samples[k] for k in range(k0, k1 + 1) if k in samples]
    return S or [samp((t0 + t1) / 2)]

def check(V, who, S, sc, also=()):
    """every census sample of the shot at the one still framing V; also = other speakers that must be wholly in"""
    if V[0] <= 1.001: V = (1.0, 960, 540)
    for s in S:
        ch = dict(s['chars'])
        for f in s.get('faces', []):   # the code-drawn guests' faces (the snail witness, Uncle Lim, the cactus): no card or sound-word on them
            if f[0] not in ch and f[0] != 'chilli': ch[f[0]] = {'h': f[1:], 'b': f[1:]}
        for sf in s.get('sfx', []):   # comic sound-words (the teacher likes them: "You can continue that"): screen-sized and pulled wholly
            B = sf[1:]; hw, hh = (B[2] - B[0]) / 2, (B[3] - B[1]) / 2   # into the frame by artv2.js comicWord; here: never on a face in this framing
            m = mapb(V, B); cxw = min(max((m[0] + m[2]) / 2, hw + 12), 1920 - hw - 12); cyw = min(max((m[1] + m[3]) / 2, hh + 12), 1080 - hh - 12)
            mx, my = (m[0] + m[2]) / 2, (m[1] + m[3]) / 2
            if not (0 < mx < 1920 and 0 < my < 1080): return f'sound-word {sf[0]} off its spot at {s["t"]}'   # the word stays where its sound is
            W_ = [cxw - hw, cyw - hh, cxw + hw, cyw + hh]
            for w, c in s['chars'].items():
                hm = mapb(V, c['h']); core = [hm[0] + .2 * (hm[2] - hm[0]), hm[1] + .3 * (hm[3] - hm[1]), hm[2] - .2 * (hm[2] - hm[0]), hm[3]]
                if inter(W_, core) and visfrac(hm) > .5: return f'sound-word {sf[0]} on {w}\'s face at {s["t"]}'
        if V[0] <= 1.001: continue
        if who in (None, 'heart') and sc in KEEP and any(visfrac(mapb(V, kb)) < .97 for kb in KEEP[sc]): return f'the {sc} panel cut at {s["t"]}'   # Heart talks about the panel: all of it
        for w in (who,) + tuple(also):
            if w in ch:
                hm = mapb(V, ch[w]['h']); bm = mapb(V, ch[w]['b']); top = min(hm[1], bm[1]) - (.45 * (bm[3] - bm[1]) if w == "chilli" else 0); hm = [hm[0], top - .2 * (hm[3] - hm[1]) - 10, hm[2], hm[3]]   # headroom above the very top of the figure (ears, hats, leaves)
                if visfrac(hm) < .97 and visfrac(ch[w]['h']) >= .97: return f'{w} head out at {s["t"]}'   # (a speaker still coming into the base frame cannot be framed whole)
        fixed = [c[:4] for c in s['cards'] if len(c) == 5] + HUDBOX + ([SHELFBOX] if sc in SHELF_ON else [])
        for w, c in ch.items():
            hm = mapb(V, c['h']); f = visfrac(hm)
            if w != who and w not in also and w in s['chars'] and .25 < f < .85 and not (who in (None, 'heart') and sc in KEEP): return f'{w} head cut at {s["t"]}'   # a neighbour at the frame edge is fine; half a face is not (behind a look-closer panel: the panel is the subject)
            if f >= .6:
                core = [hm[0] + .2 * (hm[2] - hm[0]), hm[1] + .25 * (hm[3] - hm[1]), hm[2] - .2 * (hm[2] - hm[0]), hm[3]]
                if any(inter(core, fb) for fb in fixed): return f'{w} face under the HUD at {s["t"]}'
        for c in s['cards']:
            if len(c) == 5 or not onscreen(c) or visfrac(c) < .97: continue   # (a card already running off the base frame)
            f = visfrac(mapb(V, c)); per = persistent(s['sc'], c, 'card')
            if (.02 < f < .97) if not per else (.3 < f < .9): return f'card {c} cut at {s["t"]}'   # set dressing may run off the edge, not be cut in half
        for b in s['labs']:
            if (b[2] - b[0]) < 60 or b[1] > 990 or not onscreen(b) or visfrac(b) < .97: continue
            f = visfrac(mapb(V, b))
            if .02 < f < .97: return f'words {b} cut at {s["t"]}'   # words are never sliced by the frame edge (on a card or set dressing)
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
    return clampv(z, (l + r) / 2, (t + bb) / 2 - .04 * h)
def singles(c, who, side, zs=(1.8, 1.62, 1.45, 1.3, 1.18)):
    """still singles of a speaker, best first: tighter first; the head near the top with headroom; the speaker a little off-centre towards
    the room, then centred, then further over (to keep a neighbour wholly in or wholly out)"""
    h = c['h']; hx = (h[0] + h[2]) / 2; out = []
    for z in zs:
        Ww, Wh = 1920 / z, 1080 / z; lab = f'{who} close-up' if z >= 1.6 else f'{who} medium' if z >= 1.35 else f'{who} medium-wide'
        for fy in (.13, .21, .29):
            cy = h[1] - fy * Wh + Wh / 2
            for fx in (.5 - .16 * side, .5, .5 - .27 * side, .5 + .16 * side, .5 + .27 * side):
                out.append((clampv(z, hx - (fx - .5) * Ww, cy), lab, ()))
    return out
def shrink(V):   # a framing and slightly wider versions of it (a neighbour's half face or a card at the edge can then come wholly in)
    z, cx, cy = V; return [clampv(z * f, cx, cy) for f in (1, .92, .85) if z * f >= 1.05] or [V]
def differs(A, B, newwho=False):
    """no jump cut: the next framing differs clearly (zoom by 18 %, or the centre by 170 px; to a NEW speaker 12 % / 90 px is enough)"""
    if A is None or B is None: return True
    if A[0] <= 1.001 and B[0] <= 1.001: return False
    zt, dt = (.12, 90) if newwho else (.18, 170)
    return abs(math.log(A[0] / B[0])) >= zt or math.hypot(A[1] - B[1], A[2] - B[2]) >= dt
def speakers(x, y):
    """the speakers of a shot, longest first, and the main one (None: nobody speaks)"""
    acc = {}
    for i, L in lines:
        o = min(L['end'], y) - max(L['t'], x)
        if o > .15: w = who_of(L); acc[w] = acc.get(w, 0) + o
    L = sorted(acc, key=lambda w: -acc[w]); return L, (L[0] if L else None)

OVW = [(o[0], o[1]) for o in OVS]
I = (1.0, 960, 540); shots = []; log = []; prevV = None; prevLab = ''; prevWho = None; k = 0
for a, b in SEG:
    s = scene_at(a + .01); scn = s['name']; mv = 1 if inwin((a + b) / 2, MOVES) else 0; tf = tf_of(a, b)
    ov = sorted([o for o in OVS if min(o[1], b) - max(o[0], a) > .5 * (b - a)], key=lambda o: -(min(o[1], b) - max(o[0], a)))   # the hand-placed framing that covers most of the shot
    spk, who = speakers(a, b)
    if ov:
        o = ov[0]; A = o[2]; B = o[3] if mv else o[2]
        shots.append([a, b, A, B, mv, tf, o[4] + ('' if mv else ' (still)'), scn, who or '-']); prevV = A; prevLab = 'wide' if A[0] <= 1.001 else 'ov'; prevWho = who; continue
    if mv:
        shots.append([a, b, I, I, 1, tf, 'MOVE: ' + [m for m in MOVES if m[0] <= (a + b) / 2 < m[1]][0][2], scn, who or '-']); prevV = I; prevLab = 'wide'; prevWho = who; continue
    if scn not in AUTO or inwin((a + b) / 2, LOCK):
        why = [l[2] for l in LOCK if l[0] <= (a + b) / 2 < l[1]]
        shots.append([a, b, I, I, 0, tf, 'base framing' + (f' ({why[0]})' if why else ''), scn, who or '-']); prevV = I; prevLab = 'wide'; prevWho = who; continue
    S = span(a, b); med = med_chars(S); k += 1; cands = []
    others_spk = [w for w in spk[1:] if w in med and w != 'heart']
    if who in med:
        c = med[who]; cxs = (c['b'][0] + c['b'][2]) / 2; side = 1 if cxs < 960 else -1
        others = sorted([w for w in med if w != who], key=lambda w: abs((med[w]['b'][0] + med[w]['b'][2]) / 2 - cxs))
        if others_spk:   # an exchange inside the shot: both speakers
            cands += [(V2, f'two-shot {who} + {"+".join(others_spk)} (exchange)', tuple(others_spk)) for V2 in shrink(fitbox([c['b']] + [med[w]['b'] for w in others_spk], 1.1, 1.7))]
        sg = singles(c, who, side)
        for kb in KEEP.get(scn, []):   # a speaker beside the look-closer panel: the speaker with the whole panel
            sg += [(V2, f'{who} with the panel', ()) for V2 in shrink(fitbox([kb, c['h']], 1.0, 1.5, .03))]
        tw = [(V2, f'two-shot {who} + {w}', ()) for w in others[:2] for V2 in shrink(fitbox([c['b'], med[w]['b']], 1.15, 1.7))]
        cands += sg + tw
    else:
        for kb in KEEP.get(scn, []): cands.append((fitbox([kb], 1.0, 1.6, .02), 'the look-closer panel', ()))
        sub = SUBJECT.get(scn)
        if sub in med: cands += [(V2, f'{sub} (the subject)', ()) for V2, _, _ in singles(med[sub], sub, 1 if (med[sub]['b'][0] + med[sub]['b'][2]) / 2 < 960 else -1, (1.6, 1.45, 1.3))]
    tr = []; sfx = []
    for q in S:
        tr += [c[:4] for c in q['cards'] if len(c) == 4 and onscreen(c) and not persistent(q['sc'], c, 'card')]
        tr += [b_ for b_ in q['labs'] if (b_[2] - b_[0]) >= 60 and b_[1] <= 990 and onscreen(b_) and not persistent(q['sc'], b_, 'lab')]
        sfx += [x[1:] for x in q.get('sfx', []) if onscreen(x[1:])]
    hb = [med[who]['h']] if who in med else []
    lead = [x for x in cands if 'exchange' in x[1]]; rest = [x for x in cands if 'exchange' not in x[1]]; mid = []
    if tr:   # a card or label that comes and goes: shown with the speaker (cards are read, not hidden by a close-up)
        tb = [min(x[0] for x in tr), min(x[1] for x in tr), max(x[2] for x in tr), max(x[3] for x in tr)]
        mid += [(V2, 'with the card' if who not in med else f'{who} with the card', ()) for V2 in shrink(fitbox([tb] + hb, 1.1, 1.6, .06))]
    if sfx: mid += [(V2, f'{who} with the sound-word' if who in med else 'the sound-word', ()) for V2 in shrink(fitbox(sfx + hb + ([med[who]['b']] if who in med else []), 1.05, 1.6, .06))]
    cands = lead + mid + rest
    if med: cands += [(V2, 'group', ()) for V2 in shrink(fitbox([m['b'] for m in med.values()], 1.1, 1.45, .05))]
    # a slightly closer wide (another angle on the same scene) so that two wide shots in a row still change the picture (10-second rule)
    cands += [(clampv(z, cx, cy), 'wide (closer)', ()) for z in (1.22, 1.3) for cy in (540, 500, 580) for cx in (960, 820, 1100, 700, 1220)]
    cands.append((I, 'wide', ()))
    pick = None
    for V, lab, also in cands:
        if 1.001 < V[0] < 1.12: continue   # a framing barely closer than the wide shot reads as a jerk, not a cut
        if not differs(V, prevV, who != prevWho) and not (lab == 'wide' and b - a < 4.5 and prevLab != 'wide'): log.append(f'{a:7.2f} {lab}: same as the shot before'); continue
        why = check(V, who, S, scn, also)
        if why: log.append(f'{a:7.2f} {lab}: {why}'); continue
        pick = (V, lab); break
    if not pick: pick = (I, 'wide (nothing else passed the checks)')
    V, lab = pick
    shots.append([a, b, V, V, 0, tf, lab, scn, who or '-']); prevV = V; prevLab = lab; prevWho = who

moves = [x for x in shots if x[4]]
write(shots)
os.makedirs(f'{D}/qa', exist_ok=True)
with open(f'{D}/qa/shotlist.txt', 'w') as fo:
    fo.write('Shot list (kit/plan_shots.py, THE CUT-BASED DIRECTOR: every shot a still framing, every change an instant cut)\n')
    fo.write(f'{len(shots)} shots; deliberate moves: {len(MOVES)}' + ''.join(f'\n  MOVE {m[0]:.2f}-{m[1]:.2f}: {m[2]}' for m in MOVES) + '\n\n')
    for x in shots:
        z = x[2][0]; fo.write(f'{x[0]:7.2f} - {x[1]:7.2f}  ({x[1] - x[0]:4.1f} s)  {x[7]:10s} {x[8]:7s} {"MOVE " if x[4] else ""}{x[6]}  [zoom {z:.2f}' + (f' -> {x[3][0]:.2f}' if x[4] else '') + (f'; base frozen at {x[5]:.2f}' if x[5] != x[0] else '') + ']\n')
    fo.write('\nLOCK windows (base framing, frozen):\n' + ''.join(f'{a_:7.2f} - {b_:7.2f}  {w}\n' for a_, b_, w in LOCK))
open(f'{D}/qa/shotplan_rejects.txt', 'w').write('\n'.join(log) + '\n')
print(len(shots), 'shots;', len(moves), 'deliberate moves;', len([x for x in shots if x[6].startswith('wide (nothing')]), 'fallbacks; longest', round(max(x[1] - x[0] for x in shots), 2), 's; shortest', round(min(x[1] - x[0] for x in shots), 2), 's')
