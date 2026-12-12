"""Make GLITCH "live": store his actions as named animations in the Blender file, then bake his face into the skin
picture and export a game file (GLB) that carries the skeleton and every action.
Actions (24 pictures per second): Glitch_Idle (48, loops), Glitch_Roll (24, loops: one full wheel turn, in place; a game
moves him 0.842 m per loop = 2 x pi x 0.134 m), Glitch_Wave (48), Glitch_Point (48), Glitch_Oops (48).
Body movement (rocking, hop, jolt) is on the Hips bone, so it travels with the action.
Usage: python3 -I glitch_make_game_file.py IN_faced.blend OUT_actions.blend OUT.glb"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix, Quaternion
src, dst, glb = sys.argv[-3:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; scn.render.fps = 24
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear(); body = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT') or o.name.startswith("Icosphere"): bpy.data.objects.remove(o)
for pb in rig.pose.bones: pb.rotation_mode = 'QUATERNION'
def upd(): bpy.context.view_layer.update()
def aim(name, d):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; M = pb.matrix.copy(); cur = (MW.to_3x3() @ (M.to_3x3() @ Vector((0, 1, 0)))).normalized(); q = cur.rotation_difference(Vector(d).normalized())
    Rm = (MWi.to_3x3() @ q.to_matrix() @ MW.to_3x3()).to_4x4(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def turn(name, fx=0, ry=0, tz=0):
    MW = rig.matrix_world; MWi = MW.inverted(); pb = rig.pose.bones[name]; Rw = Matrix.Rotation(math.radians(tz), 4, 'Z') @ Matrix.Rotation(math.radians(ry), 4, 'Y') @ Matrix.Rotation(math.radians(fx), 4, 'X')
    Rm = (MWi.to_3x3() @ Rw.to_3x3() @ MW.to_3x3()).to_4x4(); M = pb.matrix.copy(); h = M.translation.copy(); pb.matrix = Matrix.Translation(h) @ Rm @ Matrix.Translation(-h) @ M; upd()
def reset():
    for pb in rig.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    upd()
def shift(dy, dz):          # move the whole robot by moving the Hips bone (world metres)
    pb = rig.pose.bones["Hips"]; M = pb.matrix.copy(); d = rig.matrix_world.inverted().to_3x3() @ Vector((0, dy, dz)); pb.matrix = Matrix.Translation(d) @ M; upd()
ARM = ("Arm", "ForeArm", "Hand")
def store(fn): reset(); fn(); d = {pb.name: pb.matrix_basis.copy() for pb in rig.pose.bones if any(pb.name.endswith(a) for a in ARM)}; reset(); return d
WAVE = store(lambda: (aim("RightArm", (-0.8, -0.1, 0.5)), aim("RightForeArm", (-0.25, -0.1, 1)), aim("RightHand", (-0.1, 0, 1))))
POINT = store(lambda: (aim("RightArm", (-0.55, -0.8, 0.05)), aim("RightForeArm", (-0.45, -1, 0.1)), aim("RightHand", (-0.4, -1, 0.1))))
UP = store(lambda: [(aim(n + "Arm", (s * 0.8, -0.2, 0.55)), aim(n + "ForeArm", (s * 0.45, -0.2, 1)), aim(n + "Hand", (s * 0.3, 0, 1))) for n, s in (("Left", 1), ("Right", -1))])
def blend(P, k):
    for n, M in P.items(): rig.pose.bones[n].matrix_basis = Matrix.Identity(4).lerp(M, k)
    upd()
R = 0.134; WS = {"Left": 1, "Right": -1}
def wheels(ang):
    for s_, g in WS.items(): rig.pose.bones[s_ + "Wheel"].rotation_quaternion = Quaternion((0, 1, 0), g * ang)
def antenna(deg): rig.pose.bones["head_end"].rotation_quaternion = Quaternion((1, 0, 0), math.radians(deg))
sm = lambda p: p * p * (3 - 2 * p); ramp = lambda f, a, b, hold_to, c: max(0.0, min(1.0, (f - a) / (b - a), (c - f) / (c - hold_to)))
def idle(f):
    dy = 0.03 * math.sin(f / 48 * 2 * math.pi); antenna(5 * math.sin(f / 48 * 4 * math.pi))
    for n, s_ in (("Left", 1), ("Right", -1)): turn(n + "Arm", fx=4 * math.sin(f / 48 * 2 * math.pi + (0 if s_ > 0 else 1.2)))
    shift(dy, 0); wheels(-dy / R)
def roll(f): wheels(2 * math.pi * f / 24); antenna(4 * math.sin(f / 24 * 2 * math.pi)); shift(0, 0.006 * (1 - math.cos(f / 24 * 4 * math.pi)) / 2)
def wave(f): k = sm(ramp(f, 2, 9, 39, 46)); blend(WAVE, k); turn("RightForeArm", ry=14 * k * math.sin(f * 0.75)); antenna(3 * math.sin(f / 48 * 4 * math.pi))
def point(f): k = sm(ramp(f, 2, 10, 38, 46)); blend(POINT, k); turn("RightForeArm", fx=3 * k * math.sin(f * 0.8)); antenna(3 * math.sin(f / 48 * 4 * math.pi))
def oops(f):
    k = sm(ramp(f, 1, 6, 34, 44)); blend(UP, k); hop = max(0.0, math.sin(min(1.0, f / 10) * math.pi)); dz = 0.07 * hop; dy = 0.16 * sm(min(1.0, f / 8)) * (1 - sm(max(0.0, min(1.0, (f - 34) / 12))))
    tremble = k * math.sin(f * 1.9)                      # the arms keep trembling and the antenna keeps swaying through the hold, so nothing freezes
    for n, s_ in (("Left", 1), ("Right", -1)): turn(n + "ForeArm", ry=4 * s_ * tremble)
    antenna(9 * math.exp(-f / 9) * math.sin(f * 1.3) + 4 * k * math.sin(f * 0.7)); shift(dy, dz); wheels(-dy / R)
ACTS = [("Glitch_Idle", idle, 48), ("Glitch_Roll", roll, 24), ("Glitch_Wave", wave, 48), ("Glitch_Point", point, 48), ("Glitch_Oops", oops, 48)]
rig.animation_data_create(); used = ["Hips", "head_end", "LeftWheel", "RightWheel"] + [s + a for s in ("Left", "Right") for a in ARM]
for name, fn, n in ACTS:
    act = bpy.data.actions.new(name); act.use_fake_user = True; rig.animation_data.action = act; prev = {}
    for f in range(n + 1):
        reset(); fn(f % n if name in ("Glitch_Idle", "Glitch_Roll") else f); upd()
        for b in used:
            pb = rig.pose.bones[b]; q = pb.rotation_quaternion.copy()
            if b in prev and prev[b].dot(q) < 0: q.negate(); pb.rotation_quaternion = q          # keep the rotation on the short way round between frames
            prev[b] = q; pb.keyframe_insert("rotation_quaternion", frame=f)
            if b == "Hips": pb.keyframe_insert("location", frame=f)
    tr = rig.animation_data.nla_tracks.new(); tr.name = name; st = tr.strips.new(name, 0, act); rig.animation_data.action = None
    print("ACTION %-13s: %d frames (%.1f s), %d bones keyed" % (name, n, n / 24, len(used)))
reset()
# check: play each action and measure the largest body movement and the still stretches
P0 = None
def pts():
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); m = ev.to_mesh(); q = np.array([(ev.matrix_world @ v.co)[:] for v in m.vertices]); ev.to_mesh_clear(); return q
for tr in rig.animation_data.nla_tracks: tr.mute = True
for name, fn, n in ACTS:
    for tr in rig.animation_data.nla_tracks: tr.mute = tr.name != name
    prev = None; still = 0; worst = 0; low = 9
    for f in range(n + 1):
        scn.frame_set(f); q = pts(); low = min(low, q[:, 2].min())
        if prev is not None:
            d = np.linalg.norm(q - prev, axis=1).max(); still = still + 1 if d < 0.0005 else 0; worst = max(worst, still)
        prev = q
    print("CHECK %-13s: longest run of frames with no point moving 0.5 mm: %d; lowest point %.0f mm" % (name, worst, low * 1000))
for tr in rig.animation_data.nla_tracks: tr.mute = False
scn.frame_set(0); bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("SAVED", os.path.basename(dst))
# ---- game file: bake the face (open eyes, smile) into the skin picture, export with the actions
scn.render.engine = 'CYCLES'; scn.cycles.samples = 4; scn.cycles.device = 'CPU'; me = body.data; me.uv_layers.active_index = 0
for l in me.uv_layers: l.active_render = (l == me.uv_layers[0])
for o2 in bpy.data.objects: o2.select_set(False)
body.select_set(True); bpy.context.view_layer.objects.active = body; done = []
for mat in [m for m in me.materials if m and m.use_nodes and any(nd.type == 'TEX_IMAGE' for nd in m.node_tree.nodes)]:
    nt = mat.node_tree; img = bpy.data.images.new("Glitch_baked", 2048, 2048, alpha=False); tn = nt.nodes.new("ShaderNodeTexImage"); tn.image = img; nt.nodes.active = tn; tn.select = True; done.append((mat, img, tn))
plain = [m for m in me.materials if m and m not in [d[0] for d in done]]          # caps and shoulder balls: plain colours, no picture; give them a throwaway target so the bake does not complain
for mat in plain:
    nt = mat.node_tree; tn = nt.nodes.new("ShaderNodeTexImage"); tn.image = bpy.data.images.new("tmp_" + mat.name, 8, 8); nt.nodes.active = tn; tn.select = True; tn.name = "TMPBAKE"
for tr in rig.animation_data.nla_tracks: tr.mute = True
bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'}, margin=6, use_clear=False)
for tr in rig.animation_data.nla_tracks: tr.mute = False
for mat in plain: mat.node_tree.nodes.remove(mat.node_tree.nodes["TMPBAKE"])
for mat, img, tn in done:
    nt = mat.node_tree; bs = next(nd for nd in nt.nodes if nd.type == 'BSDF_PRINCIPLED')
    for l in list(bs.inputs["Base Color"].links): nt.links.remove(l)
    nt.links.new(tn.outputs["Color"], bs.inputs["Base Color"]); img.pack(); bs.inputs["Roughness"].default_value = 0.8
    for nd in list(nt.nodes):
        if nd not in (tn, bs) and nd.type != 'OUTPUT_MATERIAL': nt.nodes.remove(nd)
while len(me.uv_layers) > 1: me.uv_layers.remove(me.uv_layers[-1])
bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=True, export_animation_mode='NLA_TRACKS', export_yup=True, export_image_format='JPEG', export_jpeg_quality=90, export_force_sampling=True)
print("GAME FILE %s: %.1f MB" % (os.path.basename(glb), os.path.getsize(glb) / 1048576)); print("DONE")
