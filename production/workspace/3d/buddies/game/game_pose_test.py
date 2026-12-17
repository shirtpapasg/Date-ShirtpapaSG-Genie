"""Close turnaround and pose tests of the imported game model (helper sphere removed, seams welded for a true hole count)."""
import bpy, sys, math, os, bmesh
from mathutils import Vector, Matrix, Quaternion
src, out, tag = sys.argv[-3:]
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
for o in list(bpy.data.objects):
    if o.type == 'MESH' and len(o.vertex_groups) == 0: bpy.data.objects.remove(o)
body = next(o for o in bpy.data.objects if o.type == 'MESH'); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
bm = bmesh.new(); bm.from_mesh(body.data); n0 = len(bm.verts); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
print("WELDED copy: points %d -> %d | true open edges %d | odd edges %d" % (n0, len(bm.verts), sum(e.is_boundary for e in bm.edges), sum((not e.is_manifold) and (not e.is_boundary) for e in bm.edges)))
seen = set(); pieces = 0
for v in bm.verts:
    if v in seen: continue
    pieces += 1; st = [v]; seen.add(v)
    while st:
        u = st.pop()
        for e in u.link_edges:
            w = e.other_vert(u)
            if w not in seen: seen.add(w); st.append(w)
print("separate pieces:", pieces); bm.free()
print("rig scale", [round(x, 3) for x in rig.scale], "body parent", body.parent.name if body.parent else None, "modifiers", [m.type for m in body.modifiers])
for b in rig.data.bones: print("  bone %-14s head %s len %.3f" % (b.name, [round(x, 3) for x in (rig.matrix_world @ b.head_local)], b.length))
cam = bpy.data.objects["CAMX"]; scn.camera = cam; cam.data.lens = 60; scn.render.resolution_x = 700; scn.render.resolution_y = 700; scn.render.resolution_percentage = 100
bpy.data.objects["SUNX"].data.energy = 2.2; scn.cycles.samples = 40
def bounds():
    dg = bpy.context.evaluated_depsgraph_get(); ev = body.evaluated_get(dg); me = ev.to_mesh(); pts = [ev.matrix_world @ v.co for v in me.vertices]; ev.to_mesh_clear()
    lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))); hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts))); return lo, hi
lo, hi = bounds(); c = (lo + hi) / 2; size = max(hi - lo); print("BODY BOUNDS", [round(x, 3) for x in lo], [round(x, 3) for x in hi])
def shot(name, ang, elev=0.12, k=1.75):
    d = Matrix.Rotation(math.radians(ang), 3, 'Z') @ Vector((0, -1, 0)); dist = size * k; cam.location = c + d * dist + Vector((0, 0, dist * elev)); cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler(); scn.render.filepath = os.path.join(out, f"{tag}_{name}.png"); bpy.ops.render.render(write_still=True)
for n, a in (("front", 0), ("threeq", 40), ("side", 90), ("back", 180)): shot(n, a)
rig.animation_data_clear(); pb = rig.pose.bones
def rot_world(name, axis, deg):
    b = pb[name]; bpy.context.view_layer.update(); M = rig.matrix_world @ b.matrix; piv = M.to_translation(); R = Matrix.Translation(piv) @ Quaternion(axis, math.radians(deg)).to_matrix().to_4x4() @ Matrix.Translation(-piv); b.matrix = rig.matrix_world.inverted() @ R @ M; bpy.context.view_layer.update()
def reset():
    for b in pb: b.matrix_basis = Matrix.Identity(4)
    bpy.context.view_layer.update()
fw = Vector((0, 1, 0))
reset(); rot_world("LeftArm", fw, 70); rot_world("RightArm", fw, -70); bpy.context.view_layer.update(); shot("arms_up_or_down_a", 0); shot("arms_a_threeq", 40)
reset(); rot_world("LeftArm", fw, -70); rot_world("RightArm", fw, 70); bpy.context.view_layer.update(); shot("arms_up_or_down_b", 0); shot("arms_b_threeq", 40)
reset(); rot_world("LeftForeArm", Vector((0, 0, 1)), 80); rot_world("RightArm", Vector((0, 0, 1)), -60); bpy.context.view_layer.update(); shot("elbow_and_forward", 20)
reset(); rot_world("LeftUpLeg", Vector((1, 0, 0)), 35); rot_world("RightUpLeg", Vector((1, 0, 0)), -35); rot_world("Head", Vector((0, 0, 1)), 35); bpy.context.view_layer.update(); shot("stride_head_turn", 60)
