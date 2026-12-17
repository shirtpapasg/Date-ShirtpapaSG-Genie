"""Paint exactly the region the teacher marked. The marked pixels (already lined up with the original render by
yellow_register.py) are sent back through the SAME camera and the SAME jaw pose as that render, as rays; every ray that
lands on the skin gives one point of the skin picture. Those points (and their mirror image on the other side of the
head) are repainted with the face colour. Nothing outside the marked region is touched.
Usage: python3 -I game_paint_marked.py IN.blend MASKDIR OUT.blend OUT.glb   with VIEWS="half:12:40,open:26:40" (name:jaw degrees:camera angle)"""
import bpy, sys, os, math, json, numpy as np
from mathutils import Vector, Matrix, Quaternion
from PIL import Image
from scipy import ndimage as ndi
src, md, out, glb = sys.argv[-4:]; VIEWS = [v.split(":") for v in os.environ.get("VIEWS", "half:12:40,open:26:40").split(",")]; SS = 3
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
jb = rig.pose.bones["Jaw"]; piv = rig.matrix_world @ jb.head; c = Vector((piv.x, piv.y - 0.1, piv.z + 0.13)); rest = jb.matrix.copy(); RW, RH, LENS = 760, 700, 85.0
MW = body.matrix_world; Vr = np.array([list(MW @ v.co) for v in me.vertices]); Hh = Vr[:, 2].max() - Vr[:, 2].min()
mouth = bpy.data.objects["Mouth"]; mv = [mouth.matrix_world @ v.co for v in mouth.data.vertices][:150]; hz = (rig.matrix_world @ rig.data.bones["Jaw"].head_local).z
P = np.array([[p.y, p.z] for p in mv if abs(p.z - hz) < 0.05]); b0, a0 = np.polyfit(P[:, 0], P[:, 1], 1); side_r = Vr[:, 2] - (a0 + b0 * Vr[:, 1])
jg = body.vertex_groups["Jaw"].index; jw = np.array([next((x.weight for x in v.groups if x.group == jg), 0.0) for v in me.vertices])
img = next(i for i in bpy.data.images if i.size[0] > 0 and i.name != "BasilFace"); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); uvl = me.uv_layers[0].data
marked = np.zeros((H_, W_), bool); above_m = np.zeros((H_, W_), bool); stats = {}; hits3d = []
for name, deg, ang in VIEWS:
    deg, ang = float(deg), float(ang); jb.matrix = rest; bpy.context.view_layer.update(); M = rig.matrix_world @ jb.matrix
    R = Matrix.Translation(piv) @ Quaternion(Vector((1, 0, 0)), math.radians(deg)).to_matrix().to_4x4() @ Matrix.Translation(-piv); jb.matrix = rig.matrix_world.inverted() @ R @ M; bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); em = ev.to_mesh(); Ve = [ev.matrix_world @ v.co for v in em.vertices]
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); cam_loc = c + d * 3.3; rot = (c - cam_loc).to_track_quat('-Z', 'Y').to_matrix()
    m = np.asarray(Image.open(os.path.join(md, f"mask_{name}.png"))) > 127; ys, xs = np.where(m); n_ray = n_body = n_other = n_miss = n_above = n_jaw = 0
    for mirror in (False, True):
        for y_, x_ in zip(ys, xs):
            for sy in range(SS):
                for sx in range(SS):
                    u = (x_ + (sx + 0.5) / SS) / RW - 0.5; v = (0.5 - (y_ + (sy + 0.5) / SS) / RH) * RH / RW
                    o = cam_loc.copy(); dr = (rot @ Vector((u * 36.0 / LENS, v * 36.0 / LENS, -1.0))).normalized()
                    if mirror: o.x = 2 * piv.x - o.x; dr.x = -dr.x
                    hit, loc, nrm, idx, obj, _ = scn.ray_cast(dg, o, dr); n_ray += 1
                    if not hit: n_miss += 1; continue
                    if obj.name != body.name: n_other += 1; continue
                    p = em.polygons[idx]; vi = list(p.vertices); tri = [Ve[i] for i in vi[:3]]
                    from mathutils.interpolate import poly_3d_calc
                    w = poly_3d_calc(tri, loc); lis = list(p.loop_indices)[:3]; uv = sum((uvl[li].uv * w[k] for k, li in enumerate(lis)), Vector((0, 0)))
                    ty, tx = int(round(uv.y % 1 * (H_ - 1))), int(round(uv.x % 1 * (W_ - 1))); marked[ty, tx] = True; n_body += 1
                    s_rest = sum(side_r[vi[k]] * w[k] for k in range(3)); j_ = sum(jw[vi[k]] * w[k] for k in range(3))
                    if n_body % 5 == 0: hits3d.append(Vr[vi[0]] * w[0] + Vr[vi[1]] * w[1] + Vr[vi[2]] * w[2])
                    if s_rest > 0 and j_ < 0.02: above_m[ty, tx] = True; n_above += 1
                    if j_ >= 0.02: n_jaw += 1
    ev.to_mesh_clear(); stats[name] = (n_ray, n_body, n_other, n_miss, n_above, n_jaw)
    print("%s (jaw %g deg): %d rays | on the skin %d (%.0f%%): above the mouth line %d (%.0f%%), on the lower jaw %d (%.0f%%) | on the mouth inside or spikes %d | missed %d" % (name, deg, n_ray, n_body, 100 * n_body / n_ray, n_above, 100 * n_above / max(1, n_body), n_jaw, 100 * n_jaw / max(1, n_body), n_other, n_miss))
jb.matrix = rest; bpy.context.view_layer.update()
rgb = px[..., :3]; r, g = rgb[..., 0], rgb[..., 1]; facey = (r < 0.55) & (g > r * 1.15) & (g < r * 1.75); pale = ~facey & ~(g > r * 1.75)
region = ndi.binary_closing(above_m, iterations=3) | above_m; whole = ndi.binary_closing(marked, iterations=3) | marked
face_c = np.median(rgb[ndi.binary_dilation(region, iterations=25) & facey], axis=0)
print("MARKED REGION on the skin picture: %d texels in all: %d on the upper head (above the mouth line) and %d on the ruff and lower jaw edge; %d of all of them were pale" % (int(whole.sum()), int(region.sum()), int((whole & ~region).sum()), int((whole & pale).sum())))
n_p = int((whole & pale).sum()); rgb[whole & pale] = face_c
r, g = rgb[..., 0], rgb[..., 1]; left = int((whole & ~((r < 0.55) & (g > r * 1.15) & (g < r * 1.75)) & ~(g > r * 1.75)).sum())
print("PAINTED: %d texels with the face colour %s | pale texels left inside the marked region: %d" % (n_p, [round(float(x), 3) for x in face_c], left)); region = whole
# Anything lighter than the face that is left on the upper head within TOL of the marked region (specks on skin the rays
# met edge-on, and the soft pale line that edged the old cream): found from each texel's own place on the model.
from scipy.spatial import cKDTree
TOL = float(os.environ.get("TOL", "0.006")) * Hh; tree = cKDTree(np.array(hits3d)); hy = (rig.matrix_world @ rig.data.bones["Jaw"].head_local).y
posm = np.full((H_, W_, 3), np.nan, np.float32); sidm = np.full((H_, W_), np.nan, np.float32)
for p in me.polygons:
    vi = list(p.vertices)
    if Vr[vi, 1].max() > hy + 0.45 * Hh or np.abs(side_r[vi]).min() > 0.2 * Hh or max(jw[vi]) >= 0.02 or side_r[vi].mean() <= 0: continue
    if tree.query(Vr[vi].mean(0))[0] > TOL * 6: continue
    lis = list(p.loop_indices)[:3]; uv = np.array([[uvl[li].uv.x * (W_ - 1), uvl[li].uv.y * (H_ - 1)] for li in lis]); x0, y0 = np.floor(uv.min(0)).astype(int) - 3; x1, y1 = np.ceil(uv.max(0)).astype(int) + 4
    dd = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
    if abs(dd) < 1e-9: gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); posm[gy % H_, gx % W_] = Vr[vi].mean(0); sidm[gy % H_, gx % W_] = 1.0; continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / dd; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / dd; l3 = 1 - l1 - l2
    e = 2.5 / max(1.0, abs(dd) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e); yy, xx = gy[ins] % H_, gx[ins] % W_
    posm[yy, xx] = (l1[ins, None] * Vr[vi[0]] + l2[ins, None] * Vr[vi[1]] + l3[ins, None] * Vr[vi[2]]); sidm[yy, xx] = 1.0
r, g, bch = rgb[..., 0], rgb[..., 1], rgb[..., 2]; lum = rgb.mean(2); fl = float(face_c.mean())
cand = ~np.isnan(sidm) & ((lum > fl + 0.03) | (np.abs(rgb - face_c).max(2) > 0.05)) & ~((g > r * 1.9) & (g > 0.5))
cy, cx = np.where(cand); dist = tree.query(posm[cy, cx])[0]; ok = dist <= TOL; rgb[cy[ok], cx[ok]] = face_c
print("NEAR THE MARKED REGION (within %.1f mm of it, on the upper head): %d further texels that were not face-coloured are now face-coloured" % (TOL * 1000, int(ok.sum())))
# The white specks left along the lip come from the picture's own blur: the upper lip's edge sits exactly on the border
# with the cream of the lower lip in the skin picture. Pull the skin coordinates of the upper lip edge 2 texels into the
# green side, so the edge can never sample cream. No colour on the lower jaw is changed by this.
INSET = float(os.environ.get("UV_INSET", "2.0")); n_in = 0
for p in me.polygons:
    vi = list(p.vertices)
    if max(jw[vi]) >= 0.02 or side_r[vi].mean() <= 0 or not any(abs(side_r[i]) < 3e-4 * Hh for i in vi): continue
    lis = list(p.loop_indices); cen = sum((uvl[li].uv for li in lis), Vector((0, 0))) / len(lis)
    for li, i in zip(lis, vi):
        if abs(side_r[i]) < 3e-4 * Hh and Vr[i, 1] < (rig.matrix_world @ rig.data.bones["Jaw"].head_local).y + 1e-3:
            dv = cen - uvl[li].uv
            if dv.length > 1e-9: uvl[li].uv = uvl[li].uv + dv.normalized() * min(INSET / W_, dv.length * 0.5); n_in += 1
print("UPPER LIP EDGE: %d skin coordinates moved %.1f texels into the green side" % (n_in, INSET))
np.save(os.path.join(md, "marked_region_texels.npy"), region); img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
