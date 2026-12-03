# Pip v4: the sculpted body of v3 (limbs, tail) with the HEAD taken from the teacher's own
# chinchilla model (fat_chinchilla.glb), fused into one mesh. Usage: python3 pip_v4.py OUTDIR [samples] [views] [model.glb]
# (below: the v3 notes)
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
    m = mat('fur_body', '#9199b4'); nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    tc = N('ShaderNodeAttribute'); tc.attribute_name = 'rest_pos'   # where each point sat when built, so the patch stays put when Pip moves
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
    # The white under-patch, shaped like the paintings (checked against the side and 3/4 drawings):
    # white muzzle and lower cheeks under the eyes, chin, a fluffy bib, and an egg-shaped belly on the
    # front only. Each area is a soft 3D egg; a little noise makes the edge furry, not ruler-straight.
    P = tc.outputs['Vector']
    nzm = N('ShaderNodeTexNoise'); nzm.inputs['Scale'].default_value = 9; L(P, nzm.inputs['Vector'])
    wob = op('MULTIPLY', op('SUBTRACT', nzm.outputs['Fac'], v=0.5), v=0.22)
    def egg(c, r):
        sub = N('ShaderNodeVectorMath'); sub.operation = 'SUBTRACT'; L(P, sub.inputs[0]); sub.inputs[1].default_value = c
        div = N('ShaderNodeVectorMath'); div.operation = 'DIVIDE'; L(sub.outputs[0], div.inputs[0]); div.inputs[1].default_value = r
        ln = N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; L(div.outputs[0], ln.inputs[0])
        return mr(op('ADD', ln.outputs['Value'], wob), 1.04, 0.94)
    areas = [egg((0, -0.48, 0.60), (0.43, 0.42, 0.56)),      # belly: egg on the front, grey sides and back
             egg((0, -0.44, 1.07), (0.36, 0.30, 0.17)),      # bib under the chin
             egg((0, -0.40, 1.265), (0.53, 0.50, 0.125)),    # lower cheeks and chin, up to just under the eyes
             egg((0, -0.74, 1.34), (0.19, 0.20, 0.13))]      # muzzle round the nose
    mask = areas[0]
    for a_ in areas[1:]: mask = op('MAXIMUM', mask, a_)
    mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'
    mix.inputs['A'].default_value = hexc('#9199b4'); mix.inputs['B'].default_value = hexc('#f1f2f7')
    L(mask, mix.inputs['Factor'])
    ear = op('MAXIMUM', egg((0.47, 0.08, 1.87), (0.17, 0.10, 0.19)), egg((-0.47, 0.08, 1.87), (0.17, 0.10, 0.19)))   # soft pink inside the ears
    mix2 = N('ShaderNodeMix'); mix2.data_type = 'RGBA'; L(mix.outputs['Result'], mix2.inputs['A']); mix2.inputs['B'].default_value = hexc('#d7bccb'); mix2.inputs['Factor'].default_value = 0.0      # the pink is now a flat piece on each ear (below)
    L(mix2.outputs['Result'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 60; bump = N('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.12; L(nz.outputs['Fac'], bump.inputs['Height'])
    L(bump.outputs['Normal'], nt.nodes['Principled BSDF'].inputs['Normal'])
    return m

def tail_mat():
    m = mat('tail', '#9ba3bc'); nt = m.node_tree
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.55; ramp.color_ramp.elements[0].color = hexc('#959db8')
    ramp.color_ramp.elements[1].position = 1.0; ramp.color_ramp.elements[1].color = hexc('#d9dcea')
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], ramp.inputs[0])
    nt.links.new(ramp.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    nt.links.new(ramp.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Emission Color'])
    return m

NOLINE = bpy.data.collections.new('noline'); S.collection.children.link(NOLINE)      # linked into the scene, or Blender drops it on save
BODY = body_mat()
GREY = mat('fur_grey', '#9199b4')
WHITE = mat('fur_white', '#f1f2f7')
EARIN = mat('ear_inner', '#d2c2cf')
PINK = mat('nose', '#e89aa8')
EYE = mat('eye', '#22232f', rough=0.1)
WHITE_EYE = mat('eye_white', '#FFFFFF', rough=0.9); IRIS = mat('iris', '#6F7890', rough=0.9); PUPIL = mat('pupil', '#22232f', rough=0.9); BROWM = mat('brow', '#6B7390')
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

# ---------------- head taken from the teacher's chinchilla model (fat_chinchilla.glb) ----------
GLB = '/dev/shm/3d/glb/chin.glb'
import os
for a in sys.argv:
    if a.endswith('.glb'): GLB = a
bpy.ops.import_scene.gltf(filepath=GLB)
gl = [o for o in S.objects if o.type == 'MESH']
bpy.ops.object.select_all(action='DESELECT')
for o in gl: o.select_set(True)
bpy.context.view_layer.objects.active = gl[0]
bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.join()
hd = bpy.context.object; hd.name = 'glb_head'
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in list(S.objects):
    if o.type == 'EMPTY': bpy.data.objects.remove(o)
vs = hd.data.vertices
mn = Vector([min(v.co[i] for v in vs) for i in range(3)]); mx = Vector([max(v.co[i] for v in vs) for i in range(3)])
k0 = 2.0/(mx.z - mn.z); c0 = (mn + mx)/2
for v in vs: v.co = Vector(((v.co.x - c0.x)*k0, (v.co.y - c0.y)*k0, (v.co.z - mn.z)*k0))   # 2 units tall, on the ground
# where the model's texture is very dark = its eyes (found before the texture is dropped)
img = bpy.data.images[0]; w, h = img.size; px = list(img.pixels); uv = hd.data.uv_layers.active.data
eye_pts = {-1: [], 1: []}
for lp in hd.data.loops:
    u, v_ = uv[lp.index].uv; i = (min(h-1, int(v_*h))*w + min(w-1, int(u*w)))*4
    if max(px[i:i+3]) < 0.06:
        co = vs[lp.vertex_index].co
        if co.z > 1.2 and co.y < -0.5 and abs(co.x) > 0.12: eye_pts[1 if co.x > 0 else -1].append(co.copy())
# cut: keep only the head and ears, with a rounded cutter (a head-sized egg plus two ear balls)
HC = Vector((0, -0.60, 1.36))                       # head centre in the model (2 units tall)
r = hd.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = 0.02; bpy.ops.object.modifier_apply(modifier='r')
cut = [ell('cut_head', HC, (0.76, 0.62, 0.47))] + [ell(f'cut_ear{sx}', (sx*0.55, -0.20, 1.80), (0.32, 0.36, 0.32)) for sx in (-1, 1)]
bpy.ops.object.select_all(action='DESELECT')
for o in cut: o.select_set(True)
bpy.context.view_layer.objects.active = cut[0]; bpy.ops.object.join(); cutter = bpy.context.object
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
r = cutter.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = 0.03; bpy.ops.object.modifier_apply(modifier='r')
bpy.context.view_layer.objects.active = hd
b = hd.modifiers.new('b', 'BOOLEAN'); b.operation = 'INTERSECT'; b.object = cutter; b.solver = 'EXACT'
bpy.ops.object.modifier_apply(modifier='b'); bpy.data.objects.remove(cutter)
# fit onto the sculpted body: the model's head centre goes where the sculpted head was
K = 0.88 * 1.2**(1/3)      # head volume +20% (teacher, 3 Dec): 6.3% bigger each way; body unchanged
T = Vector((0, -0.14, 1.47)) - HC*K
for v in hd.data.vertices: v.co = v.co*K + T
EYES = {sx: (sum(p, Vector())/len(p)*K + T, max((q - sum(p, Vector())/len(p)).length for q in p)*K) for sx, p in eye_pts.items() if p}
print('EYES', {k: ([round(x, 2) for x in v[0]], round(v[1], 3)) for k, v in EYES.items()})

# ---------------- body: the sculpted chest, pear body and haunches, fused with that head ----------
parts = [
    hd,
    ell('neckfill', (0, -0.08, 1.12), (0.46, 0.42, 0.20)),
    ell('chest', (0, -0.14, 0.88), (0.46, 0.42, 0.34)),
    ell('body', (0, 0.02, 0.54), (0.55, 0.55, 0.50)),
    ell('hips', (0, 0.06, 0.32), (0.62, 0.56, 0.32)),
]
for sx in (-1, 1):
    parts.append(ell(f'haunch{sx}', (sx*0.42, 0.10, 0.34), (0.24, 0.30, 0.27)))
bpy.ops.object.select_all(action='DESELECT')
body = fuse('pip_body', parts[1:] + [parts[0]], BODY, smooth=10)
me = body.data
# ---- Face profile fitted to the teacher's side painting, by measurement (measure_profile.py, 439 px per unit) ----
# (z, front y) of the painted outline from chin to forehead; the head front is stretched so its centre-line profile
# lands on these points exactly, with the sides following in proportion (gives the painting's wedge, not a ball).
PAINT = [(1.00, -0.549), (1.04, -0.540), (1.08, -0.602), (1.12, -0.649), (1.16, -0.686), (1.20, -0.711), (1.24, -0.731), (1.28, -0.745), (1.32, -0.750), (1.36, -0.745),
         (1.40, -0.727), (1.44, -0.700), (1.48, -0.681), (1.52, -0.668), (1.56, -0.652), (1.60, -0.634), (1.64, -0.611), (1.68, -0.586), (1.72, -0.549), (1.76, -0.508), (1.80, -0.451), (1.86, -0.33), (1.92, -0.15)]
def lerp(tab, z):
    if z <= tab[0][0]: return tab[0][1]
    for (z0, y0), (z1, y1) in zip(tab[:-1], tab[1:]):
        if z <= z1: return y0 + (y1 - y0)*(z - z0)/(z1 - z0)
    return tab[-1][1]
def centre_profile():
    tab = []
    for k_ in range(24):
        z = 1.00 + k_*0.04; ys_ = [v.co.y for v in me.vertices if abs(v.co.z - z) < 0.02 and abs(v.co.x) < 0.05 and v.co.y < 0]
        if ys_: tab.append((z, min(ys_)))
    return tab
Y0 = -0.10                                         # nothing behind this line moves (ears and back of the head stay)
for _ in range(3):                                 # three passes: measure the model, move it onto the painting, re-measure
    cur = centre_profile()
    for v in me.vertices:
        z = v.co.z
        if z < 1.08 or z > 1.96 or v.co.y > Y0: continue
        yc, yt = lerp(cur, z), lerp(PAINT, z); fz = min(1.0, (z - 1.08)/0.14)*min(1.0, (1.96 - z)/0.08); fz = fz*fz*(3 - 2*fz)      # fades in above the chest, so the bib and chest keep their shape
        if yc < Y0: v.co.y = Y0 + (v.co.y - Y0)*(1 + fz*((yt - Y0)/(yc - Y0) - 1))
print('PROFILE FIT (z, painted y, model y):', [(round(z, 2), yt, round(lerp(centre_profile(), z), 3)) for z, yt in PAINT[::3]])
sm = body.modifiers.new('sm', 'CORRECTIVE_SMOOTH'); sm.iterations = 12; sm.factor = 0.5; bpy.context.view_layer.objects.active = body; bpy.ops.object.modifier_apply(modifier='sm')
rp = me.attributes.new('rest_pos', 'FLOAT_VECTOR', 'POINT')
for i_, v_ in enumerate(me.vertices): rp.data[i_].vector = v_.co
bvh = BVHTree.FromPolygons([v.co.copy() for v in me.vertices], [tuple(pl.vertices) for pl in me.polygons])

def on_head(az_deg, z, cy=-0.10):
    a = math.radians(az_deg); d = Vector((-math.sin(a), math.cos(a), 0))
    hit, nrm, _, _ = bvh.ray_cast(Vector((0, cy, z)) - d*4, d)
    return hit, nrm

# ---------------- face: the model's own eyes (as glossy dark eyes), nose and whiskers ----------
for sx, (cen, rad) in EYES.items():
    # Eye position measured on the side painting: centre y -0.362, z 1.452 (dark eye radius 0.073)
    # Eye spacing from the teacher's FRONT painting: the eye centres are 0.40 of the head's width apart (172 of 430 px),
    # so each eye sits 0.20 head-widths from the middle; height from the side painting (z 1.452).
    HW = max(v.co.x for v in me.vertices if abs(v.co.z - 1.452) < 0.03)*2
    hit, n, _, _ = bvh.ray_cast(Vector((sx*0.20*HW, -4, 1.452)), Vector((0, 1, 0))); ES = 0.70
    # Flat eyes lying on the face (house style, same as Momo): white, a large coloured iris, dark pupil, two white
    # shines; no outline, no bulge. Each piece is its own flat object that hugs the head, so expressions are made
    # by moving, squashing or swapping flat pieces. The brow is separate too.
    q = n.to_track_quat('Z', 'Y'); tx = q @ Vector((1, 0, 0)); ty = q @ Vector((0, 1, 0)); inw = -sx*0.018*ES
    for k, (nm, half, m, (u, v)) in enumerate((('eye', (0.165, 0.175), WHITE_EYE, (0, 0)), ('iris', (0.125, 0.135), IRIS, (inw, -0.012*ES)), ('pupil', (0.070, 0.078), PUPIL, (inw, -0.012*ES)),
                                              ('shine', (0.040, 0.040), SHINE, (inw - 0.045*ES, 0.050*ES)), ('shineb', (0.018, 0.018), SHINE, (inw + 0.05*ES, -0.06*ES)))):
        o = ell(f'{nm}{sx}', hit + tx*u + ty*v, (half[0]*ES, half[1]*ES, 0.002), m, line=False, seg=32); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = q
        sw = o.modifiers.new('on_face', 'SHRINKWRAP'); sw.target = body; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'ABOVE_SURFACE'; sw.offset = 0.006 + 0.004*k
        o.visible_shadow = False
    bc = bpy.data.curves.new(f'brow{sx}', 'CURVE'); bc.dimensions = '3D'; bc.bevel_depth = 0.016*ES; bc.bevel_resolution = 2; bsp = bc.splines.new('BEZIER'); bsp.bezier_points.add(2)
    for bp, (u, v) in zip(bsp.bezier_points, ((-0.13, 0.235), (0.0, 0.275), (0.13, 0.245))):
        c_, n_, _, _ = bvh.find_nearest(hit + tx*u*ES*sx*-1 + ty*v*ES); bp.co = c_ + n_*0.008; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    bo = bpy.data.objects.new(f'brow{sx}', bc); S.collection.objects.link(bo); NOLINE.objects.link(bo); bc.materials.append(BROWM)
EARPINK = mat('ear_pink', '#E8B4C8', rough=0.9)
for sx in (-1, 1):   # pink inside the ears: a flat piece lying on the ear, like the flat eyes (rounded, to fit Pip's round ears)
    eh, en, _, _ = bvh.ray_cast(Vector((sx*0.47, -5, 1.86)), Vector((0, 1, 0)))
    if eh is None: continue
    o = ell(f'earin{sx}', eh, (0.105, 0.135, 0.002), EARPINK, line=False, seg=32); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = en.to_track_quat('Z', 'Y')
    sw = o.modifiers.new('on_ear', 'SHRINKWRAP'); sw.target = body; sw.wrap_method = 'NEAREST_SURFACEPOINT'; sw.wrap_mode = 'ABOVE_SURFACE'; sw.offset = 0.004; o.visible_shadow = False
tip = min((v.co for v in me.vertices if abs(v.co.x) < 0.08 and v.co.z > 1.1), key=lambda c: c.y)
nh, nn = on_head(0, tip.z + 0.03)
bpy.ops.mesh.primitive_cylinder_add(vertices=3, radius=0.062, depth=0.035, location=nh + nn*0.004)   # nose: a soft inverted triangle
nose = bpy.context.object; nose.name = 'nose'; nose.data.materials.append(PINK); NOLINE.objects.link(nose)
bv = nose.modifiers.new('round', 'BEVEL'); bv.width = 0.016; bv.segments = 4; bpy.ops.object.shade_smooth()
nose.rotation_mode = 'QUATERNION'; nose.rotation_quaternion = nn.to_track_quat('Z', 'Y') @ __import__('mathutils').Quaternion((0, 0, 1), math.radians(180))
nose.scale = (1.0, 0.8, 1.0)
for sx in (-1, 1):
    root_, _ = on_head(sx*26, tip.z - 0.05)
    for dz, ang in ((0.02, 0.10), (-0.01, -0.02), (-0.04, -0.14)):
        d = Vector((sx*1.0, -0.15, ang)).normalized(); Lw = 0.42
        bpy.ops.mesh.primitive_cylinder_add(radius=0.0035, depth=Lw, location=root_ + Vector((0, 0, dz)) + d*Lw*0.5)
        wk = bpy.context.object; wk.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
        wk.data.materials.append(LINE); NOLINE.objects.link(wk)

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
# the tail is left smooth and clean, like fondant: no fur strands, no tip locks; the outline does the work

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
if len(sys.argv) > 3 and not sys.argv[3].endswith('.glb'): VIEWS = [v for v in VIEWS if v[0] in sys.argv[3].split(',')]
for i, (nm, ang, cx) in enumerate(VIEWS):
    root.rotation_euler = (0, 0, math.radians(ang)); C.location.x = cx
    S.render.filepath = f'{OUT}/pip_{nm}.png'; bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/pip_v4.blend')
print('DONE')
