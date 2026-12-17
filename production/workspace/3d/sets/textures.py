"""Soft-cartoon materials for the Adventure sets (teacher's Prompt A, 5 Dec 2026): no flat plain colours, painted-looking,
gentle detail, no grime. Every object keeps its own colour (the object colour set by the set script); this script swaps
the one shared 'Toon' material for a material of the right KIND, chosen from the object's name: grass, paver, soil, leaf,
bark, wood, paint, glass, metal, stone, flower, mushroom, moss, water, card, terracotta. All patterns are procedural
(noise / voronoi / wave), so they never tile and never look like a photo.
Usage: python3 -I sets/textures.py -- SET.blend [OUT.blend] [RENDER_DIR]   (OUT defaults to SET; run again after a set is rebuilt)"""
import bpy, sys, os, re, math
KINDS = [  # first match wins
 ('water', r'pond_water'), ('grass', r'^lawn'), ('paver', r'paver'), ('soil', r'soil|compost_bin$|compost_bin_\d|mushroom_tray'), ('moss', r'moss_patch'),
 ('stone', r'stone|kopi_table_top'), ('bark', r'trunk|branch|mushroom_log$|mushroom_log_\d|mushroom_log_ring'), ('logend', r'cut_end|broken_bit|crumb'),
 ('mushcap', r'mushroom_cap'), ('cream', r'mushroom_stem|kopi_cup|saucer'), ('leaf', r'bush|hedge|crown|frond|leaves|lily_pad|vegetable|flower_bed_stem|hose|dead_leaf'),
 ('flower', r'flower|bloom|petal|lotus|butterfly|centre'), ('glass', r'hdb_windows|lamp_post_globe'), ('metal', r'lamp_post|tap_|bench_leg|table_leg|table_foot|laundry|knob|watering_can|bin_'),
 ('card', r'board$|signpost_board|arrow_tip|banner|panel|map_panel'), ('wood', r'bench_seat|signpost_post|planter_bed_frame|bridge|shed_|start_arch|trail_map_board|compost'),
 ('terracotta', r'pot'), ('paint', r'.*')]
def kind_of(name):
    n = re.sub(r'_OUTLINE$', '', name)
    for k, pat in KINDS:
        if re.search(pat, n): return k
    return 'paint'
def build(kind):
    name = 'Tex_' + kind
    if name in bpy.data.materials: return bpy.data.materials[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']
    oi = N('ShaderNodeObjectInfo'); C = oi.outputs['Color']; tc = N('ShaderNodeTexCoord'); geo = N('ShaderNodeNewGeometry')
    def hsv(col, h=0.5, s=1.0, v=1.0): n = N('ShaderNodeHueSaturation'); n.inputs['Hue'].default_value = h; n.inputs['Saturation'].default_value = s; n.inputs['Value'].default_value = v; L(col, n.inputs['Color']); return n.outputs['Color']
    def mix(fac, a, b):
        n = N('ShaderNodeMix'); n.data_type = 'RGBA'; L(a, n.inputs['A']); L(b, n.inputs['B'])
        if isinstance(fac, (int, float)): n.inputs['Factor'].default_value = fac
        else: L(fac, n.inputs['Factor'])
        return n.outputs['Result']
    def noise(scale, vec=None, detail=2.0, lo=0.4, hi=0.6, rough=0.5):
        n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail; n.inputs['Roughness'].default_value = rough; L(vec or tc.outputs['Object'], n.inputs['Vector'])
        r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = lo; r.inputs['From Max'].default_value = hi; L(n.outputs['Fac'], r.inputs['Value']); return r.outputs['Result']
    def voro(scale, lo, hi, vec=None, feature='F1'):
        n = N('ShaderNodeTexVoronoi'); n.feature = feature; n.inputs['Scale'].default_value = scale; L(vec or tc.outputs['Object'], n.inputs['Vector'])
        r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = lo; r.inputs['From Max'].default_value = hi; L(n.outputs['Distance'], r.inputs['Value']); return r.outputs['Result'], n.outputs['Color']
    def bump(h, strength=0.15, dist=0.01): n = N('ShaderNodeBump'); n.inputs['Strength'].default_value = strength; n.inputs['Distance'].default_value = dist; L(h, n.inputs['Height']); L(n.outputs['Normal'], B.inputs['Normal'])
    def rnd(col, amount):                                     # each object a slightly different tone
        r = N('ShaderNodeMapRange'); r.inputs['To Min'].default_value = 1 - amount; r.inputs['To Max'].default_value = 1 + amount; L(oi.outputs['Random'], r.inputs['Value'])
        n = N('ShaderNodeHueSaturation'); L(col, n.inputs['Color']); L(r.outputs['Result'], n.inputs['Value']); return n.outputs['Color']
    rough, col = 0.7, C
    if kind == 'grass':
        P = geo.outputs['Position']; col = mix(noise(0.9, P, lo=0.42, hi=0.58), C, hsv(C, 0.49, 1.05, 0.84)); col = mix(noise(0.16, P, lo=0.45, hi=0.75), col, hsv(C, 0.51, 1.1, 0.70)); col = mix(noise(22, P, 3, 0.35, 0.65), col, hsv(col, 0.5, 1.0, 1.10)); rough = 0.95
        bump(noise(60, P, 2, 0.0, 1.0), 0.08, 0.01)
    elif kind == 'paver':
        col = rnd(C, 0.10); col = mix(noise(7, lo=0.35, hi=0.65), col, hsv(col, 0.5, 0.9, 1.10)); f, _ = voro(40, 0.0, 0.25); col = mix(f, hsv(col, 0.5, 1.0, 0.93), col); rough = 0.85
    elif kind == 'soil':
        f, vc = voro(55, 0.05, 0.30); col = mix(f, hsv(C, 0.5, 0.9, 1.55), C); f2, _ = voro(9, 0.0, 0.10); col = mix(f2, hsv(C, 0.52, 0.3, 3.2), col); rough = 0.95; bump(f, 0.5, 0.01)
    elif kind == 'leaf':
        up = N('ShaderNodeSeparateXYZ'); L(geo.outputs['Normal'], up.inputs[0]); col = mix(noise(2.2, lo=0.30, hi=0.70), C, hsv(C, 0.48, 1.0, 1.20)); col = mix(up.outputs['Z'], hsv(col, 0.5, 1.0, 0.86), col); rough = 0.45
        B.inputs['Subsurface Weight'].default_value = 0.25; B.inputs['Subsurface Radius'].default_value = (0.08, 0.12, 0.03); B.inputs['Subsurface Scale'].default_value = 0.4
    elif kind in ('bark', 'wood', 'logend'):
        w = N('ShaderNodeTexWave'); w.wave_type = 'BANDS'; w.bands_direction = 'X' if kind != 'wood' else 'DIAGONAL'; w.inputs['Scale'].default_value = 5.0 if kind == 'wood' else 9.0; w.inputs['Distortion'].default_value = 1.6 if kind == 'wood' else 2.5
        w.inputs['Detail'].default_value = 1.5; w.inputs['Detail Scale'].default_value = 1.2; L(tc.outputs['Object'], w.inputs['Vector'])
        base = rnd(C, 0.06) if kind == 'wood' else C; col = mix(w.outputs['Fac'], hsv(base, 0.5, 1.0, 0.80 if kind != 'wood' else 0.92), hsv(base, 0.5, 0.95, 1.08 if kind != 'wood' else 1.04)); rough = 0.8 if kind != 'wood' else 0.65
        if kind == 'logend': f, _ = voro(45, 0.05, 0.3); col = mix(f, hsv(C, 0.5, 0.8, 1.25), C)
        else: bump(w.outputs['Fac'], 0.25 if kind == 'bark' else 0.06, 0.01)
    elif kind == 'paint' or kind == 'terracotta' or kind == 'card':
        col = mix(noise(1.3, lo=0.35, hi=0.65), C, hsv(C, 0.495, 0.94, 1.07)); col = mix(noise(18, None, 3, 0.45, 0.75), col, hsv(col, 0.5, 1.0, 0.95)); rough = 0.8 if kind != 'paint' else 0.7
    elif kind == 'glass': col = mix(noise(0.6, lo=0.3, hi=0.7), hsv(C, 0.5, 1.0, 0.55), hsv(C, 0.5, 0.9, 0.85)); rough = 0.12
    elif kind == 'metal': col = mix(noise(2.5, lo=0.3, hi=0.7), C, hsv(C, 0.5, 0.9, 1.25)); rough = 0.38; B.inputs['Metallic'].default_value = 0.2
    elif kind == 'stone':
        col = rnd(C, 0.08); col = mix(noise(26, None, 3, 0.4, 0.6), col, hsv(col, 0.5, 0.8, 1.16)); col = mix(noise(3, lo=0.4, hi=0.6), col, hsv(col, 0.5, 1.0, 0.90)); rough = 0.8; bump(noise(30, None, 2, 0, 1), 0.08, 0.005)
    elif kind == 'flower': col = mix(noise(4, lo=0.3, hi=0.7), C, hsv(C, 0.5, 0.9, 1.25)); rough = 0.5; B.inputs['Subsurface Weight'].default_value = 0.15; B.inputs['Subsurface Scale'].default_value = 0.2
    elif kind == 'mushcap': f, _ = voro(28, 0.0, 0.16); col = mix(f, hsv(C, 0.5, 0.6, 2.2), mix(noise(3, lo=0.3, hi=0.7), C, hsv(C, 0.5, 1.0, 1.3))); rough = 0.6
    elif kind == 'cream': col = mix(noise(6, lo=0.3, hi=0.7), C, hsv(C, 0.5, 1.0, 0.93)); rough = 0.9
    elif kind == 'moss': col = mix(noise(30, None, 3, 0.35, 0.65), C, hsv(C, 0.48, 1.1, 1.35)); rough = 1.0; B.inputs['Sheen Weight'].default_value = 0.6; B.inputs['Sheen Roughness'].default_value = 0.4; bump(noise(50, None, 2, 0, 1), 0.3, 0.01)
    elif kind == 'water':
        ln = N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; L(tc.outputs['Object'], ln.inputs[0]); r = N('ShaderNodeMapRange'); r.inputs['From Min'].default_value = 0.2; r.inputs['From Max'].default_value = 1.6; L(ln.outputs['Value'], r.inputs['Value'])
        deep = N('ShaderNodeRGB'); deep.outputs[0].default_value = (0.10, 0.36, 0.62, 1); pale = N('ShaderNodeRGB'); pale.outputs[0].default_value = (0.42, 0.74, 0.92, 1); col = mix(r.outputs['Result'], deep.outputs[0], pale.outputs[0]); rough = 0.06
        bump(noise(5, None, 2, 0, 1), 0.10, 0.02)
    L(col, B.inputs['Base Color']); B.inputs['Roughness'].default_value = rough; return m
def apply(scene=None):
    scene = scene or bpy.context.scene; count = {}
    for o in scene.objects:
        if o.type != 'MESH' or o.name.startswith(('BUDDY', 'GLITCH')): continue
        for i, m in enumerate(o.data.materials):
            if m and (m.name == 'Toon' or m.name in ('Toon_Bark', 'Toon_Water') or m.name.startswith('Tex_')):
                k = kind_of(o.name); o.data.materials[i] = build(k); count[k] = count.get(k, 0) + 1
    return count
if __name__ == "__main__":
    a = sys.argv[sys.argv.index('--') + 1:]; bpy.ops.wm.open_mainfile(filepath=a[0]); print("TEXTURED", sorted(apply().items()))
    bpy.ops.wm.save_as_mainfile(filepath=a[1] if len(a) > 1 else a[0])
    if len(a) > 2:
        S = bpy.context.scene; S.cycles.samples = 40
        for o in S.objects:
            if o.name.startswith(('BUDDY', 'GLITCH')): o.hide_render = True
        for c in [o for o in S.objects if o.type == 'CAMERA']:
            S.camera = c; S.render.filepath = os.path.join(a[2], c.name + ".png"); bpy.ops.render.render(write_still=True); print("RENDERED", c.name, flush=True)
