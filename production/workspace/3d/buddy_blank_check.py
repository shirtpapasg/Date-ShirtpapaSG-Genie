import bpy, sys, os, json, math, numpy as np
from mathutils import Vector, Matrix
src, jsonp, out, tag = sys.argv[-4:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
sc = bpy.context.scene; J = json.load(open(jsonp)); fwd = Vector(J["forward"])
print(tag, "objects", [(o.type, o.name) for o in bpy.data.objects])
body = bpy.data.objects.get("Body") or next(o for o in bpy.data.objects if o.type == 'MESH' and len(o.data.vertices) > 5000)
bw = body.matrix_world; me = body.data; print(tag, "body verts", len(me.vertices), "modifiers", [m.type for m in body.modifiers])
# measured bumpiness: in a disc round each old eye, fit a smooth quadratic surface and report how far the real surface departs from it
for s in ("L", "R"):
    c = Vector(J["eye"][s]["surface"]); n = Vector(J["eye"][s]["normal"]); x = Vector((1, 0, 0)); x = (x - n * x.dot(n)).normalized(); y = n.cross(x)
    P = [bw @ v.co - c for v in me.vertices]; P = [p for p in P if p.length < 0.085]
    A = np.array([[1, p.dot(x), p.dot(y), p.dot(x) ** 2, p.dot(x) * p.dot(y), p.dot(y) ** 2] for p in P]); h = np.array([p.dot(n) for p in P])
    coef, *_ = np.linalg.lstsq(A, h, rcond=None); res = h - A @ coef
    print(tag, "eye", s, "vertices", len(P), "bump: rms %.2f mm, largest %.2f mm" % (res.std() * 1000, np.abs(res).max() * 1000))
# skin colour evenness in the same disc
img = next((nd.image for nd in me.materials[0].node_tree.nodes if nd.bl_idname == "ShaderNodeTexImage" and nd.image), None)
if img:
    W, H = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4); uvl = me.uv_layers.active.data
    for s in ("L", "R"):
        c = Vector(J["eye"][s]["surface"]); cols = []
        for p in me.polygons:
            if (bw @ p.center - c).length < 0.07:
                u = sum((uvl[li].uv for li in p.loop_indices), Vector((0, 0))) / len(p.loop_indices); cols.append(px[int(u.y % 1 * (H - 1)), int(u.x % 1 * (W - 1)), :3])
        cols = np.array(cols); print(tag, "eye", s, "skin colour spread (0 = perfectly even): %.3f" % float(cols.std(0).max()), "mean", [round(float(v), 2) for v in cols.mean(0)])
cam = bpy.data.objects.get("CAM") or bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM"))
if cam.name not in sc.collection.all_objects: sc.collection.objects.link(cam)
sun = bpy.data.objects.get("SUN")
if not sun: sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); sc.collection.objects.link(sun)
cam.data.lens = 70; sc.camera = cam; sun.data.energy = 1.9; sun.rotation_euler = (math.radians(55), 0, math.radians(35)); sun.data.angle = math.radians(12)
w = sc.world or bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.45
sc.render.engine = 'CYCLES'; sc.cycles.samples = 40; sc.cycles.use_denoising = True; sc.render.resolution_x = 700; sc.render.resolution_y = 700; sc.view_settings.view_transform = 'Standard'
mid = (Vector(J["eye"]["L"]["surface"]) + Vector(J["eye"]["R"]["surface"])) / 2
grey = bpy.data.materials.new("Grey"); grey.use_nodes = True; grey.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.6, 0.6, 0.62, 1); grey.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.45
for label, ang in (("front", 0), ("threeq", 40)):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ fwd; cam.location = mid + d * 0.72 + Vector((0, 0, 0.02)); cam.rotation_euler = (mid - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(out, f"{tag}_{label}.png"); bpy.ops.render.render(write_still=True)
sc.view_layers[0].material_override = grey; sun.rotation_euler = (math.radians(70), 0, math.radians(60))       # plain grey with raking light shows every dent
d = Matrix.Rotation(math.radians(20), 3, 'Z') @ fwd; cam.location = mid + d * 0.72 + Vector((0, 0, 0.02)); cam.rotation_euler = (mid - cam.location).to_track_quat('-Z', 'Y').to_euler()
sc.render.filepath = os.path.join(out, f"{tag}_grey.png"); bpy.ops.render.render(write_still=True); print(tag, "DONE")
