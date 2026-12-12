"""Give the game-ready Basil a real jaw that opens. The mouth line is where the teal snout meets the cream ruff, as on the
teacher's sheet (the ruff is his lower jaw). The line is found from the skin colours and fitted with a plane; the head skin
is cut along that plane from the snout tip back to a hinge inside the head; everything under the cut follows a new 'Jaw'
bone (child of Head), fading out towards the hinge and down the ruff so the skin does not tear. A dark mouth inside
(roof and floor) and a pink tongue are added. No teeth.
Usage: python3 -I game_jaw.py IN.blend OUT.blend OUT.glb"""
import bpy, sys, math, bmesh, os, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
src, out, glb = [x for x in sys.argv if x.endswith((".blend", ".glb"))][-3:]
E = lambda k, d: float(os.environ.get(k, d))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
body = next(o for o in bpy.data.objects if o.type == 'MESH' and o.name != 'BackSpikes'); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
me = body.data; MW = body.matrix_world.copy(); MWi = MW.inverted(); V = [MW @ v.co for v in me.vertices]; tris = [tuple(p.vertices) for p in me.polygons]
zs = [v.z for v in V]; H = max(zs) - min(zs); xc = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x
hg = body.vertex_groups["Head"].index; hw = [next((g.weight for g in v.groups if g.group == hg), 0.0) for v in me.vertices]
hv = [V[i] for i in range(len(V)) if hw[i] > 0.6]; tip = min(hv, key=lambda p: p.y + abs(p.x - xc) * 3); hz1 = max(p.z for p in hv)
bvh = BVHTree.FromPolygons(V, tris); img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; PX = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4)[:, :, :3]; uvl = me.uv_layers.active.data
def colour_at(loc, fi):
    p = me.polygons[fi]; w = poly_3d_calc([V[i] for i in p.vertices], loc); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); return PX[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
# 1. the teal / cream border on the front of the snout
border = []
for k in range(-20, 21):
    x = xc + k * 0.012 * H; seen_teal = False
    for i in range(260):
        z = tip.z + 0.22 * H - i * 0.0015 * H; h = bvh.ray_cast(Vector((x, -5.0, z)), Vector((0, 1, 0)))
        if h[0] is None: continue
        c = colour_at(h[0], h[2]); cream = c[0] > 0.75 and c[2] > 0.6
        if not cream: seen_teal = True
        elif seen_teal: border.append(h[0].copy()); break
B = np.array([[p.x - xc, p.y, p.z] for p in border]); cen = B[np.abs(B[:, 0]) < 0.10 * H]
A = np.column_stack([np.ones(len(cen)), cen[:, 1]]); (a0, b0), *_ = np.linalg.lstsq(A, cen[:, 2], rcond=None); a0 += E("LIFT", 0.004) * H
pz = lambda y: a0 + b0 * y; res = B[:, 2] - pz(B[:, 1])
print("MOUTH LINE: %d border points; plane z = %.3f %+.3f * y (slope %.1f degrees); at the snout tip z %.3f; fit error in the middle %.1f mm, at the sides up to %.1f mm" % (len(B), a0, b0, math.degrees(math.atan(b0)), pz(tip.y), np.abs(res[np.abs(B[:, 0]) < 0.10 * H]).max() * 1000, np.abs(res).max() * 1000))
yh = tip.y + E("DEPTH", 0.20) * H; hinge = Vector((xc, yh, pz(yh))); n_w = Vector((0, -b0, 1)).normalized(); print("HINGE: %.3f behind the snout tip, at y %.3f z %.3f" % (yh - tip.y, yh, hinge.z))
# 2. the bone
bpy.context.view_layer.objects.active = rig; rig.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); Ri = rig.matrix_world.inverted()
eb = rig.data.edit_bones.new("Jaw"); eb.head = Ri @ hinge; eb.tail = Ri @ Vector((xc, tip.y, pz(tip.y) - 0.01 * H)); eb.parent = rig.data.edit_bones["Head"]; eb.use_connect = False; bpy.ops.object.mode_set(mode='OBJECT')
jg = body.vertex_groups.new(name="Jaw").index
# 3. cut the skin along the plane, in front of the hinge
bm = bmesh.new(); bm.from_mesh(me); bm.verts.ensure_lookup_table(); dl = bm.verts.layers.deform.verify()
wco = lambda v: MW @ v.co; side = lambda p: (p.z - pz(p.y))
reg_f = [f for f in bm.faces if all(wco(v).y < yh and abs(side(wco(v))) < 0.30 * H and v[dl].get(hg, 0) > 0.2 for v in f.verts)]
geom = list({v for f in reg_f for v in f.verts}) + list({e for f in reg_f for e in f.edges}) + reg_f
r = bmesh.ops.bisect_plane(bm, geom=geom, dist=1e-7, plane_co=MWi @ hinge, plane_no=(MW.to_3x3().transposed() @ n_w).normalized(), clear_inner=False, clear_outer=False)
cut_e = [g for g in r["geom_cut"] if isinstance(g, bmesh.types.BMEdge)]; n_cut = len(cut_e)
bmesh.ops.split_edges(bm, edges=cut_e); bm.verts.ensure_lookup_table(); bm.faces.ensure_lookup_table()
onp = [v for v in bm.verts if abs(side(wco(v))) < 2e-4 * H and wco(v).y < yh + 1e-4 and v[dl].get(hg, 0) > 0.2 and abs(wco(v).x - xc) < 0.5 * H]
def is_low(v):
    cs = [side(MW @ f.calc_center_median()) for f in v.link_faces]; return (sum(cs) / len(cs)) < 0 if cs else False
low_lip = [v for v in onp if is_low(v)]; up_lip = [v for v in onp if not is_low(v)]
sm = lambda t: 0.0 if t <= 0 else 1.0 if t >= 1 else t * t * (3 - 2 * t)
FY = E("FALL_Y", 0.07) * H; D0 = E("FULL_DEPTH", 0.035) * H; D1 = E("ZERO_DEPTH", 0.17) * H
def jaw_w(p, lip=False):
    fy = sm((yh - p.y) / FY); d = max(0.0, pz(p.y) - p.z); fz = 1.0 if lip else 1 - sm((d - D0) / (D1 - D0)); return fy * fz
lowset = set(low_lip); nj = 0
for v in bm.verts:
    p = wco(v)
    if p.y >= yh or v[dl].get(hg, 0) <= 0.02: continue
    if v in lowset: w = jaw_w(p, True)
    elif side(p) < -2e-4 * H and v not in up_lip: w = jaw_w(p)
    else: continue
    if w <= 0: continue
    dv = v[dl]
    for k in list(dv.keys()): dv[k] = dv[k] * (1 - w)
    dv[jg] = w; nj += 1
lip_pts = sorted({(round(wco(v).x, 5), round(wco(v).y, 5), round(wco(v).z, 5)) for v in up_lip}); lip_pts = [Vector(p) for p in lip_pts]
bm.to_mesh(me); bm.free(); me.update()
print("CUT: %d cut edges | upper lip points %d, lower lip points %d | %d skin points follow the jaw | mouth width %.3f = %.1f%% of height" % (n_cut, len(up_lip), len(low_lip), nj, lip_pts[-1].x - lip_pts[0].x, (lip_pts[-1].x - lip_pts[0].x) / H * 100))
# 4. the inside of the mouth and the tongue (their own object, so the skin material is untouched)
mb = bmesh.new(); grp = {}
def add_poly(pts, flip):
    vs = [mb.verts.new(p) for p in pts]; f = mb.faces.new(vs[::-1] if flip else vs); return vs, f
inner = [p.lerp(Vector((xc, p.y, p.z)), 0.0) for p in lip_pts]
roof_v, roof_f = add_poly([p + n_w * 0.0005 * H for p in inner], False); floor_v, floor_f = add_poly([p - n_w * 0.0005 * H for p in inner], True)
roof_f.material_index = 0; floor_f.material_index = 1
depth = yh - tip.y; half = max(abs(p.x - xc) for p in lip_pts if p.y < tip.y + 0.5 * depth); tc = Vector((xc, tip.y + 0.50 * depth, pz(tip.y + 0.50 * depth))); t_y = Vector((0, 1, b0)).normalized()
rx, ry, rz = E("TONGUE_W", 0.62) * half, 0.36 * depth, 0.030 * H; tv = []; SEG, RG = 20, 6
for rr in range(RG):
    ph = (rr / RG) * math.pi / 2; ring = [mb.verts.new(tc + Vector((1, 0, 0)) * (rx * math.cos(ph) * math.cos(2 * math.pi * j / SEG)) + t_y * (ry * math.cos(ph) * math.sin(2 * math.pi * j / SEG)) + n_w * (rz * math.sin(ph) - 0.002 * H)) for j in range(SEG)]; tv.append(ring)
apex = mb.verts.new(tc + n_w * (rz - 0.002 * H)); tf = []
for rr in range(RG - 1):
    for j in range(SEG): tf.append(mb.faces.new((tv[rr][j], tv[rr][(j + 1) % SEG], tv[rr + 1][(j + 1) % SEG], tv[rr + 1][j])))
for j in range(SEG): tf.append(mb.faces.new((tv[-1][j], tv[-1][(j + 1) % SEG], apex)))
for f in tf: f.material_index = 2; f.smooth = True
bmesh.ops.triangulate(mb, faces=[roof_f, floor_f]); mm = bpy.data.meshes.new("Mouth"); mb.verts.ensure_lookup_table(); mb.verts.index_update()
roof_i = [v.index for v in roof_v]; floor_i = [v.index for v in floor_v]; tong_i = [v.index for ring in tv for v in ring] + [apex.index]; pos = [v.co.copy() for v in mb.verts]; mb.to_mesh(mm); mb.free()
mo = bpy.data.objects.new("Mouth", mm); scn.collection.objects.link(mo)
for nm, colr, rough in (("MouthRoof", (0.20, 0.035, 0.05), 0.7), ("MouthFloor", (0.36, 0.07, 0.09), 0.7), ("Tongue", (0.93, 0.36, 0.45), 0.45)):
    m = bpy.data.materials.new(nm); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value = (*colr, 1); b.inputs["Roughness"].default_value = rough; mm.materials.append(m)
gh = mo.vertex_groups.new(name="Head"); gj = mo.vertex_groups.new(name="Jaw")
gh.add(roof_i, 1.0, 'REPLACE')
for i in floor_i + tong_i:
    w = jaw_w(pos[i], True); gj.add([i], w, 'REPLACE'); gh.add([i], 1 - w, 'REPLACE')
mo.parent = rig; mo.matrix_parent_inverse = rig.matrix_world.inverted(); md = mo.modifiers.new("Armature", 'ARMATURE'); md.object = rig
print("MOUTH INSIDE: depth %.3f, tongue %.3f wide x %.3f long x %.3f high" % (depth, 2 * rx, 2 * ry, rz))
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
