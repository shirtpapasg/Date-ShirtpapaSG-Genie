"""Make a blank-face buddy model: fur painted over the eyes, eyebrows and mouth line on the skin; the flat eye, brow and
mouth pieces removed. The nose and ears stay. The moving face (eyes, eyelids, brows, mouth) is a separate layer added later.
Usage: python3 -I buddy_blank.py Pip OUTDIR [samples]   -> OUTDIR/Pip_blank.blend, Pip_blank_views.png, Pip_blank_face.json"""
import bpy, sys, os, math, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from PIL import Image as _I, ImageDraw as _D
from scipy import ndimage as ndi
HERE = os.path.dirname(os.path.abspath(__file__))
args = [a for a in sys.argv if not a.endswith(".py") and a != "-I"]; SAMPLES = int(args[-1]) if args[-1].isdigit() else 32
NAME, OUT = (args[-3], args[-2]) if args[-1].isdigit() else (args[-2], args[-1]); os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, f"buddies/final/{NAME}.blend"))
sc = bpy.context.scene; body = bpy.data.objects.get("Body") or bpy.data.objects["Mesh_0"]; eyes_old = bpy.data.objects["Eyes"]; bpy.context.view_layer.update()
mw = eyes_old.matrix_world; me = eyes_old.data
pcs = [mw @ p.center for p in me.polygons]; xs = sorted(c.x for c in pcs)
gaps = [(xs[i + 1] - xs[i], (xs[i + 1] + xs[i]) / 2) for i in range(len(xs) - 1)]; XMID = max(gaps)[1]
cen = {}; nor = {}
for side, sgn in (("L", 1), ("R", -1)):
    ps = [c for c in pcs if (c.x - XMID) * sgn > 0]; ns = [(mw.to_3x3() @ p.normal).normalized() for p in me.polygons if ((mw @ p.center).x - XMID) * sgn > 0]
    cen[side] = sum(ps, Vector()) / len(ps); nor[side] = (sum(ns, Vector()) / len(ns)).normalized()
dg = bpy.context.evaluated_depsgraph_get(); bev = body.evaluated_get(dg); bm = bev.to_mesh(); bw = body.matrix_world
verts = [bw @ v.co for v in bm.vertices]; bvh = BVHTree.FromPolygons(verts, [tuple(p.vertices) for p in bm.polygons])
surf = {}
for s in ("L", "R"):
    hit = bvh.ray_cast(cen[s] + nor[s] * 0.3, -nor[s]); surf[s] = hit[0] if hit[0] is not None else cen[s]
mo = bpy.data.objects.get("Mouth"); mc = sum((mo.matrix_world @ Vector(c) for c in mo.bound_box), Vector()) / 8 if mo else None
img = next(n.image for n in body.data.materials[0].node_tree.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image); W, H = img.size; print("SKIN picture", img.name)
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4); uvl = bm.uv_layers.active.data
fwd = (nor["L"] + nor["R"]); fwd.z = 0; fwd.normalize()
def region(centre, rad):
    mk = _I.new("L", (W, H), 0); dr = _D.Draw(mk); n = 0
    for poly in bm.polygons:
        pc = bw @ poly.center
        if (pc - centre).length < rad and (bw.to_3x3() @ poly.normal).dot(fwd) > -0.6:
            uvp = [uvl[li].uv for li in poly.loop_indices]; ox = math.floor(sum(u.x for u in uvp) / len(uvp)); oy = math.floor(sum(u.y for u in uvp) / len(uvp))   # skin coordinates may sit outside 0..1
            dr.polygon([((u.x - ox) * W, (u.y - oy) * H) for u in uvp], fill=255, outline=255); n += 1
    return np.asarray(mk) > 0, n
rgb = px[..., :3]
def blank(mask, label, keep_pink=False, thr=0.075):
    """Inside the mask, any pixel that is not plain fur (the painted eye, brow or mouth line) takes the nearest fur colour."""
    if not mask.any(): return
    ys, xs_ = np.where(mask); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs_.min(), xs_.max() + 1
    reg = rgb[y0:y1, x0:x1].copy(); m = mask[y0:y1, x0:x1]
    med = np.median(reg[m], axis=0)                                           # the fur colour of this part of the face
    lum = reg.mean(2); lmed = float(med.mean())
    diff = np.abs(reg - med).max(2)
    sat = reg.max(2) - reg.min(2); r_, g_, b_ = reg[..., 0], reg[..., 1], reg[..., 2]
    if NAME == "Momo":      # striped orange fur: a drawn part is black, white or greenish; orange stripes, cream muzzle and pink blush are fur
        feat = m & ((lum < 0.30) | (sat < 0.15) | (g_ > 0.95 * r_))
    elif NAME == "Basil":   # teal skin: a drawn part is dark, white or cream; the pink blush stays
        feat = m & ((lum < 0.30) | (sat < 0.20) | ((r_ > g_) & ((r_ - g_) < 0.10)))
    else:
        feat = m & ((diff > thr) | (lum < lmed - 0.06))
    if keep_pink: feat &= ~((reg[..., 0] - reg[..., 2]) > 0.05)                # the pink nose stays
    feat = ndi.binary_opening(feat, iterations=1); feat = ndi.binary_dilation(feat, iterations=4) & m
    if keep_pink: feat &= ~ndi.binary_dilation((reg[..., 0] - reg[..., 2]) > 0.05, iterations=2)
    idx = ndi.distance_transform_edt(feat | ~m, return_distances=False, return_indices=True)
    fill = reg[idx[0], idx[1]]; out = reg.copy(); out[feat] = fill[feat]
    for k in range(3):
        bl = ndi.gaussian_filter(out[..., k], 3.0); out[..., k][feat] = bl[feat]
    rgb[y0:y1, x0:x1] = out; print("BLANK", label, "fur", [round(float(v), 2) for v in med], "pixels painted", int(feat.sum()), "of", int(m.sum()))
ER = {"Pip": 0.16, "Momo": 0.15, "Basil": 0.13}.get(NAME, 0.15)
for s in ("L", "R"):
    mk, n = region(surf[s] + Vector((0, 0, 0.03)), ER); blank(mk, "eye+brow " + s)
if mc is not None:
    mk, n = region(mc + (Vector((0, 0, -0.03)) if NAME == "Momo" else Vector()), 0.10 if NAME == "Pip" else 0.055); blank(mk, "mouth", keep_pink=True)
def fill_disc(centre, r_in, r_out, label, keep_pink=False):
    """Repaint the whole disc from the fur just outside it, so no trace of the old drawing can remain."""
    inner, _ = region(centre, r_in); outer, _ = region(centre, r_out); ring = outer & ~inner
    if keep_pink:
        pink = ndi.binary_dilation((rgb[..., 0] - rgb[..., 2]) > 0.05, iterations=3); inner = inner & ~pink; ring = ring & ~pink
    if not inner.any() or not ring.any(): print("FILL", label, "skipped"); return
    ys, xs_ = np.where(inner | ring); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs_.min(), xs_.max() + 1
    reg = rgb[y0:y1, x0:x1].copy(); mi = inner[y0:y1, x0:x1]; mr = ring[y0:y1, x0:x1]
    idx = ndi.distance_transform_edt(~mr, return_distances=False, return_indices=True)
    out = reg.copy(); out[mi] = reg[idx[0], idx[1]][mi]
    wsum = ndi.gaussian_filter((mi | mr).astype(np.float32), 6.0) + 1e-6          # blur that ignores texels outside the skin triangles
    for k in range(3):
        bl = ndi.gaussian_filter(out[..., k] * (mi | mr), 6.0) / wsum; out[..., k][mi] = bl[mi]
    rgb[y0:y1, x0:x1] = out; print("FILL", label, "texels", int(mi.sum()), "from ring", int(mr.sum()))
for s in ("L", "R"):
    if NAME == "Pip": mk, n = region(surf[s], 0.10); blank(mk, "eye second pass " + s, thr=0.04)      # a finer pass close to the eye for faint leftovers
# fill_disc (repainting whole discs) and smooth (reshaping the surface) are kept below but not used:
# on Pip they left patchy fur and dents. The teacher smooths the surface by hand instead.
px[..., :3] = rgb; img.pixels.foreach_set(px.ravel()); img.pack(); bev.to_mesh_clear()
# ---- the model also has the old eyes pressed into its shape: smooth the surface there
import bmesh
bmx = bmesh.new(); bmx.from_mesh(body.data); bmx.verts.ensure_lookup_table(); inv = bw.inverted()
def smooth(centre, rad, iters, label):
    cl = inv @ centre; vs = [v for v in bmx.verts if (v.co - cl).length < rad]
    wt = {v.index: max(0.0, 1 - ((v.co - cl).length / rad) ** 2) for v in vs}
    before = [v.co.copy() for v in vs]
    for _ in range(iters):
        new = {}
        for v in vs:
            nb = [e.other_vert(v).co for e in v.link_edges]
            if nb: new[v.index] = v.co.lerp(sum(nb, Vector()) / len(nb), 0.5 * wt[v.index])
        for v in vs:
            if v.index in new: v.co = new[v.index]
    mv = max(((v.co - b0).length for v, b0 in zip(vs, before)), default=0); print("SMOOTH", label, "vertices", len(vs), "largest move (mm at 1 unit = 1 m)", round(mv * 1000, 1))
if os.environ.get("SMOOTH") == "1":
    for s in ("L", "R"): smooth(surf[s], 0.11, 40, "eye " + s)
bmx.to_mesh(body.data); bmx.free(); body.data.update()
json.dump({"eye": {s: {"surface": list(surf[s]), "normal": list(nor[s])} for s in ("L", "R")}, "mouth": list(mc) if mc is not None else None, "forward": list(fwd)}, open(os.path.join(OUT, NAME + "_blank_face.json"), "w"), indent=1)
for n in ("Eyes", "Brows", "Mouth"):
    o = bpy.data.objects.get(n)
    if o: bpy.data.objects.remove(o, do_unlink=True)
# ---- pictures: front, three-quarter, side of the head
mid = (surf["L"] + surf["R"]) / 2; cam = bpy.data.objects["CAM"]; cam.data.lens = 70; sc.camera = cam
sun = bpy.data.objects["SUN"]; sun.data.energy = 1.9; sun.rotation_euler = (math.radians(55), 0, math.radians(35)); sun.data.angle = math.radians(12)
w = sc.world or bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.45
sc.render.engine = 'CYCLES'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True; sc.render.resolution_x = 760; sc.render.resolution_y = 760; sc.view_settings.view_transform = 'Standard'
from mathutils import Matrix
tiles = []
for label, ang in (("front", 0), ("three-quarter", 40), ("side", 90)):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ fwd; cam.location = mid + d * 1.25 + Vector((0, 0, 0.0)); tgt = mid + Vector((0, 0, 0.0)) - fwd * 0.12
    cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(OUT, f"{NAME}_blank_{label}.png"); bpy.ops.render.render(write_still=True); tiles.append(sc.render.filepath)
cam.location = mid + fwd * 0.75 + Vector((0, 0, 0.02)); cam.rotation_euler = (mid - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = os.path.join(OUT, f"{NAME}_blank_closeup.png"); bpy.ops.render.render(write_still=True)
_I.open(sc.render.filepath).convert("RGB").save(os.path.join(OUT, NAME + "_blank_closeup.jpg"), quality=90); os.remove(sc.render.filepath)
sheet = _I.new("RGB", (760 * 3, 760)); [sheet.paste(_I.open(t).convert("RGB"), (760 * i, 0)) for i, t in enumerate(tiles)]; sheet.save(os.path.join(OUT, NAME + "_blank_views.jpg"), quality=90)
[os.remove(t) for t in tiles]; bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, NAME + "_blank.blend")); print("DONE")
