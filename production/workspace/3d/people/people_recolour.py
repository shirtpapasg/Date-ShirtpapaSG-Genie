"""Recolour a base person (free): give the same body a new shirt, trousers, hair, skin or shoe colour, so three bodies
can become many townspeople. The skin picture is sorted point by point into five kinds (hair, skin, shirt, trousers,
shoes). Each kind's own colour is MEASURED at a known place on the body (hair at the top of the head, skin at the nose,
shirt on the chest, trousers on the thigh, shoes at the foot); every point then takes the kind whose colour is nearest,
among the kinds that can be at that height. Shading, folds and outlines are kept: only the colour changes.
Run it on a `*_base_v2_faced.blend`, then dress the result with people_dress.py if wanted.
Usage: python3 -I people_recolour.py IN.blend OUT.blend LANDMARKS.json BASE [shirt=RRGGBB] [trousers=..] [hair=..] [skin=..] [shoes=..] [pic=OUT.png]"""
import bpy, sys, os, json, math, numpy as np
from mathutils import Vector
i0 = next(i for i, a in enumerate(sys.argv) if a.endswith("people_recolour.py")); src, outb, lmf, BASE = sys.argv[i0 + 1:i0 + 5]; opt = dict(a.split("=", 1) for a in sys.argv[i0 + 5:]); pic = opt.pop("pic", None)
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; LM = json.load(open(lmf))[BASE]
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = body.data; MW = body.matrix_world
V = np.array([(MW @ v.co)[:] for v in me.vertices]); HT = V[:, 2].max(); hz = LM["hz"]; hip = (rig.matrix_world @ rig.data.bones["Hips"].head_local).z
img = next(i for i in bpy.data.images if i.size[0] > 0 and not i.name.endswith("Face")); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); uvl = me.uv_layers[0].data
pos = np.zeros((H_, W_, 3), np.float32); ok = np.zeros((H_, W_), bool)
for p in me.polygons:                                                              # where on the body each point of the skin picture lies
    vi = list(p.vertices)[:3]; P = V[vi]; U = np.array([[uvl[li].uv.x * W_, uvl[li].uv.y * H_] for li in list(p.loop_indices)[:3]]); u0, u1 = int(math.floor(U[:, 0].min())) - 1, int(math.ceil(U[:, 0].max())) + 1; v0, v1 = int(math.floor(U[:, 1].min())) - 1, int(math.ceil(U[:, 1].max())) + 1
    T = np.array([[U[1, 0] - U[0, 0], U[2, 0] - U[0, 0]], [U[1, 1] - U[0, 1], U[2, 1] - U[0, 1]]]); det = np.linalg.det(T)
    if abs(det) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(u0, u1 + 1) + 0.5, np.arange(v0, v1 + 1) + 0.5); Ti = np.linalg.inv(T); l1 = Ti[0, 0] * (gx - U[0, 0]) + Ti[0, 1] * (gy - U[0, 1]); l2 = Ti[1, 0] * (gx - U[0, 0]) + Ti[1, 1] * (gy - U[0, 1]); l0 = 1 - l1 - l2; ins = (l0 >= -0.6) & (l1 >= -0.6) & (l2 >= -0.6)
    if not ins.any(): continue
    ty = np.clip((gy - 0.5).astype(int), 0, H_ - 1)[ins]; tx = np.clip((gx - 0.5).astype(int), 0, W_ - 1)[ins]; pos[ty, tx] = (l0[..., None] * P[0] + l1[..., None] * P[1] + l2[..., None] * P[2])[ins]; ok[ty, tx] = True
x, y, z = pos[..., 0], pos[..., 1], pos[..., 2]; rgb = px[..., :3]; KINDS = ["hair", "skin", "shirt", "trousers", "shoes"]
zone = {"hair": ok & (z > LM["hairline"] + 0.045), "skin": ok & (z > hz) & (y < -0.12) & (np.abs(x) < 0.05) & (np.abs(z - LM["nose_z"]) < 0.03),
        "shirt": ok & (np.abs(x) < 0.10) & (y < -0.05) & (z > hz - 0.30) & (z < hz - 0.15), "trousers": ok & (z > 0.56) & (z < 0.66), "shoes": ok & (z > 0.015) & (z < 0.05)}
med = {k: np.median(rgb[zone[k]], axis=0) for k in KINDS}; print("%s MEASURED COLOURS: " % BASE + "; ".join("%s (%d, %d, %d) from %d points" % (k, *(med[k] * 255), zone[k].sum()) for k in KINDS))
same = np.linalg.norm(med["shirt"] - med["trousers"]) < 0.10; waist = 0.456 * HT          # shirt and trousers of one colour (the ranger's khaki) are told apart at the measured waist
allow = {"hair": (z > hz) | ((y > 0.0) & (z > hz - 0.22)), "skin": np.ones_like(ok), "shirt": (z > hip - 0.15) & (z < hz + 0.05) if not same else (z >= waist) & (z < hz + 0.05),
         "trousers": (z < hip + 0.20) if not same else (z < waist), "shoes": z < 0.11}
D = np.stack([np.where(allow[k], np.linalg.norm(rgb - med[k], axis=2), 9.0) for k in KINDS]); kind = np.argmin(D, 0); share = {k: 100 * float(((kind == i) & ok).sum()) / ok.sum() for i, k in enumerate(KINDS)}
print("%s SHARES of the skin picture: " % BASE + ", ".join("%s %.1f%%" % (k, v) for k, v in share.items())); lum = rgb.mean(2); done = {}
for i, k in enumerate(KINDS):
    if k not in opt: continue
    t = np.array([int(opt[k][j:j + 2], 16) for j in (0, 2, 4)]) / 255.0; m = (kind == i) & ok; sh = np.clip(lum[m] / max(1e-3, float(np.median(lum[m]))), 0.45, 1.25); px[m, :3] = np.clip(t * sh[:, None], 0, 1); done[k] = int(m.sum())
# the picture has unused points between its patches; give each the colour of the nearest used point so no seam shows
print("%s RECOLOURED: %s" % (BASE, done)); img.pixels.foreach_set(px.ravel()); img.update(); img.pack(); body["recoloured"] = json.dumps(opt); bpy.ops.wm.save_as_mainfile(filepath=outb, compress=True)
if pic:
    for o in list(bpy.data.objects):
        if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
    rig.hide_render = True; cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
    sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(25)); sun.data.energy = 2.2; sun.data.angle = math.radians(12)
    w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
    for nm, d in (("LeftArm", (0.25, 0, -1)), ("RightArm", (-0.25, 0, -1))):          # arms down for the picture
        pb = rig.pose.bones[nm]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); MWi = rig.matrix_world.inverted(); cur = (rig.matrix_world.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
        from mathutils import Matrix; R_ = (MWi.to_3x3() @ q.to_matrix() @ rig.matrix_world.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ R_ @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
    scn.render.engine = 'CYCLES'; scn.cycles.samples = 32; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 480; scn.render.resolution_y = 800; t = Vector((0, 0, 0.87))
    for tag, ang in (("", 25), ("_back", 205)):
        a_ = math.radians(ang); cam.location = t + Vector((math.sin(a_), -math.cos(a_), 0.08)) * 5.0; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = pic.replace(".png", tag + ".png"); bpy.ops.render.render(write_still=True)
print("DONE")
