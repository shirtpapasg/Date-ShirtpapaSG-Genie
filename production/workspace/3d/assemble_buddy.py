"""Join a buddy from separately generated parts (body with head and tail, one arm, one leg) into a jointed model.
The body gets bones (hips, spine, head, ears, tail1-4) with smooth skinning; the arms and legs are rigid pieces
that turn at the shoulder and hip joints (bones arm.L/R, leg.L/R). The arm and leg are mirrored for the other side
and their fur colour is matched to the body's. Joint positions were measured on gridded renders (part_grid.py).
Usage: python3 -I assemble_buddy.py NAME PARTS_DIR OUT.blend OUTDIR"""
import bpy, bmesh, sys, math, os
import numpy as np
from mathutils import Vector, Matrix, kdtree
name, pdir, dst, outdir = sys.argv[-4:]
CFG = {
 "Pip": dict(cx=0.095, hips=(0.03, 0.14), chest=(0.02, 0.42), neck=(0.0, 0.50), top=(0.0, 0.88),
    ear=((0.175, 0.05, 0.80), (0.275, 0.05, 0.97)),
    tail=[(-0.10, 0.20, 0.08), (-0.28, 0.20, 0.14), (-0.33, 0.20, 0.33), (-0.27, 0.20, 0.50), (-0.33, 0.20, 0.60)],
    shoulder=(0.205, -0.03, 0.48), arm_len=0.34, arm_fwd=18, arm_in=55,     # arms on the sides of the body, pointing outward
    hip=(0.265, -0.08, 0.25), leg_len=0.33, leg_out=0),
 "Basil": dict(cx=0.10, hips=(0.03, 0.20), chest=(0.03, 0.48), neck=(0.02, 0.60), top=(0.0, 0.95),
    tail=[(0.05, 0.12, 0.07), (-0.13, 0.22, 0.08), (-0.28, 0.28, 0.17), (-0.28, 0.29, 0.34), (-0.29, 0.28, 0.47)],
    shoulder=(0.185, -0.01, 0.535), arm_len=0.27, arm_fwd=0, arm_in=0, arm_yaw=0, arm_pivot=0.86,
    hip=(0.14, -0.02, 0.20), leg_len=0.27, leg_out=0, leg_flip=False, leg_mirror=True),
 "Basil2": dict(cx=0.095, hips=(0.03, 0.15), chest=(0.03, 0.45), neck=(0.02, 0.58), top=(0.0, 0.95),
    tail=[(0.0, 0.15, 0.08), (-0.2, 0.22, 0.10), (-0.3, 0.26, 0.20), (-0.28, 0.27, 0.35), (-0.3, 0.27, 0.47)],
    shoulder=(0.175, 0.0, 0.50), arm_len=0.30, arm_fwd=0, arm_in=0, arm_yaw=0, arm_mirror_sg=1,
    hip=(0.13, 0.0, 0.10), leg_len=0.34, leg_out=0, leg_flip=False, leg_mirror=True, leg_mirror_sg=1),
 "Basil3": dict(cx=0.10, hips=(0.03, 0.20), chest=(0.03, 0.48), neck=(0.02, 0.60), top=(0.0, 0.95),      # soft 3D body + the flat-sheet arm and leg
    tail=[(0.05, 0.12, 0.07), (-0.13, 0.22, 0.08), (-0.28, 0.28, 0.17), (-0.28, 0.29, 0.34), (-0.29, 0.28, 0.47)],
    shoulder=(0.185, -0.01, 0.535), arm_len=0.29, arm_fwd=0, arm_in=0, arm_yaw=0, arm_mirror_sg=1,
    hip=(0.145, -0.01, 0.26), leg_len=0.34, leg_out=0, leg_flip=False, leg_mirror=True, leg_mirror_sg=1),
 "Momo": dict(cx=0.10, hips=(0.03, 0.14), chest=(0.02, 0.42), neck=(0.0, 0.52), top=(0.0, 0.92),
    ear=((0.17, 0.0, 0.85), (0.20, 0.0, 0.98)),
    tail=[(-0.10, 0.18, 0.08), (-0.26, 0.17, 0.15), (-0.27, 0.17, 0.32), (-0.22, 0.17, 0.46), (-0.30, 0.17, 0.55)],
    shoulder=(0.165, -0.08, 0.46), arm_len=0.30, arm_fwd=35, arm_in=8, arm_thick=1.8,
    hip=(0.215, -0.06, 0.26), leg_len=0.34, leg_out=0, leg_flip=False, leg_slab=0.085),
}[name]
cx = CFG["cx"]
bpy.ops.wm.open_mainfile(filepath=os.path.join(pdir, "body.blend"))
S = bpy.context.scene; root = bpy.data.objects["ROOT"]
body = next(o for o in bpy.data.objects if o.type == 'MESH'); body.name = "Body"

def tex_of(o): return next(n.image for m in o.data.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
def fur(img):
    px = np.array(img.pixels[:], dtype=np.float32).reshape(-1, img.channels)[:, :3]
    lum = px.mean(1); sel = px[(lum > 0.25) & (lum < 0.80)]
    return np.median(sel, 0), px
body_fur, _ = fur(tex_of(body)); print("BODY FUR", body_fur.round(3))

def weld(o):
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(o.data); bm.free()
weld(body)

def load_part(part):
    with bpy.data.libraries.load(os.path.join(pdir, part + ".blend")) as (src, d):
        d.objects = [n for n in src.objects if n not in ("CAM", "SUN")]
    objs = [o for o in d.objects if o]
    for o in objs: S.collection.objects.link(o)
    bpy.context.view_layer.update()
    m = next(o for o in objs if o.type == 'MESH'); mw = m.matrix_world.copy()
    m.parent = None; m.matrix_world = Matrix(); m.data.transform(mw)
    for o in objs:
        if o is not m: bpy.data.objects.remove(o)
    weld(m)
    slab = CFG.get(part + "_slab")
    if slab is not None:           # the generator made a half shape on a flat back plate: drop the plate, mirror the front half to close it
        bm = bmesh.new(); bm.from_mesh(m.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > slab], context='VERTS')
        for e in bm.edges:
            if len(e.link_faces) == 1:
                for v in e.verts: v.co.y = slab
        D = max(slab - v.co.y for v in bm.verts if 0.2 < v.co.z < 0.35)
        dup = bmesh.ops.duplicate(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:])["geom"]
        for v in [g for g in dup if isinstance(g, bmesh.types.BMVert)]: v.co.y = slab + min(slab - v.co.y, D)
        bmesh.ops.reverse_faces(bm, faces=[g for g in dup if isinstance(g, bmesh.types.BMFace)])
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
        bm.to_mesh(m.data); bm.free(); m.data.update()
    img = tex_of(m); f, px = fur(img); gain = body_fur / np.maximum(f, 1e-3)      # match this part's fur colour to the body's
    lum = px.mean(1, keepdims=True); w = np.clip((0.86 - lum) / 0.12, 0, 1)
    px2 = np.clip(px * (1 - w) + body_fur * (0.96 + 0.08 * np.clip(lum / max(f.mean(), 1e-3) - 1, -0.5, 0.5)) * w, 0, 1)   # fur becomes the body's grey; pale paws stay
    full = np.array(img.pixels[:], dtype=np.float32).reshape(-1, img.channels); full[:, :3] = px2
    img.pixels.foreach_set(full.ravel()); img.pack(); print(part, "FUR", f.round(3), "gain", gain.round(2))
    return m

def place(m, joint, length, pivot_z, rot, flip_z180=False, side=1, want_in=True, force=None, thick=1.0):
    """Scale the part to `length`, put its pivot on `joint`, apply the rest rotation; mirror for the other side."""
    co = np.array([v.co[:] for v in m.data.vertices])
    if flip_z180: co[:, 0] *= -1; co[:, 1] *= -1
    top = co[co[:, 2] > pivot_z - 0.08]; piv = np.array([top[:, 0].mean(), top[:, 1].mean(), pivot_z])
    low = co[co[:, 2] < 0.15]; dx = low[:, 0].mean() - piv[0]
    mirror = (dx * side > 0) if want_in else False                           # the paw should lean inwards
    if force is not None: mirror = force
    co = (co - piv) * length
    co[:, 0] *= thick; co[:, 1] *= thick                                    # thicker or thinner without changing the length
    if mirror: co[:, 0] *= -1
    R = np.array(rot.to_3x3()); co = co @ R.T + np.array(joint)
    me = m.data.copy(); o = bpy.data.objects.new("x", me); S.collection.objects.link(o)
    me.vertices.foreach_set("co", co.ravel())
    if mirror:
        bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    me.update(); return o

arm_src = load_part("arm"); leg_src = load_part("leg")
parts = {}
for s, sg in ((".L", 1), (".R", -1)):
    sh = (cx + sg * CFG["shoulder"][0], CFG["shoulder"][1], CFG["shoulder"][2])
    rot = Matrix.Rotation(math.radians(-sg * CFG["arm_in"]), 4, 'Y') @ Matrix.Rotation(math.radians(-CFG["arm_fwd"]), 4, 'X') @ Matrix.Rotation(math.radians(sg * CFG.get("arm_yaw", 0)), 4, 'Z')
    a = place(arm_src, sh, CFG["arm_len"], CFG.get("arm_pivot", 0.90), rot, side=sg, force=(sg == CFG.get("arm_mirror_sg", -1)) if "arm_yaw" in CFG else None, thick=CFG.get("arm_thick", 1.0)); a.name = "Arm" + s
    hp = (cx + sg * CFG["hip"][0], CFG["hip"][1], CFG["hip"][2])
    l = place(leg_src, hp, CFG["leg_len"], 0.76, Matrix.Rotation(math.radians(sg * CFG["leg_out"]), 4, 'Z'), flip_z180=CFG.get("leg_flip", True), side=sg, want_in=False, force=(sg == CFG.get("leg_mirror_sg", -1)) if CFG.get("leg_mirror") else None); l.name = "Leg" + s
    parts[s] = (a, sh, l, hp)
bpy.data.objects.remove(arm_src); bpy.data.objects.remove(leg_src)

# skeleton
W = [body.matrix_world @ v.co for v in body.data.vertices]
def snap(p, r=0.07, it=3):
    p = Vector(p)
    for _ in range(it):
        near = [w for w in W if (w - p).length < r]
        if len(near) < 20: break
        p = sum(near, Vector()) / len(near)
    return p
tail = [Vector(CFG["tail"][0])] + [snap(p) for p in CFG["tail"][1:]]
print("TAIL", [tuple(round(c, 3) for c in p) for p in tail])
rig = bpy.data.objects.new("RIG", bpy.data.armatures.new("RIG")); S.collection.objects.link(rig)
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); eb = rig.data.edit_bones
def bone(n, a, b, parent=None, connect=False, deform=True):
    e = eb.new(n); e.head = Vector(a); e.tail = Vector(b); e.use_deform = deform
    if parent: e.parent = eb[parent]; e.use_connect = connect
P = lambda yz: (cx, yz[0], yz[1])
mid = ((CFG["hips"][0] + CFG["chest"][0]) / 2, (CFG["hips"][1] + CFG["chest"][1]) / 2)
bone("hips", P(CFG["hips"]), P(mid)); bone("spine", P(mid), P(CFG["neck"]), "hips", True); bone("head", P(CFG["neck"]), P(CFG["top"]), "spine", True)
for s, sg in ((".L", 1), (".R", -1)):
    if "ear" in CFG:
        m = lambda p: (cx + sg * p[0], p[1], p[2]); bone("ear" + s, m(CFG["ear"][0]), m(CFG["ear"][1]), "head")
    a, sh, l, hp = parts[s]
    lowest = lambda o: Vector(np.array([v.co[:] for v in o.data.vertices])[np.argsort([v.co.z for v in o.data.vertices])[:40]].mean(0))
    bone("arm" + s, sh, lowest(a), "spine", deform=False); bone("leg" + s, hp, (hp[0], hp[1], hp[2] - 0.7 * CFG["leg_len"]), "hips", deform=False)
for i in range(4): bone(f"tail{i+1}", tail[i], tail[i+1], f"tail{i}" if i else "hips", i > 0)
bpy.ops.object.mode_set(mode='OBJECT')
MW0 = body.matrix_world.copy()
for o in bpy.data.objects: o.select_set(False)
body.select_set(True); rig.select_set(True); bpy.context.view_layer.objects.active = rig
bpy.ops.object.parent_set(type='ARMATURE_AUTO')
body.parent = root; body.matrix_parent_inverse = Matrix(); body.matrix_world = MW0
vs = body.data.vertices; has = [v.index for v in vs if any(g.weight > 0 for g in v.groups)]
kd = kdtree.KDTree(len(has)); [kd.insert(vs[i].co, i) for i in has]; kd.balance(); unw = 0
for v in vs:
    if not any(g.weight > 0 for g in v.groups):
        unw += 1; j = kd.find(v.co)[1]
        for g in vs[j].groups: body.vertex_groups[g.group].add([v.index], g.weight, 'REPLACE')
print("UNWEIGHTED", unw, "of", len(vs))
rig.parent = root; rig.matrix_parent_inverse = root.matrix_world.inverted()
for s in (".L", ".R"):
    a, sh, l, hp = parts[s]
    for o, b in ((a, "arm" + s), (l, "leg" + s)):
        mw = o.matrix_world.copy(); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = b; o.matrix_world = mw
        for p in o.data.polygons: p.use_smooth = True
bpy.context.view_layer.update()
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=dst)

S.cycles.samples = 12; S.render.resolution_x = 560; S.render.resolution_y = 640
cam = S.camera; cam.data.ortho_scale = 1.3; R = math.radians
POSES = [("rest", {}),
 ("wave", {"arm.L": (-110, 0, 30), "head": (0, 0, 10), "tail2": (0, 0, 20), "tail3": (0, 0, 20)}),
 ("arms_up", {"arm.L": (-120, 0, 20), "arm.R": (-120, 0, -20), "leg.L": (-25, 0, 0)}),
 ("walk", {"arm.L": (-40, 0, 0), "arm.R": (35, 0, 0), "leg.L": (30, 0, 0), "leg.R": (-30, 0, 0), "spine": (6, 0, 0)}),
 ("lean", {"spine": (10, 0, -8), "head": (10, 0, -12), "tail1": (0, 20, 0), "tail2": (0, 25, 0), "arm.R": (-60, 0, -40), "ear.L": (0, 0, -20), "ear.R": (0, 0, 20)})]
from PIL import Image
ims = []
for pn, d in POSES:
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    for k, v in d.items():
        if k in rig.pose.bones: rig.pose.bones[k].rotation_euler = tuple(R(x) for x in v)
    for ang in (0, 60):
        t = R(ang); cam.location = (math.sin(t) * 5, -math.cos(t) * 5, 0.5); cam.rotation_euler = (R(90), 0, t)
        S.render.filepath = os.path.join(outdir, f"_{name}_j_{pn}_{ang}.png"); bpy.ops.render.render(write_still=True)
        ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (560 * 5, 640 * 2), "white")
for i, im in enumerate(ims): sh.paste(im, ((i // 2) * 560, (i % 2) * 640))
sh.save(os.path.join(outdir, f"{name}_jointed_test.jpg"), quality=88)
