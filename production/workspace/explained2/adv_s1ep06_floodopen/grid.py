import sys,glob
from PIL import Image
d=sys.argv[1]; cols=int(sys.argv[2]) if len(sys.argv)>2 else 3
fs=sorted(glob.glob(d+'/f_*.jpg')); ims=[Image.open(f) for f in fs]; w,h=ims[0].size; rows=(len(ims)+cols-1)//cols
g=Image.new('RGB',(w*cols,h*rows))
for i,im in enumerate(ims): g.paste(im,((i%cols)*w,(i//cols)*h))
g.save(d+'/grid.jpg',quality=85); print(g.size,len(ims))
