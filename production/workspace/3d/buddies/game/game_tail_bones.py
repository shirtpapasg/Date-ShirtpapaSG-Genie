"""Give a delivered game model's tail its own bones. The automatic skeleton has no tail bones, so the tail's skin is tied
to the nearest ARM and moves with it. The tail is found from that fault itself: skin that sits low on the body yet is
weighted to an arm bone. It is ordered from root to tip along the surface, four bones (Tail1..Tail4, under Hips) are
laid along it, and the tail's skin is moved onto them; arm weights are removed from the tail.
Usage: python3 -I game_tail_bones.py IMPORT.blend OUT.blend OUT.glb"""
import bpy, sys, os, numpy as np
from mathutils import Vector
from collections import deque
src, out, glb = [x for x in sys.argv if x.endswith((".blend", ".glb"))][-3:]; LOW = float(os.environ.get("LOW", "0.53" if os.environ.get("TAIL_RULE", "arm") == "arm" else "9")); NB = 4
bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); scn = bpy.context.scene
for o in list(bpy.data.objects):
    if (o.type == 'MESH' and len(o.vertex_groups) == 0) or o.type in ('CAMERA', 'LIGHT'): bpy.data.objects.remove(o)
body = max((o for o in bpy.data.objects if o.type == 'MESH'), key=lambda o: len(o.data.vertices)); rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); rig.animation_data_clear()
me = body.data; MW = body.matrix_world; V = np.array([list(MW @ v.co) for v in me.vertices]); z0 = V[:, 2].min(); H = V[:, 2].max() - z0; xc = (rig.matrix_world @ rig.data.bones["Hips"].head_local).x
names = [g.name for g in body.vertex_groups]; RULE = os.environ.get("TAIL_RULE", "arm")          # "arm": tail skin wrongly tied to an arm (Momo); "leg": tied to a leg (Basil)
ARM = {i for i, n in enumerate(names) if any(k in n for k in (("Shoulder", "Arm", "Hand") if RULE == "arm" else ("UpLeg", "Leg", "Foot", "Toe")))}
armw = np.array([sum(g.weight for g in v.groups if g.group in ARM) for v in me.vertices])
rep = {}; key = [tuple(np.round(p, 5)) for p in V]
for i, k in enumerate(key): rep.setdefault(k, i)
R = np.array([rep[k] for k in key]); adj = {}
for e in me.edges:
    a, b = R[e.vertices[0]], R[e.vertices[1]]
    if a != b: adj.setdefault(a, set()).add(b); adj.setdefault(b, set()).add(a)
_r = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); _h = _r.matrix_world @ _r.data.bones["Hips"].head_local
if RULE == "arm": is_tail = lambda i: armw[i] > 0.02 and V[i, 2] - z0 < LOW * H
else: is_tail = lambda i: armw[i] > 0.5 and (V[i, 1] > _h.y + 0.20 or abs(V[i, 0] - _h.x) > 0.40)          # leg-tied skin well behind the hips or well outside the leg: that is tail, not leg
bad = set(R[i] for i in range(len(V)) if is_tail(i))
ring = set(bad)
for _ in range(3): ring |= {n for v in ring for n in adj.get(v, ()) if V[n, 2] - z0 < LOW * H}
T = ring; edge = [v for v in T if any(n not in T for n in adj.get(v, ()))]
dist = {v: 0 for v in edge}; dq = deque(edge)
while dq:
    v = dq.popleft()
    for n in adj.get(v, ()):
        if n in T and n not in dist: dist[n] = dist[v] + 1; dq.append(n)
T = set(dist); dmax = max(dist.values()); side = np.sign(np.mean([V[v, 0] - xc for v in bad]))
print("TAIL found: %d skin points were tied to an arm although they sit in the lower %.0f%% of her height | tail region %d points | it lies on the %s side of the model | %d steps from root to tip" % (len(bad), LOW * 100, len(T), "+x" if side > 0 else "-x", dmax))
s_of = {v: dist[v] / dmax for v in T}; cen = []
for k in range(NB + 1):
    t = k / NB; pts = [V[v] for v in T if abs(s_of[v] - t) < 0.07] or [V[v] for v in T if abs(s_of[v] - t) < 0.15]; cen.append(Vector(np.mean(pts, axis=0)))
bpy.context.view_layer.objects.active = rig; rig.select_set(True); bpy.ops.object.mode_set(mode='EDIT'); Ri = rig.matrix_world.inverted(); prev = rig.data.edit_bones["Hips"]
for k in range(NB):
    eb = rig.data.edit_bones.new("Tail%d" % (k + 1)); eb.head = Ri @ cen[k]; eb.tail = Ri @ cen[k + 1]; eb.parent = prev; eb.use_connect = k > 0; prev = eb
bpy.ops.object.mode_set(mode='OBJECT')
tg = [body.vertex_groups.new(name="Tail%d" % (k + 1)) for k in range(NB)]; hips = body.vertex_groups["Hips"]; moved = 0
for i, v in enumerate(me.vertices):
    r = R[i]
    if r not in T: continue
    s = s_of[r]; share = min(1.0, dist[r] / 3.0)                      # the first rings at the root keep part of their body weights
    keep = [(g.group, g.weight) for g in v.groups if g.group not in ARM]; tot = sum(w for _, w in keep)
    for g in list(v.groups): body.vertex_groups[g.group].remove([i])
    if tot > 1e-6:
        for gi, w in keep: body.vertex_groups[gi].add([i], w / tot * (1 - share), 'REPLACE')
    else: hips.add([i], 1 - share, 'REPLACE')
    f = s * NB; k = min(NB - 1, int(f)); fr = f - k
    tg[k].add([i], share * (1 - fr * 0.5), 'ADD')
    if k + 1 < NB: tg[k + 1].add([i], share * fr * 0.5, 'ADD')
    elif fr > 0: tg[k].add([i], share * fr * 0.5, 'ADD')
    moved += 1
def _still(i, v):
    w = sum(g.weight for g in v.groups if g.group in ARM)
    return (V[i, 2] - z0 < LOW * H and w > 0.02) if RULE == "arm" else (w > 0.5 and (V[i, 1] > _h.y + 0.20 or abs(V[i, 0] - _h.x) > 0.40))
left = sum(1 for i, v in enumerate(me.vertices) if _still(i, v))
print("TAIL BONES: Tail1..Tail4 under Hips, root at z %.3f (%.0f%% of her height), tip at z %.3f | %d skin points moved onto them | low skin points still tied to an arm: %d" % (cen[0].z, (cen[0].z - z0) / H * 100, cen[-1].z, moved, left))
bpy.ops.wm.save_as_mainfile(filepath=out); bpy.ops.export_scene.gltf(filepath=glb, export_format='GLB', export_animations=False, export_yup=True); print("DONE")
