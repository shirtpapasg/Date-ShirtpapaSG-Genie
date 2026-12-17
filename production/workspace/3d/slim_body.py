"""Slim a jointed buddy's torso (below the neck) to match a reference buddy's build, by measurement.
Measures torso width and depth as a share of standing height on both models, then narrows the torso about its
centre line so the shares match. The head, face, ears and tail keep their size; the tail, shoulders, hips,
arms, legs and chest fur move in with the body surface.
Usage: python3 -I slim_body.py MODEL.blend OUT.blend REF.blend ZNECK HEIGHT REF_HEIGHT [LIMIT]
HEIGHT / REF_HEIGHT are the standing heights the two are compared at. LIMIT caps the factor (e.g. 0.6)."""
import bpy, sys, math
import numpy as np
from mathutils import Vector
a = sys.argv[sys.argv.index(next(x for x in sys.argv if x.endswith('.blend'))):]
src, dst, ref = a[0], a[1], a[2]; ZN, H, HR = map(float, a[3:6]); LIMIT = float(a[6]) if len(a) > 6 else 0.55
def torso(path, zlo, zhi):
    bpy.ops.wm.open_mainfile(filepath=path)
    o = bpy.data.objects.get("Body") or bpy.data.objects.get("Mesh_0"); gi = {g.index: g.name for g in o.vertex_groups}
    pts = []
    for v in o.data.vertices:
        w = sum(g.weight for g in v.groups if gi[g.group].startswith(("arm", "hand", "leg", "tail", "head", "ear")))   # not torso
        p = o.matrix_world @ v.co
        if w < 0.15 and zlo < p.z < zhi: pts.append(p)
    P = np.array(pts); return P[:, 0].max() - P[:, 0].min(), P[:, 1].max() - P[:, 1].min(), (P[:, 0].max() + P[:, 0].min()) / 2, (P[:, 1].max() + P[:, 1].min()) / 2
import os
if os.environ.get("REFWD"):          # reference torso width,depth read off the gridded render (limb skin weights hide a one-piece model's torso)
    rw, rd = map(float, os.environ["REFWD"].split(","))
else:
    rw, rd, _, _ = torso(ref, 0.27, 0.47)
w, d, cx, cy = torso(src, 0.06, ZN - 0.08)
fx = max(LIMIT, min(1.0, (rw / HR) / (w / H))); fy = max(LIMIT, min(1.0, (rd / HR) / (d / H)))
print(f"REF torso width {rw:.3f} depth {rd:.3f} at height {HR}; THIS width {w:.3f} depth {d:.3f} at height {H}; factors x {fx:.3f} y {fy:.3f}; centre {cx:.3f},{cy:.3f}")
rig = bpy.data.objects["RIG"]; body = bpy.data.objects["Body"]; C = Vector((cx, cy, 0))
ss = lambda t: (lambda u: u * u * (3 - 2 * u))(max(0.0, min(1.0, t)))
def fac(z):                      # full slimming below the neck, easing to none at the neck
    k = 1 - ss((z - (ZN - 0.10)) / 0.10); return 1 + (fx - 1) * k, 1 + (fy - 1) * k
def move(p):
    kx, ky = fac(p.z); return Vector((cx + (p.x - cx) * kx, cy + (p.y - cy) * ky, p.z))
gi = {g.index: g.name for g in body.vertex_groups}
mw = body.matrix_world; inv = mw.inverted()
troot = rig.matrix_world @ rig.pose.bones["tail1"].head; tshift = move(troot) - troot
for v in body.data.vertices:
    p = mw @ v.co; wt = min(1.0, sum(g.weight for g in v.groups if gi[g.group].startswith("tail")))
    q = move(p) * (1 - wt) + (p + tshift) * wt          # the tail keeps its thickness and follows its root
    v.co = inv @ q
body.data.update()
fur = bpy.data.objects.get("ChestFur")
if fur:
    m2 = fur.matrix_world; i2 = m2.inverted()
    for v in fur.data.vertices: v.co = i2 @ move(m2 @ v.co)
    fur.data.update()
parts = {n: bpy.data.objects[n] for n in ("Arm.L", "Arm.R", "Leg.L", "Leg.R")}
bpy.context.view_layer.update(); keep = {n: o.matrix_world.copy() for n, o in parts.items()}
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); delta = {}
for b in rig.data.edit_bones:
    if b.name.startswith(("arm", "leg")):
        d_ = move(b.head) - b.head; b.head += d_; b.tail += d_; delta[b.name] = d_.copy()
    elif b.name.startswith("tail"):
        if b.name == "tail1": b.head += tshift
        b.tail += tshift
bpy.ops.object.mode_set(mode='OBJECT'); bpy.context.view_layer.update()
for n, o in parts.items():
    bn = n[0].lower() + n[1:]; mwp = keep[n].copy(); mwp.translation += delta[bn]; o.matrix_world = mwp
bpy.context.view_layer.update()
bpy.ops.wm.save_as_mainfile(filepath=dst)
