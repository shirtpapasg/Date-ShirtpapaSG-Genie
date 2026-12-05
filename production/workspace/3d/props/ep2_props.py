# EP2 per-scene props (teacher's Prompt D, 5 Dec 2026). One .blend with a collection per scene group:
# PROPS_ColdOpen, PROPS_Act1, PROPS_Act2, PROPS_Act3, PROPS_Climax. Every prop is an empty PROP_<name> with its parts under it;
# parts that move (lids, doors, pages, button caps, the tear-off map box, the pale square) are their own objects.
# Signs, cards, maps and boards are blank (words and pictures are added later).
# Shapes marked PH come from Poly Haven (CC0) in /home/user/render_scratch/polyhaven/, repainted in the cartoon style
# (the photo texture is flattened towards its average colour: gentle variation, no grime).
# Usage: python3 -I props/ep2_props.py OUT.blend
import sys, os, math, random, glob
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'sets'))
import adv_common as A, bpy, bmesh
import numpy as np
from mathutils import Vector, noise
OUT = sys.argv[-1]; PH = '/home/user/render_scratch/polyhaven'
random.seed(22); R = math.radians; pi = math.pi
A.new_set('EP2_Props', 'ep2_props'); S = bpy.context.scene
GROUPS = {}; CUR = [None]; INFO = []        # INFO: (group, prop, source, parts)
def group(name):
    c = bpy.data.collections.new(f'PROPS_{name}'); A.COL.children.link(c); GROUPS[name] = c; CUR[0] = name
def prop(name, source='built'):
    """Decorator: run the builder, then gather everything it made under one empty PROP_<name>."""
    def deco(fn):
        before = set(bpy.data.objects); fn(); bpy.context.view_layer.update()
        new = [o for o in bpy.data.objects if o not in before]
        root = bpy.data.objects.new(f'PROP_{name}', None); root.empty_display_size = 0.1; GROUPS[CUR[0]].objects.link(root)
        for o in new:
            for c in list(o.users_collection): c.objects.unlink(o)
            GROUPS[CUR[0]].objects.link(o)
            if o.parent is None: A.parent(o, root)
        INFO.append((CUR[0], name, source, len([o for o in new if o.type in ('MESH', 'CURVE')]))); return fn
    return deco
def curve(name, pts, radius, color, taper=None):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius; cu.bevel_resolution = 3; cu.use_fill_caps = True; cu.resolution_u = 8
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(pts) - 1)
    for k, (bp, p) in enumerate(zip(sp.bezier_points, pts)):
        bp.co = p; bp.handle_left_type = bp.handle_right_type = 'AUTO'
        if taper: bp.radius = taper(k/(len(pts) - 1))
    ob = bpy.data.objects.new(name, cu); A.COL.objects.link(ob); cu.materials.append(A.toon()); ob.color = A.rgb(color); return ob
def leaf(name, L_, col, curl=0.4, cup=0.4, loc=(0, 0, 0), rot=(0, 0, 0), seed=0, thick=0.006):
    bm = bmesh.new(); nu, nv = 16, 8; g = {}
    for a in range(nu + 1):
        for b in range(nv + 1):
            u = -1 + 2*a/nu; v = -1 + 2*b/nv; w = max(0.0, 1 - u*u)**0.7*0.36*(1 + 0.3*u)
            g[a, b] = bm.verts.new((L_*0.5*u, L_*w*v, L_*(curl*u*u*0.28 + cup*v*v*w*0.9 + 0.02*noise.noise(Vector((u*2.6, v*2.6, seed))))))
    for a in range(nu):
        for b in range(nv): bm.faces.new((g[a, b], g[a + 1, b], g[a + 1, b + 1], g[a, b + 1]))
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); A.COL.objects.link(o); me.materials.append(A.toon()); o.color = A.rgb(col)
    for p in me.polygons: p.use_smooth = True
    sd = o.modifiers.new('Solidify', 'SOLIDIFY'); sd.thickness = thick; sd.offset = 0; o.location = loc; o.rotation_euler = rot; return o
def glow(ob, col, strength):
    m = bpy.data.materials.new('Glow_' + ob.name); m.use_nodes = True; B = m.node_tree.nodes['Principled BSDF']
    B.inputs['Base Color'].default_value = A.rgb(col); B.inputs['Emission Color'].default_value = A.rgb(col); B.inputs['Emission Strength'].default_value = strength; ob.data.materials.clear(); ob.data.materials.append(m)
def clear(ob, col, alpha=0.35):
    m = bpy.data.materials.new('Clear_' + ob.name); m.use_nodes = True; B = m.node_tree.nodes['Principled BSDF']
    B.inputs['Base Color'].default_value = A.rgb(col); B.inputs['Alpha'].default_value = alpha; B.inputs['Roughness'].default_value = 0.1; ob.data.materials.clear(); ob.data.materials.append(m)
def blank_sign(name, w=0.34, h=0.2, post=0.42, col='white', arrow=False):
    p = A.cyl(f'{name}_post', 0.014, post, (0, 0, post/2), 'wood', bevel=0); b = A.box(f'{name}_board_blank', (w, 0.02, h), (0, -0.012, post + h/2 - 0.04), col, bevel=0.015); A.parent(b, p)
    A.parent(A.box(f'{name}_board_edge', (w + 0.03, 0.012, h + 0.03), (0, 0.004, post + h/2 - 0.04), 'navy', bevel=0.012), p); return p
def paper(name, w, h, loc=(0, 0, 0.002), col='#FFFDF6', rot=(0, 0, 0)): return A.box(name, (w, h, 0.0025), loc, col, bevel=0, rot=rot)
# ---------------- Poly Haven shapes, repainted ----------------
def avg_colour(img):
    px = np.array(img.pixels[:], dtype=np.float32).reshape(-1, 4)[::37]; px = px[px[:, 3] > 0.5]; return tuple(float(v) for v in px[:, :3].mean(axis=0)) + (1.0,)
def repaint(mat, mode):
    nt = mat.node_tree; B = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); lk = B.inputs['Base Color'].links
    tex = lk[0].from_node if lk else None
    while tex is not None and tex.type != 'TEX_IMAGE': tex = next((l.from_node for i in tex.inputs for l in i.links), None)
    for inp in ('Normal', 'Roughness', 'Metallic'):
        for l in list(B.inputs[inp].links): nt.links.remove(l)
    B.inputs['Roughness'].default_value = 0.55; B.inputs['Metallic'].default_value = 0.0
    if mode == 'glass' or tex is None:
        B.inputs['Base Color'].default_value = A.rgb('#DDF2FA') if mode == 'glass' else (A.rgb(mode[1]) if isinstance(mode, tuple) and mode[0] == 'flat' else B.inputs['Base Color'].default_value)
        if mode == 'glass': B.inputs['Alpha'].default_value = 0.3; B.inputs['Roughness'].default_value = 0.08
        return
    for l in list(B.inputs['Base Color'].links): nt.links.remove(l)
    N = nt.nodes.new; L = nt.links.new
    if isinstance(mode, tuple) and mode[0] == 'ramp':                      # light and dark of the photo -> two cartoon colours
        bw = N('ShaderNodeRGBToBW'); L(tex.outputs['Color'], bw.inputs[0]); mr = N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = mode[3]; mr.inputs['From Max'].default_value = mode[4]; L(bw.outputs[0], mr.inputs['Value'])
        mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = A.rgb(mode[1]); mx.inputs['B'].default_value = A.rgb(mode[2]); L(mr.outputs['Result'], mx.inputs['Factor']); L(mx.outputs['Result'], B.inputs['Base Color'])
    elif isinstance(mode, tuple) and mode[0] == 'flat':                    # one cartoon colour with a gentle painted wobble (no wear, no grime)
        tc = N('ShaderNodeTexCoord'); nz = N('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 6.0; L(tc.outputs['Object'], nz.inputs['Vector'])
        mr = N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.3; mr.inputs['From Max'].default_value = 0.7; mr.inputs['To Min'].default_value = 0.93; mr.inputs['To Max'].default_value = 1.07; L(nz.outputs['Fac'], mr.inputs['Value'])
        hs = N('ShaderNodeHueSaturation'); hs.inputs['Color'].default_value = A.rgb(mode[1]); L(mr.outputs['Result'], hs.inputs['Value']); L(hs.outputs['Color'], B.inputs['Base Color'])
    else:
        mx = N('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['Factor'].default_value = 0.55; L(tex.outputs['Color'], mx.inputs['A']); mx.inputs['B'].default_value = avg_colour(tex.image)
        hs = N('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value = 1.25; hs.inputs['Value'].default_value = 1.15; L(mx.outputs['Result'], hs.inputs['Color']); L(hs.outputs['Color'], B.inputs['Base Color'])
def polyhaven(asset, scale=1.0, modes=None, suffix=''):
    before = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=glob.glob(f'{PH}/{asset}/*.gltf')[0]); new = [o for o in bpy.data.objects if o not in before]
    holder = bpy.data.objects.new(f'{asset}{suffix}_shape', None); A.COL.objects.link(holder)
    for o in new:
        o.name = o.name.split('.')[0] + suffix
        if o.parent is None: o.parent = holder
        if o.type == 'MESH':
            for sl in o.material_slots:
                if sl.material and not sl.material.get('repainted'):
                    m = sl.material.copy() if suffix else sl.material; sl.material = m
                    key = next((k for k in (modes or {}) if k in m.name), None); repaint(m, (modes or {}).get(key, 'soft') if key else ('glass' if 'glass' in m.name or 'lense' in m.name else 'soft')); m['repainted'] = 1
    holder.scale = (scale,)*3; bpy.context.view_layer.update(); return holder, new

# =====================================================================================================================
group('ColdOpen')
@prop('fat_nature_notebook')
def _():
    c = A.box('notebook_cover', (0.20, 0.26, 0.075), (0, 0, 0.04), '#3F9B5B', bevel=0.015, hero=True)
    A.parent(A.box('notebook_pages', (0.185, 0.245, 0.055), (0.006, 0, 0.04), '#FFF8E6', bevel=0.004), c); A.parent(A.box('notebook_spine', (0.03, 0.262, 0.079), (-0.088, 0, 0.04), '#2C7A45', bevel=0.012), c)
    A.parent(A.box('notebook_strap', (0.012, 0.27, 0.083), (0.05, 0, 0.04), 'orange', bevel=0.004), c); A.parent(A.box('notebook_label_blank', (0.09, 0.05, 0.004), (0.0, 0.05, 0.079), 'white', bevel=0.002), c)
    for k, (x, y, rz, col) in enumerate(((0.07, 0.10, 12, '#FFE9A8'), (0.09, 0.02, -8, '#CFE8FF'), (0.08, -0.08, 20, '#FAD1DC'), (-0.02, 0.135, 80, '#D8F0C8'), (0.03, -0.135, -75, '#FFFDF6'))):
        A.parent(paper(f'notebook_drawing_poking_out_{k+1}', 0.15, 0.11, (x, y, 0.03 + 0.008*k), col, rot=(0, 0, R(rz))), c)
    A.parent(A.cyl('notebook_pencil', 0.006, 0.17, (0.108, 0.0, 0.07), 'gold', bevel=0, rot=(R(90), 0, 0), verts=8), c)
@prop('loose_drawing_pages_x10')
def _():
    for k in range(10):
        p = paper(f'loose_page_{k+1:02d}', 0.15, 0.20, ((k % 5)*0.17 - 0.34, (k // 5)*0.23 - 0.11, 0.003 + 0.001*k), ('#FFFDF6', '#FFF3C4', '#E3F1FF', '#FBE3EA', '#E6F5DA')[k % 5], rot=(0, 0, R(random.uniform(-12, 12))))
        A.parent(A.box(f'loose_page_{k+1:02d}_sketch_blank', (0.09, 0.09, 0.001), (p.location.x, p.location.y, p.location.z + 0.002), '#F2EEE2', bevel=0, rot=(0, 0, p.rotation_euler.z)), p)
@prop('biscuit')
def _():
    b = A.cyl('biscuit_round', 0.06, 0.016, (0, 0, 0.008), '#D9A865', bevel=0.006, hero=True)
    for k in range(7): a = k*0.9; r = 0.012 + 0.03*(k % 3)/2; A.parent(A.ball(f'biscuit_chip_{k+1}', 0.008, (r*math.cos(a), r*math.sin(a), 0.016), '#6B4226', scale=(1, 1, 0.6)), b)
@prop('chest_sign_on_string_blank')
def _():
    b = A.box('chest_sign_board_blank', (0.20, 0.012, 0.13), (0, 0, 0.065), 'white', bevel=0.01, hero=True)
    A.parent(curve('chest_sign_string', [Vector(p) for p in ((-0.085, 0, 0.125), (-0.07, 0.03, 0.2), (0, 0.06, 0.24), (0.07, 0.03, 0.2), (0.085, 0, 0.125))], 0.004, '#C9A36B'), b)
@prop('water_drops_x6')
def _():
    for k in range(6):
        d = A.ball(f'water_drop_{k+1}', 0.012, (k*0.035 - 0.09, 0, 0.02 + 0.012*(k % 2)), '#7CC4F0', scale=(1, 1, 1.5)); clear(d, '#7CC4F0', 0.7)
@prop('glitch_wrong_signs_x6_blank')
def _():
    for k in range(6): s = blank_sign(f'glitch_sign_{k+1}', 0.26, 0.16, 0.34); s.location.x = k*0.32 - 0.8
@prop('grasshopper_on_leaf')
def _():
    lf = leaf('grasshopper_leaf', 0.34, '#6DBB62', curl=0.2, cup=0.25, loc=(0, 0, 0.02))
    b = A.ball('grasshopper_body', 0.022, (0, 0, 0.05), '#7AC943', scale=(2.3, 0.9, 0.9), hero=True); A.parent(A.ball('grasshopper_head', 0.02, (0.052, 0, 0.058), '#8BD450'), b)
    for sy in (-1, 1):
        A.parent(A.ball(f'grasshopper_eye_{"L" if sy < 0 else "R"}', 0.006, (0.062, 0.012*sy, 0.068), 'navy'), b)
        A.parent(A.tube(f'grasshopper_hind_leg_upper_{"L" if sy < 0 else "R"}', (-0.02, 0.018*sy, 0.05), (-0.055, 0.03*sy, 0.085), 0.006, '#5FAE57'), b); A.parent(A.tube(f'grasshopper_hind_leg_lower_{"L" if sy < 0 else "R"}', (-0.055, 0.03*sy, 0.085), (-0.07, 0.034*sy, 0.03), 0.004, '#5FAE57'), b)
        A.parent(A.tube(f'grasshopper_feeler_{"L" if sy < 0 else "R"}', (0.062, 0.006*sy, 0.072), (0.1, 0.02*sy, 0.1), 0.0018, '#5FAE57'), b)
@prop('red_leaf_plant_in_pot')
def _():
    p = A.cone('red_leaf_plant_pot', 0.07, 0.095, 0.13, (0, 0, 0.065), '#C9744A', hero=True); A.parent(A.cyl('red_leaf_plant_soil', 0.088, 0.01, (0, 0, 0.126), 'soil', bevel=0), p)
    for k in range(9):
        a = k*2.4; t = 0.5 + 0.5*(k % 3)/2; A.parent(leaf(f'red_leaf_{k+1}', 0.2, ('#C73B3B', '#D9534F', '#B5303A')[k % 3], curl=0.6, cup=0.5, loc=(0.05*math.cos(a), 0.05*math.sin(a), 0.16 + 0.07*t), rot=(0, R(-35 - 25*t), a), seed=k), p)

group('Act1')
@prop('basil_water_bottle')
def _():
    b = A.cyl('water_bottle_body', 0.035, 0.13, (0, 0, 0.065), '#8FD0F2', bevel=0.012, hero=True); clear(b, '#8FD0F2', 0.55)
    A.parent(A.cyl('water_bottle_water', 0.03, 0.085, (0, 0, 0.05), '#5BB4EA', bevel=0.008), b); A.parent(A.cyl('water_bottle_cap', 0.022, 0.03, (0, 0, 0.145), 'orange', bevel=0.006), b)
    A.parent(A.torus('water_bottle_strap_loop', 0.03, 0.004, (0.03, 0, 0.15), 'navy', rot=(R(90), 0, 0)), b)
@prop('board_same_different_blank', 'PH standing_chalkboard_01')
def _():
    h, new = polyhaven('standing_chalkboard_01', 0.62, {'_board': ('flat', '#FFFDF6'), '_frame': 'soft'})
    A.box('board_divider_line', (0.008, 0.012, 0.42), (0, -0.115, 0.62), 'navy', bevel=0, rot=(R(-11), 0, 0))
    for sx, col in ((-1, '#CFE8FF'), (1, '#FFE9A8')): A.box(f'board_heading_strip_blank_{"left" if sx < 0 else "right"}', (0.2, 0.012, 0.06), (0.125*sx, -0.078, 0.81), col, bevel=0.006, rot=(R(-11), 0, 0))
for k, (nm, col) in enumerate((('plants', '#8CCB6E'), ('animals', '#F28C28'), ('fungi', '#C9A0DC'), ('bacteria', '#6FA8DC'))):
    @prop(f'crate_{k+1}_{nm}', 'PH wooden_crate_02')
    def _():
        h, new = polyhaven('wooden_crate_02', 0.62, suffix=f'_{k+1}'); h.rotation_euler.z = R(-90)
        A.box(f'crate_{k+1}_label_plate_blank', (0.26, 0.012, 0.11), (0, -0.168, 0.15), 'white', bevel=0.008); A.box(f'crate_{k+1}_colour_band', (0.70, 0.336, 0.03), (0, 0, 0.245), col, bevel=0.006)
CARDS = ('hibiscus', 'rain_tree', 'grass', 'cat', 'grasshopper', 'bird', 'mushroom', 'earthworm', 'moss', 'fern', 'snail', 'butterfly')
@prop('picture_cards_x12_blank')
def _():
    for k, nm in enumerate(CARDS):
        c = A.box(f'picture_card_{k+1:02d}_{nm}', (0.12, 0.16, 0.006), ((k % 6)*0.14 - 0.35, (k // 6)*0.18 - 0.09, 0.004), ('#8CCB6E', '#F28C28', '#C9A0DC', '#6FA8DC')[k % 4], bevel=0.003)
        A.parent(A.box(f'picture_card_{k+1:02d}_{nm}_picture_blank', (0.10, 0.14, 0.002), (c.location.x, c.location.y, 0.0075), '#FFFDF6', bevel=0), c)
@prop('hibiscus_pot_cutaway_with_roots')
def _():
    def half(name, r1, r2, h, z, col):
        o = A.cone(name, r1, r2, h, (0, 0, z), col, verts=40); bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.bisect_plane(bm, geom=bm.verts[:] + bm.edges[:] + bm.faces[:], plane_co=(0, 0, 0), plane_no=(0, -1, 0), clear_outer=True)
        bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary], sides=0); bm.to_mesh(o.data); bm.free(); return o
    p = half('cutaway_pot_half', 0.085, 0.115, 0.16, 0.08, '#C9744A'); p['hero'] = 1
    A.parent(half('cutaway_soil_half', 0.075, 0.103, 0.14, 0.082, '#7A573A'), p); bpy.data.objects['cutaway_soil_half'].location.y = -0.004
    for k in range(9):
        a = R(-70 + k*17.5); ln = 0.06 + 0.05*((k*5) % 3)/2
        A.parent(curve(f'cutaway_root_{k+1}', [Vector((0.01*math.sin(a), -0.012, 0.145)), Vector((0.5*ln*math.sin(a), -0.014, 0.145 - 0.55*ln)), Vector((ln*math.sin(a)*1.1, -0.014, 0.145 - ln*1.05))], 0.004, '#F3E9D2', taper=lambda u: 1 - 0.6*u), p)
    A.parent(curve('cutaway_stem', [Vector((0, 0, 0.15)), Vector((0.006, 0, 0.26)), Vector((0, 0, 0.36))], 0.007, '#5FAE57'), p)
    for k in range(5): a = k*1.9; A.parent(leaf(f'cutaway_leaf_{k+1}', 0.12, '#5FAE57', loc=(0.04*math.cos(a), 0.04*math.sin(a), 0.22 + 0.025*k), rot=(0, R(-25), a), seed=k), p)
    for k in range(5): a = k*2*pi/5; A.parent(A.ball(f'cutaway_flower_petal_{k+1}', 0.03, (0.03*math.cos(a), 0.03*math.sin(a), 0.385), 'red', scale=(1.1, 1.1, 0.35)), p)
    A.parent(A.cyl('cutaway_flower_stamen', 0.004, 0.05, (0, 0, 0.41), 'gold', bevel=0, verts=8), p)
@prop('kopi_cup_with_chip_and_saucer')
def _():
    c = A.cone('chipped_cup', 0.03, 0.04, 0.06, (0, 0, 0.042), '#FAFAF5', hero=True); A.parent(A.cyl('chipped_cup_kopi', 0.036, 0.004, (0, 0, 0.069), '#5B3A22', bevel=0), c)
    A.parent(A.torus('chipped_cup_handle', 0.018, 0.005, (0.047, 0, 0.042), '#FAFAF5', rot=(R(90), 0, 0)), c); A.parent(A.cyl('chipped_cup_saucer', 0.062, 0.008, (0, 0, 0.006), '#FAFAF5', bevel=0.003), c)
    A.parent(A.ball('chipped_cup_rim_chip', 0.007, (-0.012, -0.0385, 0.072), '#B9B2A6', scale=(1.3, 0.6, 1.0)), c)
@prop('saucers_x4')
def _():
    for k in range(4): A.cyl(f'saucer_{k+1}', 0.062, 0.008, (k*0.14 - 0.21, 0, 0.006), '#FAFAF5', bevel=0.003)
@prop('uncle_lim_reading_glasses')
def _():
    b = A.box('reading_glasses_bridge', (0.016, 0.004, 0.004), (0, 0, 0.03), 'navy', bevel=0)
    for sx in (-1, 1):
        A.parent(A.torus(f'reading_glasses_rim_{"L" if sx < 0 else "R"}', 0.021, 0.0028, (0.029*sx, 0, 0.028), 'navy', rot=(R(90), 0, 0)), b)
        A.parent(A.tube(f'reading_glasses_arm_{"L" if sx < 0 else "R"}', (0.05*sx, 0, 0.03), (0.052*sx, 0.11, 0.026), 0.002, 'navy'), b)

group('Act2')
@prop('spray_bottle', 'PH multi_cleaner_bottle')
def _(): polyhaven('multi_cleaner_bottle', 0.75, {'multi_cleaner_bottle': ('ramp', '#3F8FD8', '#F4F9FF', 0.15, 0.7)})
@prop('big_leaf_umbrella')
def _():
    l = leaf('umbrella_leaf', 0.8, '#5FAE57', curl=-0.55, cup=-0.5, loc=(0, 0, 0.62), seed=3, thick=0.012); l['hero'] = 1
    A.parent(curve('umbrella_leaf_stalk', [Vector((-0.02, 0, 0.0)), Vector((0.01, 0, 0.3)), Vector((-0.05, 0, 0.6))], 0.012, '#4E9A48'), l)
    A.parent(curve('umbrella_leaf_midrib', [Vector((-0.38, 0, 0.555)), Vector((0, 0, 0.63)), Vector((0.38, 0, 0.56))], 0.006, '#8FD07C'), l)
@prop('earthworm_peeking_from_soil')
def _():
    m = A.ball('earthworm_soil_mound', 0.09, (0, 0, 0.0), '#7A573A', scale=(1.2, 1.0, 0.35))
    A.parent(curve('earthworm_small', [Vector((0, 0, 0.0)), Vector((0.004, 0, 0.05)), Vector((0.03, 0, 0.085)), Vector((0.06, 0, 0.08))], 0.011, '#D8958A', taper=lambda u: 1 - 0.25*u), m)
    A.parent(A.torus('earthworm_small_band', 0.0115, 0.003, (0.008, 0, 0.055), '#EDB9A8', rot=(0, R(20), 0)), m)
@prop('dark_cupboard_with_doors', 'PH painted_wooden_cabinet')
def _():
    h, new = polyhaven('painted_wooden_cabinet', 0.7, {'painted_wooden_cabinet': ('flat', '#7FA3D8')})
    for o in new:
        if 'door_0' in o.name:                                           # doors swing open on their own hinges
            e = o.rotation_quaternion.to_euler() if o.rotation_mode == 'QUATERNION' else o.rotation_euler.copy(); o.rotation_mode = 'XYZ'; o.rotation_euler = e
            o.rotation_euler.rotate_axis('Z', R(-75) if 'door_01' in o.name else R(75)); o['open_angle_deg'] = 75
    A.box('cupboard_dark_inside', (0.72, 0.3, 0.36), (0, 0.02, 0.26), '#232A3E', bevel=0)
@prop('pale_bean_seedling_in_pot')
def _():
    p = A.cone('seedling_pot', 0.045, 0.06, 0.08, (0, 0, 0.04), '#C9744A', hero=True); A.parent(A.cyl('seedling_soil', 0.055, 0.008, (0, 0, 0.078), 'soil', bevel=0), p)
    A.parent(curve('seedling_pale_thin_stem', [Vector((0, 0, 0.08)), Vector((0.012, 0, 0.17)), Vector((0.035, 0, 0.26)), Vector((0.075, 0, 0.31))], 0.0035, '#F1EBB5'), p)
    for sy in (-1, 1): A.parent(leaf(f'seedling_pale_leaf_{"L" if sy < 0 else "R"}', 0.045, '#EDE7A0', loc=(0.085, 0.014*sy, 0.31), rot=(R(40*sy), R(20), R(70*sy)), seed=sy), p)
@prop('new_small_mushrooms_for_the_log')
def _():
    for k, (x, y, s) in enumerate(((0, 0, 1.0), (0.05, 0.02, 0.7), (-0.045, 0.03, 0.8), (0.02, -0.045, 0.6), (-0.03, -0.035, 0.5))):
        st = A.cyl(f'new_mushroom_{k+1}_stem', 0.007*s, 0.05*s, (x, y, 0.025*s), '#F3E7C9', bevel=0, verts=10); A.parent(A.ball(f'new_mushroom_{k+1}_cap', 0.024*s, (x, y, 0.052*s), '#B98A5A', scale=(1, 1, 0.6)), st)
@prop('spore_print_on_white_paper')
def _():
    p = paper('spore_print_paper', 0.22, 0.22); A.parent(A.torus('spore_print_ring_of_brown_dust', 0.055, 0.012, (0, 0, 0.0035), '#8C5E36'), p); bpy.data.objects['spore_print_ring_of_brown_dust'].scale.z = 0.08
    for k in range(20): a = k*2*pi/20; A.parent(A.box(f'spore_print_gill_line_{k+1:02d}', (0.05, 0.0035, 0.001), (0.04*math.cos(a), 0.04*math.sin(a), 0.004), '#9C6B40', bevel=0, rot=(0, 0, a)), p)
    c = A.ball('spore_print_mushroom_cap', 0.07, (0.17, 0.02, 0.022), '#B98A5A', scale=(1, 1, 0.42), hero=True); A.parent(A.cyl('spore_print_mushroom_cap_gills', 0.064, 0.006, (0.17, 0.02, 0.004), '#F3E7C9', bevel=0), c); A.parent(c, p)
for k, nm in enumerate(('bean_in_the_dark', 'mushroom_in_the_dark')):
    @prop(f'photo_frame_{k+1}_{nm}_blank', 'PH standing_picture_frame_01')
    def _():
        h, new = polyhaven('standing_picture_frame_01', 1.3, {'glass': 'glass', 'artwork': ('flat', '#FFFDF6'), 'standing_picture_frame_01': ('flat', ('#F28C28', '#6FA8DC')[k])}, suffix=f'_{k+1}'); h.rotation_euler.z = R(-90)

group('Act3')
@prop('trail_map_board_with_tear_off_box')
def _():
    for sx in (-1, 1): A.cyl(f'map_board_post_{"L" if sx < 0 else "R"}', 0.022, 0.75, (0.33*sx, 0, 0.375), 'wood', bevel=0.006)
    b = A.box('map_board_panel', (0.78, 0.03, 0.5), (0, 0, 0.6), '#E9DDB8', bevel=0.012, hero=True); A.box('map_board_roof', (0.86, 0.1, 0.03), (0, 0, 0.87), '#B5503C', bevel=0.01)
    A.parent(curve('map_board_trail_line', [Vector(p) for p in ((-0.32, -0.018, 0.42), (-0.15, -0.018, 0.52), (0.0, -0.018, 0.47), (0.14, -0.018, 0.56), (0.3, -0.018, 0.5))], 0.005, '#C9A36B'), b)
    for k, (nm, x, z, col) in enumerate((('plants', -0.24, 0.72, '#8CCB6E'), ('animals', 0.24, 0.72, '#F28C28'), ('fungi', -0.24, 0.46, '#C9A0DC'), ('bacteria', 0.24, 0.46, '#6FA8DC'))):
        o = A.box(f'map_box_{nm}_blank' + ('_TEAR_OFF' if nm == 'bacteria' else ''), (0.2, 0.008, 0.11), (x, -0.02, z if z > 0.6 else 0.44), col, bevel=0.006)
        if nm != 'bacteria': A.parent(o, b)
    for k, x in enumerate((0.155, 0.325)): A.box(f'map_tape_strip_{k+1}', (0.05, 0.004, 0.022), (x, -0.027, 0.495), '#F5E6A8', bevel=0, rot=(0, R(35 if k else -35), 0))
@prop('sign_nothing_living_here_blank')
def _(): blank_sign('soil_bed_sign', 0.36, 0.2, 0.4)
@prop('garden_scoop_of_soil', 'PH trowel_01')
def _():
    h, new = polyhaven('trowel_01', 1.0, {'trowel_01': ('ramp', '#3F8FD8', '#E8EEF4', 0.1, 0.6)}); h.location.z = 0.05
    A.ball('scoop_brown_soil', 0.05, (0, 0.085, 0.045), '#7A573A', scale=(0.8, 1.5, 0.5))
    for k in range(6): A.ball(f'scoop_soil_crumb_{k+1}', 0.009, (random.uniform(-0.03, 0.03), 0.085 + random.uniform(-0.06, 0.06), 0.068), '#6A4A32')
@prop('small_table')
def _():
    t = A.box('small_table_top', (0.6, 0.4, 0.03), (0, 0, 0.3), '#D9B988', bevel=0.012, hero=True)
    for sx in (-1, 1):
        for sy in (-1, 1): A.parent(A.box(f'small_table_leg_{"L" if sx < 0 else "R"}{"F" if sy < 0 else "B"}', (0.035, 0.035, 0.29), (0.26*sx, 0.16*sy, 0.145), 'wood', bevel=0.008), t)
@prop('magnifier', 'PH magnifying_glass_01')
def _():
    h, new = polyhaven('magnifying_glass_01', 0.9, {'lense': 'glass', 'magnifying_glass_01': ('ramp', '#3F8FD8', '#F4F9FF', 0.1, 0.55)}); h.rotation_euler = (R(90), 0, R(30)); h.location.z = 0.012
@prop('ruler')
def _():
    r = A.box('ruler_body', (0.3, 0.035, 0.004), (0, 0, 0.002), 'gold', bevel=0.001)
    for k in range(31): A.parent(A.box(f'ruler_tick_{k:02d}', (0.0012, 0.014 if k % 5 == 0 else 0.008, 0.0006), (-0.145 + k*0.00967, 0.0175 - (0.007 if k % 5 == 0 else 0.004), 0.0042), 'navy', bevel=0), r)
@prop('microscope_blue_and_white', 'PH vintage_microscope')
def _(): polyhaven('vintage_microscope', 0.8, {'vintage_microscope': ('ramp', '#3F7FD0', '#FFFFFF', 0.04, 0.42)})

group('Climax')
@prop('mop_bucket_upside_down')
def _():
    b = A.cone('mop_bucket_body', 0.15, 0.115, 0.24, (0, 0, 0.12), '#6FA8DC', hero=True); A.parent(A.torus('mop_bucket_rim', 0.152, 0.01, (0, 0, 0.012), '#5A93C8'), b)
    A.parent(A.cyl('mop_bucket_base_ring', 0.105, 0.015, (0, 0, 0.243), '#5A93C8', bevel=0.004), b)
    A.parent(curve('mop_bucket_handle', [Vector((0.155*math.cos(a), 0.03 + 0.11*abs(math.sin(a)), 0.03)) for a in [R(180*t/8) for t in range(9)]], 0.006, '#B9BEC8'), b)
@prop('moss_patch_on_stone_with_pale_square')
def _():
    s = A.ball('moss_stone', 0.34, (0, 0, 0.06), '#B9B2A6', scale=(1.25, 1.0, 0.4), hero=True)
    A.parent(A.ball('moss_velvet_patch', 0.3, (0, 0, 0.1), '#58B947', scale=(1.25, 1.0, 0.34)), s)
    for k in range(46):
        a = random.uniform(0, 2*pi); d = random.uniform(0.02, 0.3); x, y = 1.25*d*math.cos(a), d*math.sin(a)
        if abs(x) < 0.13 and abs(y) < 0.13: continue
        A.parent(A.ball(f'moss_tuft_{k+1:02d}', random.uniform(0.02, 0.035), (x, y, 0.1 + 0.1*math.sqrt(max(0, 1 - (d/0.3)**2))), random.choice(('#58B947', '#6CC653', '#4CA83F'))), s)
    A.box('moss_pale_yellow_square', (0.24, 0.24, 0.012), (0, 0, 0.202), '#EDE7A0', bevel=0.02)
@prop('pip_checklist_board')
def _():
    b = A.box('checklist_board', (0.34, 0.02, 0.46), (0, 0, 0.23), '#C99F64', bevel=0.014, hero=True); A.parent(A.box('checklist_paper_blank', (0.3, 0.006, 0.4), (0, -0.012, 0.215), '#FFFDF6', bevel=0), b)
    A.parent(A.box('checklist_clip', (0.12, 0.03, 0.04), (0, -0.012, 0.445), '#B9BEC8', bevel=0.008), b)
    for k in range(5):
        A.parent(A.box(f'checklist_tick_box_{k+1}', (0.035, 0.004, 0.035), (-0.11, -0.016, 0.36 - k*0.066), '#CFE8FF', bevel=0.004), b); A.parent(A.box(f'checklist_line_blank_{k+1}', (0.17, 0.004, 0.012), (0.03, -0.016, 0.36 - k*0.066), '#E6E1D3', bevel=0), b)
@prop('last_sign_moss_plant_blank')
def _(): blank_sign('moss_sign', 0.32, 0.18, 0.36)
@prop('map_printer')
def _():
    b = A.box('map_printer_body', (0.34, 0.26, 0.16), (0, 0, 0.08), '#F4F6FA', bevel=0.03, hero=True); A.parent(A.box('map_printer_top_band', (0.345, 0.265, 0.035), (0, 0, 0.15), '#6FA8DC', bevel=0.012), b)
    A.parent(A.box('map_printer_slot', (0.24, 0.02, 0.012), (0, -0.126, 0.075), 'navy', bevel=0), b); A.parent(A.box('map_printer_tray', (0.26, 0.14, 0.012), (0, -0.19, 0.03), '#DDE3EC', bevel=0.005), b)
    g = A.ball('map_printer_light', 0.012, (0.13, -0.128, 0.125), '#7CF0A0'); glow(g, '#7CF0A0', 3.0); A.parent(g, b)
    pm = paper('map_printer_map_coming_out', 0.21, 0.15, (0, -0.2, 0.06), rot=(R(-12), 0, 0)); A.set_origin(pm, (0, -0.126, 0.075))
@prop('stack_of_printed_trail_maps_blank')
def _():
    for k in range(8): paper(f'printed_map_{k+1}', 0.21, 0.15, (random.uniform(-0.006, 0.006), random.uniform(-0.006, 0.006), 0.002 + k*0.003), rot=(0, 0, R(random.uniform(-4, 4))))
    for k, col in enumerate(('#8CCB6E', '#F28C28', '#C9A0DC', '#6FA8DC')): A.box(f'printed_map_top_box_blank_{k+1}', (0.075, 0.045, 0.0012), ((k % 2)*0.095 - 0.0475, (k // 2)*0.062 - 0.031, 0.0268), col, bevel=0)
for k, (nm, col) in enumerate((('like', '#6FA8DC'), ('bell', 'gold'), ('subscribe', 'red'))):
    @prop(f'big_round_button_{nm}_blank')
    def _():
        A.cyl(f'button_{nm}_base', 0.16, 0.05, (0, 0, 0.025), '#DDE3EC', bevel=0.012); c = A.cyl(f'button_{nm}_cap_PRESS', 0.135, 0.07, (0, 0, 0.075), col, bevel=0.03, hero=True); A.set_origin(c, (0, 0, 0.05))
@prop('confetti_x40')
def _():
    for k in range(40): A.box(f'confetti_{k+1:02d}', (0.022, 0.012, 0.001), (random.uniform(-0.3, 0.3), random.uniform(-0.2, 0.2), random.uniform(0.005, 0.5)), ('red', 'gold', '#6FA8DC', '#8CCB6E', 'orange', '#C9A0DC')[k % 6], bevel=0, rot=(random.uniform(0, 3), random.uniform(0, 3), random.uniform(0, 3)))
@prop('blooper_maps_with_face_card_x6_blank')
def _():
    for k in range(6):
        p = paper(f'blooper_map_{k+1}', 0.21, 0.15, ((k % 3)*0.23 - 0.23, (k // 3)*0.17 - 0.085, 0.003)); A.parent(A.cyl(f'blooper_map_{k+1}_face_card_blank', 0.05, 0.0015, (p.location.x, p.location.y, 0.0055), '#F2EEE2', bevel=0), p)
@prop('glitch_charging_dock')
def _():
    b = A.cyl('charging_dock_base', 0.2, 0.05, (0, 0, 0.025), 'navy', bevel=0.015, hero=True); r = A.torus('charging_dock_glow_ring', 0.13, 0.012, (0, 0, 0.052), '#7CE8F0'); glow(r, '#7CE8F0', 4.0); A.parent(r, b)
    A.parent(A.box('charging_dock_back_post', (0.06, 0.04, 0.2), (0, 0.17, 0.12), '#F4F6FA', bevel=0.012), b); l = A.ball('charging_dock_light', 0.016, (0, 0.148, 0.19), '#7CF0A0'); glow(l, '#7CF0A0', 4.0); A.parent(l, b)
    A.parent(curve('charging_dock_cable', [Vector(p) for p in ((0, 0.2, 0.03), (0.1, 0.32, 0.012), (0.3, 0.36, 0.012), (0.45, 0.3, 0.012))], 0.008, '#3B4468'), b)

# ================= lay the props out in rows (so each group fits on a 5 x 3 m stage), tidy up, save =================
bpy.context.view_layer.update()
def bounds(root):
    pts = [o.matrix_world @ Vector(c) for o in [root] + list(root.children_recursive) if o.type in ('MESH', 'CURVE') for c in o.bound_box]
    return Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))), Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
for gname, coll in GROUPS.items():
    roots = sorted([o for o in coll.objects if o.name.startswith('PROP_')], key=lambda r: bounds(r)[1].z); x = -2.3; y = -1.1; rowd = 0.0
    for r in roots:
        lo, hi = bounds(r); w, d = hi.x - lo.x, hi.y - lo.y
        if x + w > 2.3: x = -2.3; y += rowd + 0.14; rowd = 0.0
        r.location += Vector((x - lo.x, y - lo.y, -lo.z if lo.z < 0 else 0)); x += w + 0.12; rowd = max(rowd, d)
    bpy.context.view_layer.update()
soft = bpy.data.materials['Toon']; nt = soft.node_tree; N = nt.nodes.new; L = nt.links.new; B = nt.nodes['Principled BSDF']; oi = next(n for n in nt.nodes if n.type == 'OBJECT_INFO')
tc = N('ShaderNodeTexCoord'); n = N('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = 14.0; n.inputs['Detail'].default_value = 2.0; L(tc.outputs['Object'], n.inputs['Vector'])
mr = N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.3; mr.inputs['From Max'].default_value = 0.7; mr.inputs['To Min'].default_value = 0.93; mr.inputs['To Max'].default_value = 1.07; L(n.outputs['Fac'], mr.inputs['Value'])
hs = N('ShaderNodeHueSaturation'); L(oi.outputs['Color'], hs.inputs['Color']); L(mr.outputs['Result'], hs.inputs['Value']); L(hs.outputs['Color'], B.inputs['Base Color'])      # gentle painted wobble, not a flat plain colour
bpy.data.objects.remove(bpy.data.objects['SUN'])
for _ in range(3): bpy.ops.outliner.orphans_purge(do_local_ids=True, do_linked_ids=True, do_recursive=True)
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=OUT, compress=True)
with open(os.path.splitext(OUT)[0] + '_list.md', 'w') as f:
    f.write('# EP2 props file: what is in it\n\n| Scene group | Prop (PROP_...) | Shape from | Parts |\n|---|---|---|---|\n')
    for g, nm, src, n in INFO: f.write(f'| {g} | {nm} | {src} | {n} |\n')
print('PROPS DONE', len(INFO), 'props', os.path.getsize(OUT)//1024, 'KB')
