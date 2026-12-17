# Basil v2: head shape taken from the teacher's lizard model (spotted_lizard.glb).
# (v1 notes follow) Basil (teal bearded dragon) 3D proposal model v1, built from the teacher's paintings
# (e.g. Genie explained2/ep25/spr/basil_sit_wide.png). Same method as Pip v3: one smooth
# sculpted body, face details ray-cast onto the head. Basil wears no items.
# Usage: python3 basil_v1.py OUTDIR [samples] [views]
import bpy, math, sys, random
from mathutils import Vector
from mathutils.bvhtree import BVHTree
from mathutils.geometry import interpolate_bezier
OUT = sys.argv[1] if len(sys.argv) > 1 else '/dev/shm/3d/basil'
SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 32
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
random.seed(3)

def hexc(h, a=1):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)

def mat(name, col, rough=0.7, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = hexc(col); p.inputs['Roughness'].default_value = rough
    if emit:
        p.inputs['Emission Color'].default_value = hexc(col); p.inputs['Emission Strength'].default_value = emit
    return m

SKIN, CREAM, SPOT, SPIKE = '#6f9c9b', '#efe6c6', '#5a8787', '#22b2a3'

def body_mat():
    """Teal-grey skin, cream belly, darker spots on the head (object space)."""
    m = mat('skin', SKIN); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    tc = N('ShaderNodeTexCoord'); sp = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sp.inputs[0])
    def mr(inp, a, b, c=0.0, d=1.0):
        n = N('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'
        n.inputs['From Min'].default_value = a; n.inputs['From Max'].default_value = b
        n.inputs['To Min'].default_value = c; n.inputs['To Max'].default_value = d
        L(inp, n.inputs['Value']); return n.outputs['Result']
    def op(o, a, b=None, v=None):
        n = N('ShaderNodeMath'); n.operation = o; L(a, n.inputs[0])
        if b is not None: L(b, n.inputs[1])
        if v is not None: n.inputs[1].default_value = v
        return n.outputs[0]
    front = mr(sp.outputs['Y'], -0.12, -0.26)                 # cream belly on the front
    narrow = mr(op('ABSOLUTE', sp.outputs['X']), 0.44, 0.34)
    below = mr(sp.outputs['Z'], 1.10, 1.02)                   # belly stops under the beard
    mask = op('MULTIPLY', op('MULTIPLY', front, narrow), below)
    # beard band: cream from the smile line down to the chest, all round the front and sides
    bt = mr(sp.outputs['Z'], 1.33, 1.29); bb = mr(sp.outputs['Z'], 0.98, 1.04)
    bf = mr(sp.outputs['Y'], 0.15, -0.05)
    mask = op('MAXIMUM', mask, op('MULTIPLY', op('MULTIPLY', bt, bb), bf))
    # spots: Voronoi dots, only on the top of the head
    vor = N('ShaderNodeTexVoronoi'); vor.inputs['Scale'].default_value = 9; L(tc.outputs['Object'], vor.inputs['Vector'])
    dots = mr(vor.outputs['Distance'], 0.16, 0.10)
    top = mr(sp.outputs['Z'], 1.55, 1.70)
    spots = op('MULTIPLY', op('MULTIPLY', dots, top), v=None, b=None) if False else op('MULTIPLY', dots, top)
    c1 = N('ShaderNodeMix'); c1.data_type = 'RGBA'
    c1.inputs['A'].default_value = hexc(SKIN); c1.inputs['B'].default_value = hexc(SPOT); L(spots, c1.inputs['Factor'])
    c2 = N('ShaderNodeMix'); c2.data_type = 'RGBA'; L(c1.outputs['Result'], c2.inputs['A'])
    c2.inputs['B'].default_value = hexc(CREAM); L(mask, c2.inputs['Factor'])
    L(c2.outputs['Result'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m

def tail_mat():
    """Bright teal bands on teal-grey, cream underside (bands follow height)."""
    m = mat('tail', SKIN); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    tc = N('ShaderNodeTexCoord'); sp = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sp.inputs[0])
    wave = N('ShaderNodeTexWave'); wave.wave_type = 'BANDS'; wave.bands_direction = 'Z'
    wave.inputs['Scale'].default_value = 1.4; L(tc.outputs['Object'], wave.inputs['Vector'])
    band = N('ShaderNodeMapRange'); band.inputs['From Min'].default_value = 0.52; band.inputs['From Max'].default_value = 0.58
    L(wave.outputs['Fac'], band.inputs['Value'])
    c1 = N('ShaderNodeMix'); c1.data_type = 'RGBA'
    c1.inputs['A'].default_value = hexc(SKIN); c1.inputs['B'].default_value = hexc(SPIKE); L(band.outputs['Result'], c1.inputs['Factor'])
    under = N('ShaderNodeMapRange'); under.inputs['From Min'].default_value = 0.55; under.inputs['From Max'].default_value = 0.40
    L(sp.outputs['Y'], under.inputs['Value'])   # side of the tail toward the body = cream
    c2 = N('ShaderNodeMix'); c2.data_type = 'RGBA'; L(c1.outputs['Result'], c2.inputs['A'])
    c2.inputs['B'].default_value = hexc(CREAM); L(under.outputs['Result'], c2.inputs['Factor'])
    L(c2.outputs['Result'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m

NOLINE = bpy.data.collections.new('noline'); S.collection.children.link(NOLINE)      # linked into the scene, or Blender drops it on save
BODY = body_mat(); TAIL = tail_mat()
GREEN = mat('skin_plain', SKIN); BEARD = mat('beard', CREAM, rough=0.9); SPK = mat('spike', SPIKE)
WHITE_EYE = mat('eye_white', '#FFFFFF', rough=0.9); IRIS = mat('iris', '#2E9E57', rough=0.9); PUPIL = mat('pupil', '#151a22', rough=0.9); BROWM = mat('brow', '#3F6F6C')
SHINE = mat('shine', '#ffffff', emit=3); LINE = mat('line', '#1f2c33'); BLUSH = mat('blush', '#ee9f9a')
CLAW = mat('claw', '#f3efe2'); NOSTRIL = mat('nostril', '#2b3b40')

def ell(name, loc, half, m=None, rot=(0, 0, 0), seg=40, line=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg//2, location=loc)
    ob = bpy.context.object; ob.name = name; ob.scale = half; ob.rotation_euler = rot
    bpy.ops.object.shade_smooth()
    if m: ob.data.materials.append(m)
    if not line: NOLINE.objects.link(ob)
    return ob

def fuse(name, parts, m, voxel=0.014, smooth=14):
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join()
    ob = bpy.context.object; ob.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    r = ob.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel
    bpy.ops.object.modifier_apply(modifier='r')
    s = ob.modifiers.new('s', 'SMOOTH'); s.factor = 0.9; s.iterations = smooth
    bpy.ops.object.modifier_apply(modifier='s')
    bpy.ops.object.shade_smooth(); ob.data.materials.clear(); ob.data.materials.append(m)
    return ob

def cone(name, base, direction, length, width, m, flat=1.0, line=False):
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=width, radius2=0.0, depth=length)
    ob = bpy.context.object; ob.name = name
    d = Vector(direction).normalized(); ob.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    ob.location = Vector(base) + d*length*0.5; ob.scale = (flat, 1, 1)
    bpy.ops.object.shade_smooth(); ob.data.materials.append(m)
    if not line: NOLINE.objects.link(ob)
    return ob

# ---------------- body ----------------
# ---- head: the shape of the teacher's own lizard model (spotted_lizard.glb), cut off and fitted onto Basil's body ----
GLB = next((a_ for a_ in sys.argv if a_.endswith('.glb')), '/dev/shm/3d/glb/lizard.glb')
bpy.ops.import_scene.gltf(filepath=GLB)
gl = [o for o in S.objects if o.type == 'MESH']
bpy.ops.object.select_all(action='DESELECT')
for o in gl: o.select_set(True)
bpy.context.view_layer.objects.active = gl[0]; bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
if len(gl) > 1: bpy.ops.object.join()
hd = bpy.context.object; hd.name = 'glb_head'; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in list(S.objects):
    if o.type == 'EMPTY': bpy.data.objects.remove(o)
vs = hd.data.vertices
mn = Vector([min(v.co[i] for v in vs) for i in range(3)]); mx = Vector([max(v.co[i] for v in vs) for i in range(3)])
k0 = 2.0/(mx.z - mn.z); c0 = (mn + mx)/2
for v in vs: v.co = Vector(((v.co.x - c0.x)*k0, (v.co.y - c0.y)*k0, (v.co.z - mn.z)*k0))      # model 2 units tall, on the ground
hd.data.materials.clear()
HC = Vector((0, -1.06, 1.76))                                                                                    # the model's head centre
# The model is an open low-poly skin, so the head is rebuilt as a closed solid: the hull of the model's head points
# (keeps its wedge outline from above, the eye bumps and the snout), which the fuse step then rounds off.
import bmesh
pts = [v.co.copy() for v in vs if Vector(((v.co.x - HC.x)/0.50, (v.co.y - HC.y)/0.40, (v.co.z - HC.z)/0.33)).length < 1.0 and v.co.z > 1.60]
bm = bmesh.new()
for p_ in pts: bm.verts.new(p_)
bmesh.ops.convex_hull(bm, input=bm.verts); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=2, use_grid_fill=True); bmesh.ops.smooth_vert(bm, verts=bm.verts, factor=0.5, use_axis_x=True, use_axis_y=True, use_axis_z=True)
hm = bpy.data.meshes.new('lizard_head'); bm.to_mesh(hm); bm.free()
bpy.data.objects.remove(hd); hd = bpy.data.objects.new('glb_head', hm); S.collection.objects.link(hd)
hv = hd.data.vertices; print('HEAD in model', len(pts), 'points', [round(min(v.co[i] for v in hv), 2) for i in range(3)], [round(max(v.co[i] for v in hv), 2) for i in range(3)])
K = 2.1; TALL = 1.15; HEADC = Vector((0, -0.24, 1.52))      # the model's outline, made 1.6x taller so Basil's big flat eyes and smile fit on it
for v in hv: d_ = v.co - HC; v.co = HEADC + Vector((d_.x*K, d_.y*K, d_.z*K*TALL))
parts = [
    hd,
    ell('neckfill', (0, 0.02, 1.26), (0.44, 0.38, 0.22)),
    ell('chest', (0, -0.12, 0.92), (0.48, 0.42, 0.34)),
    ell('beard', (0, -0.16, 1.14), (0.56, 0.40, 0.16)),
    ell('body', (0, 0.02, 0.56), (0.56, 0.54, 0.50)),
    ell('hips', (0, 0.06, 0.32), (0.60, 0.54, 0.32)),
]
for sx in (-1, 1):
    parts.append(ell(f'thigh{sx}', (sx*0.44, 0.04, 0.32), (0.25, 0.32, 0.27)))
body = fuse('basil_body', parts[1:] + [parts[0]], BODY, smooth=22)
me = body.data
bvh = BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [tuple(p.vertices) for p in me.polygons])

def on_body(az_deg, z, cy=-0.10):
    a = math.radians(az_deg); d = Vector((-math.sin(a), math.cos(a), 0))
    hit, nrm, _, _ = bvh.ray_cast(Vector((0, cy, z)) - d*4, d)
    if hit is None: hit, nrm, _, _ = bvh.find_nearest(Vector((0, cy, z)) - d*0.7)      # the lizard head is flat: fall back to the nearest point
    return hit, nrm

def on_profile(el_deg, cy=-0.05, cz=1.40):
    """Ray-cast in the middle (x=0) plane: elevation 90 = straight up, 0 = behind."""
    a = math.radians(el_deg); d = Vector((0, -math.cos(a), -math.sin(a)))
    hit, nrm, _, _ = bvh.ray_cast(Vector((0, cy, cz)) - d*4, d)
    return hit, nrm

def place(name, az, z, half, m, out=0.0):
    hit, n = on_body(az, z); q = n.to_track_quat('Z', 'Y')
    ob = ell(name, hit + n*out, half, m, line=False, seg=24)
    ob.rotation_mode = 'QUATERNION'; ob.rotation_quaternion = q
    return ob, hit, n, q

# ---------------- face: big round eyes, wide smile, nostrils, blush ----------------
for sx in (-1, 1):
    hit, n = on_body(sx*48, 1.66); ES = 0.80
    # Flat eyes lying on the face (house style, same as Momo): white, a large coloured iris, dark pupil, two white
    # shines; no outline, no bulge. Each piece is its own flat object that hugs the head, so expressions are made
    # by moving, squashing or swapping flat pieces. The brow is separate too.
    q = n.to_track_quat('Z', 'Y'); tx = q @ Vector((1, 0, 0)); ty = q @ Vector((0, 1, 0)); inw = -sx*0.018*ES
    for k, (nm, half, m, (u, v)) in enumerate((('eye', (0.165, 0.175), WHITE_EYE, (0, 0)), ('iris', (0.125, 0.135), IRIS, (inw, -0.012*ES)), ('pupil', (0.070, 0.078), PUPIL, (inw, -0.012*ES)),
                                              ('shine', (0.040, 0.040), SHINE, (inw - 0.045*ES, 0.050*ES)), ('shineb', (0.018, 0.018), SHINE, (inw + 0.05*ES, -0.06*ES)))):
        o = ell(f'{nm}{sx}', hit + tx*u + ty*v, (half[0]*ES, half[1]*ES, 0.002), m, line=False, seg=32); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q
        sw = o.modifiers.new('on_face', 'SHRINKWRAP'); sw.target = body; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'ABOVE_SURFACE'; sw.offset = 0.003 + 0.002*k
        o.visible_shadow = False
    bc = bpy.data.curves.new(f'brow{sx}', 'CURVE'); bc.dimensions = '3D'; bc.bevel_depth = 0.016*ES; bc.bevel_resolution = 2; bsp = bc.splines.new('BEZIER'); bsp.bezier_points.add(2)
    for bp, (u, v) in zip(bsp.bezier_points, ((-0.13, 0.235), (0.0, 0.275), (0.13, 0.245))):
        c_, n_, _, _ = bvh.find_nearest(hit + tx*u*ES*sx*-1 + ty*v*ES); bp.co = c_ + n_*0.008; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    bo = bpy.data.objects.new(f'brow{sx}', bc); S.collection.objects.link(bo); NOLINE.objects.link(bo); bc.materials.append(BROWM)
    place(f'blush{sx}', sx*62, 1.47, (0.07, 0.045, 0.012), BLUSH, out=0.0)
    place(f'nostril{sx}', sx*7, 1.60, (0.02, 0.014, 0.012), NOSTRIL, out=0.0)
# wide smile from cheek to cheek just above the jaw
cv = bpy.data.curves.new('smile', 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = 0.013
sp = cv.splines.new('BEZIER'); azs = (-62, -40, -18, 0, 18, 40, 62); zs = (1.47, 1.41, 1.375, 1.365, 1.375, 1.41, 1.47)
sp.bezier_points.add(len(azs)-1)
for bp, a, z in zip(sp.bezier_points, azs, zs):
    h, nn = on_body(a, z); bp.co = h + nn*0.006; bp.handle_left_type = bp.handle_right_type = 'AUTO'
sm = bpy.data.objects.new('smile', cv); S.collection.objects.link(sm); NOLINE.objects.link(sm); cv.materials.append(LINE)

# ---------------- beard: cream ruff under the jaw with a jagged lower edge ----------------
for k in range(19):                          # soft jagged fringe along the lower edge of the beard
    az = -95 + k*10.5
    h, n = on_body(az, 1.03)
    if h is None: continue
    cone(f'beardlock{k}', h - n*0.03, n*0.6 + Vector((0, 0, -0.8)), random.uniform(0.10, 0.15), 0.07, BEARD, flat=0.5)
for k in range(10):                          # fringe at the sides of the beard
    for sx in (-1, 1):
        h, n = on_body(sx*(75 + k*3), 1.08 + k*0.022)
        if h is None: continue
        cone(f'beardside{sx}{k}', h - n*0.02, n + Vector((0, 0.2, -0.4)), 0.11, 0.06, BEARD, flat=0.5)

# ---------------- spikes: crown of the head, down the back ----------------
k = 0
for az in range(60, 301, 15):                 # fringe round the back of the head, behind the eyes
    h, n = on_body(az, 1.74 - 0.08*math.cos(math.radians(az - 180)))
    if h is None: continue
    cone(f'spike{k}', h - n*0.03, n + Vector((0, 0, 0.5)), 0.17, 0.075, SPK, flat=0.5, line=True); k += 1
for el in range(40, -10, -10):                # down the middle of the back
    hit, n = on_profile(el, cz=1.0)
    if hit is None or hit.z < 0.5: continue
    cone(f'spike{k}', hit - n*0.03, n, 0.14, 0.07, SPK, flat=0.5, line=True); k += 1

# ---------------- arms (3 claws), bent legs with feet ----------------
for sx in (-1, 1):
    sh = Vector((sx*0.40, -0.22, 0.96)); el = Vector((sx*0.48, -0.40, 0.72)); hd = Vector((sx*0.30, -0.56, 0.70))
    for nm, a, b, r in (('upper', sh, el, 0.10), ('fore', el, hd, 0.085)):
        d = b - a; o = ell(f'{nm}{sx}', (a + b)/2, (r, r, d.length/2 + r*0.6), GREEN)
        o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y')
    ell(f'hand{sx}', hd, (0.075, 0.06, 0.06), GREEN)
    for f in range(3):
        a = (f - 1)*0.5
        cone(f'claw{sx}{f}', hd + Vector((math.sin(a)*0.05, -0.04, -0.03)), (math.sin(a)*0.4, -0.6, -0.8), 0.07, 0.022, CLAW)
    ell(f'foot{sx}', (sx*0.36, -0.36, 0.06), (0.15, 0.25, 0.065), GREEN)
    for t in range(4):
        a = (t - 1.5)*0.35
        b = Vector((sx*0.36 + math.sin(a)*0.11, -0.58 - math.cos(a)*0.02, 0.05))
        ell(f'toe{sx}{t}', b, (0.035, 0.06, 0.035), GREEN, seg=16)
        cone(f'toeclaw{sx}{t}', b + Vector((0, -0.05, -0.01)), (math.sin(a)*0.3, -1, -0.3), 0.06, 0.02, CLAW)

# ---------------- tail: thick base, rises behind and curls, bands ----------------
curve = bpy.data.curves.new('tail', 'CURVE'); curve.dimensions = '3D'
sp = curve.splines.new('BEZIER')
pts = [(-0.15, 0.45, 0.22), (-0.35, 0.80, 0.25), (-0.50, 1.00, 0.55), (-0.55, 0.98, 0.95),
       (-0.55, 0.90, 1.30), (-0.52, 1.02, 1.55), (-0.50, 1.20, 1.52)]
rad = [1.0, 0.9, 0.78, 0.62, 0.45, 0.28, 0.08]
sp.bezier_points.add(len(pts)-1)
for bp, p, r in zip(sp.bezier_points, pts, rad):
    bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'; bp.radius = r
curve.bevel_depth = 0.24; curve.use_fill_caps = True; curve.bevel_resolution = 6; curve.resolution_u = 16
tpts = []
for a, b in zip(sp.bezier_points[:-1], sp.bezier_points[1:]):
    seg = interpolate_bezier(a.co, a.handle_right, b.handle_left, b.co, 7)[:-1]
    tpts += [(Vector(p), a.radius + (b.radius - a.radius)*i/6) for i, p in enumerate(seg)]
tail = bpy.data.objects.new('tail', curve); S.collection.objects.link(tail); tail.data.materials.append(TAIL)
bpy.context.view_layer.objects.active = tail; tail.select_set(True)
bpy.ops.object.convert(target='MESH'); bpy.ops.object.shade_smooth()
for i in range(2, len(tpts) - 4, 2):        # small spikes along the outer (back) edge
    p, r = tpts[i]; tng = (tpts[i+1][0] - tpts[i-1][0]).normalized()
    out = tng.cross(Vector((1, 0, 0))).normalized()
    if out.y < 0: out = -out
    cone(f'tailspike{i}', p + out*0.24*r*0.85, out + tng*0.3, 0.06 + 0.06*r, 0.035, GREEN, flat=0.5, line=True)

# ---------------- root, lights, camera, render ----------------
root = bpy.data.objects.new('Basil', None); S.collection.objects.link(root)
for ob in list(S.collection.objects):
    if ob is not root and ob.parent is None: ob.parent = root
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True
S.world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, 1, 1, 1)
S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.55
def light(name, loc, energy, size):
    Lg = bpy.data.lights.new(name, 'AREA'); Lg.energy = energy; Lg.size = size
    ob = bpy.data.objects.new(name, Lg); ob.location = loc; S.collection.objects.link(ob)
    d = Vector((0, 0, 1.0)) - Vector(loc); ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('key', (-3, -4, 4), 380, 4); light('fill', (4, -3, 2), 140, 5); light('rim', (0, 4, 3), 240, 3)
cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = 2.75
C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C
C.location = (0, -10, 1.0); C.rotation_euler = (math.pi/2, 0, 0)
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True
S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 1.7
ls = S.view_layers[0].freestyle_settings.linesets[0]
ls.select_by_visibility = True; ls.select_crease = False; ls.select_border = True; ls.select_silhouette = True
ls.select_by_collection = True; ls.collection = NOLINE; ls.collection_negation = 'EXCLUSIVE'
ls.linestyle = ls.linestyle or bpy.data.linestyles.new('line'); ls.linestyle.color = hexc('#1f2c33')[:3]
S.render.resolution_x = 1000; S.render.resolution_y = 1000
VIEWS = [('front', 0, 0), ('three_quarter', 35, -0.1), ('side', 90, -0.3), ('back', 180, 0)]
if len(sys.argv) > 3 and not sys.argv[3].endswith('.glb'): VIEWS = [v for v in VIEWS if v[0] in sys.argv[3].split(',')]
for nm, ang, cx in VIEWS:
    root.rotation_euler = (0, 0, math.radians(ang)); C.location.x = cx
    S.render.filepath = f'{OUT}/basil_{nm}.png'; bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/basil_v2.blend')
print('DONE')
