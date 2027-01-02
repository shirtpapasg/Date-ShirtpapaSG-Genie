# pip_run_nohelmet.py (P4 EP1 v3): Pip's painted run frames without the bike helmet (teacher 28 Nov 2026: helmets only while cycling).
# The helmet, its goggles and the chin strap are taken off the teacher's run painting (the strap in-painted from the fur round it), and
# the head of the teacher's own "surprised" painting (same cast, same scale, no helmet) is set on, eyes on the run face's eyes, faded into
# the neck. Writes spr/pip_run_a.png / pip_run_b.png (the originals are kept as spr/pip_run_a_helmet.png / pip_run_b_helmet.png).
import sys, os, numpy as np, cv2
from PIL import Image
D = sys.argv[1]; SPR = os.path.join(D, 'spr')
S = np.array(Image.open(os.path.join(SPR, 'pip_surprised.png')).convert('RGBA')).astype(float)
for nm, (dx, dy) in (('pip_run_a', (94, 26)), ('pip_run_b', (94, 26))):
    src = os.path.join(SPR, nm + '_helmet.png')
    if not os.path.exists(src): os.rename(os.path.join(SPR, nm + '.png'), src)
    R = np.array(Image.open(src).convert('RGBA')).astype(float); H, W = R.shape[:2]
    pur = (R[..., 2] - R[..., 1] > 70) & (R[..., 3] > 100)
    # the chin strap: the dark band from cheek to cheek under the chin (and its buckle)
    lum = R[..., :3].mean(2); band = np.zeros((H, W), bool); band[268:392, 335:575] = True
    strap = band & (lum < 125) & (R[..., 3] > 100)
    m = cv2.dilate(strap.astype(np.uint8) * 255, np.ones((5, 5), np.uint8))
    rgb = cv2.inpaint(R[..., :3].astype(np.uint8)[..., ::-1].copy(), m, 7, cv2.INPAINT_TELEA)[..., ::-1].astype(float)
    R[..., :3] = rgb
    head = S.copy(); yy = np.arange(head.shape[0])[:, None]; head[..., 3] *= np.clip((345 - yy) / 45., 0, 1)
    cv = np.zeros_like(R); h2, w2 = head.shape[:2]; xa, xb = max(0, dx), min(W, dx + w2); ya, yb = max(0, dy), min(H, dy + h2)
    cv[ya:yb, xa:xb] = head[ya - dy:yb - dy, xa - dx:xb - dx]
    zone = np.zeros((H, W), bool); zone[:240, 150:600] = True
    kill = (pur | zone) & (cv[..., 3] < 250); R[kill, 3] = 0
    a = cv[..., 3:4] / 255.; out = R.copy(); out[..., :3] = cv[..., :3] * a + R[..., :3] * (1 - a); out[..., 3] = np.maximum(R[..., 3], cv[..., 3])
    Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(os.path.join(SPR, nm + '.png')); print(nm, 'strap px', int(strap.sum()))
