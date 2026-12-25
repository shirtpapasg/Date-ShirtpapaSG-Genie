cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep07/; export NODE_PATH=$(npm root -g); O=/tmp/claude-0/-home-user/f3e26637-45e3-500b-b0ae-6ea6bcb4a7b0/scratchpad/adv_ep07
node limbcheck.js > /dev/shm/adv_s1ep07/limb.txt 2>&1; tail -1 /dev/shm/adv_s1ep07/limb.txt
node ../kit/bubble_layout.js . 1 2>&1 | tail -1; python3 nudge_bubbles.py 2>&1 | tail -1
node ../kit/shot_check.js . out/shot_census.json .1 2>&1 | tail -1; python3 ../qa/shot_rules.py . out/shot_census.json --basil-set basil_ 2>&1 | grep -v "(+)\|(iv)" | tail -5
node textbox_check.js 2>&1 | tail -1
rm -rf /dev/shm/adv_s1ep07/sheet; node shotsheet.js /dev/shm/adv_s1ep07/sheet | tail -1; python3 sheet.py /dev/shm/adv_s1ep07/sheet 4 | tail -1
cd /dev/shm/adv_s1ep07; set -- $(cat limbshots.txt); for q in A:1 B:17 C:33 D:49; do python3 /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep07/ssheet.py sheet limb${q%%:*}.jpg 4 ${@:${q##*:}:16} >/dev/null; done
cd /home/user/Date-ShirtpapaSG-Genie/production/workspace/explained2/adv_s1ep07/
D=/dev/shm/adv_s1ep07/after; rm -rf $D
node ss.js $D boot='CB("c02")+3' climbers=34.65 hip='CB("c10")+1.5' rope='CB("c11")+1' seller='CB("c16")+3' group='CB("a01")+2' pip_box='CB("a07")+3' mug='CB("a10")+1' stroke='CB("a11")+3' siti='MK("howl")+2' staylow='CB("s02")+2' earth='CB("r04")+3.2' n1='CB("r05")+.2' n2='CB("r05")+1.4' n3='CB("r05")+2.6' n4='CB("r05")+4' marker='CB("r09")+3' flip='CB("r10")+2' pushback='LE("r11")-.3' k1='MK("drop")+.2' k2='MK("drop")+.75' k3='MK("drop")+1.1' k4='MK("drop")+1.4' ridge='MK("dawn")+2' descent='CB("x30")+2' piggy='CB("x28")+1' vandoor='MK("vandoor")+1.3' 2>&1 | tail -3
python3 - <<P
from PIL import Image
D="$D"; O="$O"
for n in "boot climbers hip rope seller group pip_box mug stroke siti staylow earth marker flip pushback ridge vandoor".split(): Image.open(f"{D}/{n}.jpg").save(f"{O}/{n}_after.png")
Image.open(f"{D}/piggy.jpg").save(f"{O}/piggyback_after.png")
def quad(names,out):
    ims=[Image.open(f"{D}/{n}.jpg").resize((960,540)) for n in names]; s=Image.new("RGB",(1920,1080)); [s.paste(im,((i%2)*960,(i//2)*540)) for i,im in enumerate(ims)]; s.save(f"{O}/{out}_after.png"); s.save(f"{D}/{out}.jpg")
quad(["n1","n2","n3","n4"],"needle"); quad(["k1","k2","k3","k4"],"karabiner")
P
python3 ssheet.py $D $D/all.jpg 4 boot climbers hip rope seller group pip_box mug stroke siti staylow earth marker flip pushback karabiner ridge descent piggy needle vandoor | tail -1
mkdir -p $O/sheets; rm -f $O/sheets/*; cp /dev/shm/adv_s1ep07/sheet/sheet_*.jpg $O/sheets/; cp $D/all.jpg $O/sheets/after_stills.jpg; for q in A B C D; do cp /dev/shm/adv_s1ep07/limb$q.jpg $O/sheets/inserts_$q.jpg; done; echo DONE
