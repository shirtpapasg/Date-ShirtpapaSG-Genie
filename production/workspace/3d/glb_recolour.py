# Recolour a model the teacher supplied (.glb) as one of the buddies, in the paintings' colours.
#   python3 glb_recolour.py pip  /path/fat_chinchilla.glb OUTDIR [samples]
#   python3 glb_recolour.py momo /path/toon_cat_free.glb  OUTDIR [samples]
# The model is scaled to 2 units tall, centred, facing -Y, standing on z = 0. Colours are painted
# with masks in that normalised space (TexCoord 'Object' of a reference empty at the origin), and
# the model's own texture is kept only as soft shading detail (eyes, nose, ear insides).
import bpy, sys, math
from mathutils import Vector
WHO, SRC, OUT = sys.argv[-4], sys.argv[-3], sys.argv[-2]
SAMPLES = int(sys.argv[-1])
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene

def hexc(h, a=1):
    h = h.lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)

bpy.ops.import_scene.gltf(filepath=SRC)
for o in list(S.objects):
    if o.name == 'Icosphere': bpy.data.objects.remove(o)      # stray helper in the cat file
S.frame_set(1)
meshes = [o for o in S.objects if o.type == 'MESH']
tex_img = bpy.data.images[0] if bpy.data.images else None

# ---- normalise: 2 units tall, centred, on the ground ----
dg = bpy.context.evaluated_depsgraph_get()
pts = []
for o in meshes:
    e = o.evaluated_get(dg); pts += [e.matrix_world @ v.co for v in e.data.vertices]
mn = Vector([min(p[i] for p in pts) for i in range(3)]); mx = Vector([max(p[i] for p in pts) for i in range(3)])
s = 2.0/(mx.z - mn.z); c = (mn + mx)/2
root = bpy.data.objects.new('Buddy', None); S.collection.objects.link(root)
for o in list(S.objects):
    if o.parent is None and o is not root: o.parent = root
root.scale = (s, s, s); root.location = (-c.x*s, -c.y*s, -mn.z*s)
bpy.context.view_layer.update()
dims = (mx - mn)*s
print('NORMALISED', [round(d, 2) for d in dims])
ref = bpy.data.objects.new('ref', None); S.collection.objects.link(ref)   # world-space coordinates

# ---- the buddy's painted colours as a node material ----
def build(name, rules, base_hex):
    """rules: list of (hex colour, mask-builder) applied in order over the base colour."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    p = nt.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = 0.75
    tc = N('ShaderNodeTexCoord'); tc.object = ref
    sp = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sp.inputs[0])
    X, Y, Z = sp.outputs['X'], sp.outputs['Y'], sp.outputs['Z']
    def mr(inp, a, b, lo=0.0, hi=1.0):
        n = N('ShaderNodeMapRange'); n.interpolation_type = 'SMOOTHSTEP'
        n.inputs['From Min'].default_value = a; n.inputs['From Max'].default_value = b
        n.inputs['To Min'].default_value = lo; n.inputs['To Max'].default_value = hi
        L(inp, n.inputs['Value']); return n.outputs['Result']
    def op(o, a, b=None, v=None):
        n = N('ShaderNodeMath'); n.operation = o; L(a, n.inputs[0])
        if b is not None: L(b, n.inputs[1])
        if v is not None: n.inputs[1].default_value = v
        return n.outputs[0]
    ctx = dict(X=X, Y=Y, Z=Z, mr=mr, op=op, N=N, L=L, tc=tc)
    col = None
    rgb = N('ShaderNodeRGB'); rgb.outputs[0].default_value = hexc(base_hex); col = rgb.outputs[0]
    for hx, fn in rules:
        mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; L(col, mix.inputs['A'])
        mix.inputs['B'].default_value = hexc(hx); L(fn(ctx), mix.inputs['Factor']); col = mix.outputs['Result']
    # keep the model's own dark/pink details (eyes, nose, mouth) from its texture
    if tex_img is not None:
        ti = N('ShaderNodeTexImage'); ti.image = tex_img
        hsv = N('ShaderNodeSeparateColor'); hsv.mode = 'HSV'; L(ti.outputs['Color'], hsv.inputs[0])
        dark = mr(hsv.outputs['Blue'], 0.07, 0.03)                    # very dark texels = eyes, nostrils
        dark = op('MULTIPLY', dark, mr(Z, 0.9, 1.1))                  # ...but only on the head (no smudges on the body)
        mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; L(col, mix.inputs['A']); L(ti.outputs['Color'], mix.inputs['B'])
        L(dark, mix.inputs['Factor']); col = mix.outputs['Result']
    L(col, p.inputs['Base Color'])
    return m

if WHO == 'pip':
    GREY, WHITE, PINK = '#a6adc2', '#f1f2f7', '#e3b9c3'
    def belly(c):   # white chin, chest and belly on the front
        front = c['mr'](c['Y'], -0.35, -0.65); narrow = c['mr'](c['op']('ABSOLUTE', c['X']), 0.46, 0.32)
        low = c['mr'](c['Z'], 1.25, 1.12)
        return c['op']('MULTIPLY', c['op']('MULTIPLY', front, narrow), low)
    def ears(c):    # pink-lilac inside the ears = high up and facing front
        return c['op']('MULTIPLY', c['mr'](c['Z'], 1.62, 1.75), c['mr'](c['Y'], -0.20, -0.40))
    mat = build('pip_colours', [(WHITE, belly), (PINK, ears)], GREY)
elif WHO == 'momo':
    ORANGE, STRIPE, CREAM, PINK = '#ef6a38', '#c9432b', '#f7e2bf', '#f0a0a8'
    def stripes(c):  # tabby bands across the back and sides (not on the cream parts)
        w = c['N']('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = 'Y'
        w.inputs['Scale'].default_value = 2.2; w.inputs['Distortion'].default_value = 3.0
        c['L'](c['tc'].outputs['Object'], w.inputs['Vector'])
        return c['op']('MULTIPLY', c['mr'](w.outputs['Fac'], 0.62, 0.70), c['mr'](c['Y'], -0.95, -0.80))   # none on the face
    def cream(c):    # muzzle, chin, chest, belly, paws and tail tip
        z, y = c['Z'], c['Y']; mr, op = c['mr'], c['op']
        geo = c['N']('ShaderNodeNewGeometry'); gs = c['N']('ShaderNodeSeparateXYZ'); c['L'](geo.outputs['Normal'], gs.inputs[0])
        under = op('MULTIPLY', mr(gs.outputs['Z'], -0.3, -0.7), mr(z, 0.45, 0.6))   # belly underside only
        chest = op('MULTIPLY', mr(y, -0.55, -0.75), mr(z, 1.45, 1.30))     # front of chest + chin
        paws = mr(z, 0.12, 0.06)
        return op('MAXIMUM', op('MAXIMUM', under, chest), paws)
    def tailtip(c):
        return c['op']('MULTIPLY', c['mr'](c['Y'], 0.85, 0.95), c['mr'](c['Z'], 1.30, 1.42))
    mat = build('momo_colours', [(STRIPE, stripes), (CREAM, cream), (CREAM, tailtip)], ORANGE)
for o in meshes:
    o.data.materials.clear(); o.data.materials.append(mat)
    if WHO == 'pip' or len(o.data.polygons) > 500:
        for pl in o.data.polygons: pl.use_smooth = True

# ---- studio light, outline, turnaround ----
S.world = bpy.data.worlds.new('w'); S.world.use_nodes = True
bg = S.world.node_tree.nodes['Background']; bg.inputs['Color'].default_value = (1, 1, 1, 1); bg.inputs['Strength'].default_value = 0.55
def light(name, loc, energy, size):
    Lg = bpy.data.lights.new(name, 'AREA'); Lg.energy = energy; Lg.size = size
    ob = bpy.data.objects.new(name, Lg); ob.location = loc; S.collection.objects.link(ob)
    d = Vector((0, 0, 1.0)) - Vector(loc); ob.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('key', (-3, -4, 4), 380, 4); light('fill', (4, -3, 2), 140, 5); light('rim', (0, 4, 3), 240, 3)
cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = max(dims.y, dims.x, dims.z)*1.15
C = bpy.data.objects.new('cam', cam); S.collection.objects.link(C); S.camera = C
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = SAMPLES; S.cycles.use_denoising = True
S.render.film_transparent = True; S.view_settings.view_transform = 'Standard'
S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 2.2
ls = S.view_layers[0].freestyle_settings.linesets[0]
ls.select_by_visibility = True; ls.select_crease = False; ls.select_border = False; ls.select_silhouette = True
ls.linestyle = ls.linestyle or bpy.data.linestyles.new('line'); ls.linestyle.color = hexc('#3d4257' if WHO == 'pip' else '#3a2420')[:3]
S.render.resolution_x = 800; S.render.resolution_y = 800
for nm, d in (('front', (0, -1, 0)), ('three_quarter', (0.57, -0.82, 0)), ('side', (1, 0, 0)), ('back', (0, 1, 0))):
    C.location = Vector((0, 0, 1.0)) + Vector(d)*10; C.rotation_euler = (-Vector(d)).to_track_quat('-Z', 'Y').to_euler()
    S.render.filepath = f'{OUT}/{WHO}_{nm}.png'; bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=f'{OUT}/{WHO}_glb.blend')
print('DONE')
