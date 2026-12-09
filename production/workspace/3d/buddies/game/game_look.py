import bpy, sys, math, os
from mathutils import Vector, Matrix, Quaternion
src, out, tag = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = next(o for o in bpy.data.objects if o.type == 'MESH' and o.name != 'BackSpikes')
cam = bpy.data.objects.new("CAMX", bpy.data.cameras.new("CAMX")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 60
sun = bpy.data.objects.new("SUNX", bpy.data.lights.new("SUNX", 'SUN')); scn.collection.objects.link(sun); sun.data.energy = 2.2
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.88, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.8
scn.render.engine = 'CYCLES'; scn.cycles.samples = 40; scn.cycles.use_denoising = True; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = scn.render.resolution_y = 700; scn.render.resolution_percentage = 100
c = Vector((0, 0, 0.85)); size = 1.7
def shot(name, ang, elev=0.12, k=1.75):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); dist = size * k; cam.location = c + d * dist + Vector((0, 0, dist * elev)); cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler()
    sun.rotation_euler = (math.radians(55), 0, math.radians(ang + 35)); scn.render.filepath = os.path.join(out, f"{tag}_{name}.png"); bpy.ops.render.render(write_still=True)
for n, a in (("side", 90), ("back", 180), ("back_threeq", 140), ("front", 0)): shot(n, a)
pb = rig.pose.bones
def rot_world(name, axis, deg):
    b = pb[name]; bpy.context.view_layer.update(); M = rig.matrix_world @ b.matrix; piv = M.to_translation(); R = Matrix.Translation(piv) @ Quaternion(axis, math.radians(deg)).to_matrix().to_4x4() @ Matrix.Translation(-piv); b.matrix = rig.matrix_world.inverted() @ R @ M; bpy.context.view_layer.update()
rot_world("Spine01", Vector((1, 0, 0)), 20); rot_world("Head", Vector((0, 0, 1)), 40); rot_world("LeftArm", Vector((0, 1, 0)), 70); rot_world("RightArm", Vector((0, 1, 0)), -70); shot("pose_bend_turn", 130); shot("pose_side", 90)
