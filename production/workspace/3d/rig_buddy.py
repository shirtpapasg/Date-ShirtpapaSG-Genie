"""Give a generated buddy model a skeleton so head, ears, arms, legs and tail can move.
Joint positions were measured on gridded front/side/top renders (model 1 unit tall, front faces -Y).
Usage: python3 -I rig_buddy.py NAME IN.blend OUT.blend OUTDIR
Bones: hips, spine, head, ear.L/R (not Basil), arm.L/R, hand.L/R, leg.L/R, tail1..tail4."""
import bpy, sys, math, os
from mathutils import Vector, Matrix
name, src, dst, outdir = sys.argv[-4:]
J = {
 "Momo": dict(cx=0.08, hips=(0.03,0.14), chest=(0.0,0.44), neck=(-0.02,0.53), top=(-0.02,0.93),
    sh=(0.15,-0.06,0.46), el=(0.15,-0.14,0.38), paw=(0.10,-0.23,0.31),
    hip=(0.16,-0.03,0.15), foot=(0.15,-0.24,0.03),
    ear=((0.11,0.0,0.87),(0.17,0.0,0.99)),
    tail=[(-0.05,0.20,0.07),(-0.22,0.20,0.12),(-0.26,0.20,0.30),(-0.23,0.19,0.45),(-0.30,0.16,0.53)]),
 "Pip": dict(cx=0.106, hips=(0.03,0.14), chest=(0.0,0.42), neck=(-0.02,0.50), top=(-0.02,0.88),
    sh=(0.19,-0.04,0.47), el=(0.18,-0.12,0.40), paw=(0.09,-0.20,0.36),
    hip=(0.18,-0.02,0.15), foot=(0.17,-0.17,0.03),
    ear=((0.17,0.02,0.80),(0.27,0.05,0.96)),
    tail=[(-0.10,0.20,0.08),(-0.28,0.22,0.14),(-0.33,0.22,0.32),(-0.28,0.22,0.48),(-0.20,0.22,0.60)]),
 "Basil": dict(cx=0.096, hips=(0.03,0.20), chest=(0.02,0.50), neck=(0.0,0.60), top=(-0.02,0.95),
    sh=(0.20,0.0,0.53), el=(0.22,-0.03,0.44), paw=(0.21,-0.08,0.36),
    hip=(0.13,0.0,0.22), foot=(0.14,-0.10,0.03),
    tail=[(0.05,0.15,0.09),(-0.12,0.25,0.08),(-0.27,0.28,0.18),(-0.29,0.28,0.33),(-0.28,0.27,0.48)]),
}[name]
bpy.ops.wm.open_mainfile(filepath=src)
S = bpy.context.scene
body = bpy.data.objects["Mesh_0"]; root = bpy.data.objects["ROOT"]
import bmesh
from mathutils import kdtree
MW0 = body.matrix_world.copy()
bm = bmesh.new(); bm.from_mesh(body.data)          # the generated mesh is split along texture seams: weld it
n0 = len(bm.verts); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
bm.to_mesh(body.data); bm.free(); body.data.update()
print("WELD", n0, "->", len(body.data.vertices))
W = [body.matrix_world @ v.co for v in body.data.vertices]

def snap(p, r=0.07, it=3):            # slide a tail joint onto the middle of the tail tube
    p = Vector(p)
    for _ in range(it):
        near = [w for w in W if (w - p).length < r]
        if len(near) < 20: break
        p = sum(near, Vector()) / len(near)
    return p
tail = [Vector(J["tail"][0])] + [snap(p) for p in J["tail"][1:]]
print("TAIL", [tuple(round(c, 3) for c in p) for p in tail])

arm = bpy.data.objects.new("RIG", bpy.data.armatures.new("RIG")); S.collection.objects.link(arm)
bpy.context.view_layer.objects.active = arm
bpy.ops.object.mode_set(mode='EDIT')
eb = arm.data.edit_bones
def bone(n, a, b, parent=None, connect=False):
    e = eb.new(n); e.head = Vector(a); e.tail = Vector(b)
    if parent: e.parent = eb[parent]; e.use_connect = connect
    return e
cx = J["cx"]; P = lambda yz: (cx, yz[0], yz[1])
bone("hips", P(J["hips"]), P(((J["hips"][0]+J["chest"][0])/2, (J["hips"][1]+J["chest"][1])/2)))
bone("spine", eb["hips"].tail, P(J["neck"]), "hips", True)
bone("head", P(J["neck"]), P(J["top"]), "spine", True)
for s, sg in ((".L", 1), (".R", -1)):                     # .L is the buddy's own left (+x)
    m = lambda p: (cx + sg * p[0], p[1], p[2])
    bone("arm"+s, m(J["sh"]), m(J["el"]), "spine")
    bone("hand"+s, m(J["el"]), m(J["paw"]), "arm"+s, True)
    bone("leg"+s, m(J["hip"]), m(J["foot"]), "hips")
    if "ear" in J: bone("ear"+s, m(J["ear"][0]), m(J["ear"][1]), "head")
for i in range(4):
    bone(f"tail{i+1}", tail[i], tail[i+1], f"tail{i}" if i else "hips", i > 0)
bpy.ops.object.mode_set(mode='OBJECT')

for o in bpy.data.objects: o.select_set(False)
body.select_set(True); arm.select_set(True); bpy.context.view_layer.objects.active = arm
bpy.ops.object.parent_set(type='ARMATURE_AUTO')
body.parent = root; body.matrix_parent_inverse = Matrix(); body.matrix_world = MW0
groups = {g.name for g in body.vertex_groups}
vs = body.data.vertices
has = [v.index for v in vs if any(g.weight > 0 for g in v.groups)]
kd = kdtree.KDTree(len(has))
for i in has: kd.insert(vs[i].co, i)
kd.balance(); unw = 0
for v in vs:                                       # islands the heat solve missed copy their nearest neighbour
    if not any(g.weight > 0 for g in v.groups):
        unw += 1; j = kd.find(v.co)[1]
        for g in vs[j].groups: body.vertex_groups[g.group].add([v.index], g.weight, 'REPLACE')
print("GROUPS", len(groups), "UNWEIGHTED", unw, "of", len(vs))
arm.parent = root; arm.matrix_parent_inverse = root.matrix_world.inverted()
for n in ("Mouth", "Brows"):                              # face pieces ride on the head bone
    o = bpy.data.objects.get(n)
    if o:
        mw = o.matrix_world.copy(); o.parent = arm; o.parent_type = 'BONE'; o.parent_bone = "head"; o.matrix_world = mw
bpy.ops.wm.save_as_mainfile(filepath=dst)

# test poses
S.cycles.samples = 12; S.render.resolution_x = 560; S.render.resolution_y = 640
cam = S.camera; cam.data.ortho_scale = 1.3
R = math.radians
def pose(d):
    for pb in arm.pose.bones:
        pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    for k, v in d.items(): arm.pose.bones[k].rotation_euler = tuple(R(a) for a in v)
POSES = [("rest", {}),
 ("wave", {"arm.L": (-70, 0, 40), "hand.L": (-30, 0, 0), "head": (0, 0, 10), "tail2": (0, 0, 20), "tail3": (0, 0, 20)}),
 ("arms_up", {"arm.L": (-60, 0, 30), "arm.R": (-60, 0, -30), "hand.L": (-25, 0, 0), "hand.R": (-25, 0, 0), "leg.L": (-20, 0, 0)}),
 ("lean", {"spine": (10, 0, -8), "head": (10, 0, -12), "tail1": (0, 20, 0), "tail2": (0, 25, 0), "tail3": (0, 25, 0), "leg.R": (-25, 0, 0), "ear.L": (0, 0, -20), "ear.R": (0, 0, 20)})]
from PIL import Image
ims = []
for pn, d in POSES:
    d = {k: v for k, v in d.items() if k in arm.pose.bones}
    pose(d)
    for ang in (0, 60):
        a = R(ang); cam.location = (math.sin(a)*5, -math.cos(a)*5, 0.5); cam.rotation_euler = (R(90), 0, a)
        S.render.filepath = os.path.join(outdir, f"_{name}_{pn}_{ang}.png"); bpy.ops.render.render(write_still=True)
        ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (560*4, 640*2), "white")
for i, im in enumerate(ims): sh.paste(im, ((i//2)*560, (i%2)*640))
sh.save(os.path.join(outdir, f"{name}_rig_test.jpg"), quality=88)
