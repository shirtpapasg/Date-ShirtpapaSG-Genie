"""Cut a rigged buddy's arms free from the body so they swing as separate pieces.
The arm faces (those the skeleton gave mostly to arm/hand) are split off, the hole on the body and the open
back of the arm are closed, and the new skin takes the colours found on the texture around the cut.
Usage: python3 -I free_arms.py NAME IN_rig.blend OUT.blend OUTDIR [threshold]"""
import bpy, bmesh, sys, math, os
import numpy as np
from mathutils import Vector
a = sys.argv[sys.argv.index(__file__) + 1:] if __file__ in sys.argv else sys.argv[-4:]
name, src, dst, outdir = a[:4]; TH = float(a[4]) if len(a) > 4 else 0.5
bpy.ops.wm.open_mainfile(filepath=src)
S = bpy.context.scene; body = bpy.data.objects["Mesh_0"]; rig = bpy.data.objects["RIG"]; me = body.data
img = next(n.image for m in me.materials for n in m.node_tree.nodes if n.type == 'TEX_IMAGE' and n.image)
IW, IH = img.size; PX = np.array(img.pixels[:], dtype=np.float32).reshape(IH, IW, -1)[:, :, :3]
lin = lambda c: np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)
def texel(uv):
    x = int(uv[0] % 1.0 * IW) % IW; y = int(uv[1] % 1.0 * IH) % IH
    c = PX[max(0, y-2):y+3, max(0, x-2):x+3].reshape(-1, 3).mean(0)
    return lin(c) if img.colorspace_settings.name == 'sRGB' else c

gi = {g.name: g.index for g in body.vertex_groups}
PATCH_SLOT = len(me.materials)
bm = bmesh.new(); bm.from_mesh(me)
dl = bm.verts.layers.deform.verify(); uvl = bm.loops.layers.uv.verify()
col = bm.verts.layers.float_color.new("PatchCol"); il = bm.verts.layers.int.new("arm_island")
shapes = [bm.verts.layers.shape[k] for k in bm.verts.layers.shape.keys()]
bm.verts.ensure_lookup_table()
patch_faces = []; island_of = {}
def close(loop_edges, tag, isl=0):
    """Fill an open rim with smooth new skin; colours spread inwards from the rim."""
    rim = {v for e in loop_edges for v in e.verts}
    for v in rim:
        v[col] = (*texel(next(l for l in v.link_loops)[uvl].uv), 1.0)
    r = bmesh.ops.holes_fill(bm, edges=loop_edges, sides=0)
    faces = r["faces"]
    faces = bmesh.ops.triangulate(bm, faces=faces)["faces"]
    for _ in range(3):
        inner = list({e for f in faces for e in f.edges if not all(v in rim for v in e.verts) or len([g for g in e.link_faces if g in set(faces)]) == 2})
        fs = set(faces)
        inner = [e for e in inner if all(g in fs for g in e.link_faces)]
        if not inner: break
        before = set(bm.faces)
        bmesh.ops.subdivide_edges(bm, edges=inner, cuts=1, use_grid_fill=False)
        faces = [f for f in bm.faces if f in fs or f not in before]
        faces = bmesh.ops.triangulate(bm, faces=[f for f in faces if f.is_valid])["faces"] if any(len(f.verts) > 3 for f in faces if f.is_valid) else [f for f in faces if f.is_valid]
        faces = [f for f in bm.faces if f.is_valid and (f in set(faces) or f not in before)]
    new = {v for f in faces for v in f.verts} - rim
    nb = {v: [e.other_vert(v) for e in v.link_edges if e.other_vert(v) in new or e.other_vert(v) in rim] for v in new}
    for _ in range(60):
        pos = {v: sum((o.co for o in n), Vector()) / len(n) for v, n in nb.items() if n}
        cc = {v: np.mean([o[col][:3] for o in n], 0) for v, n in nb.items() if n}
        for v in pos: v.co = pos[v]; v[col] = (*cc[v], 1.0)
    for v in new:
        for sl in shapes: v[sl] = v.co
    for f in faces: f.material_index = PATCH_SLOT; f.smooth = True
    for v in new: v[il] = isl
    print(tag, "rim", len(rim), "new verts", len(new), "faces", len(faces))
    return new

for s in (".L", ".R"):
    ga, gh = gi["arm" + s], gi["hand" + s]
    A = {v for v in bm.verts if v[dl].get(ga, 0) + v[dl].get(gh, 0) > TH}
    F = [f for f in bm.faces if all(v in A for v in f.verts)]
    # keep the biggest connected piece only
    fs = set(F); seen = set(); best = []
    for f in F:
        if f in seen: continue
        comp = []; st = [f]; seen.add(f)
        while st:
            g = st.pop(); comp.append(g)
            for e in g.edges:
                for h in e.link_faces:
                    if h in fs and h not in seen: seen.add(h); st.append(h)
        if len(comp) > len(best): best = comp
    F = best; fs = set(F)
    rim_pos = {tuple(round(c, 6) for c in v.co) for f in F for e in f.edges if any(h not in fs for h in e.link_faces) for v in e.verts}
    r = bmesh.ops.split(bm, geom=F)
    arm_faces = [g for g in r["geom"] if isinstance(g, bmesh.types.BMFace)]
    afs = set(arm_faces)
    arm_rim = [e for f in arm_faces for e in f.edges if len(e.link_faces) == 1]
    arm_rim = list(set(arm_rim))
    body_rim = [e for e in bm.edges if len(e.link_faces) == 1 and e not in set(arm_rim)
                and all(tuple(round(c, 6) for c in v.co) in rim_pos for v in e.verts)]
    print(name, s, "arm faces", len(arm_faces), "arm rim", len(arm_rim), "body rim", len(body_rim))
    tagv = 1 if s == '.L' else 2
    for f in arm_faces:
        for v in f.verts: v[il] = tagv
    close(arm_rim, "arm" + s, tagv)
    close(body_rim, "body" + s, 0)
# weights: arm pieces follow only their own arm and hand; everything else lets go of the arms
for v in bm.verts:
    d = v[dl]; s = {1: '.L', 2: '.R'}.get(v[il])
    keep = {gi["arm" + s], gi["hand" + s]} if s else set(gi.values()) - {gi[n + t] for n in ("arm", "hand") for t in (".L", ".R")}
    w = {k: d[k] for k in d.keys() if k in keep and d[k] > 0}
    d.clear()
    if not w: w = {gi["arm" + s] if s else gi["spine"]: 1.0}
    t = sum(w.values())
    for k, x in w.items(): d[k] = x / t
bm.normal_update(); bm.to_mesh(me); bm.free()
# second material for the new skin: same look, colour from the stored vertex colours
m0 = next(m for m in me.materials if any(n.type == 'TEX_IMAGE' and n.image for n in m.node_tree.nodes)); m1 = m0.copy(); m1.name = m0.name + "_patch"; me.materials.append(m1)
nt = m1.node_tree; bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
for l in list(bsdf.inputs["Base Color"].links): nt.links.remove(l)
at = nt.nodes.new("ShaderNodeAttribute"); at.attribute_name = "PatchCol"; at.attribute_type = 'GEOMETRY'
nt.links.new(at.outputs["Color"], bsdf.inputs["Base Color"])
bpy.ops.wm.save_as_mainfile(filepath=dst)

S.cycles.samples = 12; S.render.resolution_x = 560; S.render.resolution_y = 640
cam = S.camera; cam.data.ortho_scale = 1.3; R = math.radians
for o in bpy.data.objects:
    if o.type == 'MESH' and o.data.shape_keys:
        o.data.shape_keys.animation_data_clear()
        for k in o.data.shape_keys.key_blocks: k.value = 0
POSES = [("rest", {}),
 ("wave", {"arm.L": (-80, 0, 40), "hand.L": (-20, 0, 0), "head": (0, 0, 10)}),
 ("arms_up", {"arm.L": (-90, 0, 30), "arm.R": (-90, 0, -30)}),
 ("out", {"arm.L": (-30, 0, 60), "arm.R": (-30, 0, -60)})]
from PIL import Image
ims = []
for pn, d in POSES:
    for pb in rig.pose.bones: pb.rotation_mode = 'XYZ'; pb.rotation_euler = (0, 0, 0)
    for k, v in d.items(): rig.pose.bones[k].rotation_euler = tuple(R(x) for x in v)
    for ang in (0, 60):
        t = R(ang); cam.location = (math.sin(t)*5, -math.cos(t)*5, 0.5); cam.rotation_euler = (R(90), 0, t)
        S.render.filepath = os.path.join(outdir, f"_{name}_fa_{pn}_{ang}.png"); bpy.ops.render.render(write_still=True)
        ims.append(Image.open(S.render.filepath).convert("RGB"))
sh = Image.new("RGB", (560*4, 640*2), "white")
for i, im in enumerate(ims): sh.paste(im, ((i//2)*560, (i%2)*640))
sh.save(os.path.join(outdir, f"{name}_free_arms_test.jpg"), quality=88)
