#!/bin/bash
# ep26/check.sh [videos]: for each render in /dev/shm/ep26_fix (-> /home/user/render_store/ep26_fix): decode end to end, compare the
# frame count with the timeline (60 fps: END x 60), size and rate, loudness (integrated LUFS and true peak) and a contact sheet
# (1 frame every 5 s): /dev/shm/ep26/sheet_<video>.jpg. Everything at nice 19 on 2 ffmpeg threads (the machine is shared).
cd "$(dirname "$0")"; F=/dev/shm/ep26_fix; FF="nice -n 19 ffmpeg -threads 2"
for V in ${1:-ep26 short1 short2}; do M=$F/$V.mp4
  [ -f $M ] || { echo "$M missing"; continue; }
  E=$($FF -v error -i $M -f null - 2>&1 | head -3); [ -z "$E" ] && echo "$V decodes end to end: OK" || echo "$V DECODE ERRORS: $E"
  N=$(nice -n 19 ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames -of csv=p=0 $M)
  X=$(python3 -c "import json,math;print(math.ceil(json.load(open('${V}_tl.json'))['END']*60))")
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $M); S=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 $M)
  R=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate -of csv=p=0 $M)
  L=$($FF -nostats -i $M -af ebur128=peak=true -f null - 2>&1 | sed -n '/Summary/,$p' | grep -E "I:|Peak:" | xargs)
  echo "$V: $S, fps $R, ${D}s, frames $N (expected $X), $L, $(du -h $M | cut -f1)"
  case $V in short*) W=216; C=6;; *) W=384; C=8;; esac
  RW=$(python3 -c "import math;print(math.ceil(math.ceil($D/5)/$C))")
  $FF -v error -y -i $M -vf "fps=1/5,scale=$W:-1,tile=${C}x${RW}" -frames:v 1 -q:v 4 /dev/shm/ep26/sheet_$V.jpg && echo "  contact sheet: /dev/shm/ep26/sheet_$V.jpg"
done
