"""Swap a one-piece buddy's arms for the separately generated arm pieces.
Input is the model whose arms were already cut free (free_arms.py: arm skin tagged 'arm_island', body patched).
The old arm skin is deleted; the new arm pieces (taken from the jointed model) are scaled to the old arm's length,
placed on the old shoulder joints along the old arm direction, and attached to the arm bones as rigid pieces.
The arms get two joints each (shoulder = arm bone, elbow = hand bone) and bend smoothly at the elbow.
Usage: python3 -I new_arms.py CUT_MODEL.blend JOINTED.blend OUT.blend OUT.jpg LENGTH THICKNESS FORWARD_DEG OUT_DEG"""
import bpy, bmesh, sys, math
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
src, jointed, dst, out = a[:4]; LEN, THICK, FWD, OUT = (float(x) for x in a[4:8])
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); S = bpy.context.scene
rig = bpy.data.objects["RIG"]; body = bpy.data.objects["Mesh_0"]; body.name = "Body"
bm = bmesh.new(); bm.from_mesh(body.data); il = bm.verts.layers.int["arm_island"]
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v[il] != 0], context='VERTS'); bm.to_mesh(body.data); bm.free(); body.data.update()
with bpy.data.libraries.load(jointed) as (s_, d_): d_.objects = [n for n in s_.objects if n in ("Arm.L", "Arm.R", "RIG")]
imp = {o.name.split(".0")[0] if o.name.startswith("RIG") else o.name: o for o in d_.objects if o}
for o in imp.values(): S.collection.objects.link(o)
bpy.context.view_layer.update()
jr = next(o for o in imp.values() if o.type == 'ARMATURE')
info = {}
for s in (".L", ".R"):
    o = next(v for k, v in imp.items() if k.startswith("Arm" + s)); J = jr.matrix_world @ jr.pose.bones["arm" + s].head
    mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = Matrix(); o.data = o.data.copy(); o.data.transform(mw)
    far = max((v.co for v in o.data.vertices), key=lambda p: (p - J).length).copy(); info[s] = (o, J, far)
bpy.data.objects.remove(jr)
import numpy as np
def fur(img):
    px = np.array(img.pixels[:], dtype=np.float32).reshape(-1, img.channels)[:, :3]; lum = px.mean(1)
    return np.median(px[(lum > 0.25) & (lum < 0.80)], 0)
tex = lambda ob: next(n.image for m in ob.data.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
bf = fur(tex(body)); done = set()
ss = lambda t: (lambda u: u * u * (3 - 2 * u))(max(0.0, min(1.0, t)))
plan = {}
for s, sg in ((".L", 1), (".R", -1)):
    o, J, far = info[s]
    img = tex(o)
    if img.name not in done:                                  # arm fur takes the body's fur colour; pale paws stay pale
        done.add(img.name); full = np.array(img.pixels[:], dtype=np.float32).reshape(-1, img.channels); px = full[:, :3]
        lum = px.mean(1, keepdims=True); f = fur(img); w = np.clip((0.86 - lum) / 0.12, 0, 1)
        full[:, :3] = np.clip(px * (1 - w) + bf * (0.96 + 0.08 * np.clip(lum / max(f.mean(), 1e-3) - 1, -0.5, 0.5)) * w, 0, 1)
        img.pixels.foreach_set(full.ravel()); img.pack()
    Sh = rig.matrix_world @ rig.pose.bones["arm" + s].head
    d = (Matrix.Rotation(math.radians(sg * OUT), 4, 'Y') @ Matrix.Rotation(math.radians(-FWD), 4, 'X')) @ Vector((0, 0, -1))   # hangs down, a little forward and out
    ax = (far - J).normalized(); k = LEN / (far - J).length
    Rq = ax.rotation_difference(d).to_matrix().to_4x4()
    for v in o.data.vertices:                                 # length to LEN; thickness scaled separately
        r = v.co - J; t = r.dot(ax); perp = r - ax * t
        v.co = Sh + Rq @ (ax * t * k + perp * k * THICK)
    o.data.update(); o.name = "Arm" + s
    plan[s] = (o, Sh, d)
ri = rig.matrix_world.inverted(); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); eb = rig.data.edit_bones
for s in (".L", ".R"):                                        # two joints: shoulder (arm) and elbow (hand)
    o, Sh, d = plan[s]; A, Hb = eb["arm" + s], eb["hand" + s]
    Hb.use_connect = False
    A.head = ri @ Sh; A.tail = ri @ (Sh + d * LEN * 0.48); Hb.head = A.tail; Hb.tail = ri @ (Sh + d * LEN); Hb.parent = A; Hb.use_connect = True
    A.align_roll(Vector((0, 1, 0))); Hb.align_roll(Vector((0, 1, 0))); A.use_deform = Hb.use_deform = True
bpy.ops.object.mode_set(mode='OBJECT')
for s in (".L", ".R"):
    o, Sh, d = plan[s]; ga = o.vertex_groups.new(name="arm" + s); gh = o.vertex_groups.new(name="hand" + s)
    for v in o.data.vertices:
        w = ss(((v.co - Sh).dot(d) / LEN - 0.36) / 0.24); ga.add([v.index], 1 - w, 'REPLACE'); gh.add([v.index], w, 'REPLACE')
    o.parent = rig; o.parent_type = 'OBJECT'; o.matrix_world = Matrix(); md = o.modifiers.new("Armature", 'ARMATURE'); md.object = rig
    for p_ in o.data.polygons: p_.use_smooth = True
    print("Arm" + s, "length", LEN, "shoulder", tuple(round(c, 3) for c in Sh))
bpy.context.view_layer.update(); bpy.ops.file.pack_all(); bpy.ops.wm.save_as_mainfile(filepath=dst)
for ob in bpy.data.objects:
    if ob.type == 'MESH' and ob.data.shape_keys:
        ob.data.shape_keys.animation_data_clear()
        for kb in ob.data.shape_keys.key_blocks: kb.value = 0
cam = S.camera; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 1.3; S.cycles.samples = 12; S.render.resolution_x = 520; S.render.resolution_y = 600; R = math.radians
from PIL import Image
POSES = [("rest", {}), ("wave", {"arm.L": (-120, 0, -25), "hand.L": (-45, 0, 0), "head": (0, 0, 8)}), ("bend", {"arm.L": (-35, 0, 0), "hand.L": (-80, 0, 0), "arm.R": (-35, 0, 0), "hand.R": (-80, 0, 0)}), ("swing", {"arm.L": (-35, 0, 0), "hand.L": (-15, 0, 0), "arm.R": (30, 0, 0), "hand.R": (-10, 0, 0)})]
ims = []
for pn, d in POSES:
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    for kk, v in d.items(): rig.pose.bones[kk].rotation_euler = tuple(R(x) for x in v)
    for ang in (0, 60):
        t = R(ang); cam.location = (math.sin(t) * 5, -math.cos(t) * 5, 0.5); cam.rotation_euler = (R(90), 0, t)
        S.render.filepath = "/home/user/render_scratch/_na.png"; bpy.ops.render.render(write_still=True); ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (520 * 4, 1200)); [sh.paste(im, ((i // 2) * 520, (i % 2) * 600)) for i, im in enumerate(ims)]; sh.save(out, quality=88)
