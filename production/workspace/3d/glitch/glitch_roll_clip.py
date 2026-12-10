"""Check clip: GLITCH rolls forward on turning wheels, stops, waves, and blinks twice.
Wheel angle = distance rolled / wheel radius (0.134 m, measured by glitch_round_wheels.py), so the tyres do not slip on the ground.
Usage: python3 -I glitch_roll_clip.py IN_faced.blend FACES_DIR OUTDIR     env FRAMES (96), DIST (1.4 m), ONLY (frame list, for tests)"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix
src, faces, out = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; os.makedirs(out, exist_ok=True)
N = int(os.environ.get("FRAMES", 96)); DIST = float(os.environ.get("DIST", 1.4)); R = float(os.environ.get("WHEEL_R", 0.134)); ROLL_END = 47
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear(); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
rig.hide_render = True; base = rig.location.copy()
def upd(): bpy.context.view_layer.update()
def MWm(): return rig.matrix_world
def aim(name, d):
    MW = MWm(); MWi = MW.inverted(); pb = rig.pose.bones[name]; pb.rotation_mode = 'QUATERNION'; M = pb.matrix.copy(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    Rm = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def turn(name, fx=0, ry=0, tz=0):
    MW = MWm(); MWi = MW.inverted(); pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    Rm = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def reset():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd()
# the wave pose, stored as bone matrices so it can be blended in and out
reset(); aim("RightArm", (-0.8, -0.1, 0.5)); aim("RightForeArm", (-0.25, -0.1, 1)); aim("RightHand", (-0.1, 0, 1)); WAVE = {n: rig.pose.bones[n].matrix_basis.copy() for n in ("RightArm", "RightForeArm", "RightHand")}; reset()
# which way is "forward" for each wheel bone: turn a little and see where the top of the tyre goes (forward = -y)
def top_y(side):
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m = ev.to_mesh(); gi = body.vertex_groups[side + "Wheel"].index
    P = np.array([(ev.matrix_world @ v.co)[:] for v in m.vertices if any(g.group == gi for g in v.groups)]); ev.to_mesh_clear(); k = int(np.argmax(P[:, 2])); return k, P
SGN = {}
for side in ("Left", "Right"):
    k, P0 = top_y(side); pb = rig.pose.bones[side + "Wheel"]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0.2, 0); upd(); _, P1 = top_y(side); SGN[side] = 1 if P1[k, 1] < P0[k, 1] else -1; pb.rotation_euler = (0, 0, 0); upd()
print("WHEEL forward sign:", SGN)
img = {s: bpy.data.images.load(os.path.join(faces, "Glitch_face_%s.png" % s)) for s in ("open", "half", "closed")}
tx = next(nd for m in body.data.materials if m and m.use_nodes for nd in m.node_tree.nodes if nd.name == "FaceSticker")
BLINKS = (30, 82); 
def face_at(f):
    for b in BLINKS:
        if f in (b, b + 3): return "half"
        if f in (b + 1, b + 2): return "closed"
    return "open"
# scene
gm = bpy.data.materials.new("Ground"); gm.use_nodes = True; nt = gm.node_tree; ck = nt.nodes.new("ShaderNodeTexChecker"); ck.inputs["Scale"].default_value = 12; ck.inputs["Color1"].default_value = (0.74, 0.79, 0.72, 1); ck.inputs["Color2"].default_value = (0.68, 0.74, 0.67, 1); nt.links.new(ck.outputs["Color"], nt.nodes["Principled BSDF"].inputs["Base Color"]); nt.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.9
bpy.ops.mesh.primitive_plane_add(size=12, location=(0, 0, 0)); bpy.context.object.data.materials.append(gm)
cam = bpy.data.objects.new("CAM", bpy.data.cameras.new("CAM")); scn.collection.objects.link(cam); scn.camera = cam; cam.data.lens = 50; t = Vector((0, 0.35, 0.8)); cam.location = (2.6, -5.6, 1.7); cam.rotation_euler = (t - cam.location).to_track_quat('-Z', 'Y').to_euler()
sun = bpy.data.objects.new("SUN", bpy.data.lights.new("SUN", 'SUN')); scn.collection.objects.link(sun); sun.rotation_euler = (math.radians(52), 0, math.radians(30)); sun.data.energy = 2.4; sun.data.angle = math.radians(10)
w = scn.world or bpy.data.worlds.new("W"); scn.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.8, 0.86, 0.93, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
scn.render.engine = 'CYCLES'; scn.cycles.samples = 24; scn.cycles.use_denoising = False; scn.view_settings.view_transform = 'Standard'; scn.render.resolution_x = 960; scn.render.resolution_y = 540
sm = lambda p: p * p * (3 - 2 * p)
only = [int(x) for x in os.environ["ONLY"].split(",")] if os.environ.get("ONLY") else range(N)
for f in only:
    reset(); p = min(1.0, f / ROLL_END); d = DIST * sm(p); rig.location = base + Vector((0, DIST - d, 0)); upd()
    for side in ("Left", "Right"): pb = rig.pose.bones[side + "Wheel"]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, SGN[side] * d / R, 0)
    speed = 6 * p * (1 - p) if p < 1 else 0; wob = (4 * speed * math.sin(f * 0.9)) + (5 * math.exp(-(f - ROLL_END) / 6) * math.sin((f - ROLL_END) * 1.1) if f >= ROLL_END else 0)
    pb = rig.pose.bones["head_end"]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = (math.radians(wob), 0, 0); upd()
    k = max(0.0, min(1.0, (f - 52) / 6.0, (90 - f) / 6.0))
    if k > 0:
        for n, M in WAVE.items(): rig.pose.bones[n].matrix_basis = Matrix.Identity(4).lerp(M, sm(k))
        upd(); turn("RightForeArm", ry=14 * k * math.sin((f - 52) * 0.75))
    tx.image = img[face_at(f)]
    if f in (0, 24, 47, 60): print("frame %d: rolled %.0f mm, wheel angle %.0f deg, face %s, wave %.2f" % (f, d * 1000, math.degrees(d / R), face_at(f), k))
    scn.render.filepath = os.path.join(out, "f_%03d.png" % f); bpy.ops.render.render(write_still=True)
print("DONE")
