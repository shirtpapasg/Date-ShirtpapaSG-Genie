"""cutcheck.py <dir>: for every cut (cutcheck.js), the share of the picture that changes (96x54, any channel by more than 18): lists cuts under 35 %."""
import sys, json, os, numpy as np
from PIL import Image
d = sys.argv[1]; S = json.load(open(os.path.join(d, 'shots.json'))); bad = 0
ld = lambda f: np.asarray(Image.open(f).convert('RGB').resize((96, 54), Image.BOX)).astype(np.int16)
for p_, s in zip(S, S[1:]):
    a, b = ld(f"{d}/c{s['i']:03d}a.jpg"), ld(f"{d}/c{s['i']:03d}b.jpg"); v = float((np.abs(a - b).max(axis=2) > 18).mean())
    trx = lambda x: x['kind'] == 'MOVE' or 'pop-back' in x['subj'] or 'shrink-in' in x['subj']
    if v < .40: print(f"{'FAIL' if v < .35 and not trx(s) and not trx(p_) else 'low '} shot {s['i']:3d} at {s['t0']:7.2f} {v * 100:5.1f} %  {p_['kind']} -> {s['kind']}  {s['label'][:70]}"); bad += v < .35 and not trx(s) and not trx(p_)
print('cuts under 35 %:', bad)
