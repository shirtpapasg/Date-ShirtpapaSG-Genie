"""Give the game-ready Pip the three things the delivered model lacks:
1. MUZZLE pushed out to the amount measured on the teacher's sheet (nose tip in front of the face at eye level).
2. NOSE repainted as one clean pink rounded triangle of the size measured on the sheet; stray pink around it removed.
3. TAIL: a big fluffy tail centred behind him, rising from the base of his back and curling over at the top, with four
   tail bones. Its curve (distance behind the back, height, thickness; all as shares of his height) was READ OFF the
   T-pose side view by eye, because the automatic trace failed; it is not a pixel measurement.
Usage: python3 -I game_pip_parts.py IMPORT.blend REF.json OUT.blend OUT.glb"""
import bpy, sys, os, math, json, bmesh, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.interpolate import poly_3d_calc
src, rj, out, glb = sys.argv[-4:]; REF = json.load(open(rj)); E = lambda k, d: float(os.environ.get(k, d))
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
for o in list(bpy.data.objects):
    if (o.type == 'MESH' and len(o.vertex_groups) == 0) or o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
me = body.data; MW = body.matrix_world.copy(); MWi = MW.inverted(); V = [MW @ v.co for v in me.vertices]; tris = [tuple(p.vertices) for p in me.polygons]
zs = [p.z for p in V]; H = max(zs) - min(zs); z0 = min(zs); xc = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x
img = next(i for i in bpy.data.images if i.size[0] > 0); W_, H_ = img.size; px = np.array(img.pixels[:], dtype=np.float32).reshape(H_, W_, 4); rgb = px[..., :3]; uvl = me.uv_layers[0].data
def bv(): return BVHTree.FromPolygons(V, tris)
bvh = bv()
def front(x, z):
    h = bvh.ray_cast(Vector((x, -5, z)), Vector((0, 1, 0)))
    if h[0] is None: return None
    p = me.polygons[h[2]]; w = poly_3d_calc([V[i] for i in p.vertices], h[0]); uv = sum((uvl[li].uv * w[k] for k, li in enumerate(p.loop_indices)), Vector((0, 0))); return h[0], rgb[int(uv.y % 1 * (H_ - 1)), int(uv.x % 1 * (W_ - 1))]
# ---- where his nose is now (pink on the front of the head)
hits = []
for iz in range(140):
    for ix in range(-30, 31):
        r = front(xc + ix * 0.004 * H, z0 + (0.55 + 0.30 * iz / 139) * H)
        if r and r[1][0] - r[1][1] > 0.07 and r[1][0] > 0.6: hits.append(r[0])
N = sum(hits, Vector()) / len(hits); N.x = xc; fw = lambda z: front(xc, z)[0].y
m = REF["muzzle"]; eye_z = N.z + m["nose_below_eye"] * H; now = fw(eye_z) - fw(N.z); want = m["protrusion"] * H
print("NOSE now: %d pink points, centre z %.3f (%.1f%% of his height) | eye level z %.3f | muzzle sticks out %.3f now, sheet says %.3f (%.3f of his height)" % (len(hits), N.z, (N.z - z0) / H * 100, eye_z, now, want, m["protrusion"]))
# ---- 1. muzzle
push = E("MUZZLE_PUSH", max(0.0, want - now) / H) * H; SX, SU, SD = E("M_SX", 0.060) * H, E("M_SU", 0.030) * H, E("M_SD", 0.045) * H; hg = body.vertex_groups["Head"].index; moved = 0
for i, v in enumerate(me.vertices):
    p = V[i]
    if p.y > N.y + 0.25 * H or abs(p.z - N.z) > 0.2 * H or abs(p.x - xc) > 0.25 * H: continue
    dz = p.z - N.z; f = math.exp(-0.5 * ((p.x - xc) / SX) ** 2) * math.exp(-0.5 * (dz / (SU if dz > 0 else SD)) ** 2) * min(1.0, max(0.0, (N.y + 0.25 * H - p.y) / (0.12 * H)))
    if push * f > 1e-5: q = p + Vector((0, -push * f, 0)); v.co = MWi @ q; V[i] = q; moved += 1
me.update(); bvh = bv(); N.y = fw(N.z); after = fw(eye_z) - fw(N.z); hollow = fw(N.z - 0.07 * H) - fw(N.z)
print("MUZZLE: pushed %.3f, %d points moved | now sticks out %.3f in front of the face at eye level (target %.3f) and %.3f in front of the hollow under it (sheet %.3f)" % (push, moved, after, want, hollow, m["nose_ahead_of_chin"] * H))
# ---- 2. nose: one clean pink rounded triangle; stray pink removed
sheet = np.asarray(__import__("PIL.Image", fromlist=["Image"]).open(os.path.join(os.path.dirname(os.path.abspath(rj)), "..", "..", "refs", "pip_turnaround_sheet.png")).convert("RGB")).astype(np.float32) / 255
sf = sheet[:, :sheet.shape[1] // 3]; pk = (sf[..., 0] > 0.7) & (sf[..., 0] - sf[..., 1] > 0.1) & (sf[..., 0] - sf[..., 2] > 0.03); pk[:int(sf.shape[0] * 0.3)] = False; pk[int(sf.shape[0] * 0.6):] = False
cand = sf[pk]; sat = cand[:, 0] - cand[:, 1]; pink_c = np.median(cand[sat >= np.percentile(sat, 60)], axis=0)
nw, nh = REF["nose"]["width"] * H * E("NOSE_GAIN", 1.0), REF["nose"]["height"] * H * E("NOSE_GAIN", 1.0); painted = cleaned = 0; fur = []
Vn = np.array([list(p) for p in V]); todo = []
for p in me.polygons:
    vi = list(p.vertices); c = Vn[vi].mean(0)
    if abs(c[0] - xc) > 0.12 * H or abs(c[2] - N.z) > 0.12 * H or c[1] > N.y + 0.10 * H: continue
    lis = list(p.loop_indices)[:3]; uv = np.array([[uvl[li].uv.x * (W_ - 1), uvl[li].uv.y * (H_ - 1)] for li in lis]); x0, y0 = np.floor(uv.min(0)).astype(int) - 2; x1, y1 = np.ceil(uv.max(0)).astype(int) + 3
    d = (uv[1, 1] - uv[2, 1]) * (uv[0, 0] - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (uv[0, 1] - uv[2, 1])
    if abs(d) < 1e-9: continue
    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1)); l1 = ((uv[1, 1] - uv[2, 1]) * (gx - uv[2, 0]) + (uv[2, 0] - uv[1, 0]) * (gy - uv[2, 1])) / d; l2 = ((uv[2, 1] - uv[0, 1]) * (gx - uv[2, 0]) + (uv[0, 0] - uv[2, 0]) * (gy - uv[2, 1])) / d; l3 = 1 - l1 - l2
    e = 1.5 / max(1.0, abs(d) ** 0.5); ins = (l1 > -e) & (l2 > -e) & (l3 > -e); P = l1[ins, None] * Vn[vi[0]] + l2[ins, None] * Vn[vi[1]] + l3[ins, None] * Vn[vi[2]]; todo.append((gy[ins] % H_, gx[ins] % W_, P))
for yy, xx, P in todo:
    c = rgb[yy, xx]; plain = ~((c[:, 0] - c[:, 1] > 0.04) & (c[:, 0] > 0.55)); fur.append(c[plain])
fur_c = np.median(np.concatenate(fur), axis=0)
for yy, xx, P in ([] if os.environ.get('TAIL_ONLY') else todo):      # TAIL_ONLY=1: leave the face exactly as delivered (the teacher paints it)
    u = P[:, 0] - xc; v = P[:, 2] - N.z; t = np.clip((v + nh / 2) / nh, 0, 1); half = (nw / 2) * (0.30 + 0.70 * t ** 0.8)
    corner = 0.22 * nh; inside = (np.abs(v) <= nh / 2) & (np.abs(u) <= half) & ~((v > nh / 2 - corner) & (np.abs(u) > nw / 2 - corner) & ((np.abs(u) - (nw / 2 - corner)) ** 2 + (v - (nh / 2 - corner)) ** 2 > corner ** 2)) & ~((v < -nh / 2 + corner * 0.7) & (u ** 2 + (v - (-nh / 2 + corner * 0.7)) ** 2 > (0.30 * nw / 2 + corner * 0.5) ** 2))
    c = rgb[yy, xx]; pinkish = (c[:, 0] - c[:, 1] > 0.04) & (c[:, 0] > 0.55)
    rgb[yy[inside], xx[inside]] = pink_c; painted += int(inside.sum()); k = pinkish & ~inside; rgb[yy[k], xx[k]] = fur_c; cleaned += int(k.sum())
print("NOSE: %.3f wide x %.3f tall (%.3f and %.3f of his height, from the sheet), colour %s | %d texels painted, %d stray pink texels returned to fur colour %s" % (nw, nh, nw / H, nh / H, [round(float(x), 2) for x in pink_c], painted, cleaned, [round(float(x), 2) for x in fur_c]))
img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
# ---- 3. tail
back = lambda z: bvh.ray_cast(Vector((xc, 5, z)), Vector((0, -1, 0)))[0]
yb = back(z0 + 0.30 * H).y
CTRL = [(-0.03, 0.10, 0.060), (0.07, 0.05, 0.085), (0.15, 0.08, 0.100), (0.17, 0.20, 0.105), (0.14, 0.33, 0.100), (0.12, 0.45, 0.112), (0.13, 0.55, 0.120), (0.17, 0.61, 0.108), (0.25, 0.62, 0.085), (0.30, 0.55, 0.055), (0.295, 0.48, 0.022)]   # (behind the back, height, radius) as shares of his height; read off the T-pose side view
C = np.array(CTRL); t = np.linspace(0, 1, len(C)); tt = np.linspace(0, 1, 60)
def cr(col):                                               # smooth curve through the control points
    from scipy.interpolate import CubicSpline
    return CubicSpline(t, C[:, col])(tt)
TS, TD = E("TAIL_SIZE", 0.78), E("TAIL_DIST", 0.72)          # thickness and distance behind the back, against the first (too big) version
tt = np.linspace(0, 1, 110); D, Z, R = cr(0) * H * TD, z0 + cr(1) * H, np.maximum(cr(2) * TS, 0.010) * H
def yback(z):                                            # the back surface at this height, so the tail hugs the back all the way up
    zc = min(max(z, z0 + 0.10 * H), z0 + 0.72 * H); h = bvh.ray_cast(Vector((xc, 5, zc)), Vector((0, -1, 0)))[0]; return h.y if h is not None else yb
YB = np.array([yback(z) for z in Z]); k = np.ones(15) / 15; YB = np.convolve(np.pad(YB, 7, mode="edge"), k, mode="valid"); cen = [Vector((xc, y + d, z)) for y, d, z in zip(YB, D, Z)]
bm = bmesh.new(); SEG = 26; rings = []; col_l = bm.loops.layers.color.new("Col")
for i, c in enumerate(cen):
    tg = (cen[min(i + 1, len(cen) - 1)] - cen[max(i - 1, 0)]).normalized(); side = Vector((1, 0, 0)); up = tg.cross(side).normalized()
    ring = []
    for j in range(SEG):                                  # fur tufts: each strip of the tail swells and drops in a saw-tooth, the strips out of step, tips leaning towards the tail tip
        ph = (i * 0.085 + ((j * 7) % SEG) / SEG * 2.3) % 1.0; tuft = 1.0 + E("TUFT", 0.26) * ph ** 1.6 + 0.05 * math.sin(j * 2.1 + i * 0.3)
        ring.append(bm.verts.new(c + side * (R[i] * tuft * math.cos(2 * math.pi * j / SEG)) + up * (R[i] * tuft * math.sin(2 * math.pi * j / SEG)) + tg * (R[i] * 0.35 * ph ** 1.6)))
    rings.append(ring)
tipv = bm.verts.new(cen[-1] + (cen[-1] - cen[-2]).normalized() * R[-1]); rootv = bm.verts.new(cen[0])
faces = []
for i in range(len(rings) - 1):
    for j in range(SEG): faces.append((bm.faces.new((rings[i][j], rings[i][(j + 1) % SEG], rings[i + 1][(j + 1) % SEG], rings[i + 1][j])), (i + 0.5) / len(rings)))
for j in range(SEG): faces.append((bm.faces.new((rings[-1][j], rings[-1][(j + 1) % SEG], tipv)), 1.0)); faces.append((bm.faces.new((rings[0][(j + 1) % SEG], rings[0][j], rootv)), 0.0))
tail_dark = fur_c * 0.97; tail_light = np.minimum(1.0, fur_c * 0.45 + 0.60)
for f, s in faces:
    f.smooth = True; k = max(0.0, min(1.0, (s - 0.35) / 0.5)); c = tail_dark * (1 - k) + tail_light * k
    for l in f.loops: l[col_l] = (float(c[0]), float(c[1]), float(c[2]), 1.0)
bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); tm = bpy.data.meshes.new("Tail"); bm.verts.ensure_lookup_table(); bm.verts.index_update(); ring_idx = [[v.index for v in r] for r in rings]; ti, ri = tipv.index, rootv.index; bm.to_mesh(tm); bm.free()
to = bpy.data.objects.new("Tail", tm); scn.collection.objects.link(to)
mat = bpy.data.materials.new("TailFur"); mat.use_nodes = True; bs = mat.node_tree.nodes["Principled BSDF"]; bs.inputs["Roughness"].default_value = 0.9; ca = mat.node_tree.nodes.new("ShaderNodeVertexColor"); ca.layer_name = "Col"; mat.node_tree.links.new(ca.outputs["Color"], bs.inputs["Base Color"]); tm.materials.append(mat)
# bones: four along the tail, child of Hips
NB = 4; cut = [int(round(k * (len(cen) - 1) / NB)) for k in range(NB + 1)]
bpy.context.view_layer.objects.active = rig; rig.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); Ri = rig.matrix_world.inverted(); prev = rig.data.edit_bones["Hips"]
for k in range(NB):
    eb = rig.data.edit_bones.new("Tail%d" % (k + 1)); eb.head = Ri @ cen[cut[k]]; eb.tail = Ri @ cen[cut[k + 1]]; eb.parent = prev; eb.use_connect = k > 0; prev = eb
bpy.ops.object.mode_set(mode='OBJECT')
grp = [to.vertex_groups.new(name="Tail%d" % (k + 1)) for k in range(NB)]; hipg = to.vertex_groups.new(name="Hips")
for i, r in enumerate(ring_idx):
    s = i / (len(ring_idx) - 1) * NB; k = min(NB - 1, int(s)); f = s - k
    if i < 3: hipg.add(r, 1.0 - i / 3.0, 'REPLACE')
    grp[k].add(r, (1 - f * 0.5) if i >= 3 else i / 3.0, 'REPLACE')
    if k + 1 < NB and f > 0: grp[k + 1].add(r, f * 0.5, 'REPLACE')
grp[-1].add([ti], 1.0, 'REPLACE'); hipg.add([ri], 1.0, 'REPLACE')
to.parent = rig; to.matrix_parent_inverse = rig.matrix_world.inverted(); md = to.modifiers.new("Armature", 'ARMATURE'); md.object = rig
top = max(z + r for z, r in zip(Z, R)); far = max(d + r for d, r in zip(D, R))
print("TAIL: root at %.1f%% of his height, top at %.1f%%, reaches %.3f (%.1f%% of his height) behind his back, thickest %.3f across | 4 bones Tail1..Tail4 under Hips" % ((Z[0] - z0) / H * 100, (top - z0) / H * 100, far, far / H * 100, 2 * R.max()))
for p in me.polygons: p.use_smooth = True
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
