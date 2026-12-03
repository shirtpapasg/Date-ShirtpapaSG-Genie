# Pip (grey chinchilla) 3D proposal model, built from the teacher's paintings.
# Usage: python3 pip_model.py OUTDIR [samples]
import bpy, math, sys
from mathutils import Vector
OUT = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].endswith('.py') else '/dev/shm/3d/pip'
SAMPLES = int(sys.argv[2]) if len(sys.argv) > 2 else 48
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def hexc(h, a=1):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)

def mat(name, col, rough=0.8, sheen=0.0, emit=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = hexc(col)
    p.inputs['Roughness'].default_value = rough
    if sheen: p.inputs['Sheen Weight'].default_value = sheen
    if emit:
        p.inputs['Emission Color'].default_value = hexc(col); p.inputs['Emission Strength'].default_value = emit
    return m

NOLINE = bpy.data.collections.new('noline')
GREY = mat('fur_grey', '#9aa3b8', sheen=0.6)
BELLY = mat('fur_belly', '#eef0f5', sheen=0.6)
EARIN = mat('ear_inner', '#c9ccd8')
PINK = mat('pink', '#e8b4b0')
EYE = mat('eye', '#1d1f2b', rough=0.15)
SHINE = mat('shine', '#ffffff', emit=3)
MOUTH = mat('mouth', '#3a2a30')
TONGUE = mat('tongue', '#d9776e')

# outline material: dark, only back faces visible (inverted hull)
OL = bpy.data.materials.new('outline'); OL.use_nodes = True
nt = OL.node_tree; nt.nodes.clear()
o = nt.nodes.new('ShaderNodeOutputMaterial'); mix = nt.nodes.new('ShaderNodeMixShader')
geo = nt.nodes.new('ShaderNodeNewGeometry'); em = nt.nodes.new('ShaderNodeEmission')
tr = nt.nodes.new('ShaderNodeBsdfTransparent')
em.inputs['Color'].default_value = hexc('#4a4f66'); em.inputs['Strength'].default_value = 1
nt.links.new(geo.outputs['Backfacing'], mix.inputs['Fac'])
nt.links.new(em.outputs[0], mix.inputs[1]); nt.links.new(tr.outputs[0], mix.inputs[2])
nt.links.new(mix.outputs[0], o.inputs['Surface'])

def outline(ob, t=0.018):
    return  # outlines come from Freestyle (set below)
    ob.data.materials.append(OL)
    m = ob.modifiers.new('outline', 'SOLIDIFY'); m.thickness = t; m.offset = 1
    m.use_flip_normals = True; m.material_offset = len(ob.data.materials)-1; m.use_rim = False

def ball(name, loc, scale, m, rot=(0,0,0), ol=True, seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg//2, location=loc)
    ob = bpy.context.object; ob.name = name; ob.scale = scale; ob.rotation_euler = rot
    bpy.ops.object.shade_smooth(); ob.data.materials.append(m)
    if ol: outline(ob)
    return ob

# Units: Pip ~2.0 tall. Front faces -Y.
body = ball('body', (0, 0, 0.78), (0.62, 0.55, 0.72), GREY)
belly = ball('belly', (0, -0.22, 0.70), (0.46, 0.38, 0.56), BELLY, ol=False)
head = ball('head', (0, -0.03, 1.55), (0.62, 0.55, 0.50), GREY)
cheek = ball('muzzle', (0, -0.40, 1.42), (0.30, 0.18, 0.18), BELLY, ol=False)
for sx in (-1, 1):
    ear = ball(f'ear{sx}', (sx*0.46, 0.02, 2.02), (0.30, 0.09, 0.36), GREY, rot=(0, sx*-0.35, 0))
    ein = ball(f'earin{sx}', (sx*0.46, -0.05, 2.02), (0.22, 0.05, 0.28), EARIN, rot=(0, sx*-0.35, 0), ol=False)
    ball(f'eye{sx}', (sx*0.22, -0.515, 1.62), (0.095, 0.07, 0.115), EYE, ol=False)
    ball(f'shine{sx}', (sx*0.22-0.035, -0.58, 1.67), (0.028, 0.012, 0.028), SHINE, ol=False, seg=16)
    ball(f'foot{sx}', (sx*0.30, -0.25, 0.08), (0.20, 0.30, 0.10), GREY)
    ball(f'haunch{sx}', (sx*0.42, -0.05, 0.40), (0.26, 0.32, 0.30), GREY)
# arms: left (Pip's right, viewer's left) raised waving, right resting on belly
armL = ball('armL', (-0.64, -0.18, 1.24), (0.14, 0.14, 0.30), GREY, rot=(0, -0.64, 0))
handL = ball('handL', (-0.84, -0.20, 1.52), (0.11, 0.07, 0.13), PINK)
armR = ball('armR', (0.42, -0.36, 0.86), (0.13, 0.13, 0.26), GREY, rot=(0.9, -0.5, 0))
ball('nose', (0, -0.59, 1.47), (0.05, 0.03, 0.035), PINK, ol=False, seg=16)
ball('mouth', (0, -0.575, 1.38), (0.07, 0.02, 0.03), MOUTH, ol=False, seg=16)
ball('tongue', (0, -0.585, 1.37), (0.035, 0.012, 0.018), TONGUE, ol=False, seg=16)

# tail: curl behind, viewer's left, as in the painting
curve = bpy.data.curves.new('tail', 'CURVE'); curve.dimensions = '3D'
sp = curve.splines.new('BEZIER'); pts = [(-0.35, 0.40, 0.25), (-0.85, 0.55, 0.30), (-1.05, 0.45, 0.80), (-0.80, 0.35, 1.05)]
sp.bezier_points.add(len(pts)-1)
for bp, p in zip(sp.bezier_points, pts):
    bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
rad = [0.9, 1.2, 1.1, 0.5]
for bp, r in zip(sp.bezier_points, rad): bp.radius = r
curve.bevel_depth = 0.17; curve.use_fill_caps = True; curve.bevel_resolution = 6; curve.resolution_u = 24
tail = bpy.data.objects.new('tail', curve); S.collection.objects.link(tail)
tail.data.materials.append(GREY)
bpy.context.view_layer.objects.active = tail; tail.select_set(True)
bpy.ops.object.convert(target='MESH'); bpy.ops.object.shade_smooth(); outline(tail)

# whiskers: thin white cylinders
for sx in (-1, 1):
    for k, dz in enumerate((0.03, -0.03)):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.004, depth=0.55, location=(sx*0.36, -0.50, 1.43+dz))
        w = bpy.context.object; w.rotation_euler = (0, math.pi/2, sx*0.25 + sx*dz*3); w.data.materials.append(BELLY); NOLINE.objects.link(w)

for n in ('eye-1','eye1','shine-1','shine1','nose','mouth','tongue'): NOLINE.objects.link(bpy.data.objects[n])
# rig root so we can turn the whole model
root = bpy.data.objects.new('Pip', None); S.collection.objects.link(root)
for ob in S.objects:
    if ob is not root and ob.parent is None: ob.parent = root

# floor-free studio: white world, soft key/fill/rim
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True
S.world.node_tree.nodes['Background'].inputs['Color'].default_value = (1, 1, 1, 1)
S.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.5
def light(name, loc, energy, size):
    L = bpy.data.lights.new(name, 'AREA'); L.energy = energy; L.size = size
    ob = bpy.data.objects.new(name, L); ob.location = loc; S.collection.objects.link(ob)
    d = Vector((0, 0, 1.0)) - Vector(loc); ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('key', (-3, -4, 4), 380, 4); light('fill', (4, -3, 2), 120, 5); light('rim', (0, 4, 3), 220, 3)

cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = 2.9
C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C
C.location = (0, -10, 1.15); C.rotation_euler = (math.pi/2, 0, 0)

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
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/pip_v1.blend')
print('DONE')
