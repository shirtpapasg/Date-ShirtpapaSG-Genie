import bpy, sys, json, math, os
from mathutils import Vector, Matrix
src, jp, out = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); J = json.load(open(jp)); sc = bpy.context.scene
N = Vector(J["nose_tip"]); fw = Vector(J["forward"]); D = J["D"]; cam = bpy.data.objects["CAM"]; sc.camera = cam; cam.data.lens = 85; cam.data.sensor_width = 36
sun = bpy.data.objects["SUN"]; sun.data.energy = 1.9; sun.rotation_euler = (math.radians(55), 0, math.radians(35)); sun.data.angle = math.radians(12)
w = sc.world or bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.45
sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.cycles.use_denoising = True; sc.render.resolution_x = 1280; sc.render.resolution_y = 1040; sc.view_settings.view_transform = 'Standard'
for label, ang, tz, dist in (("face", 0, 0.04, 1.6), ("forehead", 0, 0.16, 1.0), ("nose", 0, -0.01, 0.8), ("cheek", 62, 0.0, 1.0), ("threeq", 35, 0.05, 1.6), ("ear", 15, 0.27, 1.0)):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ fw; tgt = N - fw * 0.06 + Vector((0, 0, tz)); cam.location = tgt + d * dist + Vector((0, 0, 0.02)); cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(out, f"cu_{label}.png"); bpy.ops.render.render(write_still=True)
print("DONE")
