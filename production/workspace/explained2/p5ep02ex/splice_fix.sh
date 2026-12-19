#!/bin/bash
# re-render 115-135 s and 150-155 s (the restaged ride shots) and splice them into the first render by frame count (each render chunk starts on a keyframe)
set -e; cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/p5ep02ex/render; R=$RENDER_OUT; F=/dev/shm/p5ep02ex/p5ep02_ex.mp4; mkdir -p $R
node render.js 1 3 115 135 >> out/render_fix.log 2>&1; node render.js 1 3 150 155 >> out/render_fix.log 2>&1
rm -rf $R/clipchunks $R/seg; mkdir -p $R/seg
ffmpeg -y -loglevel error -i $F -map 0:v -c copy $R/orig_v.mp4
ffmpeg -y -loglevel error -i $R/orig_v.mp4 -c copy -f segment -segment_frames 6900,8100,9000,9300 -reset_timestamps 1 $R/seg/s%03d.mp4
printf "file '%s'\n" $R/seg/s000.mp4 $R/clip_115_v.mp4 $R/seg/s002.mp4 $R/clip_150_v.mp4 $R/seg/s004.mp4 > $R/list.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $R/list.txt -c copy $R/video_p1.mp4
for f in $R/seg/s000.mp4 $R/clip_115_v.mp4 $R/seg/s002.mp4 $R/clip_150_v.mp4 $R/seg/s004.mp4 $R/video_p1.mp4; do echo "$f $(ffprobe -v error -count_packets -select_streams v:0 -show_entries stream=nb_read_packets -of csv=p=0 $f)"; done
mv $F /dev/shm/p5ep02ex/p5ep02_ex_v1.mp4
./finish.sh 1; rm -rf $R/seg $R/orig_v.mp4 $R/clip_*; rm -f $R/video_p1.mp4; echo SPLICED
