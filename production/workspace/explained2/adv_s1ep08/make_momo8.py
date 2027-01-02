"""make_momo8.py: Momo's SPEAKING pictures for the crisis scenes (teacher, 2 Jan 2027: "Momo should not be speaking (shouting pose) in this pose
all the time! Change to a more natural one." / "I really dislike this momo's speaking pose": the paws-at-face gasp). Her other painted poses
all smile, and nobody smiles in the wreck, so this writes copies of three of them with ONLY the mouth repainted: the smile is taken out of the
fur (inpainted from the fur round it) and the small worried mouth of her own worried painting is drawn in its place, in the picture's own line
colour and weight:
  momo_tell  (from momo_wave:  one paw held out, explaining)      momo_halt (from momo_wave2: one paw up, "wait!")
  momo_calm  (from momo_stand: arms down, steady)
and their talking frames _m1 / _m2 with make_mouths8's own small-mouth painter (the same as momo_worried).   python3 make_momo8.py [sheet.jpg]"""
import sys, os, math
import numpy as np, cv2
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import make_mouths8 as MM
SRC = {"momo_tell": ("momo_wave", MM.MOUTHS["bud8/momo_wave"]), "momo_halt": ("momo_wave2", MM.MOUTHS["bud8/momo_wave2"]), "momo_calm": ("momo_stand", MM.MOUTHS["bud8/momo_stand"])}
def make(out, src, S):
    im = np.array(Image.open(os.path.join(HERE, "bud8", src + ".png")).convert("RGBA")); rgb = im[..., :3]; J, L, R = S["J"], S["L"], S["R"]
    col = MM.linecol(rgb, im[..., 3], J); lum = rgb.astype(np.float32).mean(2); H, W = lum.shape
    u = MM.norm((R[0] - L[0], R[1] - L[1])); n = (-u[1], u[0]); n = n if n[1] > 0 else (-n[0], -n[1])
    # the smile's own dark line: inside a box round the two arcs, below the join (the nose and its short line above the join stay)
    Y, X = np.mgrid[0:H, 0:W]; a = (X - J[0]) * u[0] + (Y - J[1]) * u[1]; b = (X - J[0]) * n[0] + (Y - J[1]) * n[1]
    box = (np.abs(a) < 60) & (b > -16) & (b < 34) & ~((np.abs(a) < 5) & (b < 1)); fur = np.median(rgb[box & (lum > 170)].reshape(-1, 3), 0); sat = rgb.max(2).astype(int) - rgb.min(2)
    line = box & (lum < fur.mean() * .66) & (sat < 70)                      # the near-black line only (whiskers and blush are red and stay)
    col = tuple(int(v) for v in np.median(rgb[box & (lum < 75) & (sat < 60)].reshape(-1, 3), 0))
    line = cv2.dilate(line.astype(np.uint8), np.ones((5, 5), np.uint8)); x0, y0, x1, y1 = int(J[0]) - 70, int(J[1]) - 40, int(J[0]) + 70, int(J[1]) + 60
    im[y0:y1, x0:x1, :3] = cv2.inpaint(np.ascontiguousarray(rgb[y0:y1, x0:x1]), np.ascontiguousarray(line[y0:y1, x0:x1]) * 255, 4, cv2.INPAINT_TELEA)
    # the worried mouth: from the join two short strokes run out and down (her worried painting: 27 px out, 21 px down on a head this size)
    P = lambda da, db: (J[0] + u[0] * da + n[0] * db, J[1] + u[1] * da + n[1] * db); L2, R2 = P(-25, 20), P(25, 20)
    MM.paint(im, [("line", [P(0, -8), P(0, -1)], col, S["lw"]), ("line", MM.bez(P(0, -1), P(-17, 3), L2, 16), col, S["lw"]), ("line", MM.bez(P(0, -1), P(17, 3), R2, 16), col, S["lw"])])
    Image.fromarray(im, "RGBA").save(os.path.join(HERE, "bud8", out + ".png"), optimize=True)
    S2 = dict(k="w", J=J, L=L2, R=R2, d=(10, 22), f=(.8, 1), bow=0, lw=S["lw"])
    for i, tag in enumerate(("m1", "m2")):
        f = im.copy(); MM.w_mouth(f, "momo", S2, i); Image.fromarray(f, "RGBA").save(os.path.join(HERE, "bud8", "%s_%s.png" % (out, tag)), optimize=True)
if __name__ == "__main__":
    for out, (src, S) in SRC.items(): make(out, src, S)
    if len(sys.argv) > 1:
        rows = []
        for out, (src, S) in SRC.items():
            J = S["J"]; row = []
            for nm in (src, out, out + "_m1", out + "_m2"):
                p = Image.open(os.path.join(HERE, "bud8", nm + ".png")).convert("RGBA"); bg = Image.new("RGBA", p.size, (112, 142, 200, 255)); bg.alpha_composite(p)
                c = bg.crop((int(J[0]) - 150, int(J[1]) - 190, int(J[0]) + 150, int(J[1]) + 110)).resize((450, 450), Image.LANCZOS).convert("RGB"); ImageDraw.Draw(c).text((6, 4), nm, fill=(255, 255, 255)); row.append(c)
            rows.append(row)
        sh = Image.new("RGB", (4 * 450, 3 * 450))
        for y, row in enumerate(rows):
            for x, c in enumerate(row): sh.paste(c, (x * 450, y * 450))
        sh.save(sys.argv[1], quality=90); print(sys.argv[1])
