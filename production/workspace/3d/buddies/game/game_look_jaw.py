import bpy, sys, math, os
from mathutils import Vector, Matrix, Quaternion
src, out, tag = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
cam = bpy.data.objects.get("CAM") or bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM"))
if cam.name not in scn.collection.all_objects: scn.collection.objects.link(cam)
sun = bpy.data.objects.get("SUN") or bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN'))
if sun.name not in scn.collection.all_objects: scn.collection.objects.link(sun)
scn.camera = cam; cam.data.lens = 85; sun.data.energy = 2.0; sun.data.angle = math.radians(12)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.6
scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 760; scn.render.resolution_y = 700; scn.render.resolution_percentage = 100
jb = rig.pose.bones["Jaw"]; piv = rig.matrix_world @ jb.head; c = Vector((piv.x, piv.y - 0.1, piv.z + 0.13)); rest = jb.matrix.copy()
def jaw(deg):
    jb.matrix = rest; bpy.context.view_layer.update(); M = rig.matrix_world @ jb.matrix; R = Matrix.Translation(piv) @ Quaternion(Vector((1, 0, 0)), math.radians(deg)).to_matrix().to_4x4() @ Matrix.Translation(-piv); jb.matrix = rig.matrix_world.inverted() @ R @ M; bpy.context.view_layer.update()
def shot(name, ang, elev=0.0):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); cam.location = c + d * 3.3 + Vector((0, 0, elev)); cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler(); sun.rotation_euler = (math.radians(55), 0, math.radians(ang + 30)); scn.render.filepath = os.path.join(out, f"{tag}_{name}.png"); bpy.ops.render.render(write_still=True)
for deg, nm in ((0, "closed"), (12, "half"), (26, "open")):
    jaw(deg)
    for ang, vn in ((0, "front"), (40, "threeq"), (90, "side")): shot(f"{nm}_{vn}", ang)
