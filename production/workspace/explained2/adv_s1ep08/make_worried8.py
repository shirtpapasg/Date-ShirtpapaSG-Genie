"""make_worried8.py: WORRIED faces for the EP8 humans (teacher, 2 Jan 2027: "why are the human so happy during crisis?? emotions are
not matching situation"). For every guest picture that smiles in the storm, the wreck or on the island it writes
  gst8/<pose>_w.png      the same picture with worried brows (each brow is the picture's OWN brow, turned so its inner end is up)
                         and a small downturned mouth in the picture's own line colour and weight (the smile is taken out of the skin);
  gst8/<pose>_w_m1.png, gst8/<pose>_w_m2.png   the worried talking frames (half open, open: corners down, dark inside, the tongue).
Also bud8/basil_worry*.png: Basil's painted worried picture with small talking mouths (see basil_worry).
Nothing else in the picture changes (same size, same alpha). Pictures that already look worried or sad (arun_palm, bea_*, lola_nena_sit,
kuya_jun_hands_head) are left as painted. Face positions were read off the pictures (FACES).
  python3 make_worried8.py [faces_sheet.jpg]      the sheet shows before / worried / half open / open for every pose"""
import sys, os, math
import numpy as np, cv2
from PIL import Image, ImageDraw
HERE = os.path.dirname(os.path.abspath(__file__)); G = os.path.join(HERE, "gst8"); sys.path.insert(0, HERE)
from make_mouths8 import paint, bez, RED, TONGUE
# box = the face area searched for the brows (dark, wide) ; front faces: the mouth is the widest dark line under the eyes.
# side faces: A = the mouth's inner end, B = where it meets the face outline (as in make_mouths8's MOUTHS); face = +1 looks right.
FACES = {
  "kuya_jun_front": dict(box=(120, 105, 320, 245)),
  "lakshmi_front": dict(box=(92, 95, 245, 200), skip=[(161, 100, 10, 10)]),          # her bindi stays
  "okafor_front": dict(box=(80, 95, 235, 210)),
  "paolo_front": dict(box=(78, 130, 250, 240)),
  "leo_front": dict(box=(72, 140, 242, 250)),
  "kuya_jun_side": dict(box=(170, 105, 262, 200), A=(230, 211), B=(249, 217), face=1),
  "arun_side": dict(box=(165, 130, 262, 225), A=(222, 239.4), B=(241, 243), face=1),
  "kuya_jun_push": dict(box=(268, 122, 335, 200), A=(314, 225), B=(333, 235), face=1),      # arms out, fists closed: he grips the rail (c02)
  "arun_kneel_work": dict(box=(270, 150, 360, 240), A=(303, 257), B=(333, 270), face=1),
  "lola_nena_kneel_reach": dict(box=(225, 135, 330, 215), A=(287, 232), B=(309.5, 239), face=1, brow=(259, 136, 38, 22)),   # her brow is grey: its box is given
}
ANG = 21   # degrees each brow turns

def comps(a, box):
    x0, y0, x1, y1 = box; reg = a[y0:y1, x0:x1]; lum = reg[..., :3].astype(np.float32).mean(2); al = reg[..., 3]
    skin = float(np.median(lum[al > 200])); dark = ((lum < skin * .5) | (al < 200)).astype(np.uint8)
    n, lab, st, cen = cv2.connectedComponentsWithStats(dark, 8); out = []
    for i in range(1, n):
        x, y, w, h, ar = st[i]
        if x == 0 or y == 0 or x + w == x1 - x0 or y + h == y1 - y0 or ar < 12 or ar > 600: continue
        m = np.zeros(a.shape[:2], np.uint8); m[y0:y1, x0:x1] = (lab == i); out.append(dict(x=x + x0, y=y + y0, w=w, h=h, a=ar, m=m, cx=cen[i][0] + x0, cy=cen[i][1] + y0))
    return out, skin

def erase(a, mask, grow=5):
    m = cv2.dilate(mask, np.ones((grow, grow), np.uint8)); ys, xs = np.nonzero(m)
    y0, y1, x0, x1 = max(0, ys.min() - 24), ys.max() + 25, max(0, xs.min() - 24), xs.max() + 25
    a[y0:y1, x0:x1, :3] = cv2.inpaint(np.ascontiguousarray(a[y0:y1, x0:x1, :3]), np.ascontiguousarray(m[y0:y1, x0:x1]) * 255, 3, cv2.INPAINT_TELEA)

def turn_brow(a, src, mask, ang, lift=0, flat=True):
    """the picture's own brow (its shape under `mask`, from the untouched picture `src`) is lifted out of the skin and laid back turned by `ang`
    degrees: same shape, same colour. A dark brow is laid back as one flat colour (clean edge); a light, outlined brow keeps its own pixels."""
    ys, xs = np.nonzero(mask); cx, cy = xs.mean(), ys.mean(); pad = 22; Z = 4
    x0, y0, x1, y1 = int(xs.min()) - pad, int(ys.min()) - pad, int(xs.max()) + pad + 1, int(ys.max()) + pad + 1
    col = np.median(src[..., :3][mask > 0], 0); w, h = x1 - x0, y1 - y0
    big = cv2.resize(mask[y0:y1, x0:x1].astype(np.float32), (w * Z, h * Z), interpolation=cv2.INTER_CUBIC)
    big = (cv2.GaussianBlur(big, (0, 0), Z * .9) > .5).astype(np.float32)                      # a smooth outline of the brow
    M = cv2.getRotationMatrix2D(((cx - x0) * Z, (cy - y0) * Z), ang, 1.0); M[1, 2] -= lift * Z
    al = cv2.resize(cv2.warpAffine(big, M, (w * Z, h * Z), flags=cv2.INTER_LINEAR), (w, h), interpolation=cv2.INTER_AREA)[..., None]
    if flat: rgb = np.zeros((h, w, 3), np.float32) + col
    else:
        patch = src[y0:y1, x0:x1, :3].astype(np.float32); k = cv2.dilate(mask[y0:y1, x0:x1], np.ones((9, 9), np.uint8))
        edge = np.median(src[..., :3][(cv2.dilate(mask, np.ones((3, 3), np.uint8)) > 0) & (cv2.erode(mask, np.ones((3, 3), np.uint8)) == 0)], 0)
        patch = np.where((mask[y0:y1, x0:x1] == 0)[..., None], edge, patch)
        M2 = cv2.getRotationMatrix2D((cx - x0, cy - y0), ang, 1.0); M2[1, 2] -= lift; rgb = cv2.warpAffine(patch, M2, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
    erase(a, mask, 7); al = al * (a[y0:y1, x0:x1, 3:4] > 0)
    a[y0:y1, x0:x1, :3] = (a[y0:y1, x0:x1, :3] * (1 - al) + np.clip(rgb, 0, 255) * al).round().astype(np.uint8)

def front_mouth(a, mo, frame):
    col = tuple(int(v) for v in np.median(a[..., :3][mo["m"] > 0], 0)); lw = max(2.6, mo["a"] / mo["w"] * .95); erase(a, mo["m"], 5)
    w = mo["w"] * (.74, .62, .66)[frame]; cx = mo["x"] + mo["w"] / 2; yc = mo["y"] + mo["h"] * .55; sag = w * .17
    A, B = (cx - w / 2, yc + sag * .5), (cx + w / 2, yc + sag * .5); top = bez(A, (cx, yc - sag * 1.5), B, 20)
    if frame == 0: paint(a, [("line", top, col, lw)]); return
    d = mo["w"] * (0, .17, .30)[frame]; A, B = (A[0], A[1] + d * .45), (B[0], B[1] + d * .45)
    top = bez(A, (cx, yc - sag * 1.5 - d * .75), B, 20); bot = bez(A, (cx, yc + sag * .5 + d * 1.25), B, 20); shape = top + bot[::-1]
    tong = [(cx + math.cos(t) * w * .30, yc + d * .78 + math.sin(t) * d * .36) for t in [k * math.pi / 18 for k in range(36)]]
    paint(a, [("fill", shape, RED["g"]), ("clipfill", (tong, shape), TONGUE["g"]), ("line", shape + [shape[0]], col, lw)])

def side_mouth(a, S, frame, skinlum):
    A, B = S["A"], S["B"]; al0 = a[..., 3].copy(); rgb0 = a[..., :3].copy(); H, W = al0.shape; lum = rgb0.astype(np.float32).mean(2)
    prot = cv2.dilate((al0 < 128).astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))) > 0     # the face outline: hands off
    near = np.zeros((H, W), np.uint8); cv2.line(near, (int(A[0] - (B[0] - A[0]) * .2), int(A[1] - (B[1] - A[1]) * .2)), (int(B[0]), int(B[1])), 1, 16)
    line = ((near > 0) & (lum < skinlum * .62) & ~prot).astype(np.uint8)
    col = tuple(int(v) for v in np.median(rgb0[(near > 0) & (lum < skinlum * .45)].reshape(-1, 3), 0)) if ((near > 0) & (lum < skinlum * .45)).sum() > 5 else (24, 20, 22)
    if line.sum(): erase(a, line, 5)
    L = math.hypot(B[0] - A[0], B[1] - A[1]); f = S["face"]; lw = 2.9
    C = (A[0] + f * L * .12, B[1] + L * .52)                       # the mouth corner, now lower than where the line meets the outline
    top = bez(B, ((B[0] + C[0]) / 2 - f * 1.0, B[1] - L * .06), C, 16)
    if frame == 0: paint(a, [("line", top, col, lw)])
    else:
        d = L * (0, .42, .72)[frame]; B2 = (B[0] - f * d * .10, B[1] + d); bot = bez(C, ((B2[0] + C[0]) / 2, B2[1] + d * .55), B2, 16); shape = top + bot + [B]
        tc = ((B[0] + C[0]) / 2 + f * L * .12, B[1] + d * .98 + L * .1); tong = [(tc[0] + math.cos(t) * L * .34, tc[1] + math.sin(t) * d * .36) for t in [k * math.pi / 18 for k in range(36)]]
        paint(a, [("fill", shape, RED["g"]), ("clipfill", (tong, shape), TONGUE["g"]), ("line", shape, col, lw)])
    pa = cv2.GaussianBlur(prot.astype(np.float32), (0, 0), .8)[..., None]; a[..., :3] = (a[..., :3] * (1 - pa) + rgb0 * pa).round().clip(0, 255).astype(np.uint8); a[..., 3] = al0

def worried(name, frame=0):
    S = FACES[name]; src = np.array(Image.open(os.path.join(G, name + ".png")).convert("RGBA")); a = src.copy(); C, skin = comps(a, S["box"])
    C = [c for c in C if not any(abs(c["x"] - s[0]) < 4 and abs(c["y"] - s[1]) < 4 for s in S.get("skip", []))]
    eyes = sorted([c for c in C if c["h"] > c["w"] * 1.2 and c["a"] > 120], key=lambda c: c["cx"])
    ey = np.mean([e["cy"] for e in eyes]); ecx = np.mean([e["cx"] for e in eyes])
    brows = [c for c in C if c["w"] > c["h"] * 1.7 and c["cy"] < ey - 8]
    if "brow" in S:        # a light brow: everything in its box that is not skin
        bx, by, bw, bh = S["brow"]; reg = a[by:by + bh, bx:bx + bw, :3].astype(np.float32); sk = np.median(reg.reshape(-1, 3), 0)
        m = np.zeros(a.shape[:2], np.uint8); m[by:by + bh, bx:bx + bw] = (np.abs(reg - sk).sum(2) > 34); brows = [dict(m=m, cx=bx + bw / 2)]
    side = "A" in S
    for b in brows:
        inner_right = (S["face"] > 0) if side else (b["cx"] < ecx)      # the inner end is towards the nose
        turn_brow(a, src, b["m"], ANG if inner_right else -ANG, lift=2, flat="brow" not in S)
    if side: side_mouth(a, S, frame, skin)
    else:
        mo = max([c for c in C if c["cy"] > ey + 30 and c["w"] > c["h"] * 2], key=lambda c: c["w"]); front_mouth(a, mo, frame)
    a[..., 3] = src[..., 3]; return src, a, (eyes, brows)

BASIL_NOSE = {"basil_worried": ((606, 178), (680, 169)), "basil_explain": ((592, 161), (655, 144)), "basil_smile": ((571, 183), (644, 173))}   # his two nostrils (picture pixels, read off the paintings)
def basil_lip(top, xm, drop):
    """The teacher's Basil mouth rule: the lower lip is ONE round smooth U from the painted line's left corner to its right corner, and its LOWEST
    point sits straight under the point midway between his nostrils (x = xm), `drop` pixels under the lower corner. Both sides are level at the bottom,
    so they join without a bend."""
    (x0, y0), (x1, y1) = top[0], top[-1]; yb = max(y0, y1) + drop; out = []
    for x, y in top:
        u = min(1, max(0, (x - x0) / (xm - x0) if x <= xm else (x1 - x) / (x1 - xm))); yc = y0 if x <= xm else y1
        out.append((x, yc + (yb - yc) * (math.sin(math.pi / 2 * u) ** .8 if x <= xm else (1 - (1 - u) ** 2.4) ** (1 / 2.4))))   # the short side is a round quarter, as the right side of his approved open mouth
    return out
def basil_smile2(sheet=None):
    """bud8/basil_smile2*.png: Basil's smiling picture (the ending) with talking mouths made to the Basil mouth rule (House Rules 6): the lower lip
    one smooth U from corner to corner of his painted smile line, its lowest point under the midpoint of his nostrils. basil_smile*.png are not touched."""
    import make_mouths8 as mm; Bd = os.path.join(HERE, "bud8"); base = np.array(Image.open(os.path.join(Bd, "basil_smile.png")).convert("RGBA"))
    Image.fromarray(base, "RGBA").save(os.path.join(Bd, "basil_smile2.png"), optimize=True); S0 = mm.MOUTHS["bud8/basil_smile"]; xa, xb = S0["span"]
    top = [p for p in mm.trace(base[..., :3], S0["seed"], xa - 6, xb + 6) if xa <= p[0] <= xb]; n1, n2 = BASIL_NOSE["basil_smile"]; xm = (n1[0] + n2[0]) / 2
    S = dict(S0); S["bot"] = tuple(basil_lip(top, xm, d)[1:-1] for d in (34, 66)); outs = [base]; low = []
    for i, tag in enumerate(("m1", "m2")):
        im = base.copy(); mm.lens_mouth(im, "basil", S, i); im[..., 3] = base[..., 3]; Image.fromarray(im, "RGBA").save(os.path.join(Bd, "basil_smile2_%s.png" % tag), optimize=True); outs.append(im)
        g = [top[0]] + list(S["bot"][i]) + [top[-1]]; yb = np.interp([p[0] for p in top], [p[0] for p in g], [p[1] for p in g]); yb = np.convolve(np.pad(yb, 6, mode="edge"), np.ones(13) / 13, "valid"); k = int(np.argmax(yb)); low.append((top[k][0], float(yb[k] - top[k][1])))
    print("basil_smile2: nostrils", n1, n2, "midpoint x = %.0f; lowest point of the lower lip: half-open x = %.0f (opening %.0f px), open x = %.0f (opening %.0f px)" % (xm, low[0][0], low[0][1], low[1][0], low[1][1]))
    if sheet:
        ref = np.array(Image.open(os.path.join(Bd, "basil_explain_m2.png")).convert("RGBA")); old = np.array(Image.open(os.path.join(Bd, "basil_smile_m2.png")).convert("RGBA")); cells = []
        for lab, im, nose in (("basil_explain_m2: the approved reference", ref, BASIL_NOSE["basil_explain"]), ("basil_smile_m2: the old open frame", old, (n1, n2)), ("basil_smile2_m1: new, half open", outs[1], (n1, n2)), ("basil_smile2_m2: new, open", outs[2], (n1, n2))):
            b = Image.new("RGBA", (im.shape[1], im.shape[0]), (196, 214, 232, 255)); b.alpha_composite(Image.fromarray(im, "RGBA")); cx = (nose[0][0] + nose[1][0]) / 2; cy = (nose[0][1] + nose[1][1]) / 2
            x0, y0 = int(cx - 300), int(cy - 150); t = b.crop((x0, y0, x0 + 460, y0 + 400)).resize((690, 600), Image.LANCZOS).convert("RGB"); d = ImageDraw.Draw(t); gx = (cx - x0) * 1.5
            d.line((gx, 24, gx, 600), fill=(255, 40, 40), width=1)
            for p in nose: d.ellipse(((p[0] - x0) * 1.5 - 9, (p[1] - y0) * 1.5 - 9, (p[0] - x0) * 1.5 + 9, (p[1] - y0) * 1.5 + 9), outline=(255, 40, 40), width=1)
            d.rectangle((0, 0, 690, 24), fill=(20, 30, 50)); d.text((8, 6), lab + "   (red line: midway between the nostrils)", fill=(255, 255, 255)); cells.append(t)
        sh = Image.new("RGB", (4 * 690, 600)); [sh.paste(c, (i * 690, 0)) for i, c in enumerate(cells)]; sh.save(sheet, quality=92); print(sheet)
def basil_worry(sheet=None):
    """bud8/basil_worry*.png: Basil's worried painting with talking mouths made to the teacher's rule (see basil_lip). The corners are the ends of
    his painted worried mouth line, the brows stay worried, and the mouth is kept shallow (8 px and 24 px under the lower corner; the series'
    own frames of this pose hang 66 and 97 px and read as a grin). basil_worried*.png are not touched."""
    import make_mouths8 as mm; Bd = os.path.join(HERE, "bud8"); base = np.array(Image.open(os.path.join(Bd, "basil_worried.png")).convert("RGBA"))
    Image.fromarray(base, "RGBA").save(os.path.join(Bd, "basil_worry.png"), optimize=True); S0 = mm.MOUTHS["bud8/basil_worried"]; xa, xb = S0["span"]
    top = [p for p in mm.trace(base[..., :3], S0["seed"], xa - 6, xb + 6) if xa <= p[0] <= xb]; n1, n2 = BASIL_NOSE["basil_worried"]; xm = (n1[0] + n2[0]) / 2
    S = dict(S0); S["bot"] = tuple(basil_lip(top, xm, d)[1:-1] for d in (8, 24)); outs = [base]; low = []
    for i, tag in enumerate(("m1", "m2")):
        im = base.copy(); mm.lens_mouth(im, "basil", S, i); im[..., 3] = base[..., 3]; Image.fromarray(im, "RGBA").save(os.path.join(Bd, "basil_worry_%s.png" % tag), optimize=True); outs.append(im)
        g = [top[0]] + list(S["bot"][i]) + [top[-1]]; yb = np.interp([p[0] for p in top], [p[0] for p in g], [p[1] for p in g]); yb = np.convolve(np.pad(yb, 6, mode="edge"), np.ones(13) / 13, "valid")   # the lip as lens_mouth lays it
        k = int(np.argmax(yb)); low.append((top[k][0], float(yb[k]), float(yb[k] - top[k][1])))
    print("basil_worry: nostrils", n1, n2, "midpoint x = %.0f; lowest point of the lower lip: half-open x = %.0f (opening %.0f px), open x = %.0f (opening %.0f px)" % (xm, low[0][0], low[0][2], low[1][0], low[1][2]))
    if sheet:
        ref = np.array(Image.open(os.path.join(Bd, "basil_explain_m2.png")).convert("RGBA")); r1, r2 = BASIL_NOSE["basil_explain"]; cells = []
        for lab, im, nose in (("basil_explain_m2: the approved reference", ref, (r1, r2)), ("basil_worried: as painted", base, (n1, n2)), ("basil_worry_m1: new, half open", outs[1], (n1, n2)), ("basil_worry_m2: new, open", outs[2], (n1, n2))):
            b = Image.new("RGBA", (im.shape[1], im.shape[0]), (196, 214, 232, 255)); b.alpha_composite(Image.fromarray(im, "RGBA")); cx = (nose[0][0] + nose[1][0]) / 2; cy = (nose[0][1] + nose[1][1]) / 2
            x0, y0 = int(cx - 300), int(cy - 150); t = b.crop((x0, y0, x0 + 460, y0 + 400)).resize((690, 600), Image.LANCZOS).convert("RGB"); d = ImageDraw.Draw(t); gx = (cx - x0) * 1.5
            d.line((gx, 24, gx, 600), fill=(255, 40, 40), width=1)
            for p in nose: d.ellipse(((p[0] - x0) * 1.5 - 9, (p[1] - y0) * 1.5 - 9, (p[0] - x0) * 1.5 + 9, (p[1] - y0) * 1.5 + 9), outline=(255, 40, 40), width=1)
            d.rectangle((0, 0, 690, 24), fill=(20, 30, 50)); d.text((8, 6), lab + "   (red line: midway between the nostrils)", fill=(255, 255, 255)); cells.append(t)
        sh = Image.new("RGB", (4 * 690, 600)); [sh.paste(c, (i * 690, 0)) for i, c in enumerate(cells)]; sh.save(sheet, quality=92); print(sheet)
    row = []
    for lab, im in zip(("worried (as painted)", "talking 1 (new)", "talking 2 (new)"), outs):
        b = Image.new("RGBA", (im.shape[1], im.shape[0]), (196, 214, 232, 255)); b.alpha_composite(Image.fromarray(im, "RGBA"))
        t = b.crop((340, 40, 760, 460)).resize((300, 300), Image.LANCZOS).convert("RGB"); d = ImageDraw.Draw(t); d.rectangle((0, 0, 300, 20), fill=(20, 30, 50)); d.text((6, 4), "Basil: " + lab, fill=(255, 255, 255)); row.append(t)
    old = np.array(Image.open(os.path.join(Bd, "basil_worried_m2.png")).convert("RGBA")); b = Image.new("RGBA", (old.shape[1], old.shape[0]), (196, 214, 232, 255)); b.alpha_composite(Image.fromarray(old, "RGBA"))
    t = b.crop((340, 40, 760, 460)).resize((300, 300), Image.LANCZOS).convert("RGB"); d = ImageDraw.Draw(t); d.rectangle((0, 0, 300, 20), fill=(20, 30, 50)); d.text((6, 4), "Basil: old talking frame (a grin)", fill=(255, 255, 255))
    return [t] + row

if __name__ == "__main__":
    basil_smile2(os.path.join(os.path.dirname(sys.argv[1]), "basil_smile_v2.jpg") if len(sys.argv) > 1 else None)
    rows = [basil_worry(os.path.join(os.path.dirname(sys.argv[1]), "basil_worry_v2.jpg") if len(sys.argv) > 1 else None)]
    for name, S in FACES.items():
        outs = []
        for fr, tag in enumerate(("_w", "_w_m1", "_w_m2")):
            src, a, (eyes, brows) = worried(name, fr); Image.fromarray(a, "RGBA").save(os.path.join(G, name + tag + ".png"), optimize=True); outs.append(a)
        print(name, "eyes", len(eyes), "brows", len(brows))
        x0, y0, x1, y1 = S["box"]; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2 + 18; r = 95; row = []
        for lab, im in zip(("before", "worried", "talking 1", "talking 2"), [src] + outs):
            b = Image.new("RGBA", (im.shape[1], im.shape[0]), (196, 214, 232, 255)); b.alpha_composite(Image.fromarray(im, "RGBA"))
            t = b.crop((cx - r, cy - r, cx + r, cy + r)).resize((300, 300), Image.LANCZOS).convert("RGB"); d = ImageDraw.Draw(t)
            d.rectangle((0, 0, 300, 20), fill=(20, 30, 50)); d.text((6, 4), f"{name}: {lab}", fill=(255, 255, 255)); row.append(t)
        rows.append(row)
    if len(sys.argv) > 1:
        sh = Image.new("RGB", (1200 * 2 + 20, 300 * ((len(rows) + 1) // 2)), (255, 255, 255))
        for i, row in enumerate(rows):
            for k, t in enumerate(row): sh.paste(t, ((i % 2) * 1220 + k * 300, (i // 2) * 300))
        sh.save(sys.argv[1], quality=90); print(sys.argv[1], sh.size)
