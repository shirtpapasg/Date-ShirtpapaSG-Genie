#!/usr/bin/env python3
# make_srt.py [offset_seconds [name]]: the captions from the timeline -> out/adv_s1ep05_<name>.srt (default: body, offset 0).
#   One cue per sentence. A piece of one or two words ("Ah Ma...", "Spores!", "Error.") joins its neighbour in the same line when the two
#   make one readable cue (14 words at most); a sentence over 14 words is split in the middle, never with a one-word tail ("... as / food.").
#   Each cue starts where its voice starts: the aligner gives a pause to the NEXT word, so the start is moved to the first audible
#   20 ms of the line's own wav after that point (voice/<id>.wav starts at the line's t). QA round 1.
#   ./make_srt.py                 -> out/adv_s1ep05_body.srt
#   ./make_srt.py 18.021 full     -> out/adv_s1ep05_full.srt (every time + 18.021 s: the length of the intro in front of the body)
import json, sys, os, wave, struct, math
off = float(sys.argv[1]) if len(sys.argv) > 1 else 0.0; name = sys.argv[2] if len(sys.argv) > 2 else 'body'
tl = json.load(open('tl_p1.json'))
def ft(t): t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h:02d}:{m:02d}:{s:06.3f}".replace('.', ',')
def onset(id, t_line, a, b):
    p = f'voice/{id}.wav'
    if not os.path.exists(p): return a
    w = wave.open(p); sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
    if w.getsampwidth() != 2: return a
    d = struct.unpack(f'<{n * ch}h', w.readframes(n))[::ch]; i0 = max(0, int((a - t_line) * sr)); i1 = min(len(d), int((b - t_line) * sr)); step = int(.02 * sr)
    pk = max((abs(x) for x in d), default=1) or 1
    for i in range(i0, max(i0, i1 - step), step // 2):
        seg = d[i:i + step]
        if seg and math.sqrt(sum(x * x for x in seg) / len(seg)) > pk * .03: return max(a, t_line + i / sr - .04)
    return a
out = []
for id in tl['order']:
    L = tl['lines'][id]; ws = L['words']; pcs = []; cur = []
    for i, w in enumerate(ws):
        cur.append(w)
        if w['w'][-1] in '.!?' or i == len(ws) - 1: pcs.append(cur); cur = []
    k = 0
    while k < len(pcs):                                   # short pieces join a neighbour
        if len(pcs[k]) <= 2 and len(pcs) > 1:
            j = k + 1 if k + 1 < len(pcs) and (k == 0 or len(pcs[k + 1]) <= len(pcs[k - 1])) else k - 1
            if j < 0: j = k + 1
            if len(pcs[k]) + len(pcs[j]) <= 14: a, b = min(k, j), max(k, j); pcs[a] = pcs[a] + pcs[b]; del pcs[b]; k = 0; continue
        k += 1
    fin = []
    for p in pcs:
        if len(p) > 14: h = (len(p) + 1) // 2; fin += [p[:h], p[h:]]
        else: fin.append(p)
    for p in fin: out.append([onset(id, L['t'], p[0]['a'], p[0]['b']), p[-1]['b'] + .25, ' '.join(x['w'] for x in p)])
out.sort(key=lambda c: c[0])
for i in range(len(out) - 1): out[i][1] = max(out[i][0] + .3, min(out[i][1], out[i + 1][0] - .02))
open(f'out/adv_s1ep05_{name}.srt', 'w').write('\n'.join(f"{i + 1}\n{ft(a + off)} --> {ft(b + off)}\n{txt}\n" for i, (a, b, txt) in enumerate(out)))
print(f'{len(out)} cues -> out/adv_s1ep05_{name}.srt (offset {off:.3f} s)')
