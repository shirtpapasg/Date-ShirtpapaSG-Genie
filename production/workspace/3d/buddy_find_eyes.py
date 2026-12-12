"""Find where the painted eyes really are on a buddy's skin (centre and size), from the original painted model.
Usage: python3 -I buddy_find_eyes.py Momo  -> buddies/blank/Momo_blank_face2.json"""
import bpy, sys, os, json, numpy as np
from mathutils import Vector
HERE = os.path.dirname(os.path.abspath(__file__)); NAME = sys.argv[-1]
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, f"buddies/final/{NAME}.blend"))
J = json.load(open(os.path.join(HERE, f"buddies/blank/{NAME}_blank_face.json")))
body = bpy.data.objects.get("Body") or bpy.data.objects["Mesh_0"]; bw = body.matrix_world; me = body.data
img = next(n.image for n in me.materials[0].node_tree.nodes if n.bl_idname == "ShaderNodeTexImage" and n.image); W, H = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4); uvl = me.uv_layers.active.data
def drawn(c):
    lum = c.mean(); sat = c.max() - c.min(); r, g, b = c
    if NAME == "Momo": return lum < 0.30 or sat < 0.15 or g > 0.95 * r
    if NAME == "Basil": return lum < 0.30 or sat < 0.20 or (r > g and r - g < 0.10)
    return sat < 0.03 and lum < 0.45
for s in ("L", "R"):
    c0 = Vector(J["eye"][s]["surface"]); pts = []; ws = []
    for p in me.polygons:
        pc = bw @ p.center
        if (pc - c0).length < 0.17 and abs(pc.z - c0.z) < 0.10:
            u = sum((uvl[li].uv for li in p.loop_indices), Vector((0, 0))) / len(p.loop_indices)
            if drawn(px[int(u.y % 1 * (H - 1)), int(u.x % 1 * (W - 1)), :3]): pts.append(pc); ws.append(p.area)
    P = np.array([list(p) for p in pts]); w = np.array(ws); c = (P * w[:, None]).sum(0) / w.sum()
    for _ in range(3):                                   # drop stray marks far from the main blob, then re-centre
        d = np.linalg.norm(P - c, axis=1); keep = d < np.percentile(d, 85) * 1.3; c = (P[keep] * w[keep, None]).sum(0) / w[keep].sum()
    d = np.linalg.norm(P[keep] - c, axis=1); r = float(np.percentile(d, 95))
    J["eye"][s]["centre"] = [float(v) for v in c]; J["eye"][s]["radius"] = r
    print(NAME, s, "old centre", [round(v, 3) for v in c0], "painted eye centre", [round(float(v), 3) for v in c], "moved %.0f mm" % ((Vector(c) - c0).length * 1000), "radius %.0f mm" % (r * 1000), "faces", int(keep.sum()))
json.dump(J, open(os.path.join(HERE, f"buddies/blank/{NAME}_blank_face2.json"), "w"), indent=1)
