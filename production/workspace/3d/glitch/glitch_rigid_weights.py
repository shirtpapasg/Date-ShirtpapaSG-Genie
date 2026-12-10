"""GLITCH is a rigid robot, but the automatic skeleton blended his body box between many bones (it followed the arm
bones 30 to 40%, the leg bones and the head bone), so raising an arm dented his side, smeared the teal band upwards,
stepping a leg bent the bottom of his body, and turning the head skewed the cog panel. This makes him rigid parts:
  * arm   = points joined to the far end of the arm along the skin without crossing the body wall (|x| <= X_CUT);
            they follow only Arm / ForeArm / Hand of their own side
  * leg   = every point below Z_CUT that is not arm (Z_CUT = the height between wheel and body with the fewest
            skin points, measured); they follow only the leg bones of their own side
  * antenna = points above ANT_Z; they follow head_end
  * body  = everything else; follows Hips 100%
Then it turns arm, leg and head bones and measures how far the body moves (should be 0).
Usage: python3 -I glitch_rigid_weights.py IN.blend OUT.blend     env X_CUT (0.47), FAR (0.56), ANT_Z (1.42)"""
import bpy, sys, os, math, numpy as np
from collections import deque
src, dst = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False)
ARMW = float(os.environ.get("ARM_W", 0.6)); XC = float(os.environ.get("X_CUT", 0.47)); FAR = float(os.environ.get("FAR", 0.56)); ANT = float(os.environ.get("ANT_Z", 1.42))
ob = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); rig = ob.find_armature(); me = ob.data
P = np.array([(ob.matrix_world @ v.co)[:] for v in me.vertices]); n = len(P)
# The skin is split into hundreds of pieces along the seams of its colour picture, so points at the same place are
# joined first (weld), otherwise a flood stops at every seam.
key = {}; weld = np.zeros(n, int)
for i, q in enumerate(np.round(P / 2e-4).astype(int)): weld[i] = key.setdefault(tuple(q), i)
adj = [set() for _ in range(n)]
for e in me.edges: a, b = weld[e.vertices[0]], weld[e.vertices[1]]; adj[a].add(b); adj[b].add(a)
print("WELD: %d points at %d places" % (n, len(key)))
def flood(seed, ok):
    seen = np.zeros(n, bool); dq = deque(set(weld[np.where(seed & ok)[0]].tolist()))
    for i in dq: seen[i] = True
    while dq:
        i = dq.popleft()
        for j in adj[i]:
            if ok[j] and not seen[j]: seen[j] = True; dq.append(j)
    return seen[weld]
part = np.array(["body"] * n, dtype=object)
gi0 = {g.index: g.name for g in ob.vertex_groups}; AW = {"Left": np.zeros(n), "Right": np.zeros(n)}
for v in me.vertices:
    for g in v.groups:
        nm = gi0[g.group]
        for sd in AW:
            if nm in (sd + "Arm", sd + "ForeArm", sd + "Hand"): AW[sd][v.index] += g.weight
for side, sg in (("Left", 1), ("Right", -1)):
    s = flood(sg * P[:, 0] > FAR, (sg * P[:, 0] > XC) & (AW[side] > ARMW)); n1 = int(s.sum())   # the body wall bulges past the wall line at the shoulder; the automatic skeleton gave it under 30% to the arm, so it is kept out
    # claw fingers curl inwards past the wall line: add points joined to the arm that the automatic skeleton had
    # given almost fully (over 85%) to this arm's bones
    s = flood(s, s | ((AW[side] > 0.85) & (sg * P[:, 0] > XC - 0.2))); part[s] = side + "Arm"; print("%s arm: %d points added inside the wall line (claw fingers)" % (side, s.sum() - n1))
    print("%s arm: %d points, |x| %.3f to %.3f, z %.3f to %.3f" % (side, s.sum(), np.abs(P[s, 0]).min(), np.abs(P[s, 0]).max(), P[s, 2].min(), P[s, 2].max()))
LW = {"Left": np.zeros(n), "Right": np.zeros(n)}
for v in me.vertices:
    for g in v.groups:
        nm = gi0[g.group]
        for sd in LW:
            if nm in (sd + "UpLeg", sd + "Leg", sd + "Foot", sd + "ToeBase"): LW[sd][v.index] += g.weight
LEGW = float(os.environ.get("LEG_W", 0.8))
for side, sg in (("Left", 1), ("Right", -1)):
    # wheel and lower strut = points joined to the wheel bottom through skin the automatic skeleton had given
    # mostly (over LEG_W) to this leg; the bowl under the body (about 35%) stays body
    s = flood((P[:, 2] < 0.05) & (sg * P[:, 0] > 0), (LW[side] > LEGW) & (sg * P[:, 0] > 0) & (part == "body")); part[s] = side + "Leg"
    print("%s leg: %d points, |x| %.3f to %.3f, z up to %.3f" % (side, s.sum(), np.abs(P[s, 0]).min(), np.abs(P[s, 0]).max(), P[s, 2].max()))
a = (P[:, 2] > ANT) & (part == "body"); part[a] = "antenna"; print("antenna: %d points, |x| up to %.3f" % (a.sum(), np.abs(P[a, 0]).max()))
# Wheels that turn. Each wheel = the leg points from the tyre's inner face outwards, within the tyre radius of the axle.
# Axle centre and radius are measured from the outer 5 cm of the tyre; the inner face is the last slice (going inwards)
# that still has skin all the way round the axle (11 of 12 sectors); beyond it is strut. A Wheel bone lies along the axle.
from mathutils import Vector as _V
_ti = next(nd.image for m in me.materials if m and m.use_nodes for nd in m.node_tree.nodes if nd.type == 'TEX_IMAGE' and nd.image and nd.image.size[0] > 256)
_tw, _th = _ti.size; _tx = np.array(_ti.pixels[:], dtype=np.float32).reshape(_th, _tw, -1); VCOL = np.zeros((n, 3)); _uv = me.uv_layers[0].data; GREY_L = float(os.environ.get("GREY_L", 0.62)); TY_IN = float(os.environ.get("TY_IN", 0.0))
for l in me.loops: u = _uv[l.index].uv; VCOL[l.vertex_index] = _tx[min(_th - 1, int(u.y % 1 * _th)), min(_tw - 1, int(u.x % 1 * _tw)), :3]
WH = {}
for side, sg in (("Left", 1), ("Right", -1)):
    k = np.where(part == side + "Leg")[0]; Q = P[k]; ax = sg * Q[:, 0]; ty = ax > ax.max() - 0.05
    cy = (Q[ty, 1].min() + Q[ty, 1].max()) / 2; cz = (Q[ty, 2].min() + Q[ty, 2].max()) / 2; R = (Q[ty, 2].max() - Q[ty, 2].min()) / 2; rad = np.hypot(Q[:, 1] - cy, Q[:, 2] - cz)
    XI = ax.max(); cov = []; seen_tyre = False
    for x in np.arange(ax.max(), ax.min(), -0.005):
        sl = (ax <= x) & (ax > x - 0.005); big = sl & (rad > 0.6 * R)
        # a tyre slice has skin all the way round the axle; a strut slice only above it
        c = len(set((np.degrees(np.arctan2(Q[big, 2] - cz, Q[big, 1] - cy)) // 30).astype(int))) if big.sum() else 0; cov.append((round(float(x), 3), c))
        if c >= 6: XI = x - 0.005; seen_tyre = True
        elif c < 3 and seen_tyre: break      # the empty gap between tyre and strut (measured: about 10 mm wide)
    print("  %s sectors (of 12) with skin, slice by slice inwards: %s" % (side, " ".join("%.3f:%d" % t for t in cov[::2])))
    # the strut runs down into the hub inside this region, so colour decides: tyre and hub are grey (dark, no hue),
    # the strut is light silver and teal. Wheel = grey points joined to the tyre through grey points.
    col = VCOL[k]; lum = col @ [0.3, 0.6, 0.1]; sat = col.max(1) - col.min(1); grey = (lum < GREY_L) & (sat < 0.10)
    print("  %s leg colours: lightness quartiles %s; grey points %d of %d" % (side, np.round(np.percentile(lum, [10, 25, 50, 75, 90]), 2), grey.sum(), len(k)))
    # the tyre and the strut do not touch along the axle (empty slices between them), so the wheel is simply every
    # leg point outside that gap, within the tyre radius, that is not teal bowl skin above the wheel
    wm = np.zeros(n, bool); wm[k[(ax >= XI) & (rad <= R * 1.05) & (sat <= 0.15)]] = True      # tyre and hub are grey: no teal point belongs to a wheel
    w = wm[k]; part[k[w]] = side + "Wheel"
    tb = ~w & (sat > 0.15); part[k[tb]] = "body"; print("  %s: %d teal points above the wheel go back to the body (they are the bowl under the body)" % (side, tb.sum())); WH[side] = (sg * (XI + ax.max()) / 2, cy, cz)
    print("%s wheel: %d points; axle centre y %.3f z %.3f, radius %.0f mm, tyre from |x| %.3f to %.3f; strut keeps %d points" % (side, w.sum(), cy, cz, 1000 * R, XI, ax.max(), (~w).sum()))
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); RWi = rig.matrix_world.inverted()
for side, sg in (("Left", 1), ("Right", -1)):
    eb = rig.data.edit_bones.new(side + "Wheel"); c = _V(WH[side]); eb.head = RWi @ c; eb.tail = RWi @ (c + _V((sg * 0.12, 0, 0))); eb.parent = rig.data.edit_bones[side + "Foot"]; eb.use_deform = True
bpy.ops.object.mode_set(mode='OBJECT')
# Cut each arm and each wheel free of the body skin along its join, so the join cannot stretch into a wedge when the
# part turns (the two edges stay where they are, pushed into each other, as the wheels and claws already are).
import bmesh
timg = next(nd.image for m in me.materials if m and m.use_nodes for nd in m.node_tree.nodes if nd.type == 'TEX_IMAGE' and nd.image and nd.image.size[0] > 256)
TW, TH = timg.size; TEX = np.array(timg.pixels[:], dtype=np.float32).reshape(TH, TW, -1); TEX_SRGB = False   # pixel values are already what the shader uses
print("SKIN PICTURE %s %dx%d colourspace %s" % (timg.name, TW, TH, timg.colorspace_settings.name))
bm = bmesh.new(); bm.from_mesh(me); lay = bm.verts.layers.int.new("part"); names = ["body", "antenna", "LeftArm", "RightArm", "LeftLeg", "RightLeg", "LeftWheel", "RightWheel"]
for v in bm.verts: v[lay] = names.index(part[v.index])
for code in (2, 3, 6, 7, 4, 5):
    fs = [f for f in bm.faces if sum(v[lay] == code for v in f.verts) * 2 > len(f.verts)]; nb = len(bm.verts)
    if code in (6, 7):
        # a wheel: the faces that bridge the tyre to the strut or to the bowl under the body are welding leftovers
        # of the fused model. Kept on either side they become shards that swing round with the tyre, so they go.
        mixed = [f for f in bm.faces if 0 < sum(v[lay] == code for v in f.verts) < len(f.verts)]; bmesh.ops.delete(bm, geom=mixed, context='FACES'); print("BRIDGE FACES removed at %s: %d" % (names[code], len(mixed)))
        fs = [f for f in bm.faces if sum(v[lay] == code for v in f.verts) * 2 > len(f.verts)]; nb = len(bm.verts)
    isp = lambda f: sum(v[lay] == code for v in f.verts) * 2 > len(f.verts)
    cutk = {frozenset((tuple(round(c, 6) for c in e.verts[0].co), tuple(round(c, 6) for c in e.verts[1].co))) for e in bm.edges if len(e.link_faces) == 2 and isp(e.link_faces[0]) != isp(e.link_faces[1])}
    bmesh.ops.split(bm, geom=fs, use_only_faces=True)
    # close both cut ends (the arm's end and the hole left in the body) so no dark inside shows; the new faces take the colour at their own edge
    ce = [e for e in bm.edges if e.is_boundary and frozenset((tuple(round(c, 6) for c in e.verts[0].co), tuple(round(c, 6) for c in e.verts[1].co))) in cutk]
    # the skin is split along picture seams, so the cut is not one closed ring for Blender; build each cap as a fan:
    # group the cut edges by side (part / body) and by touching ends, then join every edge to the group's centre
    uvl = bm.loops.layers.uv.active; nf = []; K = lambda v: tuple(round(c, 6) for c in v.co)
    for side_is_part in (True, False):
        es = [e for e in ce if isp(e.link_faces[0]) == side_is_part]; par = {}
        def find(x):
            while par.setdefault(x, x) != x: par[x] = par[par[x]]; x = par[x]
            return x
        for e in es: par[find(K(e.verts[0]))] = find(K(e.verts[1]))
        groups = {}
        for e in es: groups.setdefault(find(K(e.verts[0])), []).append(e)
        for g in groups.values():
            if len(g) < 3: continue
            if code in (6, 7):      # a wheel: cap only a small round cut (the axle); a fan over a long, bent cut becomes a flap that swings round with the tyre
                vv = np.array([v.co[:] for e in g for v in e.verts]) * ob.matrix_world.to_scale()[0]
                if np.linalg.norm(vv - vv.mean(0), axis=1).max() > 0.05: continue
            vs = {v for e in g for v in e.verts}; cen = sum((v.co for v in vs), type(g[0].verts[0].co)()) / len(vs); cv = bm.verts.new(cen); cv[lay] = code if side_is_part else 0
            # cap colour, measured: the median skin colour at the cut ring, leaving out the dark outline pixels
            cols = np.array([TEX[min(TH - 1, int(l[uvl].uv.y % 1 * TH)), min(TW - 1, int(l[uvl].uv.x % 1 * TW)), :3] for e in g for l in e.link_loops for l in (l, l.link_loop_next)])
            lum = cols @ [0.3, 0.6, 0.1]; cols = cols[lum > np.percentile(lum, 40)]; c = np.median(cols, 0); mat = bpy.data.materials.new("GlitchCap"); mat.use_nodes = True
            bs = mat.node_tree.nodes["Principled BSDF"]; bs.inputs["Base Color"].default_value = (*[float(x) ** 2.2 for x in c], 1) if TEX_SRGB else (*[float(x) for x in c], 1); bs.inputs["Roughness"].default_value = 0.6
            me.materials.append(mat); mi = len(me.materials) - 1; print("  cap colour (display) %s, %d edges" % (np.round(c, 2), len(g)))
            for e in g:
                src = e.link_loops[0]; f0 = e.link_faces[0]
                try: f = bm.faces.new((e.verts[1], e.verts[0], cv) if src.vert == e.verts[0] else (e.verts[0], e.verts[1], cv))
                except ValueError: continue
                f.smooth = False; f.material_index = mi; nf.append(f)
    print("CAPS %s: %d cut edges, %d cap faces" % (names[code], len(ce), len(nf)))
    fs = [f for f in bm.faces if sum(v[lay] == code for v in f.verts) * 2 > len(f.verts)]; own = {v for f in fs for v in f.verts}
    for v in own: v[lay] = code
    print("CUT FREE %s: %d faces, %d join points doubled" % (names[code], len(fs), len(bm.verts) - nb))
# A plain teal ball inside each shoulder, fixed to the body, so the socket never shows a dark gap when the arm lifts.
# Centre = the arm bone's head; radius = 0.85 of the median distance of the nearby arm skin from that centre (measured).
from mathutils import Matrix as _M
MWi_ob = ob.matrix_world.inverted(); ball = bpy.data.materials.new("GlitchShoulderBall"); ball.use_nodes = True
ball.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.42, 0.65, 0.58, 1); ball.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.6; me.materials.append(ball); bmi = len(me.materials) - 1
for sd in ("Left", "Right"):
    c = np.array(rig.matrix_world @ rig.data.bones[sd + "Arm"].head_local); k = (part == sd + "Arm") & (np.linalg.norm(P - c, axis=1) < 0.14); r = 0.85 * float(np.median(np.linalg.norm(P[k] - c, axis=1)))
    sc = MWi_ob.to_scale()[0]; g = bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=12, radius=r * sc, matrix=_M.Translation(MWi_ob @ type(MWi_ob.translation)(c)))
    for v in g["verts"]:
        v[lay] = 0
        for f in v.link_faces: f.material_index = bmi; f.smooth = True
    print("SHOULDER BALL %s: centre %s, radius %.0f mm (from %d arm points)" % (sd, np.round(c, 3), 1000 * r, k.sum()))
for v in bm.verts:        # a point left with the part's label but no face of that part belongs to the body
    if v[lay] >= 2 and not any(sum(w[lay] == v[lay] for w in f.verts) * 2 > len(f.verts) for f in v.link_faces): v[lay] = 0
bm.verts.index_update(); codes = [v[lay] for v in bm.verts]; bm.to_mesh(me); bm.free(); me.update()
part = np.array([names[c] for c in codes], dtype=object); P = np.array([(ob.matrix_world @ v.co)[:] for v in me.vertices]); n = len(P)
print("body: %d points" % (part == "body").sum())
for nm in ("head_end", "Hips", "LeftWheel", "RightWheel"):
    if nm not in ob.vertex_groups: ob.vertex_groups.new(name=nm)
G = {g.name: g for g in ob.vertex_groups}; gi = {g.index: g.name for g in ob.vertex_groups}
own = {"LeftArm": ("LeftArm", "LeftForeArm", "LeftHand"), "RightArm": ("RightArm", "RightForeArm", "RightHand"),
       "LeftWheel": ("LeftWheel",), "RightWheel": ("RightWheel",),
       "LeftLeg": ("LeftUpLeg", "LeftLeg", "LeftFoot", "LeftToeBase"), "RightLeg": ("RightUpLeg", "RightLeg", "RightFoot", "RightToeBase")}
ch = 0; AWLW = np.zeros(n)
for v in me.vertices: AWLW[v.index] = sum(g.weight for g in v.groups if part[v.index] in own and gi[g.group] in own[part[v.index]])
for v in me.vertices:
    w = {gi[g.group]: g.weight for g in v.groups if g.weight > 0}; p = part[v.index]
    if p == "body": keep = {"Hips": 1.0}
    elif p == "antenna": keep = {"head_end": 1.0}
    else:
        keep = {k: x for k, x in w.items() if k in own[p]} or {own[p][0]: 1.0}
        if AWLW[v.index] < 0.5: keep = {own[p][0]: 1.0}      # a join point that used to be body: follow the first bone of the part only; s = sum(keep.values()); keep = {k: x / s for k, x in keep.items()}
    if keep != w:
        ch += 1
        for g in ob.vertex_groups: g.remove([v.index])
        for k, x in keep.items(): G[k].add([v.index], x, 'REPLACE')
print("WEIGHTS: %d of %d points changed" % (ch, n))
body = part == "body"
def pts():
    dg = bpy.context.evaluated_depsgraph_get(); ev = ob.evaluated_get(dg); m = ev.to_mesh(); q = np.array([(ev.matrix_world @ v.co)[:] for v in m.vertices]); ev.to_mesh_clear(); return q
for nm, rot in (("LeftArm", (70, 0, 40)), ("RightArm", (70, 0, 40)), ("LeftUpLeg", (30, 0, 0)), ("RightUpLeg", (-30, 0, 0)), ("Head", (0, 35, 0)), ("Spine01", (20, 0, 0)), ("head_end", (0, 0, 15)), ("LeftWheel", (0, 90, 0)), ("RightWheel", (0, 90, 0))):
    pb = rig.pose.bones[nm]; pb.rotation_mode = 'XYZ'; pb.rotation_euler = [math.radians(r) for r in rot]; bpy.context.view_layer.update(); d = np.linalg.norm(pts() - P, axis=1)
    print("CHECK %-10s turned: body moves at most %.2f mm; other parts move up to %.0f mm" % (nm, 1000 * d[body].max(), 1000 * d[~body].max()))
    pb.rotation_euler = (0, 0, 0); bpy.context.view_layer.update()
bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
