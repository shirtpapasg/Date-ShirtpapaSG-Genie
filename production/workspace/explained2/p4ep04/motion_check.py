"""motion_check.py <video.mp4> <shotlist.json>: the NEW camera rule's check (vault House-Rules, 28 Nov 2026: "CUT, don't pan"): inside every
shot the whole picture must not move. Each shot's frames (10 fps, 320x180 grey) are phase-correlated with the shot's first frame; the
largest whole-frame shift found (in 1080p px) is printed per shot. 0 everywhere = no pan, drift or push-in. shotlist.json: node shotlist.js
(the page's SHOTLIST, s1.js). Run with /home/user/heart-tts/venv/bin/python (numpy)."""
import sys, json, subprocess, numpy as np
V, SL = sys.argv[1], sys.argv[2]; L = json.load(open(SL)); W, H = 320, 180
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', V, '-vf', f'fps=10,scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
F = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
def shift(a, b):
    A = np.fft.fft2(a - a.mean()); B = np.fft.fft2(b - b.mean()); R = A * np.conj(B); R /= np.abs(R) + 1e-9; r = np.real(np.fft.ifft2(R)); y, x = np.unravel_index(np.argmax(r), r.shape)
    return (x - W if x > W // 2 else x) * 6, (y - H if y > H // 2 else y) * 6
worst = 0
for s in L:
    f0, f1 = int(np.ceil(s['t0'] * 10)) + 1, int(s['t1'] * 10) - 1; mx = (0, 0)
    for f in range(f0 + 1, f1 + 1):
        d = shift(F[f0], F[f]); mx = d if abs(d[0]) + abs(d[1]) > abs(mx[0]) + abs(mx[1]) else mx
    worst = max(worst, abs(mx[0]) + abs(mx[1])); print(f"{s['i']:2d} {s['t0']:6.2f}-{s['t1']:6.2f} s  shift {mx}  {s['label']}")
print('largest whole-frame shift inside any shot (1080p px):', worst); sys.exit(1 if worst else 0)
