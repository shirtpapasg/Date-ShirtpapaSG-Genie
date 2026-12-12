import bpy, sys, math
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1], use_scripts=False); scn = bpy.context.scene; W = "/home/user/render_scratch/walk/" + __import__("os").environ.get("TAG", "") + "/"; __import__("os").makedirs(W + "cs", exist_ok=True); __import__("os").makedirs(W + "fr", exist_ok=True)
E_ = __import__("os").environ.get
if E_("FIXN"):          # tail tufts whose faces point inward render black: make every tail face point outward
    import bmesh
    for o in bpy.data.objects:
        if o.type == 'MESH' and "Tail" in o.name:
            bm = bmesh.new(); bm.from_mesh(o.data); n0 = [f.normal.copy() for f in bm.faces]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.normal_update(); print("TAIL faces turned outward:", sum(1 for f, n in zip(bm.faces, n0) if f.normal.dot(n) < 0), "of", len(bm.faces)); bm.to_mesh(o.data); bm.free()
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
    elif o.type == 'ARMATURE': o.hide_render = True
t = Vector((0.04, -0.25, 0.55)); cam = bpy.data.objects.new("C", bpy.data.cameras.new("C")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 55
sun = bpy.data.objects.new("S", bpy.data.lights.new("S", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(55), 0, math.radians(-30)); sun.data.energy = float(E_("SUN", "3"))
gme = bpy.data.meshes.new('Ground'); gme.from_pydata([(-15, -15, -0.012), (15, -15, -0.012), (15, 15, -0.012), (-15, 15, -0.012)], [], [(0, 1, 2, 3)]); g = bpy.data.objects.new('Ground', gme); scn.collection.objects.link(g); gm = bpy.data.materials.new("G"); gm.use_nodes = True; gm.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.42, 0.62, 0.36, 1); gm.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.9; g.data.materials.append(gm)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = float(E_("WORLD", "0.8"))
scn.render.engine = 'CYCLES'; scn.cycles.samples = 16; scn.cycles.use_denoising = False
def aim(ang, dist, up=0.25):
    a = math.radians(ang); cam.location = t + Vector((math.sin(a), -math.cos(a), up)) * dist; cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
if E_("STILL"):
    scn.render.resolution_x = 1040; scn.render.resolution_y = 1240; scn.frame_set(int(E_("STILL"))); aim(float(E_("STILL_ANG", "30")), 4.6); scn.render.filepath = W + "still.png"; bpy.ops.render.render(write_still=True); raise SystemExit
scn.render.resolution_x = 520; scn.render.resolution_y = 620; f0, f1 = scn.frame_start, scn.frame_end
for k in range(0 if __import__('os').environ.get('SHEET', '1') == '1' else 8, 8):
    f = f0 + round(k * (f1 - f0) / 3 / 8)          # eight frames across one third of the clip (about two steps)
    for nm, ang in (("q", 30), ("s", 90)):
        scn.frame_set(f); aim(ang, 4.6); scn.render.filepath = W + "cs/%s_%d.png" % (nm, k); bpy.ops.render.render(write_still=True)
BL = __import__("os").environ.get("BLINK"); faces = {}; fnode = None          # BLINK=folder/Name : swap the face sticker picture so the eyes blink once every BLINK_EVERY frames
if BL:
    faces = {k: bpy.data.images.load(BL + "_face_%s.png" % k) for k in ("open", "half", "closed")}
    for im in faces.values(): im.alpha_mode = 'STRAIGHT'
    fnode = next(n for m in bpy.data.materials if m.node_tree for n in m.node_tree.nodes if n.name == "FaceSticker"); EV = int(__import__("os").environ.get("BLINK_EVERY", "84")); AT = int(__import__("os").environ.get("BLINK_AT", "30"))
def blink(i):
    if fnode is None: return "open"
    k = (i - AT) % EV; st = "half" if k in (0, 3) else "closed" if k in (1, 2) else "open"; fnode.image = faces[st]; return st
scn.render.resolution_x = 960; scn.render.resolution_y = 540; aim(38, 5.0, 0.25)
for f in range(f0, f1):
    scn.frame_set(f); st = blink(f - f0); scn.render.filepath = W + "fr/f%04d.png" % (f - f0); bpy.ops.render.render(write_still=True)
    if st != "open": print("BLINK frame", f - f0, st)
print("DONE", f0, f1)
