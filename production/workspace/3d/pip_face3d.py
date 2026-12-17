"""Pip face test: real 3D eyes (eyeball + eyelids) and a mouth without the black outline.
Usage: python3 -I pip_face3d.py OUTDIR [samples]
Writes OUTDIR/pip_face_<state>.png and OUTDIR/Pip_face3d.blend. Test only: buddies/final/Pip.blend is not changed."""
import bpy, sys, os, math, numpy as np
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[-2] if sys.argv[-1].isdigit() else sys.argv[-1]
SAMPLES = int(sys.argv[-1]) if sys.argv[-1].isdigit() else 48
MODE_OLD = os.environ.get("OLD") == "1"
bpy.ops.wm.open_mainfile(filepath=os.path.join(HERE, "buddies/final/Pip.blend"))
sc = bpy.context.scene; rig = bpy.data.objects["RIG"]; body = bpy.data.objects["Body"]; eyes_old = bpy.data.objects["Eyes"]
bpy.context.view_layer.update()

# ---- where the eyes are: the two halves of the old flat eye panel
mw = eyes_old.matrix_world; me = eyes_old.data
cen = {}; nor = {}
pcs = [mw @ p.center for p in me.polygons]; xs = sorted(c.x for c in pcs)
gaps = [(xs[i + 1] - xs[i], (xs[i + 1] + xs[i]) / 2) for i in range(len(xs) - 1)]; XMID = max(gaps)[1]      # the widest empty strip separates the two eyes
print("EYE split at x =", round(XMID, 3), "gap", round(max(gaps)[0], 3))
for side, sgn in (("L", 1), ("R", -1)):
    ps = [c for c in pcs if (c.x - XMID) * sgn > 0]
    ns = [(mw.to_3x3() @ p.normal).normalized() for p in me.polygons if ((mw @ p.center).x - XMID) * sgn > 0]
    c = sum(ps, Vector()) / len(ps); n = (sum(ns, Vector()) / len(ns)).normalized()
    cen[side] = c; nor[side] = n
print("EYE centres", {k: [round(x, 3) for x in v] for k, v in cen.items()}, "normals", {k: [round(x, 3) for x in v] for k, v in nor.items()})

# ---- body surface and fur colour next to each eye
dg = bpy.context.evaluated_depsgraph_get(); bev = body.evaluated_get(dg); bm = bev.to_mesh()
bw = body.matrix_world
verts = [bw @ v.co for v in bm.vertices]; polys = [tuple(p.vertices) for p in bm.polygons]
bvh = BVHTree.FromPolygons(verts, polys)
img = next(i for i in bpy.data.images if i.name == "Image_0"); W, H = img.size
px = np.array(img.pixels[:], dtype=np.float32).reshape(H, W, 4)
uvl = bm.uv_layers.active.data
def fur_at(p):
    loc, nrm, fi, d = bvh.find_nearest(p)
    poly = bm.polygons[fi]; uv = sum((uvl[li].uv for li in poly.loop_indices), Vector((0, 0))) / len(poly.loop_indices)
    x = int(uv.x % 1 * (W - 1)); y = int(uv.y % 1 * (H - 1)); return px[max(0, y - 3):y + 4, max(0, x - 3):x + 4, :3].reshape(-1, 3).mean(0), loc
surf = {}; fur = {}
for s in ("L", "R"):
    hit = bvh.ray_cast(cen[s] + nor[s] * 0.3, -nor[s])
    surf[s] = hit[0] if hit[0] is not None else cen[s]
    n_ = nor[s]; x_ = Vector((1, 0, 0)); x_ = (x_ - n_ * x_.dot(n_)).normalized(); y_ = n_.cross(x_).normalized()
    cols = [fur_at(surf[s] + (x_ * math.cos(a) + y_ * math.sin(a)) * 0.062)[0] for a in np.linspace(0, 2 * math.pi, 16, endpoint=False)]     # a ring just outside the eye
    fur[s] = np.median(np.array(cols), axis=0); print("FUR ring", s, [[round(float(v), 2) for v in c] for c in cols[::4]])
furc = (fur["L"] + fur["R"]) / 2
print("FUR colour", [round(float(v), 3) for v in furc], "surface", {k: [round(x, 3) for x in v] for k, v in surf.items()})
# ---- the black mouth line is painted into the skin picture: paint fur over it
mo = bpy.data.objects["Mouth"]; mc = sum((mo.matrix_world @ Vector(c) for c in mo.bound_box), Vector()) / 8
from PIL import Image as _I, ImageDraw as _D
from scipy import ndimage as ndi
mk = _I.new("L", (W, H), 0); dr = _D.Draw(mk); npoly = 0
for poly in bm.polygons:
    pc = bw @ poly.center
    if (pc - mc).length < 0.085 and (bw.to_3x3() @ poly.normal).y < -0.2:
        dr.polygon([(uvl[li].uv.x * W, uvl[li].uv.y * H) for li in poly.loop_indices], fill=255); npoly += 1
mask = np.asarray(mk) > 0                                   # only the skin triangles round the mouth
lum = px[..., :3].mean(2); sat = px[..., :3].max(2) - px[..., :3].min(2)
dark = mask & (lum < 0.5) & (sat < 0.25)                    # the drawn black line; the pink nose is kept
soft = np.array([float(v) for v in furc]) * 0.60            # a soft grey-blue crease instead of a black line
thin = ndi.binary_erosion(dark, iterations=1)
grow = ndi.binary_dilation(dark, iterations=2) & mask
idx = ndi.distance_transform_edt(grow, return_distances=False, return_indices=True)
furfill = px[idx[0], idx[1], :3]
out = px[..., :3].copy(); out[grow] = furfill[grow]; out[thin] = soft
for k in range(3):
    bl = ndi.gaussian_filter(out[..., k], 1.2); out[..., k][grow] = bl[grow]
px[..., :3] = out; img.pixels.foreach_set(px.ravel()); img.pack()
print("MOUTH line softened: triangles", npoly, "line pixels", int(dark.sum()))
bev.to_mesh_clear()

# ---- iris picture, painted here (dark chinchilla eye, as on the teacher's sheet: no white of the eye)
def iris_image():
    from PIL import Image, ImageDraw, ImageFilter
    N = 1024; im = Image.new("RGB", (N, N), (30, 24, 34)); d = ImageDraw.Draw(im); cx = cy = N // 2
    ri = int(0.30 * N)
    for k in range(ri, 0, -2):
        t = k / ri; base = np.array([88, 72, 96]) * (0.55 + 0.45 * t)
        d.ellipse([cx - k, cy - k, cx + k, cy + k], fill=tuple(int(v) for v in base))
    glow = Image.new("RGB", (N, N), (0, 0, 0)); g = ImageDraw.Draw(glow)        # warm crescent low in the iris
    g.ellipse([cx - int(ri * 0.8), cy + int(ri * 0.05), cx + int(ri * 0.8), cy + int(ri * 0.98)], fill=(96, 60, 52))
    glow = glow.filter(ImageFilter.GaussianBlur(N * 0.03)); im = Image.fromarray(np.clip(np.asarray(im).astype(int) + np.asarray(glow).astype(int) // 2, 0, 255).astype(np.uint8))
    d = ImageDraw.Draw(im); rp = int(ri * 0.56); d.ellipse([cx - rp, cy - rp, cx + rp, cy + rp], fill=(14, 10, 16))
    im = im.filter(ImageFilter.GaussianBlur(2)); d = ImageDraw.Draw(im)
    hx, hy, hr = cx - int(ri * 0.34), cy - int(ri * 0.40), int(ri * 0.24); d.ellipse([hx - hr, hy - hr, hx + hr, hy + hr], fill=(255, 255, 255))
    hx, hy, hr = cx + int(ri * 0.36), cy + int(ri * 0.36), int(ri * 0.09); d.ellipse([hx - hr, hy - hr, hx + hr, hy + hr], fill=(235, 230, 240))
    im = im.filter(ImageFilter.GaussianBlur(1.2)); p = os.path.join(OUT, "pip_iris.png"); im.transpose(Image.FLIP_TOP_BOTTOM).save(p); return p

def mat_flat(name, rgb, rough=0.9, spec=0.1):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*[float(v) for v in rgb], 1); b.inputs["Roughness"].default_value = rough
    if "Specular IOR Level" in b.inputs: b.inputs["Specular IOR Level"].default_value = spec
    return m

R = 0.068; SINK = 0.70; A = math.degrees(math.acos(SINK))      # A = half-angle of the visible part of the eyeball          # eyeball radius; how far its centre sits behind the face surface (in radii)
if not MODE_OLD:
    os.makedirs(OUT, exist_ok=True)
    eyes_old.hide_render = True; eyes_old.hide_viewport = True
    ip = iris_image(); ii = bpy.data.images.load(ip); ii.pack()
    em = bpy.data.materials.new("PipEyeball"); em.use_nodes = True; nt = em.node_tree; b = nt.nodes["Principled BSDF"]
    tc = nt.nodes.new("ShaderNodeTexCoord"); tx = nt.nodes.new("ShaderNodeTexImage"); tx.image = ii; tx.extension = 'EXTEND'
    nt.links.new(tc.outputs["Generated"], tx.inputs["Vector"]); nt.links.new(tx.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.12
    if "Coat Weight" in b.inputs: b.inputs["Coat Weight"].default_value = 1.0; b.inputs["Coat Roughness"].default_value = 0.03
    lidm = mat_flat("PipLid", furc * np.array([0.80, 0.82, 0.86])); rimm = mat_flat("PipLidRim", furc * 0.55); lashm = mat_flat("PipLash", (0.06, 0.05, 0.07))
    def cap(name, rad, keep, mat, segs=48, rings=32):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=rad, segments=segs, ring_count=rings); o = bpy.context.object; o.name = name
        o.rotation_euler = (0, math.radians(90), 0); bpy.ops.object.transform_apply(rotation=True)   # poles on local X, the lid's hinge
        import bmesh
        bmx = bmesh.new(); bmx.from_mesh(o.data); bmesh.ops.delete(bmx, geom=[v for v in bmx.verts if not keep(v.co)], context='VERTS'); bmx.to_mesh(o.data); bmx.free()
        for p in o.data.polygons: p.use_smooth = True
        o.data.materials.append(mat); return o
    for s in ("L", "R"):
        n = nor[s]; z = n; x = Vector((1, 0, 0)); x = (x - z * x.dot(z)).normalized(); y = z.cross(x).normalized()
        c0 = surf[s] - n * (R * SINK)
        M = Matrix((x, y, z)).transposed().to_4x4(); M.translation = c0
        root = bpy.data.objects.new("EyeRoot." + s, None); sc.collection.objects.link(root)
        root.parent = rig; root.parent_type = 'BONE'; root.parent_bone = "head"; bpy.context.view_layer.update(); root.matrix_world = M
        ball = cap("Eyeball." + s, R, lambda co: True, em); ball.parent = root; ball.matrix_parent_inverse = Matrix(); ball.location = (0, 0, 0); ball.rotation_euler = (0, 0, 0)
        up = cap("LidUp." + s, R * 1.045, lambda co: co.y >= -1e-4, lidm)
        lo = cap("LidLo." + s, R * 1.045, lambda co: co.y <= 1e-4, lidm)
        for o in (up, lo):
            o.parent = root; o.matrix_parent_inverse = Matrix(); o.location = (0, 0, 0)
            o.rotation_mode = 'XYZ'
            # lash line: a thin dark band along the lid's edge, so a closed or smiling eye reads as a clean curved line
            bpy.ops.mesh.primitive_torus_add(major_radius=R * 1.05, minor_radius=R * (0.05 if o is up else 0.04), major_segments=64, minor_segments=10); t = bpy.context.object; t.name = o.name.replace("Lid", "Lash")
            t.rotation_euler = (math.radians(90), 0, 0); bpy.ops.object.transform_apply(rotation=True)
            import bmesh
            bmx = bmesh.new(); bmx.from_mesh(t.data); bmesh.ops.delete(bmx, geom=[v for v in bmx.verts if v.co.z < R * 0.25], context='VERTS'); bmx.to_mesh(t.data); bmx.free()
            for pp in t.data.polygons: pp.use_smooth = True
            t.data.materials.append(lashm); t.parent = o; t.matrix_parent_inverse = Matrix(); t.location = (0, 0, 0)
        # both eyes look the same way: turn each eyeball part of the way from its own outward direction to straight ahead
        fw = (nor["L"] + nor["R"]); fw.z = 0; fw.normalize(); tgt_dir = (n * 0.45 + fw * 0.55).normalized()
        q = n.rotation_difference(tgt_dir); ball.rotation_mode = 'QUATERNION'; ball.rotation_quaternion = (M.to_quaternion().inverted() @ q @ M.to_quaternion())
        root["side"] = s
    bpy.context.view_layer.update()
    # mouth: no black outline; a soft darker-fur crease instead
    for m in bpy.data.objects["Mouth"].data.materials:
        b = m.node_tree.nodes.get("Principled BSDF") if m.use_nodes else None
        print("MOUTH mat", m.name, m.use_nodes, [round(v, 3) for v in (b.inputs["Base Color"].default_value[:3] if b else m.diffuse_color[:3])])
        if m.name == "MouthRim":
            col = (*[float(v) for v in furc * 0.55], 1); m.diffuse_color = col
            print("MOUTH rim nodes", [(nd.bl_idname, [l.from_node.bl_idname for l in nd.inputs[0].links] if nd.inputs else None) for nd in m.node_tree.nodes])
            nt2 = m.node_tree; nt2.nodes.clear(); o2 = nt2.nodes.new("ShaderNodeOutputMaterial"); b2 = nt2.nodes.new("ShaderNodeBsdfPrincipled"); b2.inputs["Base Color"].default_value = col; b2.inputs["Roughness"].default_value = 0.9; nt2.links.new(b2.outputs[0], o2.inputs[0])

# lids: local frame of each half-sphere after the 90 degree turn: the cut plane is local XY... rotate about the root's X axis
STATES = {  # upper lid angle, lower lid angle (degrees; 0 = edge on the eye's midline, + = opened away), tilt of upper lid, eye scale
    "open": (A + 6, A + 8, 0, 1.0), "half": (0.35 * A, A + 8, 0, 1.0), "closed": (-0.45 * A, 0.47 * A, 0, 1.0), "happy": (0.30 * A, -0.28 * A, 0, 1.0),
    "surprised": (A + 12, A + 12, 0, 1.06), "sad": (0.5 * A, A + 8, 14, 1.0), "determined": (0.4 * A, 0.8 * A, -14, 1.0)}
def set_state(st):
    u, l, tilt, scl = STATES[st]
    for s in ("L", "R"):
        sg = 1 if s == "L" else -1
        up = bpy.data.objects["LidUp." + s]; lo = bpy.data.objects["LidLo." + s]; ball = bpy.data.objects["Eyeball." + s]
        lo.rotation_euler = (math.radians(l), 0, 0)
        up.rotation_euler = (math.radians(-u), 0, math.radians(tilt * sg)); ball.scale = (scl, scl, scl)
        for o in (up, lo): o.scale = (scl, scl, scl)

# ---- camera and light for the close-ups
mid = (surf["L"] + surf["R"]) / 2; fwd = (nor["L"] + nor["R"]); fwd.z = 0; fwd.normalize()
cam = bpy.data.objects["CAM"]; cam.data.lens = 70; cam.location = mid + fwd * 0.8 + Vector((0.14, 0, -0.02)); tgt = mid + Vector((0, 0, -0.07))
cam.rotation_euler = (tgt - cam.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = cam
sun = bpy.data.objects["SUN"]; sun.data.energy = 1.9; sun.rotation_euler = (math.radians(55), 0, math.radians(35)); sun.data.angle = math.radians(12)
w = sc.world or bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.86, 1.0, 1); w.node_tree.nodes["Background"].inputs[1].default_value = 0.45
sc.render.engine = 'CYCLES'; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True; sc.render.resolution_x = 960; sc.render.resolution_y = 720; sc.render.resolution_percentage = 100
sc.render.film_transparent = False; sc.view_settings.view_transform = 'Standard'
os.makedirs(OUT, exist_ok=True)
if os.environ.get("HIDE_MOUTH") == "1": bpy.data.objects["Mouth"].hide_render = True
if MODE_OLD:
    sys.path.insert(0, HERE); import buddy_face
    for st in os.environ.get("STATES", "open,happy,closed").split(","):
        buddy_face.set_eyes('Pip', st); sc.render.filepath = os.path.join(OUT, f"pip_old_{st}.png"); bpy.ops.render.render(write_still=True)
else:
    mouth = bpy.data.objects["Mouth"]; kb = mouth.data.shape_keys.key_blocks
    for st in os.environ.get("STATES", ",".join(STATES)).split(","):
        talk = st == "talk"; kb["Open"].value = 1.0 if talk else 0.0
        mouth.hide_render = not talk          # a closed mouth shows no red: the mouth piece is only drawn while it is open
        set_state("open" if talk else st); sc.render.filepath = os.path.join(OUT, f"pip_face_{st}.png"); bpy.ops.render.render(write_still=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "Pip_face3d.blend"))
print("DONE")
