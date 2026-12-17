"""Uncle Lim on his bicycle: seats him, puts his hands on the grips and his feet on the pedals (two-bone reach for arms
and legs), and renders a few crank positions. ride_pose(...) is the function scenes reuse.
Usage: python3 -I props/lim_ride_test.py -- LIM.blend BIKE.blend OUT.jpg"""
import bpy, sys, math
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]
bpy.ops.wm.open_mainfile(filepath=a[0], use_scripts=False); S = bpy.context.scene
with bpy.data.libraries.load(a[1]) as (src, dst): dst.objects = list(src.objects)
for o in dst.objects:
    if o and o.type not in ('CAMERA', 'LIGHT'): S.collection.objects.link(o)
rig = bpy.data.objects['RIG']; BIKE = bpy.data.objects['BIKE']; CR = bpy.data.objects['BIKE_Crank']; X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
def aim(pb, target):
    """Turn a bone (about its own head) so it points at a world point."""
    M = rig.matrix_world @ pb.matrix; h = M.translation.copy(); d0 = M.to_3x3().col[1].normalized(); d1 = (Vector(target) - h).normalized()
    Rm = d0.rotation_difference(d1).to_matrix().to_4x4(); pb.matrix = rig.matrix_world.inverted() @ (Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M); bpy.context.view_layer.update()
def reach(upper, lower, target, bend):
    """Two-bone reach: the joint goes to the side given by 'bend'; if the target is too far the limb just straightens."""
    pu, pl = rig.pose.bones[upper], rig.pose.bones[lower]; h = (rig.matrix_world @ pu.matrix).translation.copy(); l1, l2 = pu.bone.length, pl.bone.length; t = Vector(target); d = t - h
    L = min(d.length, (l1 + l2) * 0.999); u = d.normalized(); x = (l1 * l1 - l2 * l2 + L * L) / (2 * L); hgt = math.sqrt(max(0.0, l1 * l1 - x * x)); side = (Vector(bend) - u * Vector(bend).dot(u)).normalized()
    aim(pu, h + u * x + side * hgt); aim(pl, h + u * L)
def ride_pose(phase, lean=14.0, steer=0.0):
    """phase = crank turn in degrees (0 = left pedal down)."""
    for pb in rig.pose.bones: pb.matrix_basis = Matrix()
    seat = Vector(BIKE["seat_top"]); hips = rig.pose.bones['hips']; rig.location = BIKE.matrix_world @ seat - Vector((0, 0, 0.400)) + Vector((0, 0.0, 0)); bpy.context.view_layer.update()   # pelvis bottom (0.395) rests on the saddle
    CR.rotation_euler = (math.radians(phase), 0, 0); bpy.data.objects['BIKE_Steer'].rotation_euler = (0, 0, math.radians(steer))
    for sd in ("L", "R"): bpy.data.objects[f"BIKE_Pedal.{sd}"].rotation_euler = (-math.radians(phase), 0, 0)
    for nm in ("BIKE_FrontWheel", "BIKE_RearWheel"): bpy.data.objects[nm].rotation_euler = (math.radians(phase * 0.9), 0, 0)
    bpy.context.view_layer.update()
    sp = rig.pose.bones['spine']; M = sp.matrix.copy(); h = M.translation.copy(); sp.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(lean), 4, X) @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
    hd = rig.pose.bones['head']; M = hd.matrix.copy(); h = M.translation.copy(); hd.matrix = Matrix.Translation(h) @ Matrix.Rotation(math.radians(-lean * 0.8), 4, X) @ Matrix.Translation(-h) @ M; bpy.context.view_layer.update()
    for s, sd in ((1, "L"), (-1, "R")):
        ped = bpy.data.objects[f"BIKE_Pedal.{sd}"].matrix_world.translation
        reach(f"leg.{sd}", f"shin.{sd}", ped + Vector((-s * 0.012, 0.012, 0.055)), (s * 0.25, -1.0, 0.3))          # knees forward and a little out
        st = bpy.data.objects['BIKE_Steer']; grip = st.matrix_world @ (Vector(BIKE[f"grip_{sd}"]) - STEER_REST)      # the grips turn with the handlebar
        reach(f"arm.{sd}", f"forearm.{sd}", grip + Vector((-s * 0.020, 0.034, 0.030)), (s * 1.0, 0.5, -0.5))          # elbows out and down
bpy.context.view_layer.update(); STEER_REST = bpy.data.objects['BIKE_Steer'].matrix_world.translation.copy()
for n in ("KopiCup", "KopiLid", "KopiStraw"):
    if n in bpy.data.objects: bpy.data.objects[n].hide_render = True                                                # his kopi is in the basket when he rides
if __name__ == "__main__" or True:
    from PIL import Image
    cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.35; S.cycles.samples = 32; S.render.resolution_x = 640; S.render.resolution_y = 620; ims = []
    for ph, ang, el in ((0, 90, 0), (90, 90, 0), (180, 90, 0), (60, 35, 10), (240, 0, 0), (120, 140, 12)):
        ride_pose(ph); t = math.radians(ang); e = math.radians(el)
        cam.location = (math.sin(t) * 5 * math.cos(e), -math.cos(t) * 5 * math.cos(e), 0.60 + 5 * math.sin(e)); cam.rotation_euler = (math.radians(90) - e, 0, t)
        S.render.filepath = "/home/user/render_scratch/lim/_r.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
    sh = Image.new("RGB", (640 * 6, 620)); [sh.paste(im, (i * 640, 0)) for i, im in enumerate(ims)]; sh.save(a[2], quality=90)
