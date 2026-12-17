"""Find where a mark in a perspective Blender screenshot lies on the model. The screenshot's camera is solved from
landmarks found in both: the top and the outer edge of each ear, the top of the head tuft and the centre of the pink nose
(least squares over camera position, aim, zoom and picture centre). A ray is then cast through the mark's pixel onto the
model. Prints how well the landmarks fit (pixels) and the point hit. Usage: python3 -I game_spot_from_screenshot.py
MODEL.blend SCREENSHOT SPOTS.json OUT.json"""
import bpy, sys, json, math, numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
from PIL import Image
from scipy import ndimage as ndi
from scipy.optimize import least_squares
src, shot, sp, outj = sys.argv[-4:]; SP = json.load(open(sp))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
MW = body.matrix_world; V = np.array([(MW @ v.co)[:] for v in me.vertices]); bvh = BVHTree.FromPolygons([Vector(p) for p in V], [tuple(p.vertices) for p in me.polygons]); cx = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x; zt = V[:, 2].max()
img = next(i for i in bpy.data.images if i.name == "Image_0"); W_, H_ = img.size; rgb = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]; uvl = me.uv_layers[0].data; pk = []
for iz in range(160):
    for ix in range(-50, 51):
        h = bvh.ray_cast(Vector((cx + ix * 0.0034, -5, zt * (0.62 + 0.16 * iz / 159))), Vector((0, 1, 0)))
        if h[0] is None: continue
        p = me.polygons[h[2]]; w = poly_3d_calc([Vector(V[i]) for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); c = rgb[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
        if c[0] - c[1] > 0.07 and c[0] > 0.6 and c[2] < 0.9: pk.append(h[0][:])
pk = np.array(pk); nose3 = np.array([(pk[:, 0].min() + pk[:, 0].max()) / 2, pk[:, 1].mean(), (pk[:, 2].min() + pk[:, 2].max()) / 2])
ear = V[(V[:, 2] > 0.74 * zt) & (np.abs(V[:, 0] - cx) > 0.18)]; L3 = ear[ear[:, 0] > cx]; R3 = ear[ear[:, 0] < cx]; mid = V[(np.abs(V[:, 0] - cx) < 0.15)]          # her left is +x mid = V[(np.abs(V[:, 0] - cx) < 0.15)]
pts3 = {"left ear top": L3[np.argmax(L3[:, 2])], "left ear edge": L3[np.argmax(L3[:, 0])], "right ear top": R3[np.argmax(R3[:, 2])], "right ear edge": R3[np.argmin(R3[:, 0])], "tuft top": mid[np.argmax(mid[:, 2])], "nose": nose3}
a = np.asarray(Image.open(shot).convert("RGB")).astype(np.float32) / 255; Hh, Ww, _ = a.shape; lum = a.mean(2); fg = (lum > 0.42) | ((a[..., 2] - a[..., 0] > 0.03) & (lum > 0.30)); fg = ndi.binary_opening(fg, iterations=2); lab, n = ndi.label(fg); fg = lab == (1 + int(np.argmax(ndi.sum(fg, lab, range(1, n + 1)))))
N = SP["nose"]; ncx = N["cx"]; ys, xs = np.where(fg); up = ys < N["cy"] - 150; lft = up & (xs < ncx - 150); rgt = up & (xs > ncx + 150); cen = up & (np.abs(xs - ncx) < 110)
def top(m): i = np.argmin(np.where(m, ys, 10 ** 6)); return (float(xs[i]), float(ys[i]))
pts2 = {"left ear top": top(rgt), "right ear top": top(lft), "left ear edge": (float(xs[rgt].max()), float(ys[rgt][np.argmax(xs[rgt])])), "right ear edge": (float(xs[lft].min()), float(ys[lft][np.argmin(xs[lft])])), "tuft top": top(cen), "nose": (N["cx"], N["cy"])}          # her left is on the right of a picture taken from the front
names = [k for k in pts3 if k != 'left ear edge']          # that edge is in shade in her picture and was found wrongly
def project(q, P):
    az, el, dist, tz, f, pcx, pcy, tx = q; T = np.array([cx + tx, 0.0, tz]); C = T + dist * np.array([math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el)]); fwd = (T - C) / np.linalg.norm(T - C); right = np.cross(fwd, [0, 0, 1.0]); right /= np.linalg.norm(right); upv = np.cross(right, fwd)
    d = P - C; z = d @ fwd; return np.stack([pcx + f * (d @ right) / z, pcy - f * (d @ upv) / z], axis=-1), C, right, upv, fwd
P3 = np.array([pts3[k] for k in names]); P2 = np.array([pts2[k] for k in names])
res = least_squares(lambda q: (project(q, P3)[0] - P2).ravel(), [0.0, 0.25, 3.5, 1.2, 2500.0, Ww / 2, Hh / 2, 0.0], bounds=([-0.6, -0.3, 1.0, 0.6, 500, 0, 0, -0.4], [0.6, 1.2, 20, 1.7, 20000, Ww, Hh, 0.4]))
q = res.x; pr, C, right, upv, fwd = project(q, P3); err = np.linalg.norm(pr - P2, axis=1)
print("landmarks in the picture:", {k: tuple(round(v) for v in pts2[k]) for k in names}); print("landmarks on the model:", {k: tuple(round(float(v), 3) for v in pts3[k]) for k in names})
print("CAMERA of the screenshot: %.1f degrees to the side, %.1f degrees above, %.2f from his head | landmark fit (pixels off): %s | worst %.1f px" % (math.degrees(q[0]), math.degrees(q[1]), q[2], {k: round(float(e), 1) for k, e in zip(names, err)}, err.max()))
def cast(pxy):
    d = fwd + right * (pxy[0] - q[5]) / q[4] - upv * (pxy[1] - q[6]) / q[4]; h = bvh.ray_cast(Vector(C), Vector(d / np.linalg.norm(d))); return np.array(h[0][:])
S = SP["spots"][0]; hit = cast((S["cx"], S["cy"])); edge = cast((S["cx"] + S["d"] / 2, S["cy"])); rad = float(np.linalg.norm(edge - hit)); side = "her left" if hit[0] > cx else "her right"
half = abs(hit[0] - nose3[0]); upz = hit[2] - nose3[2]
print("SPOT (%s eye) lies on the model at x %+.3f from the nose line, z %.3f, depth y %.3f | so: eyes %.0f mm apart (were %.0f), %.0f mm above the nose centre (were %.0f) | spot about %.0f mm across" % (side, hit[0] - nose3[0], hit[2], hit[1], 2 * half * 1000, SP.get("old_sep", 0) * 1000, upz * 1000, SP.get("old_up", 0) * 1000, 2 * rad * 1000))
json.dump({"sep": 2 * half, "up": upz, "spot_d": 2 * rad, "nose": nose3.tolist(), "fit_px": err.tolist(), "camera": q.tolist()}, open(outj, "w"), indent=1)
