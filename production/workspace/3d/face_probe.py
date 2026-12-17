"""Print a map of the dark painted features on the front of a generated buddy's head
(rows = height, columns = left-right), to locate eyes and mouth by measurement.
Usage: python3 -I face_probe.py MODEL.blend"""
import bpy, sys, numpy as np
bpy.ops.wm.open_mainfile(filepath=sys.argv[-1])
o=next(x for x in bpy.data.objects if x.type=='MESH'); me=o.data; M=o.matrix_world
im=next(n.image for n in me.materials[0].node_tree.nodes if n.type=='TEX_IMAGE' and n.image); W,H=im.size
px=np.array(im.pixels[:],dtype=np.float32).reshape(H,W,4); uv=me.uv_layers.active.data
P=np.array([M@v.co for v in me.vertices]); print('bbox',P.min(0).round(2),P.max(0).round(2))
fr=P[(P[:,2]>0.5)]; print('head front ymin',fr[:,1].min().round(3))
pts=[]
for l in me.loops:
    p=P[l.vertex_index]
    if p[2]<0.45 or p[1]>fr[:,1].min()+0.12: continue
    u,v=uv[l.index].uv; c=px[int(v%1*(H-1)),int(u%1*(W-1)),:3]
    if c.sum()<0.6: pts.append(p)
D=np.array(pts); print('dark',len(D))
zb=np.arange(0.45,0.95,0.02); xb=np.arange(-0.3,0.31,0.03)
h,_,_=np.histogram2d(D[:,2],D[:,0],bins=[zb,xb])
for i in range(len(zb)-2,-1,-1): print(f'{zb[i]:.2f}',''.join(f'{int(min(v,99)):3d}' for v in h[i]))
print('     ',''.join(f'{x*100:3.0f}' for x in xb[:-1]))
