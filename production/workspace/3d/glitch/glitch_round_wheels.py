"""Make GLITCH's tyres round. Each wheel's outline is measured in 36 sectors of 10 degrees round its axle (outer radius
= the 98th percentile of the wheel points' distance from the axle in that sector). The centre is the middle of the tyre's own box (its axle).
Then every wheel point is moved along its own radius so that each sector's outer radius becomes half the tyre's
height, fading to no change at the hub (0.55 of the radius), so the hub and the
tread pattern keep their look. The wheel bone is moved onto the fitted centre so the wheel does not wobble as it turns.
Usage: python3 -I glitch_round_wheels.py IN.blend OUT.blend      env STRENGTH (1.0 = fully round)"""
import bpy, sys, os, math, numpy as np
from mathutils import Vector
src, dst = sys.argv[-2:]; bpy.ops.wm.open_mainfile(filepath=src, use_scripts=False); K = float(os.environ.get("STRENGTH", 1.0))
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE'); ob = max((o for o in bpy.data.objects if o.type == 'MESH' and o.find_armature()), key=lambda o: len(o.data.vertices)); me = ob.data; MW = ob.matrix_world; MWi = MW.inverted()
def outline(y, z, cy, cz, n=36):
    r = np.hypot(y - cy, z - cz); a = (np.degrees(np.arctan2(z - cz, y - cy)) % 360 // (360 / n)).astype(int); out = np.array([np.percentile(r[a == i], 98) if (a == i).sum() > 5 else np.nan for i in range(n)])
    m = np.isnan(out); out[m] = np.nanmedian(out); return r, a, out
newc = {}
for side in ("Left", "Right"):
    gi = ob.vertex_groups[side + "Wheel"].index; idx = np.array([v.index for v in me.vertices if any(g.group == gi and g.weight > 0.5 for g in v.groups)]); P = np.array([(MW @ me.vertices[i].co)[:] for i in idx]); y, z = P[:, 1], P[:, 2]
    cy, cz = (y.min() + y.max()) / 2, (z.min() + z.max()) / 2
    for _ in range(4 if os.environ.get('FIT', '0') == '1' else 0):      # optional circle fit (off by default: the top of each tyre is hidden under the body, which pulls a fit downwards) through the outer points (least squares)
        r, a, out = outline(y, z, cy, cz); k = r > 0.9 * out[a]; A = np.c_[2 * y[k], 2 * z[k], np.ones(k.sum())]; sol = np.linalg.lstsq(A, y[k] ** 2 + z[k] ** 2, rcond=None)[0]; cy, cz = float(sol[0]), float(sol[1])
    r, a, out = outline(y, z, cy, cz); Rt = float((z.max() - z.min()) / 2) if os.environ.get('TARGET', 'height') == 'height' else float(np.median(out))      # keep the tyre's height, so it still meets the ground and its axle stays on the strut
    print("%s wheel BEFORE: %d points; centre y %.4f z %.4f; outer radius by sector: least %.0f mm, most %.0f mm, median %.0f mm (out of round by %.0f mm)" % (side, len(idx), cy, cz, out.min() * 1000, out.max() * 1000, Rt * 1000, (out.max() - out.min()) * 1000))
    sm = np.array([(out[i - 1] + 2 * out[i] + out[(i + 1) % len(out)]) / 4 for i in range(len(out))])       # smooth across neighbours so one tread block does not flatten its sector
    ang = np.degrees(np.arctan2(z - cz, y - cy)) % 360; t = ang / 10 - 0.5; i0 = np.floor(t).astype(int) % 36; fr = t - np.floor(t); ro = sm[i0] * (1 - fr) + sm[(i0 + 1) % 36] * fr       # outer radius at this point's own angle
    h = 0.55 * Rt; w = np.clip((r - h) / np.maximum(ro - h, 1e-6), 0, 1.2); w = np.where(w < 1, w * w * (3 - 2 * w), 1.0); f = 1 + K * (Rt / ro - 1) * w
    rn = r * f; far = rn > Rt * 1.03; f = np.where(far, Rt * 1.03 / np.maximum(r, 1e-9), f); print("%s wheel: %d stray points beyond the tyre pulled onto it" % (side, far.sum()))
    yn = cy + (y - cy) * f; zn = cz + (z - cz) * f
    # sit the tyre on the ground again
    dz = -zn.min() if os.environ.get("GROUND", "1") == "1" else 0.0
    for j, i in enumerate(idx): me.vertices[i].co = MWi @ Vector((P[j, 0], yn[j], zn[j] + dz))
    r2, a2, out2 = outline(yn, zn + dz, cy, cz + dz)
    print("%s wheel AFTER : outer radius by sector: least %.0f mm, most %.0f mm (out of round by %.0f mm); lowest point %.1f mm above the ground" % (side, out2.min() * 1000, out2.max() * 1000, (out2.max() - out2.min()) * 1000, (zn + dz).min() * 1000))
    newc[side] = (cy, cz + dz)
me.update()
# loose scraps: skin that is not wheel but sits in the tyre's own space (outside |x| 0.235, below the bowl under the
# body at z 0.262). They were hidden inside a lump on the tyre; with the tyre round they show, so they are removed.
import bmesh
wg = {ob.vertex_groups[sd + "Wheel"].index for sd in ("Left", "Right")}; bm = bmesh.new(); bm.from_mesh(me); dl = bm.verts.layers.deform.verify()
scr = [v for v in bm.verts if abs((MW @ v.co).x) > 0.235 and (MW @ v.co).z < 0.262 and abs((MW @ v.co).x) < 0.42 and not any(v[dl].get(g, 0) > 0.5 for g in wg)]
print("SCRAPS removed in the tyres' space: %d points" % len(scr)); bmesh.ops.delete(bm, geom=scr, context='VERTS'); bm.to_mesh(me); bm.free(); me.update()
bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='EDIT'); RWi = rig.matrix_world.inverted(); RW = rig.matrix_world
for side, sg in (("Left", 1), ("Right", -1)):
    eb = rig.data.edit_bones[side + "Wheel"]; h = RW @ eb.head; c = Vector((h.x, newc[side][0], newc[side][1])); print("%s wheel bone moved by %.1f mm onto the fitted centre" % (side, (c - h).length * 1000)); eb.head = RWi @ c; eb.tail = RWi @ (c + Vector((sg * 0.12, 0, 0)))
bpy.ops.object.mode_set(mode='OBJECT'); bpy.ops.wm.save_as_mainfile(filepath=dst, compress=True); print("DONE")
