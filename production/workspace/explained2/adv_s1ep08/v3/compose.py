import json,sys
from PIL import Image
B='shipwreck/bg/'; O='/home/user/ep8work/clips/'
def bg(n):
    im=Image.open(B+n+'.png').convert('RGBA'); w,h=im.size; th=int(w*9/16)
    if th<=h: im=im.crop((0,(h-th)//2,w,(h-th)//2+th))
    return im.resize((1920,1080),Image.LANCZOS)
def put(c,name,x,foot,h,flip=False):
    f=('bud8/' if name.split('_')[0] in ('pip','momo','basil') else 'gst8/')+name+'.png'
    im=Image.open(f).convert('RGBA'); bb=im.getbbox(); im=im.crop(bb); w=int(im.width*h/im.height); im=im.resize((w,h),Image.LANCZOS)
    if flip: im=im.transpose(Image.FLIP_LEFT_RIGHT)
    c.alpha_composite(im,(int(x-w/2),int(foot-h)))
SHOTS={
 'K1':('B1_boat_deck',[('kuya_jun_front',1380,1040,560),('pip_reach',620,1020,330),('momo_worried',900,1010,320),('basil_worried',1130,1000,330,True)]),
 'K2':('B2_cabin',[('okafor_kneel_work',1150,1000,520)]),
 'K3':('B1_boat_deck',[('arun_side',1250,1040,560),('pip_worried',760,1020,330)]),
 'K4':('B3_open_sea',[]),
 'K5':('B1_boat_deck',[('momo_stand',960,1020,380)]),
 'K6':('B1_boat_deck',[('arun_kneel_work',760,1040,420),('kuya_jun_kneel_work',1240,1040,440,True),('basil_explain',1600,1020,320,True)]),
 'K7':('B4_raft_crossing',[('lakshmi_front',700,1060,430),('bea_sit',960,1060,250),('paolo_sit',1120,1060,240),('leo_sit',1270,1060,230)]),
 'K8':('B4_raft_crossing',[('pip_worried',700,1050,300),('momo_worried',960,1050,290),('basil_worried',1220,1050,300,True)]),
 'K9':('B3_open_sea',[]),
 'K10':('B5_beach_rain',[('leo_crawl',700,1000,260),('lola_nena_front',1350,1010,480)]),
 'K11':('B5_beach_rain',[('momo_wave',620,1000,330),('bea_hand_up',1500,1010,380)]),
 'K12':('B6_open_sand',[('kuya_jun_side',1150,1030,560,True),('basil_explain',760,1020,330),('pip_worried',460,1010,310)]),
 'K13':('B7_beach_night',[('leo_arms_up',1250,1020,380),('lakshmi_side',1550,1030,470)]),
 'K14':('B7_beach_night',[('pip_worried',1100,1020,340,True),('momo_worried',800,1020,320),('basil_worried',1400,1010,330,True)]),
}
for k,(b,ps) in SHOTS.items():
    c=bg(b)
    for p in ps: put(c,*p)
    c.convert('RGB').save(O+k+'.png')
sheet=Image.new('RGB',(1920,1350)); ks=list(SHOTS)
for i,k in enumerate(ks): sheet.paste(Image.open(O+k+'.png').resize((480,270)),(480*(i%4),270*(i//4)))
sheet.save('/tmp/claude-0/s/012371132020/scratchpad/clip_starts.jpg',quality=85)
