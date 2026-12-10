"""Scan the front of Uncle Lim's head straight on (parallel rays from the front, one every 1.5 mm) and save what the
skin picture shows there as a flat front picture, with the ray grid's placement. Usage: lim_face_scan.py IN.blend OUT_PREFIX"""
import bpy, sys, json, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
from PIL import Image
src, out = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world; V = [MW @ v.co for v in me.vertices]
bvh = BVHTree.FromPolygons(V, [tuple(p.vertices) for p in me.polygons]); img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; rgb = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]; uvl = me.uv_layers[0].data
hz = (rig.matrix_world @ rig.data.bones["Head"].head_local).z; top = max(v.z for v in V); ST = 0.0015; x0, x1, z0, z1 = -0.34, 0.34, hz - 0.03, top + 0.01; nx = int((x1 - x0) / ST); nz = int((z1 - z0) / ST)
A = np.zeros((nz, nx, 3), np.float32); D = np.full((nz, nx), np.nan, np.float32)
for iz in range(nz):
    for ix in range(nx):
        h = bvh.ray_cast(Vector((x0 + ix * ST, -3, z1 - iz * ST)), Vector((0, 1, 0)))
        if h[0] is None: continue
        p = me.polygons[h[2]]; w = poly_3d_calc([V[i] for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0)))
        A[iz, ix] = rgb[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]; D[iz, ix] = h[0].y
np.save(out + "_rgb.npy", A); np.save(out + "_depth.npy", D); json.dump(dict(x0=x0, z1=z1, step=ST, nx=nx, nz=nz, head_bone_z=hz, top=top), open(out + "_grid.json", "w"))
Image.fromarray((np.clip(A, 0, 1) ** (1 / 2.2) * 255).astype(np.uint8)).save(out + "_front.png"); print("SCAN", nx, nz, "head bone z %.3f, top %.3f" % (hz, top))
