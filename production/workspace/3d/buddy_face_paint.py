"""Paint Momo's blank face from measurements of the teacher's reference sheet (buddies/blank/Momo_reference_sheet.webp).

Everything is placed in face units: D = distance between the eye centres, u = across from the centre line,
v = down from the eye line. The frame is measured on the model itself: centre line through the nose tip, forward from the
middle of the head to the nose tip, D = head half-width at eye level / 1.496 (the ratio on the reference), eye line
0.334 D above the nose tip.

Painted, in this order:
  1. plain orange over the whole front of the face (eye areas included)
  2. cream (beige) muzzle: the bowl shape measured on the reference (top edge by |u|, half-width by v), clean edge
  3. three forehead stripes, tapered to points, measured on the reference and scaled to this model's forehead height
  4. the model's own cheek stripes, put back whole from the original skin
  5. one soft pink blush oval on each cheek, over the cream
  6. the original pink nose, where it was
  7. whiskers pure white; ear insides one flat pink
Usage: ORIG_SKIN=orig.npy python3 -I buddy_face_paint.py IN.blend FACE.json OUT.blend"""
import bpy, sys, os, json, math, numpy as np
from mathutils import Vector
from scipy import ndimage as ndi
src, jsonp, out = sys.argv[-3:]
# ---- measurements from the reference sheet (front view), mean of left and right
# The cream edge and the blush are measured from the teacher's own drawing over the reference (6 Dec 2026,
# buddies/blank/Momo_face_guide_from_teacher.webp): the blue line is where the cream stops, the two blue ovals are the blush.
# Top edge by |u|: a tuft of five fur spikes between the eyes (tips at u = 0, +-0.085, +-0.165), then a level line just under
# the eyes out to the cheeks, turning down at |u| = 1.0.
CREAM_TOP = [(0.0, -0.128), (0.045, -0.030), (0.085, -0.062), (0.125, 0.020), (0.165, -0.012), (0.2, 0.045), (0.225, 0.127), (0.25, 0.185), (0.275, 0.218), (0.3, 0.239),
             (0.35, 0.263), (0.4, 0.280), (0.5, 0.293), (0.6, 0.290), (0.7, 0.280), (0.8, 0.275), (0.9, 0.290), (1.0, 0.350), (1.05, 0.420), (1.085, 0.50)]
# Side edge: half-width of the cream by v, curving in towards the chin
CREAM_HALFWIDTH = [(0.0, 1.083), (0.5, 1.083), (0.55, 1.082), (0.6, 1.072), (0.65, 1.058), (0.7, 1.040), (0.75, 1.015), (0.8, 0.985), (0.85, 0.955), (0.9, 0.919), (0.95, 0.882), (1.0, 0.842), (1.05, 0.800), (1.2, 0.68), (1.4, 0.52)]
REF_CROWN = -1.19                               # top of the head on the centre line
MID_STRIPE_HALF = [(-1.25, 0.13), (-1.10, 0.129), (-0.50, 0.033), (-0.45, 0.0)]            # half-width by v: a long taper to a point
SIDE_STRIPE_CENTRE = [(-1.25, 0.345), (-1.10, 0.343), (-0.70, 0.287)]
SIDE_STRIPE_HALF = [(-1.25, 0.104), (-1.10, 0.103), (-0.70, 0.020), (-0.67, 0.0)]
BLUSH = (0.79, 0.444, 0.203, 0.156)              # centre |u|, centre v, half-width, half-height
BLUSH_C = np.array([0.99, 0.555, 0.575], np.float32); EAR_PINK = np.array([0.988, 0.541, 0.608], np.float32)
EDGE = 0.005                                    # half-width of every colour edge, in D (under 1 mm, about one texel): sharp
U_MAX, V_BOT = 1.5, 1.25

bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jsonp))
body = bpy.data.objects["Body"]; bw = body.matrix_world; me = body.data; me.calc_loop_triangles()
img = next(n.image for n in me.materials[0].node_tree.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image); W, H = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4); rgb = px[..., :3]; orig = rgb.copy(); uvl = me.uv_layers.active.data
OS = np.load(os.environ["ORIG_SKIN"]) if os.environ.get("ORIG_SKIN") else orig          # the original skin, before any blanking

# ---- the face frame, measured on the model
Vw = np.array([list(bw @ v.co) for v in me.vertices]); Nw = np.array([list((bw.to_3x3() @ v.normal).normalized()) for v in me.vertices])
def group(name):
    g = body.vertex_groups.get(name)
    if not g: return np.zeros(len(me.vertices), bool)
    return np.array([next((x.weight for x in v.groups if x.group == g.index), 0.0) for v in me.vertices]) > 0.5
head = group("head"); ears = group("ear.L") | group("ear.R")
C = Vw[head].mean(0); f0 = np.array(list(Vector(J["forward"]))); upv = np.array([0.0, 0.0, 1.0])
cand = np.where(head & (Vw[:, 2] < C[2] + 0.02) & (Vw[:, 2] > C[2] - 0.2))[0]
for _ in range(3):
    tip = cand[np.argmax((Vw[cand] - C) @ f0)]; N = Vw[tip]; f1 = N - C; f1[2] = 0; f1 /= np.linalg.norm(f1); f0 = f1
xa = np.cross(f1, upv); xa /= np.linalg.norm(xa)
if xa @ np.array(list(Vector(J["eye"]["L"]["surface"]) - Vector(J["eye"]["R"]["surface"]))) < 0: xa = -xa
D = 0.149
for _ in range(4):
    ze = N[2] + 0.334 * D; band = head & (np.abs(Vw[:, 2] - ze) < 0.012) & (((Vw - C) @ f1) > -0.02)
    xs_ = (Vw[band] - N) @ xa; halfw = (xs_.max() - xs_.min()) / 2; D = halfw / 1.496
Vu = (Vw - N) @ xa / D; Vv = -(Vw[:, 2] - ze) / D; Vf = (Vw - C) @ f1 / D; Vn = Nw @ f1
crown = float(Vv[head & ~ears & (np.abs(Vu) < 0.12) & (Vf > 0)].min()); VS = crown / REF_CROWN       # this model's forehead height against the reference
print("FRAME nose tip", [round(float(v), 3) for v in N], "D = %.1f mm" % (D * 1000), "head half-width %.1f mm" % (halfw * 1000), "crown at v = %.2f (reference %.2f), stripe height scale %.2f" % (crown, REF_CROWN, VS))

# ---- rasterise the face triangles into the skin picture, with u, v and facing for every texel
painted = np.zeros((H, W), bool); umap = np.full((H, W), 9.0, np.float32); vmap = np.full((H, W), 9.0, np.float32); nmap = np.zeros((H, W), np.float32); earm = np.zeros((H, W), bool)
ntri = 0
for t in me.loop_triangles:
    vi = list(t.vertices); u3 = Vu[vi]; v3 = Vv[vi]; f3 = Vf[vi]; n3 = Vn[vi]; is_ear = bool(ears[vi].all())
    if not is_ear:
        if np.abs(u3).min() > U_MAX + 0.1 or v3.max() < crown - 0.15 or v3.min() > V_BOT + 0.1 or f3.min() < 0.15: continue
    uvp = np.array([list(uvl[li].uv) for li in t.loops]); uvp -= np.floor(uvp.mean(0)); uvp *= [W, H]
    x0 = max(0, int(np.floor(uvp[:, 0].min())) - 2); x1 = min(W, int(np.ceil(uvp[:, 0].max())) + 3); y0 = max(0, int(np.floor(uvp[:, 1].min())) - 2); y1 = min(H, int(np.ceil(uvp[:, 1].max())) + 3)
    if x1 <= x0 or y1 <= y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5); a, b_, c = uvp
    den = (b_[1] - c[1]) * (a[0] - c[0]) + (c[0] - b_[0]) * (a[1] - c[1])
    if abs(den) < 1e-9: l1 = l2 = l3 = np.full(gx.shape, 1 / 3); inside = np.ones(gx.shape, bool)
    else:
        l1 = ((b_[1] - c[1]) * (gx - c[0]) + (c[0] - b_[0]) * (gy - c[1])) / den; l2 = ((c[1] - a[1]) * (gx - c[0]) + (a[0] - c[0]) * (gy - c[1])) / den; l3 = 1 - l1 - l2
        m = 1.5 / max(1.0, math.sqrt(abs(den))); inside = (l1 > -m) & (l2 > -m) & (l3 > -m)      # about 1.5 texels of margin, so borders between skin pieces are covered
    l1c, l2c, l3c = np.clip(l1, 0, 1), np.clip(l2, 0, 1), np.clip(l3, 0, 1); s_ = l1c + l2c + l3c + 1e-9
    if is_ear: earm[y0:y1, x0:x1][inside] = True; continue
    sp = painted[y0:y1, x0:x1]; upd = inside & ~sp; ntri += 1
    umap[y0:y1, x0:x1][upd] = ((l1c * u3[0] + l2c * u3[1] + l3c * u3[2]) / s_)[upd]; vmap[y0:y1, x0:x1][upd] = ((l1c * v3[0] + l2c * v3[1] + l3c * v3[2]) / s_)[upd]
    nmap[y0:y1, x0:x1][upd] = ((l1c * n3[0] + l2c * n3[1] + l3c * n3[2]) / s_)[upd]; sp[upd] = True
au = np.abs(umap); print("FACE triangles", ntri, "texels", int(painted.sum()))
def tab(T, x): return np.interp(x, [p[0] for p in T], [p[1] for p in T])
def step(d): return np.clip(d / (2 * EDGE) + 0.5, 0, 1)                 # 0 to 1 across a clean edge at d = 0

# ---- colours of this model, measured on its own clean skin
r, g, b = OS[..., 0], OS[..., 1], OS[..., 2]; fz = painted & (au < 1.2) & (vmap > -0.9) & (vmap < 0.9)
orange_c = np.median(OS[fz & (r > 0.85) & (g > 0.33) & (g < 0.50) & (b < 0.25)], axis=0); cream_c = np.median(OS[fz & (r > 0.93) & (g > 0.80) & (b > 0.60) & (b < 0.85)], axis=0)
stripe_src = (r > 0.45) & (r < 0.93) & (g > 0.10) & (g < 0.33) & (b < 0.22) & ((r - g) > 0.3)
stripe_c = np.median(OS[stripe_src & painted], axis=0)
print("COLOURS orange", [round(float(v), 3) for v in orange_c], "cream", [round(float(v), 3) for v in cream_c], "stripe", [round(float(v), 3) for v in stripe_c])

# 1 + 2. orange everywhere, cream bowl
cream = step(vmap - tab(CREAM_TOP, au)) * step(tab(CREAM_HALFWIDTH, vmap) - au) * (au < 1.09)
new = orange_c[None, None, :] * (1 - cream[..., None]) + cream_c[None, None, :] * cream[..., None]
# 3. forehead stripes: three tapered stripes, reference shape scaled to this forehead
vr = vmap / VS
mid = step(tab(MID_STRIPE_HALF, vr) - au) * (tab(MID_STRIPE_HALF, vr) > 0.004)
side = step(tab(SIDE_STRIPE_HALF, vr) - np.abs(au - tab(SIDE_STRIPE_CENTRE, vr))) * (tab(SIDE_STRIPE_HALF, vr) > 0.004)
fst = np.clip(np.maximum(mid, side), 0, 1) * (vr > -1.4) * (vr < -0.44)
new = new * (1 - fst[..., None]) + stripe_c[None, None, :] * fst[..., None]
# 4. cheek stripes of the original skin, put back whole (outside the forehead, the eyebrow places and the old eye areas)
eye_d = np.minimum(np.hypot(umap - 0.5, vmap), np.hypot(umap + 0.5, vmap))
cst = stripe_src & painted & (au > 0.9) & (vmap > -0.25) & (eye_d > 0.36) & (cream < 0.5); cst = ndi.binary_opening(cst, iterations=1)
cw = np.clip(ndi.gaussian_filter(cst.astype(np.float32), 0.8) * 1.3, 0, 1); new = new * (1 - cw[..., None]) + OS * cw[..., None]
# 5. blush: one soft pink oval on each cheek, over the cream
bl = np.clip((1 - (((au - BLUSH[0]) / BLUSH[2]) ** 2 + ((vmap - BLUSH[1]) / BLUSH[3]) ** 2)) / 0.12, 0, 1) * 1.0 * cream      # a solid pink oval, as drawn by the teacher
new = new * (1 - bl[..., None]) + BLUSH_C * bl[..., None]
# 6. nose: one clean pink rounded triangle, point down, at the size and place measured on the reference
#    (centre on the centre line 0.33 below the eye line; 0.27 D wide, 0.16 D tall)
NOSE_C = np.array([0.96, 0.46, 0.55], np.float32); TRI = np.array([[-0.105, 0.275], [0.105, 0.275], [0.0, 0.375]]); RND = 0.030
def sd_tri(px_, py_):
    dmin = np.full(px_.shape, 1e9, np.float32); inside = np.ones(px_.shape, bool)
    for i in range(3):
        ax_, ay_ = TRI[i]; bx_, by_ = TRI[(i + 1) % 3]; ex, ey = bx_ - ax_, by_ - ay_; wx, wy = px_ - ax_, py_ - ay_
        t_ = np.clip((wx * ex + wy * ey) / (ex * ex + ey * ey), 0, 1); dmin = np.minimum(dmin, np.hypot(wx - ex * t_, wy - ey * t_)); inside &= (ex * wy - ey * wx) >= 0
    return np.where(inside, -dmin, dmin)
nose = step(RND - sd_tri(umap, vmap)) * painted
new = new * (1 - nose[..., None]) + NOSE_C * nose[..., None]
print("NOSE rounded triangle: texels", int((nose > 0.5).sum()), "; nose tip of the model at u %.2f, v %.2f" % (float(Vu[tip]), float(Vv[tip])))
# 7a. whiskers: every white texel of the original skin stays pure white (not the old eye highlights)
wh = (OS.min(2) > 0.86) & painted & (eye_d > 0.45) & (au > 0.55) & (vmap > 0.15) & (vmap < 0.95); ww = np.clip(ndi.gaussian_filter(wh.astype(np.float32), 0.6) * 1.5, 0, 1); new = new * (1 - ww[..., None]) + 1.0 * ww[..., None]

# ---- how much of the new paint each texel takes: all of it on the front of the face, fading only where the head turns away
facing = np.clip((nmap - 0.02) / 0.22, 0, 1); wgt = facing * np.clip((U_MAX - au) / 0.15, 0, 1) * np.clip((V_BOT - vmap) / 0.10, 0, 1) * painted
wgt = np.maximum(wgt, np.maximum(fst, np.maximum(np.maximum(cream * (vmap < 1.0), ww), nose)) * painted * (nmap > -0.2))      # shapes with clean edges are never half-faded
wgt = np.where(painted & (eye_d < 0.55), 1.0, wgt)                  # the old eye areas take the new paint fully, whatever way their rough faces point
rgb[:] = orig * (1 - wgt[..., None]) + new * wgt[..., None]
# 7b. ears: one flat pink inside
ep = earm & (r > 0.7) & ((r - g) > 0.12) & (b > 0.3) & (b > g * 0.8); ew = np.clip(ndi.gaussian_filter(ep.astype(np.float32), 0.8) * 1.4, 0, 1)
rgb[:] = rgb * (1 - ew[..., None]) + EAR_PINK * ew[..., None]
px[..., :3] = rgb; img.pixels.foreach_set(px.ravel()); img.pack()
print("PAINTED: cream %d, forehead stripes %d, cheek stripes %d, blush %d, whisker white %d, ear pink %d texels" % (int((cream > 0.5).sum()), int((fst > 0.5).sum()), int(cst.sum()), int((bl > 0.3).sum()), int(wh.sum()), int(ep.sum())))

# where the eyes belong on this face (u = +-0.5, v = 0), for the flattening step and for sticking the expressions on later
J2 = {"forward": [float(v) for v in f1], "D": float(D), "nose_tip": [float(v) for v in N], "eye_line_z": float(ze), "x_axis": [float(v) for v in xa], "eye": {}, "mouth": J.get("mouth")}
for s_, sg in (("L", 1), ("R", -1)):
    ok = np.where((Vf > 0.3) & head)[0]; k = ok[np.argmin((Vu[ok] - 0.5 * sg) ** 2 + Vv[ok] ** 2)]
    nb = np.where((np.abs(Vu - Vu[k]) < 0.2) & (np.abs(Vv - Vv[k]) < 0.2) & (Vf > 0.3))[0]
    nrm = Vector(Nw[nb].sum(0).tolist()).normalized(); J2["eye"][s_] = {"surface": [float(v) for v in Vw[k]], "normal": list(nrm)}
json.dump(J2, open(out.replace(".blend", "_face.json"), "w"), indent=1)
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
