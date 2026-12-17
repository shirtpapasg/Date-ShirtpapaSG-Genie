import glob, numpy as np, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter
D='/home/user/render_scratch/intro/ds/'; O='/home/user/render_scratch/intro/fix/'
fs=sorted(glob.glob(D+'f_*.png'))
st=np.stack([np.asarray(Image.open(fs[k]).convert('RGB')).astype(int) for k in range(6,18)])
L=st.sum(3); plate=np.take_along_axis(st,L.argmax(0)[None,...,None],0)[0]   # brightest pixel of 11.75-12.21 s: background without the moving arm
FONT=ImageFont.truetype('/home/user/Date-ShirtpapaSG-Genie/production/workspace/3d/glitch/fredoka-700.ttf',118)
def title(scale, alpha):
    W,H=1300,360; t=Image.new('RGBA',(W,H),(0,0,0,0)); d=ImageDraw.Draw(t); s='DR SHORTCUT'
    bb=d.textbbox((0,0),s,font=FONT); x=(W-(bb[2]-bb[0]))//2-bb[0]; y=(H-(bb[3]-bb[1]))//2-bb[1]
    sh=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(sh).text((x+8,y+12),s,font=FONT,fill=(0,0,0,170),stroke_width=14,stroke_fill=(0,0,0,170))
    t.alpha_composite(sh.filter(ImageFilter.GaussianBlur(8)))
    d.text((x,y),s,font=FONT,fill=(235,55,40,255),stroke_width=12,stroke_fill=(255,255,255,255))
    d.text((x,y-4),s,font=FONT,fill=(250,90,70,255))
    d.text((x,y+3),s,font=FONT,fill=(225,45,32,255))
    t=t.rotate(7,resample=Image.BICUBIC,expand=False)
    if scale!=1: t=t.resize((max(1,int(W*scale)),max(1,int(H*scale))),Image.LANCZOS)
    if alpha<1: t.putalpha(t.getchannel('A').point(lambda v:int(v*alpha)))
    return t
for i,f in enumerate(fs):
    t=11.5+i/24; im=Image.open(f).convert('RGB')
    if i>=18 and t<12.95:
        a=np.asarray(im).astype(int); r,g,b=a[...,0],a[...,1],a[...,2]
        bright=((r>150)&(g<120)&(b<120))|((r>200)&(g>200)&(b>200))|((r>140)&(r-b>60))
        diff=np.abs(a-plate).sum(2)>45
        m=np.zeros(r.shape,bool); m[100:440,80:1220]=True
        m=m&bright&diff
        M=np.asarray(Image.fromarray((m*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(17)))
        im=Image.composite(Image.fromarray(plate.astype(np.uint8)),im,Image.fromarray(M).filter(ImageFilter.GaussianBlur(2)))
        u=(t-12.29)/0.14
        sc=0.3+0.85*min(1,max(0,u)) if u<1 else 1+0.05*math.exp(-(t-12.43)*14)*math.cos((t-12.43)*40)
        T=title(sc, min(1,max(0.0,u*1.5)))
        im=im.convert('RGBA'); im.alpha_composite(T,(640-T.width//2,275-T.height//2)); im=im.convert('RGB')
    im.save(O+'g_%03d.png'%i)
print('done',len(fs))
