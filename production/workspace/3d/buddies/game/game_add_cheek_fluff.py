"""Add volume under a buddy's cheeks and chin as its own piece (Pip, from the teacher's four-legged chinchilla drawing:
full cheeks running into a fluffy chest, no hollow under the muzzle). Two cheek pouches and one chest ruff are built as
soft rounded shapes, set partly inside the head so only their lower and outer parts show, coloured from his own skin
picture at the cheek and at the chin, and tied to the Head and neck bones so they follow his head in any pose. His skin
is not touched (pushing the skin itself tore it: the skin is folded inside where the head meets the body).
Usage: python3 -I game_add_cheek_fluff.py IN.blend OUT.blend   (env: POUCH=x,y,z,rx,ry,rz  RUFF=y,z,rx,ry,rz)"""
import bpy, bmesh, sys, os, math, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
src, out = sys.argv[-2:]; PO = [float(v) for v in (os.environ.get("POUCH", "none").replace("none", "0.24,-0.20,0.99,0.21,0.22,0.15")).split(",")]; RU = [float(v) for v in os.environ.get("RUFF", "-0.26,0.94,0.26,0.17,0.14").split(",")]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene; rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); me = body.data
old = bpy.data.objects.get("Pip_Chin")
if old: bpy.data.objects.remove(old)
MW = body.matrix_world; V = [MW @ v.co for v in me.vertices]; bvh = BVHTree.FromPolygons(V, [tuple(p.vertices) for p in me.polygons]); cx = (rig.matrix_world @ rig.data.bones["neck"].head_local).x
img = next(i for i in bpy.data.images if i.name == "Image_0"); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[..., :3]; uvl = me.uv_layers[0].data
def skin(origin, direction):
    h = bvh.ray_cast(Vector(origin), Vector(direction)); p = me.polygons[h[2]]; w = poly_3d_calc([V[i] for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); return px[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
grey = np.median([skin((cx + 2, -0.15 + dy, 1.10 + dz), (-1, 0, 0)) for dy in (-0.06, 0, 0.06) for dz in (-0.04, 0, 0.04)], axis=0); white = np.median([skin((cx + dx, -2, 0.80 + dz), (0, 1, 0)) for dx in (-0.08, 0, 0.08) for dz in (-0.04, 0, 0.04)], axis=0)
bm = bmesh.new(); col = bm.loops.layers.color.new("Col"); dl = bm.verts.layers.deform.verify(); rng = np.random.default_rng(7)
def blob(c, r, colour, wts):
    b2 = bmesh.new(); bmesh.ops.create_uvsphere(b2, u_segments=28, v_segments=18, radius=1.0); tmp = bpy.data.meshes.new("t"); b2.to_mesh(tmp); b2.free(); n0 = len(bm.verts); bm.from_mesh(tmp); bpy.data.meshes.remove(tmp); bm.verts.ensure_lookup_table()
    for v in bm.verts[n0:]:
        d = v.co.normalized(); bump = 1 + 0.035 * math.sin(7 * d.x + 3 * d.z) * math.cos(5 * d.y + 2 * d.x)          # a little unevenness, so it reads as fluff and not as a ball
        v.co = Vector((c[0] + d.x * r[0] * bump, c[1] + d.y * r[1] * bump, c[2] + d.z * r[2] * bump))
        for g, w in wts.items(): v[dl][g] = w
        for l in v.link_loops: l[col] = (*colour, 1.0)
ob = bpy.data.objects.new("Pip_Chin", bpy.data.meshes.new("Pip_Chin")); scn.collection.objects.link(ob); RB = dict((k, float(v)) for k, v in (x.split(":") for x in os.environ.get("RUFF_BONES", "Head:0.55,neck:0.45").split(",")))          # which bones the chest fluff follows
gi = {n: ob.vertex_groups.new(name=n).index for n in set(("Head", "neck")) | set(RB)}
if os.environ.get("POUCH", "") != "none":
    for sg in (-1, 1): blob((cx + sg * PO[0], PO[1], PO[2]), PO[3:6], grey, {gi["Head"]: 1.0})
blob((cx, RU[0], RU[1]), RU[2:5], white, {gi[k]: v for k, v in RB.items()})
for f in bm.faces: f.smooth = True
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); bm.to_mesh(ob.data); bm.free()
tail = next((o for o in bpy.data.objects if o.type == 'MESH' and "Tail" in o.name), None); mat = tail.data.materials[0] if tail and tail.data.materials else None
if mat is None:
    mat = bpy.data.materials.new("Fluff"); mat.use_nodes = True; a = mat.node_tree.nodes.new("ShaderNodeVertexColor"); a.layer_name = "Col"; mat.node_tree.links.new(a.outputs["Color"], mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"])
ob.data.materials.append(mat); ob.parent = rig; ob.matrix_parent_inverse = rig.matrix_world.inverted();          # keep its own size and place: the skeleton object is scaled to a hundredth
md = ob.modifiers.new("Armature", 'ARMATURE'); md.object = rig
bpy.context.view_layer.update(); _z = [(ob.matrix_world @ v.co) for v in ob.data.vertices]
print("CHIN FLUFF: chest ruff %.0f x %.0f x %.0f mm, white %s | %d points, follows %s | in the scene it spans x %.2f..%.2f, y %.2f..%.2f, z %.2f..%.2f | material %s" % (2000 * RU[2], 2000 * RU[3], 2000 * RU[4], [round(float(v), 2) for v in white], len(ob.data.vertices), RB, min(p.x for p in _z), max(p.x for p in _z), min(p.y for p in _z), max(p.y for p in _z), min(p.z for p in _z), max(p.z for p in _z), mat.name))
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE")
