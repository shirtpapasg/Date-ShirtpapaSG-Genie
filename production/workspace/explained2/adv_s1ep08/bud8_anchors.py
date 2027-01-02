"""bud8_anchors.py: finds, for each cut-out in bud8/, the ground point under the body (ax: the middle of the torso, tail and arms
left out) and the head disc (centre, radius) for the round portraits; writes bud8/anchors.json (source-picture pixels) for
make_bud8.py. Run make_bud8.py, then this, then make_bud8.py again.   python3 bud8_anchors.py [sheet.jpg]"""
import sys, os, glob, json
import numpy as np, cv2
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, "ref", "higgsfield_2026-12-29b")
sys.path.insert(0, HERE); from make_bud8 import cut
FIX = {}   # hand corrections: name -> {"ax": .., "head": [cx, cy, r], "sink": .., "k": ..}
if os.path.exists(os.path.join(HERE, "bud8", "anchors_fix.json")): FIX = json.load(open(os.path.join(HERE, "bud8", "anchors_fix.json")))
out = {}; tiles = []
for f in sorted(glob.glob(os.path.join(SRC, "*.webp"))):
    name = os.path.basename(f)[:-5]; px, B, _ = cut(f); al = (px[..., 3] > 128).astype(np.uint8)
    ys = np.nonzero(al.max(1))[0]; y0, y1 = int(ys[0]), int(ys[-1]); H = y1 - y0 + 1
    r = int(.11 * H); core = cv2.morphologyEx(al, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)))
    n, lab, st, _ = cv2.connectedComponentsWithStats(core); core = (lab == 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))).astype(np.uint8)
    low = core[y0 + int(.62 * H):y0 + int(.92 * H)]; xs = np.nonzero(low.max(0))[0]; ax = (xs[0] + xs[-1]) / 2
    pip = name.startswith("pip")   # Pip's ears stand above and beside the head: measure the head below them
    top = core[y0 + int((.24 if pip else .10) * H):y0 + int((.46 if pip else .42) * H)]; xs = np.nonzero(top.max(0))[0]; hx = (xs[0] + xs[-1]) / 2; hr = (xs[-1] - xs[0]) / 2 * (1.12 if pip else 1)
    a = {"ax": round(float(ax), 1), "head": [round(float(hx), 1), round(float(y0 + (.30 if pip else .27) * H), 1), round(float(hr), 1)]}; a.update(FIX.get(name, {})); out[name] = a
    if len(sys.argv) > 1:
        im = cv2.cvtColor(px, cv2.COLOR_RGBA2BGR).copy(); im[px[..., 3] < 128] = (70, 30, 20)
        cv2.line(im, (0, y1), (1023, y1), (0, 255, 255), 3); cv2.line(im, (int(a["ax"]), y1 - 60), (int(a["ax"]), y1 + 20), (0, 0, 255), 5)
        cv2.circle(im, (int(a["head"][0]), int(a["head"][1])), int(a["head"][2]), (0, 255, 0), 3)
        for g in range(0, 1024, 100): cv2.line(im, (g, 0), (g, 14), (255, 255, 255), 2); cv2.line(im, (0, g), (14, g), (255, 255, 255), 2)
        cv2.putText(im, name, (30, 60), cv2.FONT_HERSHEY_SIMPLEX, 1.4, (255, 255, 255), 3); tiles.append(cv2.resize(im, (420, 420), interpolation=cv2.INTER_AREA))
json.dump(out, open(os.path.join(HERE, "bud8", "anchors.json"), "w"), indent=0)
if tiles: cv2.imwrite(sys.argv[1], np.vstack([np.hstack(tiles[i:i + 6]) for i in range(0, 18, 6)]), [cv2.IMWRITE_JPEG_QUALITY, 90])
