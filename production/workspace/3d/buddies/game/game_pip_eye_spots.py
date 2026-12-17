"""Pip: turn the teacher's two darker grey spots (a Blender screenshot, measured in NOSE WIDTHS by pixel: how far apart
the spots are and how far above the nose centre) into the marks file game_pip_eyes.py reads, using the width of the pink
nose on the model as the ruler; and paint out the old closed-eye lines at the previous eye places so they do not show
beside the moved eyes. Usage: python3 -I game_pip_eye_spots.py IN.blend SPOTS.json OUT.blend OUT_MARKS.json OLD_FACE.json"""
import bpy, sys, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
src, sp, out, mj, oldj = sys.argv[-5:]; SP = json.load(open(sp)); OJ = json.load(open(oldj))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
MW = body.matrix_world; V = [MW @ v.co for v in me.vertices]; zs = [p.z for p in V]; z0 = min(zs); H = max(zs) - z0; bvh = BVHTree.FromPolygons(V, [tuple(p.vertices) for p in me.polygons])
img = next(i for i in bpy.data.images if i.name == "Image_0"); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); rgb = px[..., :3]; uvl = me.uv_layers[0].data
def hit(x, z):
    h = bvh.ray_cast(Vector((x, -5, z)), Vector((0, 1, 0)))
    if h[0] is None: return None
    p = me.polygons[h[2]]; w = poly_3d_calc([V[i] for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); return h[0], (int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1)))
xc = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x; pk = []
for iz in range(200):
    for ix in range(-60, 61):
        r = hit(xc + ix * 0.002 * H, z0 + (0.62 + 0.16 * iz / 199) * H)
        if r is None: continue
        c = rgb[r[1]]
        if c[0] - c[1] > 0.07 and c[0] > 0.6 and c[2] < 0.9: pk.append(r[0])
P = np.array([p[:] for p in pk]); nx = (P[:, 0].min() + P[:, 0].max()) / 2; nz = (P[:, 2].min() + P[:, 2].max()) / 2; nw = P[:, 0].max() - P[:, 0].min()
sep = SP["sep_nw"] * nw; up = SP["up_nw"] * nw
print("NOSE on the model: %d pink points, %.1f mm wide, centre z %.3f | her spots: %.2f nose widths apart = %.0f mm (eyes were %.0f mm apart), %.2f nose widths above the nose centre = %.0f mm (were %.0f mm)" % (len(pk), nw * 1000, nz, SP["sep_nw"], sep * 1000, OJ["D"] * 1000, SP["up_nw"], up * 1000, (OJ["eye_line_z"] - OJ["nose_tip"][2]) * 1000))
hp = 1000.0; M = {"front_landmarks": {"height": hp, "nose": [500.0, 500.0]}, "front": [{"x": 500.0 - sep / H * hp / 2, "y": 500.0 - up / H * hp}, {"x": 500.0 + sep / H * hp / 2, "y": 500.0 - up / H * hp}]}; json.dump(M, open(mj, "w"), indent=1)
# paint out the old closed-eye lines
D0 = OJ["D"]; ez0 = OJ["eye_line_z"]; cx0 = OJ["nose_tip"][0]; n = 0
for sg in (-1, 1):
    tex = []; cols = []
    for iz in range(-60, 61):
        for ix in range(-60, 61):
            r = hit(cx0 + sg * D0 / 2 + ix * 0.0016, ez0 + iz * 0.0016)
            if r is not None: tex.append(r[1]); cols.append(rgb[r[1]].copy())
    cols = np.array(cols); fur = np.median(cols, axis=0); lum = cols.mean(1); dark = lum < np.median(lum) - 0.10
    for t_, d_ in zip(tex, dark):
        if d_:
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1): rgb[(t_[0] + dy) % H_, (t_[1] + dx) % W_] = fur
    n += int(dark.sum())
print("OLD EYE LINES: %d dark points at the two previous eye places painted with the fur colour around them" % n)
img.pixels.foreach_set(px.ravel()); img.update(); img.pack(); bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
