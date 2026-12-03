# Pip (grey chinchilla) 3D proposal model, built from the teacher's painting.
# v2 (2026-12-03): more chinchilla, less mouse - big round head sitting low on a pear body,
# soft fur (Cycles hair), fluffy tufts on head, cheeks and chest, a big bushy tail with a
# lighter tip, bigger eyes, a little smile, and fingers on the waving paw.
# Usage: python3 pip_model.py OUTDIR [samples]
import bpy, math, sys, random
from mathutils import Vector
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
    p.inputs['Base Color'].default_value = hexc(col)
    p.inputs['Roughness'].default_value = rough
    if emit:
        p.inputs['Emission Color'].default_value = hexc(col); p.inputs['Emission Strength'].default_value = emit
    return m

def tail_mat():
    # grey along the tail, fading to a light tip (tip is the top end of the curl)
    m = mat('tail', '#c4c9d8'); nt = m.node_tree
    tc = nt.nodes.new('ShaderNodeTexCoord'); sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.6; ramp.color_ramp.elements[0].color = hexc('#c4c9d8')
    ramp.color_ramp.elements[1].position = 0.9; ramp.color_ramp.elements[1].color = hexc('#f6f7fb')
    nt.links.new(tc.outputs['Generated'], sep.inputs[0]); nt.links.new(sep.outputs['Z'], ramp.inputs[0])
    nt.links.new(ramp.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    return m

NOLINE = bpy.data.collections.new('noline')
GREY = mat('fur_grey', '#a2a9bd')
BELLY = mat('fur_belly', '#eef0f5')
EARIN = mat('ear_inner', '#c3c7d6')
PINK = mat('pink', '#e6b3ae')
EYE = mat('eye', '#24242e', rough=0.12)
SHINE = mat('shine', '#ffffff', emit=3)
MOUTH = mat('mouth', '#4a3a42')
TONGUE = mat('tongue', '#d9776e')
BROW = mat('brow', '#7d8398')
CHEEK = mat('cheek', '#e4e7ef')
TAIL = tail_mat()

def ball(name, loc, scale, m, rot=(0, 0, 0), seg=48, line=True):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg//2, location=loc)
    ob = bpy.context.object; ob.name = name; ob.scale = scale; ob.rotation_euler = rot
    bpy.ops.object.shade_smooth(); ob.data.materials.append(m)
    if not line: NOLINE.objects.link(ob)
    return ob

def fur(ob, length, count=1500, children=12, rough=0.25, clump=0.0):
    # soft short fur; strands use the emitter's own material
    mod = ob.modifiers.new('fur', 'PARTICLE_SYSTEM'); ps = mod.particle_system.settings
    ps.type = 'HAIR'; ps.count = count; ps.hair_length = length; ps.use_advanced_hair = True
    ps.child_type = 'INTERPOLATED'; ps.rendered_child_count = children; ps.child_percent = 2
    ps.roughness_2 = rough; ps.roughness_endpoint = rough*0.3; ps.clump_factor = clump
    ps.root_radius = 0.6; ps.tip_radius = 0.0; ps.radius_scale = 0.012
    ps.material_slot = ob.material_slots[0].name
    return ps

def tuft(name, base, direction, length, width, m):
    # a soft pointed cone = one painted fur tuft
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=width, radius2=0.0, depth=length)
    ob = bpy.context.object; ob.name = name
    d = Vector(direction).normalized()
    ob.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    ob.location = Vector(base) + d*length*0.5
    bpy.ops.object.shade_smooth(); ob.data.materials.append(m); NOLINE.objects.link(ob)
    return ob

# Units: Pip ~2.1 tall. Front faces -Y. Chinchilla shape: no neck, head big and wide.
body = ball('body', (0, 0.02, 0.74), (0.66, 0.58, 0.72), GREY); fur(body, 0.022)
belly = ball('belly', (0, -0.24, 0.74), (0.46, 0.37, 0.62), BELLY, line=False); fur(belly, 0.02, 800)
head = ball('head', (0, -0.02, 1.44), (0.68, 0.60, 0.54), GREY); fur(head, 0.018)
for sx in (-1, 1):   # puffy cheeks
    ball(f'cheek{sx}', (sx*0.28, -0.36, 1.29), (0.26, 0.20, 0.17), CHEEK, line=False)
ball('muzzle', (0, -0.48, 1.31), (0.22, 0.14, 0.14), BELLY, line=False)

# head tufts (top) and chest bib tufts
for i, (x, ang) in enumerate([(-0.12, -0.35), (0.0, 0.0), (0.12, 0.35), (0.22, 0.6), (-0.22, -0.6)]):
    tuft(f'headtuft{i}', (x, -0.10, 1.88), (math.sin(ang), -0.25, 1.0), 0.13 - abs(x)*0.15, 0.09, GREY)
for i in range(0):
    a = -0.9 + i*0.225
    tuft(f'bibtuft{i}', (math.sin(a)*0.40, -0.40 - math.cos(a)*0.05, 1.00 + math.cos(a)*0.05 - abs(a)*0.06),
         (math.sin(a)*0.7, -0.5, -0.65), 0.17, 0.075, BELLY)
for sx in (-1, 1):   # cheek fluff pointing outwards
    for k, dz in enumerate((-0.06, 0.06)):
        tuft(f'cheektuft{sx}{k}', (sx*0.56, -0.24, 1.30+dz), (sx*1.0, -0.2, dz*2), 0.16, 0.06, GREY)

for sx in (-1, 1):
    ear = ball(f'ear{sx}', (sx*0.50, 0.06, 1.98), (0.34, 0.10, 0.38), GREY, rot=(0, sx*-0.40, 0))
    ball(f'earin{sx}', (sx*0.50, -0.02, 1.98), (0.25, 0.05, 0.29), EARIN, rot=(0, sx*-0.40, 0), line=False)
    for k in range(3):   # white fluff at the ear base
        tuft(f'eartuft{sx}{k}', (sx*(0.40+k*0.04), -0.07, 1.78+k*0.03), (sx*0.5, -0.3, 1.0), 0.13, 0.03, BELLY)
    # big dark eyes with two highlights
    ball(f'eye{sx}', (sx*0.27, -0.52, 1.49), (0.12, 0.08, 0.13), EYE, line=False)
    ball(f'shine{sx}', (sx*0.27-0.045, -0.595, 1.54), (0.04, 0.012, 0.04), SHINE, seg=16, line=False)
    ball(f'shineb{sx}', (sx*0.27+0.04, -0.59, 1.44), (0.016, 0.01, 0.016), SHINE, seg=16, line=False)
    bcv = bpy.data.curves.new(f'brow{sx}', 'CURVE'); bcv.dimensions = '3D'; bcv.bevel_depth = 0.009
    bsp = bcv.splines.new('BEZIER'); bsp.bezier_points.add(2)
    for bp, p in zip(bsp.bezier_points, [(sx*0.18, -0.535, 1.69), (sx*0.27, -0.53, 1.72), (sx*0.36, -0.50, 1.70)]):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
    bo = bpy.data.objects.new(f'brow{sx}', bcv); S.collection.objects.link(bo); NOLINE.objects.link(bo); bcv.materials.append(BROW)
    ball(f'foot{sx}', (sx*0.32, -0.30, 0.09), (0.18, 0.33, 0.10), GREY)
    fur(ball(f'haunch{sx}', (sx*0.46, -0.06, 0.40), (0.28, 0.34, 0.32), GREY), 0.02, 500)
    for t in range(4):   # four toes in a fan at the front of each long foot
        a = (t-1.5)*0.35
        ball(f'toe{sx}{t}', (sx*0.32 + math.sin(a)*0.13, -0.62 - math.cos(a)*0.06 + abs(a)*0.05, 0.055),
             (0.042, 0.06, 0.045), GREY, rot=(0, 0, -a), seg=16)

# arms: viewer's left raised and waving; viewer's right resting on the belly
armL = ball('armL', (-0.66, -0.18, 1.12), (0.15, 0.15, 0.30), GREY, rot=(0, -0.64, 0)); fur(armL, 0.02, 400)
palm = ball('palm', (-0.86, -0.22, 1.40), (0.10, 0.06, 0.10), PINK)
for f in range(4):   # four little splayed fingers
    a = -0.65 + f*0.43
    d = Vector((math.sin(a), 0, math.cos(a)))
    c = Vector((-0.86, -0.22, 1.40)) + d*0.13
    fg = ball(f'finger{f}', c, (0.028, 0.028, 0.065), PINK, seg=16)
    fg.rotation_euler = (0, a, 0)
armR = ball('armR', (0.44, -0.40, 0.80), (0.14, 0.14, 0.25), GREY, rot=(0.9, -0.5, 0)); fur(armR, 0.02, 300)
ball('pawR', (0.30, -0.55, 0.66), (0.09, 0.06, 0.08), GREY)

ball('nose', (0, -0.625, 1.375), (0.06, 0.03, 0.04), PINK, seg=16, line=False)
# smile: a thin dark curve, plus a little open mouth and tongue
cv = bpy.data.curves.new('smile', 'CURVE'); cv.dimensions = '3D'; cv.bevel_depth = 0.008
for side in (-1, 1):
    sp = cv.splines.new('BEZIER'); pts = [(0, -0.63, 1.33), (side*0.06, -0.632, 1.27), (side*0.13, -0.615, 1.30)]
    sp.bezier_points.add(2)
    for bp, p in zip(sp.bezier_points, pts): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
sp = cv.splines.new('BEZIER'); sp.bezier_points.add(1)   # short line from nose down
for bp, p in zip(sp.bezier_points, [(0, -0.632, 1.36), (0, -0.633, 1.33)]): bp.co = p; bp.handle_left_type = bp.handle_right_type = 'VECTOR'
sm = bpy.data.objects.new('smile', cv); S.collection.objects.link(sm); NOLINE.objects.link(sm); cv.materials.append(MOUTH)

# big bushy tail curling up behind, viewer's left
curve = bpy.data.curves.new('tail', 'CURVE'); curve.dimensions = '3D'
sp = curve.splines.new('BEZIER')
pts = [(-0.35, 0.42, 0.22), (-0.90, 0.58, 0.30), (-1.10, 0.50, 0.82), (-0.85, 0.40, 1.12), (-0.62, 0.36, 1.00)]
sp.bezier_points.add(len(pts)-1)
for bp, p, r in zip(sp.bezier_points, pts, [1.0, 1.35, 1.3, 1.0, 0.55]):
    bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'; bp.radius = r
curve.bevel_depth = 0.21; curve.use_fill_caps = True; curve.bevel_resolution = 6; curve.resolution_u = 24
from mathutils.geometry import interpolate_bezier
tpts = []
for a, b in zip(sp.bezier_points[:-1], sp.bezier_points[1:]):
    tpts += interpolate_bezier(a.co, a.handle_right, b.handle_left, b.co, 8)[:-1]
tail = bpy.data.objects.new('tail', curve); S.collection.objects.link(tail); tail.data.materials.append(TAIL)
bpy.context.view_layer.objects.active = tail; tail.select_set(True)
bpy.ops.object.convert(target='MESH'); bpy.ops.object.shade_smooth()
fur(tail, 0.07, 2500, 12, rough=0.3, clump=0.4)
ctr = Vector((-0.75, 0.48, 0.70))   # middle of the curl: tufts point away from it
for i, p in enumerate(tpts[2:]):
    d = (Vector(p) - ctr); d.y = 0
    if d.length < 1e-3: continue
    d.normalize(); jitter = Vector((random.uniform(-.2, .2), 0, random.uniform(-.2, .2)))
    k = i/len(tpts)
    tuft(f'tailtuft{i}', Vector(p) + d*0.13, d + jitter, 0.20 - 0.06*k, 0.09, TAIL)

# whiskers: thin, light, no outline
for sx in (-1, 1):
    for dz in (0.035, -0.02):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.004, depth=0.55, location=(sx*0.42, -0.55, 1.33+dz))
        w = bpy.context.object; w.rotation_euler = (0, math.pi/2, sx*0.22 + sx*dz*3)
        w.data.materials.append(BELLY); NOLINE.objects.link(w)

root = bpy.data.objects.new('Pip', None); S.collection.objects.link(root)
for ob in list(S.collection.objects):
    if ob is not root and ob.parent is None: ob.parent = root

# studio light
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True
S.world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, 1, 1, 1)
S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.5
def light(name, loc, energy, size):
    L = bpy.data.lights.new(name, 'AREA'); L.energy = energy; L.size = size
    ob = bpy.data.objects.new(name, L); ob.location = loc; S.collection.objects.link(ob)
    d = Vector((0, 0, 1.0)) - Vector(loc); ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('key', (-3, -4, 4), 380, 4); light('fill', (4, -3, 2), 130, 5); light('rim', (0, 4, 3), 260, 3)

cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = 3.0
C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C
C.location = (0, -10, 1.12); C.rotation_euler = (math.pi/2, 0, 0)

S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True
S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 2.2
ls = S.view_layers[0].freestyle_settings.linesets[0]
ls.select_by_visibility = True; ls.select_crease = False; ls.select_border = True; ls.select_silhouette = True
ls.select_by_collection = True; ls.collection = NOLINE; ls.collection_negation = 'EXCLUSIVE'
ls.linestyle = ls.linestyle or bpy.data.linestyles.new('pipline'); ls.linestyle.color = hexc('#4a4f66')[:3]
S.render.resolution_x = 900; S.render.resolution_y = 1000
for i, (nm, ang) in enumerate([('front', 0), ('three_quarter', -35), ('side', -90), ('back', 180)]):
    root.rotation_euler = (0, 0, math.radians(ang))
    S.render.filepath = f'{OUT}/pip_{i}_{nm}.png'; bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/pip_v2.blend')
print('DONE')
