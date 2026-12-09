"""Momo: write the face frame for the eye stickers on the game-ready model, measured from her own painted face.
The two pink cheeks and the pink nose are found by colour through rays cast at the front of her head. From the teacher's
approved Momo face (6 Dec 2026): each cheek centre is 0.79 D out from the centre line and 0.444 D below the eye line, and
the nose is 0.33 D below the eye line, where D is the distance between the eye centres. So D = cheek spacing / 1.58 and
the eye line = cheek height + 0.444 D; the nose gives a second reading of the eye line, printed as a cross-check.
Usage: python3 -I game_momo_face.py IN.blend OUT.blend OUT.json"""
import bpy, sys, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
src, out, jp = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); body.name = "Body"
for n, d in (("CAM", bpy.data.cameras.new("CAM")), ("SUN", bpy.data.lights.new("SUN", 'SUN'))):
    if n not in bpy.data.objects: scn.collection.objects.link(bpy.data.objects.new(n, d))
me = body.data; MW = body.matrix_world.copy(); V = [MW @ v.co for v in me.vertices]; zs = [p.z for p in V]; z0 = min(zs); H = max(zs) - z0
bvh = BVHTree.FromPolygons(V, [tuple(p.vertices) for p in me.polygons])
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; rgb = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]; uvl = me.uv_layers[0].data
xc0 = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x; pts = []
for iz in range(220):
    for ix in range(-150, 151):
        h = bvh.ray_cast(Vector((xc0 + ix * 0.002 * H, -5, z0 + (0.50 + 0.26 * iz / 219) * H)), Vector((0, 1, 0)))
        if h[0] is None: continue
        p = me.polygons[h[2]]; w = poly_3d_calc([V[i] for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); c = rgb[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
        if c[0] > 0.85 and c[2] > 0.45 and c[0] - c[1] > 0.15 and c[2] - c[1] > -0.08: pts.append((h[0].x, h[0].y, h[0].z))        # pink, not cream and not orange
P = np.array(pts); nose = P[np.abs(P[:, 0] - xc0) < 0.035 * H]; N = nose.mean(0); L = P[P[:, 0] < N[0] - 0.06 * H]; R = P[P[:, 0] > N[0] + 0.06 * H]
zc = np.median(np.r_[L[:, 2], R[:, 2]]); L = L[np.abs(L[:, 2] - zc) < 0.05 * H]; R = R[np.abs(R[:, 2] - zc) < 0.05 * H]; cl, cr = L.mean(0), R.mean(0)
sep = cr[0] - cl[0]; cx = (cl[0] + cr[0]) / 2; cz = (cl[2] + cr[2]) / 2; D = sep / 1.58; eye_z = cz + 0.444 * D; eye_z_nose = N[2] + 0.33 * D
print("PINK POINTS: nose %d, cheek on one side %d, on the other %d" % (len(nose), len(L), len(R)))
print("CHEEKS: centres %.3f apart (%.3f of her height), at z %.3f; left and right differ in height by %.1f mm; each %.3f wide, %.3f tall" % (sep, sep / H, cz, abs(cl[2] - cr[2]) * 1000, np.ptp(R[:, 0]), np.ptp(R[:, 2])))
print("NOSE: centre x %+.4f from the cheek mid-line, z %.3f" % (N[0] - cx, N[2]))
print("FRAME: D = %.4f (%.3f of her height) | eye line z from the cheeks %.4f, from the nose %.4f (difference %.1f mm = %.3f D)" % (D, D / H, eye_z, eye_z_nose, (eye_z - eye_z_nose) * 1000, (eye_z - eye_z_nose) / D))
json.dump({"forward": [0, -1, 0], "x_axis": [1, 0, 0], "D": D, "nose_tip": [cx, float(N[1]), float(N[2])], "eye_line_z": eye_z, "height": H,
           "measured": {"cheek_sep": sep, "cheek_z": cz, "cheek_half_w": float(np.ptp(R[:, 0]) / 2), "cheek_half_h": float(np.ptp(R[:, 2]) / 2), "nose_x_off": float(N[0] - cx), "eye_z_from_nose": eye_z_nose}}, open(jp, "w"), indent=1)
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
