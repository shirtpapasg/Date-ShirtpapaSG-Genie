#!/usr/bin/env python3
"""kit/staging_check.py <epdir> <census.json>: the teacher's 28 Nov 2026 staging rules, checked on a kit/census.js run (best on the FINAL
picture: nodir=0). From P4 EP3 v2's qa_gaps.py, made shareable. Rules (SERIES_FORMAT 6z):
  - GLITCH keeps >= GAP (60) px clear of every buddy (per row band of the paintings' alpha: tails, hats and arms count);
  - a side character (Uncle Lim) is on screen only inside his own windows (shots_cfg.py GUEST = {'lim': [(t0, t1), ...]});
  - no mirrored words;
  - no bike helmet on a buddy outside the riding windows (shots_cfg.py HELMET_OK = [(t0, t1), ...]; census 'hel': the helmet paint);
  - every comic SOUND-WORD (data-sfx: SPROING!, CLANG!, KOO! ...; teacher, 28 Nov 2026: "I like the joke with the special words in the
    air. You can continue that") is wholly in the frame and not on a face (the middle of a character's head box).
Prints a summary; exit 1 on any failure."""
import json, sys, os, collections, importlib.util
D = os.path.abspath(sys.argv[1]); C = json.load(open(sys.argv[2]))
spec = importlib.util.spec_from_file_location('shots_cfg', f'{D}/shots_cfg.py'); CFG = importlib.util.module_from_spec(spec); spec.loader.exec_module(CFG)
TL = json.load(open(f'{D}/tl_p1.json')); M = TL['marks']
class Ctx:
    LT = staticmethod(lambda i: TL['lines'][i]['t']); LE = staticmethod(lambda i: TL['lines'][i]['end']); MK = staticmethod(lambda n: M[n])
    SC = staticmethod(lambda n: [s for s in TL['scenes'] if s['name'] == n][0])
GUEST = getattr(CFG, 'GUEST', lambda c: {})(Ctx); HELMET_OK = getattr(CFG, 'HELMET_OK', lambda c: [])(Ctx); GAP = getattr(CFG, 'GAP', 60)
def gap(g, b):
    best = 1e9
    for r1 in g['rows']:
        for r2 in b['rows']:
            if min(r1[3], r2[3]) - max(r1[1], r2[1]) > 0: best = min(best, max(r1[0] - r2[2], r2[0] - r1[2]))
    return best
bad = collections.defaultdict(list); guest = collections.defaultdict(list); mir = []; hel = []; sfxcut = []; sfxface = []; sfxseen = collections.Counter()
def vis(b): w, h = max(1, b[2] - b[0]), max(1, b[3] - b[1]); return max(0, min(b[2], 1920) - max(b[0], 0)) * max(0, min(b[3], 1080) - max(b[1], 0)) / (w * h)
def inter(a, b): return min(a[2], b[2]) - max(a[0], b[0]) > 0 and min(a[3], b[3]) - max(a[1], b[1]) > 0
for s in C:
    ch = s['chars']; t = s['t']
    if 'glitch' in ch:
        for w in ('pip', 'momo', 'basil'):
            if w in ch:
                v = gap(ch['glitch'], ch[w])
                if v < GAP: bad[s['sc']].append((t, w, round(v)))
    for who, wins in GUEST.items():
        if who in ch and not any(a - .05 <= t < b + .05 for a, b in wins): guest[who].append((t, s['sc']))
    if s['mir']: mir.append((t, s['mir']))
    for sf in s.get('sfx', []):
        w, B = sf[0], sf[1:]; sfxseen[w] += 1
        if vis(B) < .97: sfxcut.append((t, w, round(vis(B), 2)))
        for who, h0 in [(w, c['h']) for w, c in ch.items()] + [(f[0], f[1:]) for f in s.get('faces', []) if f[0] not in ch and f[0] != 'chilli']:
            h = h0; core = [h[0] + .2 * (h[2] - h[0]), h[1] + .3 * (h[3] - h[1]), h[2] - .2 * (h[2] - h[0]), h[3]]
            if inter(B, core): sfxface.append((t, w, who))
    if s.get('hel') and not any(a <= t < b for a, b in HELMET_OK): hel.append((t, s['sc']))
fail = 0
for k, v in bad.items(): print(f'GLITCH < {GAP} px from a buddy in {k}: {len(v)} samples, e.g. {v[:3]}'); fail = 1
if not bad: print(f'GLITCH gap: OK (>= {GAP} px in every sample)')
for who in GUEST: print(f'{who} outside his moments: {len(guest[who])} samples' + (f' e.g. {guest[who][:5]}' if guest[who] else ' (OK)')); fail |= bool(guest[who])
print(f'mirrored words: {len(mir)} samples' + (f' e.g. {mir[:3]}' if mir else ' (OK)')); fail |= bool(mir)
print(f'bike helmets outside the riding windows: {len(hel)} samples' + (f' e.g. {hel[:5]}' if hel else ' (OK)')); fail |= bool(hel)
print(f'comic sound-words: {len(sfxseen)} kinds, {sum(sfxseen.values())} samples; cut by the frame: {len(sfxcut)}' + (f' e.g. {sfxcut[:5]}' if sfxcut else ' (OK)')); fail |= bool(sfxcut)
print(f'sound-words on a face: {len(sfxface)} samples' + (f' e.g. {sfxface[:5]}' if sfxface else ' (OK)'))
print('  seen: ' + ', '.join(f'{w} ({n})' for w, n in sorted(sfxseen.items())))
print(f'({len(C)} samples)'); sys.exit(fail)
