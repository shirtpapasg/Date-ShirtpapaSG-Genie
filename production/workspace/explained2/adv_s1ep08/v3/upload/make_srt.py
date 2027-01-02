"""make_srt.py: captions + chapters for the final EP8 file from v3/plan.json (story time + 18 s after the series intro)."""
import json, re
p = json.load(open('/home/user/ep8work/v3/plan.json')); IA = p['intro_at']; INTRO = 18.0
vt = lambda t: t + (INTRO if t >= IA - 1e-6 else 0)
def ts(t):
    ms = int(round(t * 1000)); return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"
cues = []
for L in p['lines']:
    W, toks = L['words'], L['text'].split()
    if len(W) != len(toks) or len(L['text']) <= 70:
        cues.append([L['a'], L['b'], L['text']]); continue
    # split at sentence ends into chunks of at most about 70 characters
    chunks, cur = [], []
    for i, tk in enumerate(toks):
        cur.append(i)
        if re.search(r'[.!?:]$', tk) and len(' '.join(toks[j] for j in cur)) >= 28: chunks.append(cur); cur = []
    if cur:
        if chunks and len(' '.join(toks[j] for j in cur)) < 20: chunks[-1] += cur
        else: chunks.append(cur)
    out = []
    for c in chunks:                      # halve chunks that are still too long
        s = ' '.join(toks[j] for j in c)
        if len(s) > 84:
            h = len(c) // 2; out += [c[:h], c[h:]]
        else: out.append(c)
    for n, c in enumerate(out):
        a = L['a'] + W[c[0]]['a'] if n else L['a']
        b = L['a'] + W[out[n + 1][0]]['a'] if n + 1 < len(out) else L['b']
        cues.append([a, b, ' '.join(toks[j] for j in c)])
cues.sort()
for i, c in enumerate(cues):
    if i + 1 < len(cues): c[1] = min(c[1], cues[i + 1][0] - .04)
    c[1] = max(c[1], c[0] + .6) if i + 1 == len(cues) or cues[i + 1][0] - c[0] > .65 else c[1]
def wrap(s):
    if len(s) <= 42: return s
    w = s.split(); best = min(range(1, len(w)), key=lambda k: abs(len(' '.join(w[:k])) - len(' '.join(w[k:]))))
    return ' '.join(w[:best]) + '\n' + ' '.join(w[best:])
with open('adventure_s1ep08.srt', 'w') as f:
    for i, (a, b, s) in enumerate(cues, 1): f.write(f"{i}\n{ts(vt(a))} --> {ts(vt(b) if b < IA or a >= IA else vt(a) + (b - a))}\n{wrap(s)}\n\n")
print(len(cues), 'cues; longest', max(len(c[2]) for c in cues), 'chars; last ends', ts(vt(cues[-1][1])))
# chapters: each starts at the cut that opens the shot holding its first line
CH = [("Storm at sea!", None), ("TheOneApp Adventure", "INTRO"), ("We hit the reef", "w01"), ("Is shiny strong?", "a02"), ("What floats?", "m03"),
      ("Keep the phone dry", "p01"), ("Onto the raft", "x02"), ("Is clear water clean?", "n01"), ("One call for help", "o01"), ("Night on the island", "z00")]
rows = []
for name, k in CH:
    if k is None: t = 0
    elif k == "INTRO": t = IA
    else: t = vt(next(s['a'] for s in p['shots'] if k in s['ids']))
    t = int(t + .999) if t else 0; rows.append((t, name))
assert all(b[0] - a[0] >= 10 for a, b in zip(rows, rows[1:]))
open('adventure_s1ep08_chapters.txt', 'w').write(''.join(f"{t//60}:{t%60:02d} {n}\n" for t, n in rows)); print(open('adventure_s1ep08_chapters.txt').read())
