# Momo (orange tabby kitten) 3D proposal model v1, sculpted from the teacher's paintings
# (e.g. Genie explained2/ep25/spr/momo_sit_wide.png). Same method as Pip: one smooth fused body,
# colour areas painted in the model's own space (they stay put when she moves), face parts
# ray-cast onto the head, 1.7 px outline. Momo wears no items.
# Usage: python3 momo_v1.py OUTDIR [samples] [views]
import bpy, math, sys
from mathutils import Vector, Quaternion
from mathutils.bvhtree import BVHTree
OUT = sys.argv[1]; SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 32
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
ORANGE, STRIPE, CREAM, EARPINK, BLUSH, NOSE, DARK, LINEC = '#EE6C3C', '#C8452D', '#F8E4C4', '#F195AE', '#F59AA2', '#B8505E', '#2B1E2A', '#3A2530'

def hexc(h, a=1):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)
def mat(name, col, rough=0.8, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = hexc(col); p.inputs['Roughness'].default_value = rough
    if emit: p.inputs['Emission Color'].default_value = hexc(col); p.inputs['Emission Strength'].default_value = emit
    return m

def fur_mat(name, kind):
    """Orange tabby: darker stripes, cream muzzle / chin / bib / belly (body), cream tip (tail), cream paw end (limb)."""
    m = mat(name, ORANGE); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    if kind == 'limb': tc = N('ShaderNodeTexCoord'); P = tc.outputs['Object']
    else: tc = N('ShaderNodeAttribute'); tc.attribute_name = 'rest_pos'; P = tc.outputs['Vector']
    sp = N('ShaderNodeSeparateXYZ'); L(P, sp.inputs[0]); X, Y, Z = sp.outputs
    def mr(inp, a, b):
        n = N('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'; n.inputs['From Min'].default_value = a; n.inputs['From Max'].default_value = b
        L(inp, n.inputs['Value']); return n.outputs['Result']
    def op(o, a, b=None, v=None):
        n = N('ShaderNodeMath'); n.operation = o; L(a, n.inputs[0])
        if b is not None: L(b, n.inputs[1])
        if v is not None: n.inputs[1].default_value = v
        return n.outputs[0]
    def bands(direction, scale, distortion, lo=0.60, hi=0.68):
        w = N('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = direction
        w.inputs['Scale'].default_value = scale; w.inputs['Distortion'].default_value = distortion; w.inputs['Detail'].default_value = 1.0
        L(P, w.inputs['Vector']); return mr(w.outputs['Fac'], lo, hi)
    nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 9; L(P, nz.inputs['Vector'])
    wob = op('MULTIPLY', op('SUBTRACT', nz.outputs['Fac'], v=0.5), v=0.20)
    def egg(c, r):
        sub = N('ShaderNodeVectorMath'); sub.operation = 'SUBTRACT'; L(P, sub.inputs[0]); sub.inputs[1].default_value = c
        div = N('ShaderNodeVectorMath'); div.operation = 'DIVIDE'; L(sub.outputs[0], div.inputs[0]); div.inputs[1].default_value = r
        ln = N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; L(div.outputs[0], ln.inputs[0])
        return mr(op('ADD', ln.outputs['Value'], wob), 1.04, 0.94)
    mul = lambda *a: __import__('functools').reduce(lambda p, q: op('MULTIPLY', p, q), a)
    mx = lambda *a: __import__('functools').reduce(lambda p, q: op('MAXIMUM', p, q), a)
    ax = op('ABSOLUTE', X)
    if kind == 'body':
        stripes = mx(mul(bands('Z', 0.95, 4.5, 0.56, 0.66), mr(Z, 1.12, 1.02), mx(mr(ax, 0.22, 0.34), mr(Y, -0.05, 0.10))),      # round the body: sides and back
                     mul(bands('X', 2.3, 0.6, 0.55, 0.63), mr(Z, 1.70, 1.78), mr(ax, 0.30, 0.22), mr(Y, 0.25, 0.05)),   # three marks on the forehead
                     mul(bands('Z', 2.6, 2.0, 0.56, 0.66), mr(ax, 0.46, 0.54), mr(Z, 1.18, 1.26), mr(Z, 1.62, 1.54)))              # cheek stripes
        cream = mx(egg((0, -0.46, 0.60), (0.40, 0.42, 0.54)), egg((0, -0.42, 1.02), (0.30, 0.30, 0.16)),
                   egg((0, -0.44, 1.235), (0.47, 0.44, 0.155)), egg((0, -0.60, 1.30), (0.22, 0.2, 0.15)))
    elif kind == 'tail':
        stripes = bands('Z', 1.5, 3.0, 0.52, 0.62); cream = mul(mr(op('ADD', X, op('MULTIPLY', wob, v=0.5)), -0.86, -0.78), mr(Z, 1.0, 1.1))
    else:   # limb: stripes round the arm, cream paw end (local -Z end)
        stripes = mul(bands('Z', 1.4, 2.0, 0.52, 0.62), mr(Z, -0.45, -0.30)); cream = mr(Z, -0.55, -0.70)
    c1 = N('ShaderNodeMix'); c1.data_type = 'RGBA'; c1.inputs['A'].default_value = hexc(ORANGE); c1.inputs['B'].default_value = hexc(STRIPE); L(stripes, c1.inputs['Factor'])
    c2 = N('ShaderNodeMix'); c2.data_type = 'RGBA'; L(c1.outputs['Result'], c2.inputs['A']); c2.inputs['B'].default_value = hexc(CREAM); L(cream, c2.inputs['Factor'])
    L(c2.outputs['Result'], nt.nodes['Principled BSDF'].inputs['Base Color']); return m

NOLINE = bpy.data.collections.new('noline'); S.collection.children.link(NOLINE)      # linked into the scene, or Blender drops it on save
BODY, TAIL, LIMB = fur_mat('fur_body', 'body'), fur_mat('fur_tail', 'tail'), fur_mat('fur_limb', 'limb')
CREAMM = mat('cream', CREAM); PINKM = mat('ear_pink', EARPINK); BLUSHM = mat('blush', BLUSH); NOSEM = mat('nose', NOSE)
EYE = mat('eye', DARK, rough=0.9); WHITE_EYE = mat('eye_white', '#FFFFFF', rough=0.9); IRIS = mat('iris', '#8E1F2F', rough=0.9); BROWM = mat('brow', '#9C2F22'); SHINE = mat('shine', '#ffffff', emit=3); LINE = mat('line', LINEC); WHISK = mat('whisker', '#FDF6EA')

def ell(name, loc, half, m=None, rot=(0, 0, 0), seg=40, line=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg//2, location=loc); ob = bpy.context.object
    ob.name = name; ob.scale = half; ob.rotation_euler = rot; bpy.ops.object.shade_smooth()
    if m: ob.data.materials.append(m)
    if not line: NOLINE.objects.link(ob)
    return ob
def cone(name, base, direction, length, width, m=None, flat=1.0, line=True, tip=0.08):
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=width, radius2=width*tip, depth=length); ob = bpy.context.object; ob.name = name
    d = Vector(direction).normalized(); ob.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); ob.location = Vector(base) + d*length*0.5
    ob.scale = (1, flat, 1); bpy.ops.object.shade_smooth()
    if m: ob.data.materials.append(m)
    if not line: NOLINE.objects.link(ob)
    return ob
def fuse(name, parts, m, voxel=0.014, smooth=10):
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); ob = bpy.context.object; ob.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    r = ob.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; bpy.ops.object.modifier_apply(modifier='r')
    s = ob.modifiers.new('s', 'SMOOTH'); s.factor = 0.9; s.iterations = smooth; bpy.ops.object.modifier_apply(modifier='s')
    bpy.ops.object.shade_smooth(); ob.data.materials.clear(); ob.data.materials.append(m)
    rp = ob.data.attributes.new('rest_pos', 'FLOAT_VECTOR', 'POINT')
    for i, v in enumerate(ob.data.vertices): rp.data[i].vector = v.co
    return ob

# ---------------- body: round kitten head with pointed ears and cheek fluff, no neck, pear body ----------------
parts = [ell('head', (0, -0.08, 1.44), (0.66, 0.58, 0.50)), ell('muzzle', (0, -0.50, 1.29), (0.25, 0.15, 0.15)),
         ell('chest', (0, -0.12, 0.90), (0.43, 0.40, 0.32)), ell('body', (0, 0.02, 0.54), (0.53, 0.52, 0.50)), ell('hips', (0, 0.06, 0.31), (0.60, 0.54, 0.31))]
for sx in (-1, 1):
    parts += [ell(f'cheek{sx}', (sx*0.40, -0.20, 1.29), (0.31, 0.31, 0.23)), ell(f'haunch{sx}', (sx*0.42, 0.06, 0.33), (0.25, 0.31, 0.27)),
              cone(f'ear{sx}', (sx*0.38, 0.02, 1.66), (sx*0.70, -0.02, 0.72), 0.54, 0.42, flat=0.62, tip=0.20),      # large, pointing outwards (teacher's blue linework)      # rounded tip, leaning out: 60 degrees up from level
              cone(f'cheekfluff{sx}a', (sx*0.60, -0.10, 1.30), (sx*1.0, 0.1, -0.35), 0.20, 0.12, flat=0.6),
              cone(f'cheekfluff{sx}b', (sx*0.60, -0.08, 1.42), (sx*1.0, 0.1, 0.05), 0.17, 0.10, flat=0.6)]
body = fuse('momo_body', parts, BODY)
me = body.data
bvh = BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [tuple(p.vertices) for p in me.polygons])
def on_head(az, z, cy=-0.10):
    a = math.radians(az); d = Vector((-math.sin(a), math.cos(a), 0)); return bvh.ray_cast(Vector((0, cy, z)) - d*4, d)[:2]
def stick(name, az, z, half, m, out=0.0, spin=0.0):
    hit, n = on_head(az, z); q = n.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), spin)
    o = ell(name, hit + n*out, half, m, line=False, seg=24); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q; return o, hit, n, q
def curve(name, pts, rad, m):
    cv = bpy.data.curves.new(name, 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = rad; sp = cv.splines.new('BEZIER'); sp.bezier_points.add(len(pts)-1)
    for bp, p in zip(sp.bezier_points, pts): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    o = bpy.data.objects.new(name, cv); S.collection.objects.link(o); NOLINE.objects.link(o); cv.materials.append(m); return o

# ---------------- face: big dark eyes with shines, pink triangle nose, 'w' smile, blush, whiskers ----------------
for sx in (-1, 1):
    # Eyes are FLAT shapes lying on the face (no outline, no bulge): white, a large maroon iris, dark pupil,
    # two white shines. Each is its own flat piece that hugs the head (shrinkwrap), so expressions are made by
    # moving, squashing or swapping flat pieces, like a 2D face drawn on the head.
    hit, n = on_head(sx*30, 1.47)
    q = n.to_track_quat('Z', 'Y'); tx = q @ Vector((1, 0, 0)); ty = q @ Vector((0, 1, 0)); inw = -sx*0.018
    for k, (nm, half, m, (u, v)) in enumerate((('eye', (0.165, 0.175), WHITE_EYE, (0, 0)), ('iris', (0.125, 0.135), IRIS, (inw, -0.012)), ('pupil', (0.070, 0.078), EYE, (inw, -0.012)),
                                              ('shine', (0.040, 0.040), SHINE, (inw - 0.045, 0.050)), ('shineb', (0.018, 0.018), SHINE, (inw + 0.05, -0.06)))):
        o = ell(f'{nm}{sx}', hit + tx*u + ty*v, (half[0], half[1], 0.002), m, line=False, seg=32); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q
        sw = o.modifiers.new('on_face', 'SHRINKWRAP'); sw.target = body; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'ABOVE_SURFACE'; sw.offset = 0.003 + 0.002*k
        o.visible_shadow = False
    # eyebrow: its own object above each eye, so it can lift, drop and tilt to show feelings
    bpts = [on_head(sx*a, z)[0] + on_head(sx*a, z)[1]*0.006 for a, z in ((20, 1.725), (30, 1.755), (40, 1.735))]
    brow = curve(f'brow{sx}', bpts, 0.016, BROWM); brow.data.bevel_resolution = 2
    brow.scale = (1, 1, 1)
    stick(f'blush{sx}', sx*47, 1.27, (0.10, 0.06, 0.012), BLUSHM)
    for k, (dz, ang) in enumerate(((0.03, 0.10), (-0.02, -0.06))):
        root, _ = on_head(sx*36, 1.30 + dz); d = Vector((sx*1.0, -0.12, ang)).normalized(); Lw = 0.36
        bpy.ops.mesh.primitive_cylinder_add(radius=0.004, depth=Lw, location=root + d*Lw*0.5); w = bpy.context.object; w.name = f'whisker{sx}{k}'
        w.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); w.data.materials.append(WHISK); NOLINE.objects.link(w)
nh, nn = on_head(0, 1.365)      # nose: a soft rounded button, wider than tall
nose = ell('nose', nh + nn*0.012, (0.062, 0.045, 0.03), NOSEM, line=False, seg=24); nose.rotation_mode = 'QUATERNION'; nose.rotation_quaternion = nn.to_track_quat('Z', 'Y')
for side in (-1, 1): curve(f'smile{side}', [on_head(0, 1.30)[0] + Vector((0, -0.004, 0)), on_head(side*8, 1.255)[0] + Vector((0, -0.004, 0)), on_head(side*16, 1.285)[0] + Vector((0, -0.004, 0))], 0.008, LINE)
curve('smile_mid', [on_head(0, 1.345)[0] + Vector((0, -0.004, 0)), on_head(0, 1.30)[0] + Vector((0, -0.004, 0))], 0.008, LINE)
for sx in (-1, 1):   # pink inside the ears: a flat triangle lying on the ear (same idea as the flat eyes)
    hit, n, _, _ = bvh.ray_cast(Vector((sx*0.585, -5, 1.875)), Vector((0, 1, 0)))      # the middle of the ear
    bpy.ops.mesh.primitive_circle_add(vertices=3, radius=0.17, fill_type='TRIFAN', location=hit); o = bpy.context.object; o.name = f'earin{sx}'
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.subdivide(number_cuts=6); bpy.ops.object.mode_set(mode='OBJECT')
    o.scale = (0.72, 1.0, 1.0); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = n.to_track_quat('Z', 'Y') @ Quaternion((0, 0, 1), -sx*math.radians(44))
    o.data.materials.append(PINKM); NOLINE.objects.link(o); o.visible_shadow = False
    sw = o.modifiers.new('on_ear', 'SHRINKWRAP'); sw.target = body; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'ABOVE_SURFACE'; sw.offset = 0.004

# ---------------- arms (resting, paws at the tummy), feet, tail ----------------
for sx in (-1, 1):
    sh = Vector((sx*0.40, -0.20, 1.00)); pw = Vector((sx*0.30, -0.50, 0.60)); d = pw - sh
    arm = ell(f'arm{sx}', (sh + pw)/2, (0.12, 0.12, d.length/2 + 0.09), LIMB); arm.rotation_mode = 'QUATERNION'; arm.rotation_quaternion = (-d).to_track_quat('Z', 'Y')
    foot = ell(f'foot{sx}', (sx*0.30, -0.36, 0.075), (0.17, 0.25, 0.08), CREAMM)
    for t in (-1, 1): curve(f'toe_line{sx}{t}', [(sx*0.30 + t*0.055, -0.60, 0.10), (sx*0.30 + t*0.055, -0.613, 0.045)], 0.006, LINE)
cv = bpy.data.curves.new('tail', 'CURVE'); cv.dimensions = '3D'; sp = cv.splines.new('BEZIER')
pts = [(-0.15, 0.48, 0.24), (-0.72, 0.66, 0.22), (-1.10, 0.62, 0.52), (-1.16, 0.60, 0.96), (-0.92, 0.60, 1.30), (-0.58, 0.60, 1.30)]      # a C curl, open toward the body
sp.bezier_points.add(len(pts)-1)
for bp, p, r in zip(sp.bezier_points, pts, (0.95, 1.0, 1.0, 1.0, 1.1, 0.95)): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'; bp.radius = r
cv.bevel_depth = 0.155; cv.use_fill_caps = True; cv.bevel_resolution = 8; cv.resolution_u = 24
tail = bpy.data.objects.new('tail', cv); S.collection.objects.link(tail)
bpy.context.view_layer.objects.active = tail; bpy.ops.object.select_all(action='DESELECT'); tail.select_set(True); bpy.ops.object.convert(target='MESH'); bpy.ops.object.shade_smooth()
tip = ell('tail_tip', pts[-1], (0.17, 0.17, 0.19)); bpy.ops.object.select_all(action='DESELECT'); tail.select_set(True); tip.select_set(True); bpy.context.view_layer.objects.active = tail
tail = fuse('tail', [tail, tip], TAIL, voxel=0.012, smooth=6)

# ---------------- root, lights, camera, render ----------------
root = bpy.data.objects.new('Momo', None); S.collection.objects.link(root)
for ob in list(S.collection.objects):
    if ob is not root and ob.parent is None: ob.parent = root
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True
S.world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, 1, 1, 1); S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.55
def light(name, loc, energy, size):
    Lg = bpy.data.lights.new(name, 'AREA'); Lg.energy = energy; Lg.size = size; ob = bpy.data.objects.new(name, Lg); ob.location = loc; S.collection.objects.link(ob)
    ob.rotation_euler = (Vector((0, 0, 1.0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
light('key', (-3, -4, 4), 380, 4); light('fill', (4, -3, 2), 140, 5); light('rim', (0, 4, 3), 240, 3)
cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = 2.75; C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C
C.location = (0, -10, 1.08); C.rotation_euler = (math.pi/2, 0, 0)
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True
S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 1.7      # house outline
ls = S.view_layers[0].freestyle_settings.linesets[0]
ls.select_by_visibility = True; ls.select_crease = False; ls.select_border = True; ls.select_silhouette = True
ls.select_by_collection = True; ls.collection = NOLINE; ls.collection_negation = 'EXCLUSIVE'
ls.linestyle = ls.linestyle or bpy.data.linestyles.new('line'); ls.linestyle.color = hexc(LINEC)[:3]
S.render.resolution_x = 1000; S.render.resolution_y = 1000
VIEWS = [('front', 0, 0), ('three_quarter', 35, -0.1), ('side', 90, -0.2), ('back', 180, 0)]
if len(sys.argv) > 3: VIEWS = [v for v in VIEWS if v[0] in sys.argv[3].split(',')]
for nm, ang, cx in VIEWS:
    root.rotation_euler = (0, 0, math.radians(ang)); C.location.x = cx
    S.render.filepath = f'{OUT}/momo_{nm}.png'; bpy.ops.render.render(write_still=True)
root.rotation_euler = (0, 0, 0); bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/momo_v1.blend')
print('DONE')
