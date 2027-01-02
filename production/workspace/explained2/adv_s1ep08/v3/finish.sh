#!/bin/bash
# EP8 v3: render 3 parts in parallel, join, add audio, put the series intro after the hook.
set -e; cd /home/user/ep8work/v3
exec 9>/tmp/explained_render.lock; flock 9
[ -f /home/user/ep8work/adv_s1ep08_v3_full.mp4 ] && cp -n /home/user/ep8work/adv_s1ep08_v3_full.mp4 /home/user/ep8work/adv_s1ep08_v3_full_before_$(date -u +%m%d_%H%M).mp4   # never overwrites an older copy
mkdir -p /dev/shm/ep8v3
python3 build3.py plan
python3 build3.py audio
for p in 0 1 2; do python3 build3.py render $p 3 > render$p.log 2>&1 & done; wait
printf "file '/dev/shm/ep8v3/part0.mp4'\nfile '/dev/shm/ep8v3/part1.mp4'\nfile '/dev/shm/ep8v3/part2.mp4'\n" > /dev/shm/ep8v3/parts.txt
ffmpeg -v error -y -f concat -safe 0 -i /dev/shm/ep8v3/parts.txt -c copy /dev/shm/ep8v3/story_v.mp4
IA=$(python3 -c "import json;print(json.load(open('plan.json'))['intro_at'])")
ffmpeg -v error -y -i /dev/shm/ep8v3/story_v.mp4 -i story.wav -i /home/user/ep8work/_intro.mp4 -filter_complex "
[0:v]split[v1][v2];[1:a]asplit[a1][a2];
[v1]trim=0:$IA,setpts=PTS-STARTPTS[va];[a1]atrim=0:$IA,asetpts=PTS-STARTPTS[aa];
[v2]trim=start=$IA,setpts=PTS-STARTPTS[vc];[a2]atrim=start=$IA,asetpts=PTS-STARTPTS[ac];
[2:v]fps=60,scale=1920:1080,setsar=1,format=yuv420p[vb];[2:a]aresample=48000,aformat=channel_layouts=stereo[ab];
[va][aa][vb][ab][vc][ac]concat=n=3:v=1:a=1[v][a0];[a0]loudnorm=I=-16:TP=-2.5:LRA=11,aresample=48000[a]" \
 -map "[v]" -map "[a]" -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart /home/user/ep8work/adv_s1ep08_v3_full.mp4
echo "DONE $(date -u +%H:%M)"
