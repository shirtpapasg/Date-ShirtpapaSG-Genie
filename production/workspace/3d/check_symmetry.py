"""Measure how symmetric a jointed buddy's arms and legs are: joint positions and the outline of each part,
left against the mirrored right. Also reports which way the arm bone's Z turn goes. Usage: python3 -I check_symmetry.py MODEL.blend"""
import bpy, sys, math
import numpy as np
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1], use_scripts=False); bpy.context.view_layer.update()
rig = bpy.data.objects["RIG"]; worst = 0; cs = []
for n in ("Arm", "Leg"):
    hl = rig.matrix_world @ rig.pose.bones[n.lower() + ".L"].head; hr = rig.matrix_world @ rig.pose.bones[n.lower() + ".R"].head
    c = (hl.x + hr.x) / 2; cs.append(c)
    P = {s: np.array([(bpy.data.objects[n + s].matrix_world @ v.co)[:] for v in bpy.data.objects[n + s].data.vertices]) for s in (".L", ".R")}
    R = P[".R"].copy(); R[:, 0] = 2 * c - R[:, 0]
    d_joint = max(abs(hl.y - hr.y), abs(hl.z - hr.z))
    d_box = max(np.abs(P[".L"].min(0) - R.min(0)).max(), np.abs(P[".L"].max(0) - R.max(0)).max())
    worst = max(worst, d_joint, d_box)
    print(f"{n}: centre line x {c:.4f}; joints differ by {d_joint:.5f}; outlines differ by {d_box:.5f}")
worst = max(worst, abs(cs[0] - cs[1])); print(f"arm and leg centre lines differ by {abs(cs[0]-cs[1]):.5f}")
print("SYMMETRIC" if worst < 0.001 else "NOT SYMMETRIC", f"(largest difference {worst:.5f} of body height)")
pb = rig.pose.bones["arm.L"]; pb.rotation_mode = 'XYZ'; o = bpy.data.objects["Arm.L"]; h = rig.matrix_world @ pb.head
i = max(range(len(o.data.vertices)), key=lambda k: ((o.matrix_world @ o.data.vertices[k].co) - h).length)
x0 = (o.matrix_world @ o.data.vertices[i].co).x; pb.rotation_euler = (0, 0, math.radians(15)); bpy.context.view_layer.update()
print("arm.L +Z turns it", "outward" if (o.matrix_world @ o.data.vertices[i].co).x > x0 else "inward")
