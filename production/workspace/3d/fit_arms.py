"""Fit two-joint arm bones to arms the teacher has placed by hand (skinned arm objects Arm.L / Arm.R).
The right arm is made an exact mirror copy of the left about the torso's centre line. For each arm the shoulder joint
goes at the centre of the rounded top, the elbow at the middle of the arm's length, and the hand bone runs to the paw
(the teacher's blue marks). The arm skin is re-weighted so it bends smoothly at the elbow. The body is not changed.
Usage: python3 -I fit_arms.py IN.blend OUT.blend OUT.jpg [MASTER]"""
import bpy, bmesh, sys, math
import numpy as np
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
src, dst, out = a[:3]; M = a[3] if len(a) > 3 else ".L"; O = ".R" if M == ".L" else ".L"
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); S = bpy.context.scene; bpy.context.view_layer.update()
rig = bpy.data.objects["RIG"]; body = bpy.data.objects["Body"]; gi = {g.index: g.name for g in body.vertex_groups}
z0 = (rig.matrix_world @ rig.pose.bones["hips"].head).z; z1 = (rig.matrix_world @ rig.pose.bones["head"].head).z
xs = [(body.matrix_world @ v.co).x for v in body.data.vertices
      if sum(g.weight for g in v.groups if gi[g.group].startswith(("tail", "head", "ear"))) < 0.2 and z0 < (body.matrix_world @ v.co).z < z1 - 0.05]
CX = (min(xs) + max(xs)) / 2; print(f"BODY centre line x {CX:.4f}")
m = bpy.data.objects["Arm" + M]; o = bpy.data.objects["Arm" + O]
before = np.array([(o.matrix_world @ v.co)[:] for v in o.data.vertices])
me = m.data.copy(); me.transform(m.matrix_world); m.data = me; m.matrix_world = Matrix()            # the teacher's placement, baked in
me2 = me.copy(); bm = bmesh.new(); bm.from_mesh(me2)
for v in bm.verts: v.co.x = 2 * CX - v.co.x
bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.normal_update(); bm.to_mesh(me2); bm.free(); o.data = me2; o.matrix_world = Matrix()
after = np.array([v.co[:] for v in me2.vertices])
print("other arm moved by", np.abs(before.min(0) - after.min(0)).max().round(4), "to become the mirror image")
ss = lambda t: (lambda u: u * u * (3 - 2 * u))(max(0.0, min(1.0, t)))
plan = {}
for s in (".L", ".R"):
    ob = bpy.data.objects["Arm" + s]; P = np.array([v.co[:] for v in ob.data.vertices]); c = P.mean(0)
    ax = np.linalg.svd(P - c, full_matrices=False)[2][0]
    if ax[2] > 0: ax = -ax                                  # axis runs from the shoulder end down to the paw
    t = (P - c) @ ax; t0, t1 = t.min(), t.max(); u = (t - t0) / (t1 - t0)
    rad = np.median(np.linalg.norm((P - c) - np.outer(t, ax), axis=1)[(u > 0.2) & (u < 0.6)])
    cen = lambda lo, hi: P[(u >= lo) & (u <= hi)].mean(0)
    us = min(0.2, rad / (t1 - t0)); Sh = cen(max(0, us - 0.05), us + 0.05); El = cen(0.45, 0.55); Tip = cen(0.9, 1.0) + ax * 0.05 * (t1 - t0)
    plan[s] = (ob, Vector(Sh), Vector(El), Vector(Tip), u)
    print("Arm" + s, "shoulder", Sh.round(3), "elbow", El.round(3), "paw", Tip.round(3), "length", round(float(t1 - t0), 3))
ri = rig.matrix_world.inverted(); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); eb = rig.data.edit_bones
for s in (".L", ".R"):
    ob, Sh, El, Tip, u = plan[s]; A, Hb = eb["arm" + s], eb["hand" + s]; Hb.use_connect = False
    A.head = ri @ Sh; A.tail = ri @ El; Hb.head = ri @ El; Hb.tail = ri @ Tip; Hb.parent = A; Hb.use_connect = True
    X = Vector((1, 0, 0)); A.align_roll(X.cross(A.tail - A.head)); Hb.align_roll(X.cross(Hb.tail - Hb.head))   # each bone turns about the side-to-side axis whatever way the arm points: -X raises / bends forward, -Z (left arm) goes outward
bpy.ops.object.mode_set(mode='OBJECT')
for s in (".L", ".R"):
    ob, Sh, El, Tip, u = plan[s]
    for g in list(ob.vertex_groups): ob.vertex_groups.remove(g)
    ga = ob.vertex_groups.new(name="arm" + s); gh = ob.vertex_groups.new(name="hand" + s)
    for v in ob.data.vertices:
        w = ss((u[v.index] - 0.38) / 0.24); ga.add([v.index], 1 - w, 'REPLACE'); gh.add([v.index], w, 'REPLACE')
bpy.context.view_layer.update()
# which way do the joints turn? (reported so the animation uses the right signs)
def tip_after(bone, ax_i, deg, s=".L"):
    pb = rig.pose.bones[bone + s]; pb.rotation_mode = 'XYZ'; e = [0, 0, 0]; e[ax_i] = math.radians(deg); pb.rotation_euler = e; bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); ev = bpy.data.objects["Arm" + s].evaluated_get(dg); mesh = ev.to_mesh()
    i = int(np.argmax(plan[s][4])); p = (ev.matrix_world @ mesh.vertices[i].co).copy(); ev.to_mesh_clear(); pb.rotation_euler = (0, 0, 0); bpy.context.view_layer.update(); return p
p0 = tip_after("arm", 0, 0)
for bone in ("arm", "hand"):
    for ax_i, nm in ((0, "X"), (2, "Z")):
        p = tip_after(bone, ax_i, 25); d = p - p0
        print(f"{bone}.L +{nm} 25deg moves the paw: up {d.z:+.3f}, forward {-d.y:+.3f}, outward {d.x:+.3f}")
bpy.ops.wm.save_as_mainfile(filepath=dst)
for ob in bpy.data.objects:
    if ob.type == 'MESH' and ob.data.shape_keys:
        ob.data.shape_keys.animation_data_clear()
        for kb in ob.data.shape_keys.key_blocks: kb.value = 0
from PIL import Image
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.35; S.render.engine = 'CYCLES'; S.cycles.samples = 12; S.render.resolution_x = 500; S.render.resolution_y = 600; R = math.radians
POSES = [("rest", {}), ("wave", {"arm.L": (-70, 0, -20), "hand.L": (-40, 0, 0), "head": (0, 0, 8)}),
         ("bend", {"arm.L": (-15, 0, 0), "hand.L": (-60, 0, 0), "arm.R": (-15, 0, 0), "hand.R": (-60, 0, 0)}),
         ("swing", {"arm.L": (-25, 0, 0), "arm.R": (25, 0, 0)}),
         ("out", {"arm.L": (-10, 0, -40), "arm.R": (-10, 0, 40)})]
ims = []
for pn, d in POSES:
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    for kk, v in d.items(): rig.pose.bones[kk].rotation_euler = tuple(R(x) for x in v)
    for ang in (0, 70):
        t = R(ang); cam.location = (CX + math.sin(t) * 5, -math.cos(t) * 5, 0.5); cam.rotation_euler = (R(90), 0, t)
        S.render.filepath = "/home/user/render_scratch/_fa.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (500 * 5, 1200)); [sh.paste(im, ((i // 2) * 500, (i % 2) * 600)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
