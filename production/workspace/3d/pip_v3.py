# Pip (grey chinchilla) 3D proposal model v3, built from the teacher's paintings.
# Proportions measured from the teacher's side painting (428 px = 1 unit; painting x -> scene -Y
# (front), painting y -> Z, ground = 0). One smooth sculpted body (shapes fused with a voxel
# remesh, then smoothed) instead of stacked balls: egg-shaped head with a forward snout, eyes on
# the sides of the head, ears set back, no neck, pear body, big haunches, long feet, paws held
# at the chest, big plume tail with an outward curl. Face details are ray-cast onto the head.
# Usage: python3 pip_v3.py OUTDIR [samples]
import bpy, math, sys, random
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
from mathutils.geometry import interpolate_bezier
OUT = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].endswith('.py') else '/dev/shm/3d/pip'
SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
random.seed(7)

def hexc(h, a=1):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)

def mat(name, col, rough=0.85, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = hexc(col); p.inputs['Roughness'].default_value = rough
    if emit:
        p.inputs['Emission Color'].default_value = hexc(col); p.inputs['Emission Strength'].default_value = emit
    return m

def body_mat():
    """Grey fur with the white chin, lower cheeks and belly painted in object space."""
    m = mat('fur_body', '#a6adc2'); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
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
    yth = mr(sp.outputs['Z'], 0.92, 1.06, -0.30, -0.02)
    front = mr(op('SUBTRACT', yth, sp.outputs['Y']), 0.0, 0.06)
    narrow = mr(op('ABSOLUTE', sp.outputs['X']), 0.46, 0.38)
    below = mr(sp.outputs['Z'], 1.37, 1.31)
    mask = op('MULTIPLY', op('MULTIPLY', front, narrow), below)
    mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'
    mix.inputs['A'].default_value = hexc('#a6adc2'); mix.inputs['B'].default_value = hexc('#f1f2f7')
    L(mask, mix.inputs['Factor']); L(mix.outputs['Result'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 60; bump = N('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.12; L(nz.outputs['Fac'], bump.inputs['Height'])
    L(bump.outputs['Normal'], nt.nodes['Principled BSDF'].inputs['Normal'])
    return m

def tail_mat():
    m = mat('tail', '#bcc2d2'); m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = 0.08; nt = m.node_tree
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.55; ramp.color_ramp.elements[0].color = hexc('#b4bacc')
    ramp.color_ramp.elements[1].position = 0.95; ramp.color_ramp.elements[1].color = hexc('#eef0f6')
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], ramp.inputs[0])
    nt.links.new(ramp.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    nt.links.new(ramp.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Emission Color'])
    return m

NOLINE = bpy.data.collections.new('noline'); S.collection.children.link(NOLINE)      # linked into the scene, or Blender drops it on save
BODY = body_mat()
GREY = mat('fur_grey', '#a6adc2')
WHITE = mat('fur_white', '#f1f2f7')
EARIN = mat('ear_inner', '#d2c2cf')
PINK = mat('nose', '#e7aeb4')
EYE = mat('eye', '#22232f', rough=0.1)
SHINE = mat('shine', '#ffffff', emit=3)
LINE = mat('line', '#3d4257')
BROW = mat('brow', '#8a90a6')
TAIL = tail_mat()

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

def fur(ob, length, count=1500, children=10, rough=0.25, clump=0.0):
    mod = ob.modifiers.new('fur', 'PARTICLE_SYSTEM'); ps = mod.particle_system.settings
    ps.type = 'HAIR'; ps.count = count; ps.hair_length = length; ps.use_advanced_hair = True
    ps.child_type = 'INTERPOLATED'; ps.rendered_child_count = children; ps.child_percent = 2
    ps.roughness_2 = rough; ps.roughness_endpoint = rough*0.3; ps.clump_factor = clump; ps.radius_scale = 0.012
    ps.root_radius = 0.6; ps.tip_radius = 0.0; ps.radius_scale = 0.012
    ps.material_slot = ob.material_slots[0].name
    return ps

def tuft(name, base, direction, length, width, m):
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=width, radius2=0.0, depth=length)
    ob = bpy.context.object; ob.name = name
    d = Vector(direction).normalized(); ob.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    ob.location = Vector(base) + d*length*0.5
    bpy.ops.object.shade_smooth(); ob.data.materials.append(m); NOLINE.objects.link(ob)
    return ob

# ---------------- body: head + snout + chest + pear body + haunches + cheeks, fused ----------
parts = [
    ell('head', (0, -0.14, 1.47), (0.63, 0.60, 0.42)),
    ell('snout', (0, -0.57, 1.38), (0.28, 0.24, 0.18)),
    ell('jaw', (0, -0.40, 1.21), (0.36, 0.25, 0.14)),
    ell('chest', (0, -0.14, 0.88), (0.46, 0.42, 0.34)),
    ell('body', (0, 0.02, 0.54), (0.55, 0.55, 0.50)),
    ell('hips', (0, 0.06, 0.32), (0.62, 0.56, 0.32)),
]
for sx in (-1, 1):
    parts.append(ell(f'haunch{sx}', (sx*0.42, 0.10, 0.34), (0.24, 0.30, 0.27)))
    parts.append(ell(f'cheek{sx}', (sx*0.40, -0.16, 1.30), (0.26, 0.30, 0.22)))
body = fuse('pip_body', parts, BODY)
me = body.data
bvh = BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [tuple(pl.vertices) for pl in me.polygons])
print('BODY', len(me.vertices), [round(x, 2) for x in body.dimensions])
pass  # smooth painted look; fur only suggested by tufts

def on_head(az_deg, z, cy=-0.10):
    """Ray-cast onto the body from azimuth az (0 = straight in front, + = viewer's right)."""
    a = math.radians(az_deg); d = Vector((-math.sin(a), math.cos(a), 0))
    o = Vector((0, cy, z)) - d*4
    hit, nrm, _, _ = bvh.ray_cast(o, d)
    return hit, nrm

def place(name, az, z, half, m, out=0.0):
    hit, n = on_head(az, z)
    q = n.to_track_quat('Z', 'Y')
    ob = ell(name, hit + n*out, half, m, line=False, seg=24)
    ob.rotation_mode = 'QUATERNION'; ob.rotation_quaternion = q
    return ob, hit, n, q

# ---------------- face ----------------
for sx in (-1, 1):
    eye, hit, n, q = place(f'eye{sx}', sx*40, 1.45, (0.095, 0.11, 0.05), EYE)
    tx = q @ Vector((1, 0, 0)); ty = q @ Vector((0, 1, 0))
    for nm, (u, v, r) in {'shine': (-0.035, 0.045, 0.032), 'shineb': (0.035, -0.045, 0.014)}.items():
        sh = ell(f'{nm}{sx}', hit + n*0.045 + tx*u + ty*v, (r, r, 0.01), SHINE, line=False, seg=16)
        sh.rotation_mode = 'QUATERNION'; sh.rotation_quaternion = q
    pts = []
    for k, az in enumerate((30, 40, 50)):
        h, nn = on_head(sx*az, 1.62 + (0.015 if k == 1 else 0)); pts.append(h + nn*0.004)
    cv = bpy.data.curves.new(f'brow{sx}', 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = 0.010
    sp = cv.splines.new('BEZIER'); sp.bezier_points.add(2)
    for bp, p in zip(sp.bezier_points, pts): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    bo = bpy.data.objects.new(f'brow{sx}', cv); S.collection.objects.link(bo); NOLINE.objects.link(bo); cv.materials.append(BROW)

place('nose', 0, 1.40, (0.055, 0.04, 0.035), PINK, out=0.01)
cv = bpy.data.curves.new('smile', 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = 0.008
for side in (-1, 1):
    pts = [on_head(0, 1.335)[0], on_head(side*9, 1.29)[0], on_head(side*19, 1.315)[0]]
    sp = cv.splines.new('BEZIER'); sp.bezier_points.add(2)
    for bp, p in zip(sp.bezier_points, pts):
        bp.co = p + Vector((0, -0.004, 0)); bp.handle_left_type = bp.handle_right_type = 'AUTO'
sp = cv.splines.new('POLY'); sp.points.add(1)
for pt, p in zip(sp.points, [on_head(0, 1.375)[0], on_head(0, 1.335)[0]]): pt.co = (p.x, p.y - 0.004, p.z, 1)
sm = bpy.data.objects.new('smile', cv); S.collection.objects.link(sm); NOLINE.objects.link(sm); cv.materials.append(LINE)

for sx in (-1, 1):
    root, _ = on_head(sx*28, 1.33)
    for dz, ang in ((0.02, 0.10), (-0.01, -0.02), (-0.04, -0.14)):
        d = Vector((sx*1.0, -0.15, ang)).normalized(); Lw = 0.42
        bpy.ops.mesh.primitive_cylinder_add(radius=0.0035, depth=Lw, location=root + Vector((0, 0, dz)) + d*Lw*0.5)
        w = bpy.context.object; w.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
        w.data.materials.append(LINE); NOLINE.objects.link(w)

for sx in (-1, 1):
    for k, z in enumerate((1.16, 1.30)):
        h, n = on_head(sx*(100 + k*8), z)
        if False: tuft(f'ruff{sx}{k}', h - n*0.06, n + Vector((0, 0.8, -0.3)), 0.14, 0.09, GREY)
for i, x in enumerate((-0.07, 0.02, 0.10)):
    tuft(f'headtuft{i}', (x, -0.10, 1.80), (x*1.5, -0.35, 1.0), 0.10, 0.07, GREY)

# ---------------- ears ----------------
for sx in (-1, 1):
    rot = (math.radians(-32), sx*math.radians(-22), sx*math.radians(-28))
    ell(f'ear{sx}', (sx*0.42, 0.20, 1.95), (0.28, 0.06, 0.29), GREY, rot=rot)
    ein = ell(f'earin{sx}', (sx*0.42, 0.20, 1.95), (0.21, 0.04, 0.22), EARIN, rot=rot, line=False)
    R = bpy.data.objects[f'ear{sx}'].rotation_euler.to_matrix()
    ein.location = Vector(ein.location) + R @ Vector((0, -0.035, 0))
    for k in range(3):
        tuft(f'eartuft{sx}{k}', (sx*(0.32 + k*0.05), 0.10, 1.76 + k*0.02), (sx*0.4, -0.5, 1.0), 0.11, 0.03, WHITE)

# ---------------- paws at the chest, long hind feet ----------------
for sx in (-1, 1):
    sh = Vector((sx*0.30, -0.34, 0.98)); pw = Vector((sx*0.20, -0.58, 0.78))
    d = pw - sh; arm = ell(f'arm{sx}', (sh + pw)/2, (0.10, 0.10, d.length/2 + 0.06), GREY)
    arm.rotation_mode = 'QUATERNION'; arm.rotation_quaternion = d.to_track_quat('Z', 'Y'); pass
    ell(f'paw{sx}', pw, (0.085, 0.07, 0.07), GREY)
    for f in range(4):
        a = (f - 1.5)*0.45
        ell(f'finger{sx}{f}', pw + Vector((math.sin(a)*0.07, -0.05, -0.05 - math.cos(a)*0.02)), (0.022, 0.03, 0.035), GREY, seg=16)
    ell(f'foot{sx}', (sx*0.28, -0.28, 0.065), (0.14, 0.22, 0.07), GREY)
    for t in range(4):
        a = (t - 1.5)*0.32
        ell(f'toe{sx}{t}', (sx*0.28 + math.sin(a)*0.10, -0.48 - math.cos(a)*0.03, 0.05), (0.035, 0.055, 0.04), GREY, seg=16)

# ---------------- tail ----------------
curve = bpy.data.curves.new('tail', 'CURVE'); curve.dimensions = '3D'
sp = curve.splines.new('BEZIER')
pts = [(-0.10, 0.52, 0.20), (-0.18, 0.78, 0.34), (-0.25, 0.88, 0.64), (-0.30, 0.84, 0.98),
       (-0.34, 0.88, 1.32), (-0.38, 1.03, 1.60), (-0.40, 1.24, 1.62), (-0.40, 1.33, 1.44)]
rad = [0.50, 0.75, 0.95, 1.08, 1.12, 1.0, 0.72, 0.35]
sp.bezier_points.add(len(pts)-1)
for bp, p, r in zip(sp.bezier_points, pts, rad):
    bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'; bp.radius = r
curve.bevel_depth = 0.26; curve.use_fill_caps = True; curve.bevel_resolution = 6; curve.resolution_u = 16
tpts = []
for a, b in zip(sp.bezier_points[:-1], sp.bezier_points[1:]):
    seg = interpolate_bezier(a.co, a.handle_right, b.handle_left, b.co, 7)[:-1]
    tpts += [(Vector(p), a.radius + (b.radius - a.radius)*i/6) for i, p in enumerate(seg)]
tail = bpy.data.objects.new('tail', curve); S.collection.objects.link(tail); tail.data.materials.append(TAIL)
bpy.context.view_layer.objects.active = tail; tail.select_set(True)
bpy.ops.object.convert(target='MESH'); bpy.ops.object.shade_smooth()
pass
# soft clumped fur on the plume, plus a few big locks at the curled tip (painted strokes)
ps = fur(tail, 0.05, 1500, 12, rough=0.08, clump=0.85)
ps.clump_shape = 0.4
for k, i in enumerate(range(len(tpts) - 9, len(tpts) - 1, 2)):
    p, r = tpts[i]; tng = (tpts[i+1][0] - tpts[i-1][0]).normalized()
    u = tng.cross(Vector((1, 0, 0))).normalized()
    for sgn in (-1, 1):
        d = (u*sgn + tng*1.3).normalized()
        t = tuft(f'tiplock{k}{sgn}', p + u*sgn*0.26*r*0.6, d, 0.20, 0.12, TAIL)
        t.scale = (0.7, 1.0, 1.0)
# ---------------- root, lights, camera, render ----------------
root = bpy.data.objects.new('Pip', None); S.collection.objects.link(root)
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
C.location = (0, -10, 1.08); C.rotation_euler = (math.pi/2, 0, 0)

S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True
S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 1.7
ls = S.view_layers[0].freestyle_settings.linesets[0]
ls.select_by_visibility = True; ls.select_crease = False; ls.select_border = True; ls.select_silhouette = True
ls.select_by_collection = True; ls.collection = NOLINE; ls.collection_negation = 'EXCLUSIVE'
ls.linestyle = ls.linestyle or bpy.data.linestyles.new('pipline'); ls.linestyle.color = hexc('#3d4257')[:3]
S.render.resolution_x = 1000; S.render.resolution_y = 1000
VIEWS = [('front', 0, 0), ('three_quarter', 35, -0.1), ('side', 90, -0.3), ('back', 180, 0)]
if len(sys.argv) > 3: VIEWS = [v for v in VIEWS if v[0] in sys.argv[3].split(',')]
for i, (nm, ang, cx) in enumerate(VIEWS):
    root.rotation_euler = (0, 0, math.radians(ang)); C.location.x = cx
    S.render.filepath = f'{OUT}/pip_{nm}.png'; bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/pip_v3.blend')
print('DONE')
