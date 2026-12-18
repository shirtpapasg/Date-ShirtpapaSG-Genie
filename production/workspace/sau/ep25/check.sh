#!/bin/bash
# ep25/check.sh [videos]: decode every mp4 end to end, compare frame counts with the timelines, loudness, and a contact sheet
# (1 frame every 5 s) per video: /dev/shm/ep25/sheet_<video>.jpg. The videos are 60 fps: the expected frame count is END x 60.
# 17 Dec 2026 (v2): checks the final files, after the loudness pass: /dev/shm/ep25_fix/<video>.mp4.
cd "$(dirname "$0")"; FX=/dev/shm/ep25_fix
for V0 in ${1:-ep25 short1 short2}; do V=$V0; M=$FX/$V.mp4
  [ -f $M ] || { echo "$M missing"; continue; }
  E=$(ffmpeg -v error -i $M -f null - 2>&1 | head -3); [ -z "$E" ] && echo "$V decodes end to end: OK" || echo "$V DECODE ERRORS: $E"
  N=$(ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames -of csv=p=0 $M)
  X=$(python3 -c "import json,math;print(math.ceil(json.load(open('${V}_tl.json'))['END']*60))")
  D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $M); S=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 $M)
  R=$(ffprobe -v error -select_streams v:0 -show_entries stream=r_frame_rate,avg_frame_rate -of csv=p=0 $M)
  L=$(ffmpeg -i $M -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1 | xargs)
  echo "$V: $S, fps $R, ${D}s, frames $N (expected $X), $L, $(du -h $M | cut -f1)"
  case $V in short*) W=216; C=6;; *) W=384; C=8;; esac
  RW=$(python3 -c "import math;print(math.ceil(math.ceil($D/5)/$C))")
  ffmpeg -v error -y -i $M -vf "fps=1/5,scale=$W:-1,tile=${C}x${RW}" -frames:v 1 -q:v 4 /dev/shm/ep25/sheet_$V.jpg && echo "  contact sheet: /dev/shm/ep25/sheet_$V.jpg"
done
