# Repair a buddy .blend whose "no outline" group was lost on save (Blender drops a collection that is not linked
# into the scene). Rebuilds the group, links it INTO the scene so it survives saving, and points Freestyle at it.
# Usage: python3 fix_noline.py IN.blend OUT.blend [render_prefix]
import bpy, sys, math
SRC, DST = sys.argv[-3:-1] if len(sys.argv) > 3 and not sys.argv[-1].endswith('.blend') else sys.argv[-2:]
PREFIX = sys.argv[-1] if not sys.argv[-1].endswith('.blend') else None
bpy.ops.wm.open_mainfile(filepath=SRC, use_scripts=False); S = bpy.context.scene
NO = ('eye', 'iris', 'pupil', 'shine', 'blush', 'nostril', 'brow', 'mouth', 'smile', 'nose', 'cylinder', 'whisker', 'beard_spike', 'earin', 'tongue',
      'headtuft', 'eartuft', 'tiplock', 'toe_line', 'cactus_spine')
col = bpy.data.collections.get('no_outline') or bpy.data.collections.new('no_outline')
if col.name not in [c.name for c in S.collection.children]: S.collection.children.link(col)
n = 0
for o in S.objects:
    if o.type in ('MESH', 'CURVE') and o.name.lower().startswith(NO) and o.name not in col.objects: col.objects.link(o); n += 1
S.render.use_freestyle = True; S.render.line_thickness_mode = 'ABSOLUTE'; S.render.line_thickness = 1.7
ls = S.view_layers[0].freestyle_settings.linesets[0]
ls.select_by_collection = True; ls.collection = col; ls.collection_negation = 'EXCLUSIVE'
print('no_outline parts:', n)
bpy.ops.wm.save_as_mainfile(filepath=DST)
if PREFIX:
    root = next(o for o in S.objects if o.type == 'EMPTY' and o.parent is None and o.children); cam = S.camera
    S.cycles.samples = 20; S.render.resolution_x = S.render.resolution_y = 800
    for nm, ang in (('front', 0), ('three_quarter', 35), ('side', 90), ('back', 180)):
        root.rotation_euler = (0, 0, math.radians(ang)); S.render.filepath = f'{PREFIX}_{nm}.png'; bpy.ops.render.render(write_still=True)
print('DONE')
