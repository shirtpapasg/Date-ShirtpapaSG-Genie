"""Pip: flatten the two eye spots the teacher marked, and write the face frame for the eye stickers.
Position comes from the teacher's marks on the T-pose front view (Pip_eye_marks_from_teacher.json): the eyes are
`above` of his height above the nose and `sep` of his height apart. Size comes from the teacher's own turnaround sheet
(eye diameter as a share of the distance between the eyes). Each spot is made a flat, upright disc: the skin inside it is
moved onto one vertical plane (its normal has no up or down part), fading out smoothly at the rim. No colour is changed.
Usage: python3 -I game_pip_eyes.py IN.blend MARKS.json OUT.blend OUT.json"""
import bpy, sys, json, math, os, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
from PIL import Image
from scipy import ndimage as ndi
src, mj, out, jp = sys.argv[-4:]; M = json.load(open(mj)); E = lambda k, d: float(os.environ.get(k, d))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); body.name = "Body"
for n, d in (("CAM", bpy.data.cameras.new("CAM")), ("SUN", bpy.data.lights.new("SUN", 'SUN'))):
    if n not in bpy.data.objects: scn.collection.objects.link(bpy.data.objects.new(n, d))
me = body.data; MW = body.matrix_world.copy(); MWi = MW.inverted(); V = [MW @ v.co for v in me.vertices]; tris = [tuple(p.vertices) for p in me.polygons]
zs = [p.z for p in V]; z0 = min(zs); H = max(zs) - z0; bvh = BVHTree.FromPolygons(V, tris)
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; rgb = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]; uvl = me.uv_layers[0].data
xc0 = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x; hits = []
for iz in range(140):
    for ix in range(-30, 31):
        h = bvh.ray_cast(Vector((xc0 + ix * 0.004 * H, -5, z0 + (0.55 + 0.30 * iz / 139) * H)), Vector((0, 1, 0)))
        if h[0] is None: continue
        p = me.polygons[h[2]]; w = poly_3d_calc([V[i] for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); c = rgb[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
        if c[0] - c[1] > 0.07 and c[0] > 0.6 and c[2] < 0.9: hits.append(h[0])
N = sum(hits, Vector()) / len(hits)
fl = M["front_landmarks"]; hp = fl["height"]; e = sorted(M["front"], key=lambda q: q["x"]); sep = (e[1]["x"] - e[0]["x"]) / hp; above = np.mean([fl["nose"][1] - q["y"] for q in e]) / hp; off = ((e[0]["x"] + e[1]["x"]) / 2 - fl["nose"][0]) / hp
# eye size from the teacher's sheet: dark eye discs in the front view
sh = np.asarray(Image.open(os.path.join(os.path.dirname(os.path.abspath(mj)), "..", "..", "refs", "pip_turnaround_sheet.png")).convert("RGB")).astype(np.float32) / 255; sf = sh[:, :sh.shape[1] // 3]; lum = sf.mean(2)
dk = ndi.binary_opening(lum < 0.33, iterations=5); lab, n = ndi.label(dk); sz = ndi.sum(dk, lab, range(1, n + 1)); two = np.argsort(sz)[-2:] + 1
cs = sorted([ndi.center_of_mass(lab == t)[::-1] for t in two]); dia = np.mean([2 * math.sqrt(ndi.binary_fill_holes(ndi.binary_dilation(lab == t, iterations=5) & (lum < 0.45)).sum() / math.pi) for t in two]); ssep = cs[1][0] - cs[0][0]
D = sep * H; eye_z = N.z + above * H; cx = N.x + off * H; eye_d = dia / ssep * D
print("NOSE on the model: %d pink points, centre x %+.3f z %.3f" % (len(hits), N.x - xc0, N.z))
print("FROM YOUR MARKS: eyes %.3f of his height apart (%.3f on the model), %.3f above the nose (eye line z %.3f), centred %+.4f of his height from the nose" % (sep, D, above, eye_z, off))
print("FROM YOUR SHEET: eye %.1f px across, eyes %.1f px apart: eye = %.3f of the distance between the eyes (%.3f on the model)" % (dia, ssep, dia / ssep, eye_d))
# flatten each spot
RF = eye_d / 2 * E("FLAT_SIZE", 1.25); stats = []
for sg in (-1, 1):
    h = bvh.ray_cast(Vector((cx + sg * D / 2, -5, eye_z)), Vector((0, 1, 0))); C = h[0]
    idx = [i for i, p in enumerate(V) if (p - C).length < RF * 1.6 and p.y < C.y + RF]; nrm = Vector((0, 0, 0))
    for p in me.polygons:
        if all((V[i] - C).length < RF for i in p.vertices): nrm += (MW.to_3x3() @ p.normal) * p.area
    nrm.z = 0; nrm.normalize(); inner = [V[i] for i in idx if (V[i] - C).length < RF]; c0 = sum(inner, Vector()) / len(inner); before = [abs((p - c0).dot(nrm)) for p in inner]
    for i in idx:
        p = V[i]; r = (p - C).length; f = 1.0 if r <= RF else max(0.0, 1 - (r - RF) / (0.6 * RF)); f = f * f * (3 - 2 * f); q = p - nrm * ((p - c0).dot(nrm)) * f; me.vertices[i].co = MWi @ q; V[i] = q
    after = [abs((V[i] - c0).dot(nrm)) for i in idx if (V[i] - C).length < RF]
    stats.append((sg, len(inner), max(before), max(after), math.degrees(math.atan2(nrm.x, -nrm.y))))
    print("EYE SPOT %s: centre x %+.3f z %.3f, flat disc %.3f across, %d points | bumpiness before %.1f mm, after %.2f mm | the disc faces %.0f degrees out from straight ahead, exactly upright" % ("left " if sg < 0 else "right", C.x - xc0, C.z, 2 * RF, len(inner), max(before) * 1000, max(after) * 1000, abs(stats[-1][4])))
me.update()
json.dump({"forward": [0, -1, 0], "x_axis": [1, 0, 0], "D": D, "nose_tip": [cx, N.y, N.z], "eye_line_z": eye_z, "EYE_DIAM": dia / ssep, "height": H}, open(jp, "w"), indent=1)
bpy.ops.wm.save_as_mainfile(filepath=out); print("DONE")
