# Shared setup for the TheOneApp Adventure 3D sets (teacher's "Prompt 0").
# 1 unit = 1 m, Cycles CPU, 1920x1080, one shared "Toon" material (colour comes from each
# object's own colour), chunky bevels, inverted-hull navy outline on hero objects only,
# BUDDY_MARKER 0.45 m capsule, CAM_WIDE + CAM_MED at buddy eye height (0.35 m), blank signs.
import bpy, bmesh, math, os
from mathutils import Vector

PAL = dict(sky='#CFE8FF', grass='#8CCB6E', terrazzo='#EFE6D6', navy='#1E2340', orange='#F28C28', gold='#F5C542',
           white='#FAFAF5', grey='#B9BEC8', wood='#B98A5A', leaf='#5FAE57', soil='#8A6244', red='#E0564B', blue='#6FA8DC')
def rgb(h, a=1.0):
    h = PAL.get(h, h).lstrip('#'); r, g, b = (int(h[i:i+2], 16)/255 for i in (0, 2, 4))
    f = lambda c: c/12.92 if c <= 0.04045 else ((c+0.055)/1.055)**2.4
    return (f(r), f(g), f(b), a)

S = None; COL = None; NAME = None
def new_set(name, filename=None):
    """Empty scene, metric units, Cycles, one collection SET_<name>."""
    global S, COL, NAME
    bpy.ops.wm.read_factory_settings(use_empty=True)
    S = bpy.context.scene; NAME = filename or name
    S.unit_settings.system = 'METRIC'; S.unit_settings.scale_length = 1.0
    S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = 48; S.cycles.use_denoising = True
    S.render.resolution_x = 1920; S.render.resolution_y = 1080; S.view_settings.view_transform = 'Standard'
    COL = bpy.data.collections.new(f'SET_{name}'); S.collection.children.link(COL)
    w = bpy.data.worlds.new('Sky'); w.use_nodes = True; S.world = w
    bg = w.node_tree.nodes['Background']; bg.inputs['Color'].default_value = rgb('sky'); bg.inputs['Strength'].default_value = 0.6
    sun = bpy.data.lights.new('SUN', 'SUN'); sun.energy = 2.2; sun.color = (1.0, 0.93, 0.82); sun.angle = math.radians(12)
    so = bpy.data.objects.new('SUN', sun); so.rotation_euler = (math.radians(52), 0, math.radians(35)); COL.objects.link(so)
    toon(); return COL

def toon():
    """The one shared Toon material: Principled, roughness 0.6, no metal; colour = object colour."""
    m = bpy.data.materials.get('Toon')
    if m: return m
    m = bpy.data.materials.new('Toon'); m.use_nodes = True; nt = m.node_tree
    p = nt.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = 0.6; p.inputs['Metallic'].default_value = 0.0
    oi = nt.nodes.new('ShaderNodeObjectInfo'); nt.links.new(oi.outputs['Color'], p.inputs['Base Color'])
    return m
def outline_mat():
    m = bpy.data.materials.get('Outline')
    if m: return m
    m = bpy.data.materials.new('Outline'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); mix = nt.nodes.new('ShaderNodeMixShader'); geo = nt.nodes.new('ShaderNodeNewGeometry')
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs['Color'].default_value = rgb('navy'); tr = nt.nodes.new('ShaderNodeBsdfTransparent')
    nt.links.new(geo.outputs['Backfacing'], mix.inputs['Fac']); nt.links.new(em.outputs[0], mix.inputs[1]); nt.links.new(tr.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs['Surface']); m.use_backface_culling = True
    return m

def _finish(ob, name, color, bevel, hero, smooth):
    ob.name = name; ob.data.name = name; ob.color = rgb(color); ob.data.materials.append(toon())
    for c in list(ob.users_collection): c.objects.unlink(ob)
    COL.objects.link(ob)
    if bevel:
        b = ob.modifiers.new('Bevel', 'BEVEL'); b.width = bevel; b.segments = 3; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(40)
    if smooth:
        for p in ob.data.polygons: p.use_smooth = True
    if hero: ob['hero'] = 1      # outlines are made at the end, in finish()
    return ob
def box(name, size, loc, color='white', bevel=0.03, hero=False, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); ob = bpy.context.object
    ob.scale = size; bpy.ops.object.transform_apply(scale=True)
    return _finish(ob, name, color, bevel, hero, True)
def cyl(name, radius, depth, loc, color='white', bevel=0.03, hero=False, rot=(0, 0, 0), verts=32):
    bpy.ops.mesh.primitive_cylinder_add(radius=radius, depth=depth, vertices=verts, location=loc, rotation=rot)
    return _finish(bpy.context.object, name, color, bevel, hero, True)
def ball(name, radius, loc, color='white', hero=False, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=radius, segments=32, ring_count=16, location=loc); ob = bpy.context.object
    ob.scale = scale; bpy.ops.object.transform_apply(scale=True)
    return _finish(ob, name, color, 0, hero, True)
def plane(name, size, loc, color='grass'):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc); ob = bpy.context.object
    ob.scale = (size[0], size[1], 1); bpy.ops.object.transform_apply(scale=True)
    return _finish(ob, name, color, 0, False, False)

def set_origin(ob, point):
    """Moving parts: put the origin at the hinge or base (world point), mesh stays where it is."""
    p = Vector(point); d = ob.matrix_world.inverted() @ p
    ob.data.transform(__import__('mathutils').Matrix.Translation(-d)); ob.matrix_world.translation = p
    return ob

def outline(ob, width=0.01):
    """Inverted hull: a navy shell 1 cm outside the object, seen only round its edges."""
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(ob.evaluated_get(dg))
    bm = bmesh.new(); bm.from_mesh(me); bm.normal_update()
    for v in bm.verts: v.co += v.normal*width
    bmesh.ops.reverse_faces(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    h = bpy.data.objects.new(ob.name + '_OUTLINE', me); COL.objects.link(h)
    me.materials.clear(); me.materials.append(outline_mat())
    h.parent = ob; h.visible_shadow = False; h.hide_select = True
    for p in me.polygons: p.use_smooth = True
    return h

def terrazzo():
    """Speckled cream terrazzo: the Toon settings plus small grey and rust flecks, slightly glossy."""
    m = bpy.data.materials.get('Toon_Terrazzo')
    if m: return m
    m = bpy.data.materials.new('Toon_Terrazzo'); m.use_nodes = True; nt = m.node_tree; N = nt.nodes.new; L = nt.links.new
    p = nt.nodes['Principled BSDF']; p.inputs['Roughness'].default_value = 0.35
    tc = N('ShaderNodeTexCoord'); col = None
    base = N('ShaderNodeRGB'); base.outputs[0].default_value = rgb('terrazzo'); col = base.outputs[0]
    for scale, hexc_, lo in ((14, '#8F969F', 0.075), (9, '#B4664A', 0.06), (22, '#BDB5A5', 0.08)):
        v = N('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = scale; L(tc.outputs['Object'], v.inputs['Vector'])
        mr = N('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = lo; mr.inputs['From Max'].default_value = lo - 0.015
        L(v.outputs['Distance'], mr.inputs['Value'])
        mix = N('ShaderNodeMix'); mix.data_type = 'RGBA'; L(col, mix.inputs['A']); mix.inputs['B'].default_value = rgb(hexc_)
        L(mr.outputs['Result'], mix.inputs['Factor']); col = mix.outputs['Result']
    L(col, p.inputs['Base Color']); return m
def area_light(name, loc, power, size, color=(1, 0.96, 0.9)):
    l = bpy.data.lights.new(name, 'AREA'); l.energy = power; l.size = size; l.color = color
    o = bpy.data.objects.new(name, l); o.location = loc; COL.objects.link(o); return o
def parent(child, par):
    mw = child.matrix_world.copy(); child.parent = par; bpy.context.view_layer.update(); child.matrix_world = mw; return child

def marker(loc=(0, 0, 0), name='BUDDY_MARKER', height=0.45):
    """Grey capsule (0.45 m = one buddy, 0.6 m = GLITCH) to check sizes and the stage."""
    r = 0.11 if height < 0.5 else 0.15
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=24, ring_count=12, location=(loc[0], loc[1], loc[2] + height/2)); ob = bpy.context.object
    for v in ob.data.vertices: v.co.z += (height/2 - r) if v.co.z > 0 else -(height/2 - r)
    return _finish(ob, name, 'grey', 0, False, True)

def camera(name, loc, target, lens=35):
    c = bpy.data.cameras.new(name); c.lens = lens; o = bpy.data.objects.new(name, c); COL.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def cameras(wide_loc, wide_target, med_loc, med_target):
    """Both at buddy eye height (z = 0.35 m): CAM_WIDE 24 mm, CAM_MED 35 mm."""
    cs = camera('CAM_WIDE', wide_loc, wide_target, 24), camera('CAM_MED', med_loc, med_target, 35)
    for c in cs: c.data.clip_end = 2000
    return cs

def finish(outdir, samples=48):
    """Save adv_set_<name>.blend and render a still from CAM_WIDE and CAM_MED."""
    os.makedirs(outdir, exist_ok=True); S.cycles.samples = samples
    bpy.context.view_layer.update()
    for ob in [o for o in COL.all_objects if o.get('hero')]: outline(ob)
    S.camera = bpy.data.objects['CAM_WIDE']
    bpy.ops.wm.save_as_mainfile(filepath=f'{outdir}/adv_set_{NAME}.blend', compress=True)
    for cam in ('CAM_WIDE', 'CAM_MED'):
        S.camera = bpy.data.objects[cam]; S.render.filepath = f'{outdir}/adv_set_{NAME}_{cam}.png'; bpy.ops.render.render(write_still=True)
    print('SET DONE', NAME)

def tube(name, p1, p2, radius, color='grey', hero=False):
    """A round bar from point p1 to point p2."""
    p1, p2 = Vector(p1), Vector(p2); d = p2 - p1
    ob = cyl(name, radius, d.length, (p1 + p2)/2, color, bevel=0, hero=hero, verts=12)
    ob.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); return ob
def torus(name, R_, r_, loc, color='navy', rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R_, minor_radius=r_, location=loc, rotation=rot, major_segments=32, minor_segments=10)
    return _finish(bpy.context.object, name, color, 0, False, True)
def array(ob, *axes):
    """Repeat an object: array(ob, ('x', 10, 1.5), ('z', 14, 3.0))."""
    for ax, n, step in axes:
        m = ob.modifiers.new('Array_' + ax, 'ARRAY'); m.count = n; m.use_relative_offset = False; m.use_constant_offset = True
        m.constant_offset_displace = (step if ax == 'x' else 0, step if ax == 'y' else 0, step if ax == 'z' else 0)
    return ob
def stage_check(markers, rect, cams=('CAM_WIDE', 'CAM_MED')):
    """True if nothing stands inside the stage rectangle and every marker is seen head to feet from each camera."""
    dg = bpy.context.evaluated_depsgraph_get(); ok = True; notes = []
    x0, x1, y0, y1 = rect
    for o in COL.all_objects:
        if o.type != 'MESH' or o.name in markers or o.name.endswith('_OUTLINE') or o.name.startswith(('floor', 'ceiling', 'lawn', 'block_above', 'fan_', 'tube_light', 'banner')): continue
        bb = [o.matrix_world @ Vector(c) for c in o.bound_box]
        if max(p.x for p in bb) > x0 and min(p.x for p in bb) < x1 and max(p.y for p in bb) > y0 and min(p.y for p in bb) < y1 and min(p.z for p in bb) < 2.0:
            ok = False; notes.append(f'{o.name} is inside the stage')
    for cn in cams:
        c = bpy.data.objects[cn].matrix_world.translation
        for mn in markers:
            m = bpy.data.objects[mn]; h = m.dimensions.z
            for z in (0.04, h/2, h - 0.04):
                tgt = m.matrix_world.translation.copy(); tgt.z = m.matrix_world.translation.z - h/2 + z if False else z
                tgt = Vector((m.location.x, m.location.y, z)); d = (tgt - c)
                hit, loc, nrm, idx, ob, mw = S.ray_cast(dg, c, d.normalized(), distance=d.length + 1)
                if not hit or ob.name != mn: ok = False; notes.append(f'{cn}: {mn} blocked by {ob.name if hit else "nothing?"}')
    return ok, notes
