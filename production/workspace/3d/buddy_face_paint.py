"""Paint Momo's blank face in two distinct colours, placed by measurement from the teacher's reference sheet:
orange over the eye areas, cream (beige) over the muzzle and mouth, with a clean edge between them. Nose and blush stay.
The boundary was measured on the reference front view in units of D = distance between the eye centres, from the point
midway between the eyes (u across, v downwards):
Usage: python3 -I buddy_face_paint.py IN.blend FACE.json OUT.blend"""
import bpy, sys, json, math, numpy as np
from mathutils import Vector
from scipy import ndimage as ndi
src, jsonp, out = sys.argv[-3:]
# |u| : v of the top edge of the cream, measured on the reference (mean of left and right sides)
BOUND = [(0.0, 0.115), (0.1, 0.127), (0.2, 0.155), (0.3, 0.241), (0.4, 0.302), (0.5, 0.299), (0.6, 0.428), (0.7, 0.624), (0.8, 0.649), (0.9, 0.645), (1.0, 0.581), (1.1, 0.52)]
U_MAX, V_TOP, V_BOT = 1.05, -0.42, 0.95        # the part of the face that is repainted
EDGE = 0.012                                    # half-width of the edge between the two colours, in D (about 2 mm): clean, not jagged
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jsonp))
body = bpy.data.objects["Body"]; bw = body.matrix_world; me = body.data; me.calc_loop_triangles()
img = next(n.image for n in me.materials[0].node_tree.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image); W, H = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4); rgb = px[..., :3]; orig = rgb.copy(); uvl = me.uv_layers.active.data
# ---- the face frame is measured on the model itself, not taken from the old eye pieces:
#   centre line = through the nose tip; forward = from the middle of the head to the nose tip;
#   D = head half-width at eye level / 1.496 (the same ratio measured on the reference); eye line = 0.334 D above the nose
Vw = np.array([list(bw @ v.co) for v in me.vertices]); gi = body.vertex_groups["head"].index
hw_ = np.array([next((g.weight for g in v.groups if g.group == gi), 0.0) for v in me.vertices]); head = hw_ > 0.5
C = Vw[head].mean(0); f0 = np.array(list(Vector(J["forward"]))); upv = np.array([0.0, 0.0, 1.0])
cand = np.where(head & (Vw[:, 2] < C[2] + 0.02) & (Vw[:, 2] > C[2] - 0.2))[0]
for _ in range(3):
    tip = cand[np.argmax((Vw[cand] - C) @ f0)]; N = Vw[tip]; f1 = N - C; f1[2] = 0; f1 /= np.linalg.norm(f1); f0 = f1
xa_ = np.cross(f1, upv); xa_ /= np.linalg.norm(xa_)
if xa_ @ np.array(list(Vector(J["eye"]["L"]["surface"]) - Vector(J["eye"]["R"]["surface"]))) < 0: xa_ = -xa_
D = 0.149
for _ in range(4):
    ze = N[2] + 0.334 * D; band = head & (np.abs(Vw[:, 2] - ze) < 0.012) & (((Vw - C) @ f1) > -0.02)
    xs_ = (Vw[band] - N) @ xa_; halfw = (xs_.max() - xs_.min()) / 2; D = halfw / 1.496
print("FACE frame: nose tip", [round(float(v), 3) for v in N], "forward", [round(float(v), 2) for v in f1], "head half-width at eye level %.1f mm" % (halfw * 1000), "D = %.1f mm" % (D * 1000), "centre offset of head at eye level %.1f mm" % (((xs_.max() + xs_.min()) / 2) * 1000))
fw = Vector(f1.tolist()); V = Vw - N; Vu = V @ xa_ / D; Vv = -(Vw[:, 2] - ze) / D; Vf = (Vw - C) @ f1 / D
# the model's own two colours, measured on clean skin of the face
def med(mask): return np.median(orig[mask], axis=0)
r, g, b = orig[..., 0], orig[..., 1], orig[..., 2]
facemask = np.zeros((H, W), bool)
tris = []
for t in me.loop_triangles:
    vi = t.vertices; u3 = Vu[list(vi)]; v3 = Vv[list(vi)]; f3 = Vf[list(vi)]
    if np.abs(u3).min() > U_MAX + 0.1 or v3.max() < V_TOP - 0.12 or v3.min() > V_BOT + 0.1 or f3.min() < 0.2: continue
    n = bw.to_3x3() @ t.normal
    if n.dot(fw) < (-0.4 if (np.abs(u3).max() < 0.95 and v3.min() > -0.35 and v3.max() < 0.7) else 0.05): continue      # rough spots round the old eyes face any way
    uv = np.array([list(uvl[li].uv) for li in t.loops]); uv -= np.floor(uv.mean(0)); tris.append((uv * [W, H], u3, v3))
print("FACE triangles to repaint", len(tris))
def bound(au): return np.interp(au, [p[0] for p in BOUND], [p[1] for p in BOUND])
blush = np.zeros((H, W), np.float32); umap = np.full((H, W), 9.0, np.float32); vmap = np.full((H, W), 9.0, np.float32); painted = np.zeros((H, W), bool); cls = np.zeros((H, W), np.float32); wgt = np.zeros((H, W), np.float32)
for uvp, u3, v3 in tris:
    x0 = max(0, int(np.floor(uvp[:, 0].min())) - 2); x1 = min(W, int(np.ceil(uvp[:, 0].max())) + 3); y0 = max(0, int(np.floor(uvp[:, 1].min())) - 2); y1 = min(H, int(np.ceil(uvp[:, 1].max())) + 3)
    if x1 <= x0 or y1 <= y0: continue
    gx, gy = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5); a, b_, c = uvp
    den = (b_[1] - c[1]) * (a[0] - c[0]) + (c[0] - b_[0]) * (a[1] - c[1])
    if abs(den) < 1e-9: l1 = l2 = l3 = np.full(gx.shape, 1 / 3); inside = np.ones(gx.shape, bool)
    else:
        l1 = ((b_[1] - c[1]) * (gx - c[0]) + (c[0] - b_[0]) * (gy - c[1])) / den; l2 = ((c[1] - a[1]) * (gx - c[0]) + (a[0] - c[0]) * (gy - c[1])) / den; l3 = 1 - l1 - l2
        m = 1.5 / max(1.0, math.sqrt(abs(den)))            # a margin of about 1.5 texels so borders between skin pieces are covered too
        inside = (l1 > -m) & (l2 > -m) & (l3 > -m)
    l1c, l2c, l3c = np.clip(l1, 0, 1), np.clip(l2, 0, 1), np.clip(l3, 0, 1); s_ = l1c + l2c + l3c + 1e-9
    uu = (l1c * u3[0] + l2c * u3[1] + l3c * u3[2]) / s_; vv = (l1c * v3[0] + l2c * v3[1] + l3c * v3[2]) / s_
    cream_amt = np.clip((vv - bound(np.abs(uu))) / (2 * EDGE) + 0.5, 0, 1)                 # 0 = orange, 1 = cream
    w = np.clip((U_MAX - np.abs(uu)) / 0.10, 0, 1) * np.clip((vv - V_TOP) / 0.10, 0, 1) * np.clip((V_BOT - vv) / 0.10, 0, 1)
    sub_c = cls[y0:y1, x0:x1]; sub_w = wgt[y0:y1, x0:x1]; sub_p = painted[y0:y1, x0:x1]; upd = inside & (w >= sub_w)
    sub_c[upd] = cream_amt[upd]; sub_w[upd] = w[upd]; sub_p[upd] = True
    umap[y0:y1, x0:x1][upd] = uu[upd]; vmap[y0:y1, x0:x1][upd] = vv[upd]
    # blush: a soft pink oval on each cheek, placed and sized as measured on the reference (centre |u| 0.82, v 0.447; half-size 0.23 x 0.176)
    bl = np.clip(1 - (((np.abs(uu) - 0.82) / 0.23) ** 2 + ((vv - 0.447) / 0.176) ** 2), 0, 1) ** 0.5 * 1.0
    blush[y0:y1, x0:x1][upd] = bl[upd]
zone = painted & (wgt > 0.5)
orange_c = med(zone & (r > 0.85) & (g > 0.30) & (g < 0.50) & (b < 0.25)); cream_c = med(zone & (r > 0.93) & (g > 0.80) & (b > 0.60) & (b < 0.85))
print("COLOURS orange", [round(float(v), 3) for v in orange_c], "cream", [round(float(v), 3) for v in cream_c])
new = orange_c[None, None, :] * (1 - cls[..., None]) + cream_c[None, None, :] * cls[..., None]
BLUSH_C = np.array([0.99, 0.555, 0.575], np.float32); new = new * (1 - blush[..., None]) + BLUSH_C * blush[..., None]
# nose: the tip is the most forward point of the muzzle (measured on the model); it is painted pink at the size measured
# on the reference (half-width 0.135 D, half-height 0.064 D), slightly larger so the whole bump is covered
nu, nv = float(Vu[tip]), float(Vv[tip])
print("NOSE tip on the model at u %.2f, v %.2f (reference nose centre: 0.00, 0.33)" % (nu, nv))
nose = np.clip((1 - (((umap - nu) / 0.15) ** 2 + ((vmap - nv) / 0.085) ** 2)) / 0.25, 0, 1) * painted
NOSE_C = np.array([0.96, 0.46, 0.55], np.float32); new = new * (1 - nose[..., None]) + NOSE_C * nose[..., None]
wfin = wgt * painted
rgb[:] = orig * (1 - wfin[..., None]) + new * wfin[..., None]
px[..., :3] = rgb; img.pixels.foreach_set(px.ravel()); img.pack()
print("PAINTED texels", int((wfin > 0.01).sum()), "of which cream", int(((wfin > 0.5) & (cls > 0.5)).sum()), "orange", int(((wfin > 0.5) & (cls <= 0.5)).sum()), "nose", int((nose > 0.5).sum()))
# where the eyes belong on this face (u = +-0.5, v = 0), for the flattening step and for sticking the expressions on later
J2 = {"forward": [float(v) for v in f1], "D": float(D), "nose_tip": [float(v) for v in N], "eye": {}, "mouth": J.get("mouth")}
for s_, sg in (("L", 1), ("R", -1)):
    ok = np.where((Vf > 0.3) & head)[0]; k = ok[np.argmin((Vu[ok] - 0.5 * sg) ** 2 + Vv[ok] ** 2)]
    nb = np.where((np.abs(Vu - Vu[k]) < 0.2) & (np.abs(Vv - Vv[k]) < 0.2) & (Vf > 0.3))[0]
    nrm = sum(((bw.to_3x3() @ me.vertices[int(i)].normal) for i in nb), Vector()).normalized()
    J2["eye"][s_] = {"surface": [float(v) for v in Vw[k]], "normal": list(nrm)}
    print("EYE place", s_, [round(float(v), 3) for v in Vw[k]])
json.dump(J2, open(out.replace(".blend", "_face.json"), "w"), indent=1)
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
