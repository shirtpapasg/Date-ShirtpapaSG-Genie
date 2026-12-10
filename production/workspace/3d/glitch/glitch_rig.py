"""Give GLITCH his moving parts. The delivered model is one fused piece with no skeleton. This script stands him on
the ground, cuts each wheel free at the narrowest point of its strut (found by measurement) and closes the holes, then
adds a skeleton: Root, Body, Antenna, and on each side Shoulder/UpperArm, ForeArm, Claw and Wheel. Arms bend through
skin weights that blend over a short distance at each joint; each wheel follows its bone rigidly.
Front is -y, his left is +x. Usage: python3 -I glitch_rig.py IN.blend OUT.blend"""
import bpy, bmesh, sys, math, numpy as np
from mathutils import Vector
src, out = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
ob = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); ob.name = "Glitch_Body"; me = ob.data
z0 = min((ob.matrix_world @ v.co).z for v in me.vertices)
for v in me.vertices: v.co = ob.matrix_world @ v.co - Vector((0, 0, z0))
ob.matrix_world.identity(); me.update(); P = np.array([v.co[:] for v in me.vertices]); H = P[:, 2].max()
# ---- wheels: the tyre is the wide low part; the strut joins it on the inner side. Cut where the cross-section is smallest.
low = P[P[:, 2] < 0.33]; info = {}
for s, nm in ((1, "L"), (-1, "R")):
    q = P[(P[:, 0] * s > 0.05) & (np.abs(P[:, 0]) < 0.47) & (P[:, 2] < 0.45)]; xs = np.abs(q[:, 0]); foot = q[q[:, 2] < 0.08]          # at ground level only the tyre exists, so its inner and outer faces are read there
    cut = float(np.abs(foot[:, 0]).min()) - 0.004; xo = float(np.abs(foot[:, 0]).max()); tyre = q[(xs > cut + 0.01) & (q[:, 2] < 0.25)]; cy = (tyre[:, 1].min() + tyre[:, 1].max()) / 2; rad = np.ptp(tyre[:, 1]) / 2; cz = rad          # below the body only the tyre is this far out, so its full width front to back is its diameter
    info[nm] = dict(s=s, cut=cut, axle=(float(s * (cut + xo) / 2), float(cy), float(cz)), rad=float(rad), xo=xo)
    print("WHEEL %s: tyre from |x| %.3f to %.3f | axle at y %.3f, z %.3f | tyre radius %.3f" % (nm, cut, xo, cy, cz, rad))
bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
lay = bm.verts.layers.int.new("wheel")          # 1 = left wheel, 2 = right wheel. A wheel is every point reached along the skin from the bottom of its tyre without crossing the tyre's inner face, so the body above it is never taken
for code, (nm, d) in enumerate(info.items(), 1):
    st = [v for v in bm.verts if v.co.z < 0.02 and v.co.x * d["s"] > d["cut"] and abs(v.co.x) < d["xo"] + 0.02]; seen = set(st)
    while st:
        v = st.pop()
        for e_ in v.link_edges:
            o = e_.other_vert(v)
            if o not in seen and o.co.x * d["s"] > d["cut"]: seen.add(o); st.append(o)
    for v in seen: v[lay] = code
    r_ = [math.hypot(v.co.y - d["axle"][1], v.co.z - d["axle"][2]) for v in seen]; print("WHEEL %s: %d points, all within %.3f of the axle (tyre radius %.3f), highest z %.3f" % (nm, len(seen), max(r_), d["rad"], max(v.co.z for v in seen)))
kill = [f for f in bm.faces if len({v[lay] for v in f.verts}) > 1]; bmesh.ops.delete(bm, geom=kill, context='FACES')
edges = [e for e in bm.edges if len(e.link_faces) == 1]; res = bmesh.ops.holes_fill(bm, edges=edges, sides=0); newf = list(res["faces"])
for _ in range(3):          # anything holes_fill left open is closed loop by loop
    rest = [e for e in bm.edges if len(e.link_faces) == 1]
    if not rest: break
    r2 = bmesh.ops.edgeloop_fill(bm, edges=rest); newf += list(r2.get("faces", []))
for f in newf:
    if f.is_valid: f[bm.faces.layers.int.get("x") or bm.faces.layers.int.new("x")] = 1
bmesh.ops.triangulate(bm, faces=[f for f in newf if f.is_valid])
for v in bm.verts:          # a new closing face takes the side of the points it joins
    pass
print("WHEELS cut free: %d faces removed at the cuts, %d holes' faces added, open edges left %d" % (len(kill), len(res["faces"]), sum(1 for e in bm.edges if len(e.link_faces) == 1)))
bm.to_mesh(me); bm.free(); me.update(); P = np.array([v.co[:] for v in me.vertices]); WH = [d_.value for d_ in me.attributes["wheel"].data]; wheel_side = lambda i: {1: "L", 2: "R"}.get(WH[i])
# ---- arms: centre line from the points far out to the side
J = {}
for s, nm in ((1, "L"), (-1, "R")):
    a = P[(P[:, 0] * s > 0.53) & (P[:, 2] > 0.2) & (P[:, 2] < 1.0)]; zt, zb = a[:, 2].max(), a[:, 2].min(); cl = lambda z: a[np.abs(a[:, 2] - z) < 0.04][:, :2].mean(0)
    sh = Vector((*cl(zt - 0.10), zt - 0.10)); wr = Vector((*cl(zb + 0.16), zb + 0.16)); el = Vector((*cl((sh.z + wr.z) / 2), (sh.z + wr.z) / 2)); tip = Vector((*cl(zb + 0.03), zb)); J[nm] = dict(sh=sh, el=el, wr=wr, tip=tip, s=s)
    print("ARM %s: shoulder (%.2f, %.2f, %.2f), elbow (%.2f, %.2f, %.2f), wrist (%.2f, %.2f, %.2f), claw tip z %.2f" % (nm, *sh, *el, *wr, zb))
ant = P[P[:, 2] > 1.70]; ab = Vector((ant[:, 0].mean(), ant[:, 1].mean(), 1.66)); at = Vector((ant[:, 0].mean(), ant[:, 1].mean(), H))
# ---- skeleton
arm = bpy.data.armatures.new("Glitch_Rig"); rig = bpy.data.objects.new("Glitch_Skeleton", arm); scn.collection.objects.link(rig); bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); eb = arm.edit_bones
def bone(n, h, t, parent=None):
    b = eb.new(n); b.head = Vector(h); b.tail = Vector(t); b.parent = eb[parent] if parent else None; b.use_connect = False; return b
bone("Root", (0, 0, 0), (0, 0, 0.25)); bone("Body", (0, 0, 0.34), (0, 0, 1.2), "Root"); bone("Antenna", ab, at, "Body")
for nm, d in J.items():
    bone("UpperArm." + nm, d["sh"], d["el"], "Body"); bone("ForeArm." + nm, d["el"], d["wr"], "UpperArm." + nm); bone("Claw." + nm, d["wr"], d["tip"], "ForeArm." + nm)
    ax = Vector(info[nm]["axle"]); bone("Wheel." + nm, ax, ax + Vector((info[nm]["s"] * 0.12, 0, 0)), "Root")
bpy.ops.object.mode_set(mode='OBJECT'); arm.display_type = 'STICK'; rig.show_in_front = False
# ---- skin weights
for g in list(ob.vertex_groups): ob.vertex_groups.remove(g)
G = {b.name: ob.vertex_groups.new(name=b.name) for b in arm.bones}; ss = lambda x, a, b: 0.0 if x <= a else 1.0 if x >= b else (lambda t: t * t * (3 - 2 * t))((x - a) / (b - a)); cnt = {}
# which points belong to an arm: spread out along the skin from the outermost point of each arm; the spread may not pass the shoulder (above z 0.62 it needs |x| > 0.53)
adj = [[] for _ in me.vertices]
for e_ in me.edges: adj[e_.vertices[0]].append(e_.vertices[1]); adj[e_.vertices[1]].append(e_.vertices[0])
ARM = {}
for nm, d in J.items():
    seed = max((v.index for v in me.vertices if 0.2 < v.co.z < 1.0), key=lambda i: me.vertices[i].co.x * d["s"]); seen = {seed}; st = [seed]
    while st:
        i = st.pop()
        for j in adj[i]:
            c = me.vertices[j].co
            if j not in seen and c.x * d["s"] > (0.53 if c.z > 0.62 else 0.40) and c.z > 0.15: seen.add(j); st.append(j)
    for i in seen: ARM[i] = nm
    print("ARM %s: %d points belong to the arm" % (nm, len(seen)))
for v in me.vertices:
    co = v.co; w = {}; ws = wheel_side(v.index)
    if ws: w["Wheel." + ws] = 1.0
    else:
        nm = "L" if co.x > 0 else "R"; d = J[nm]; ax = abs(co.x)
        a_w = 1.0 if v.index in ARM else ss(ax, 0.47, 0.53) * (1 - ss(math.hypot(co.y - d["sh"].y, co.z - d["sh"].z), 0.09, 0.16))          # a short blend on the body round the shoulder joint
        if a_w > 0:
            f_w = 1 - ss(co.z, d["el"].z - 0.04, d["el"].z + 0.04); c_w = 1 - ss(co.z, d["wr"].z - 0.03, d["wr"].z + 0.03)
            w["Claw." + nm] = a_w * c_w; w["ForeArm." + nm] = a_w * (f_w - c_w) if f_w > c_w else 0.0; w["UpperArm." + nm] = a_w * (1 - f_w)
        t_w = ss(co.z, 1.64, 1.72) if math.hypot(co.x - ab.x, co.y - ab.y) < 0.12 else 0.0; w["Antenna"] = t_w * (1 - a_w); w["Body"] = max(0.0, 1 - a_w - w["Antenna"])
    for k, x in w.items():
        if x > 1e-4: G[k].add([v.index], x, 'REPLACE'); cnt[k] = cnt.get(k, 0) + 1
m = ob.modifiers.new("Armature", 'ARMATURE'); m.object = rig; ob.parent = rig
print("SKELETON: %d bones | points following each bone: %s" % (len(arm.bones), cnt))
for o in list(bpy.data.objects):
    if o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
bpy.ops.wm.save_as_mainfile(filepath=out, compress=True); print("DONE height %.3f" % H)
