#!/bin/bash
# P4 EP1 v4 (the cut-based director; prep_v4.sh first): full picture render on the shared lock with the chunks and the joined picture in RAM
# (/dev/shm/p4ep01v4/render), then the picture muxed with the LIVE file's audio stream copied bit for bit (p4ep01v2_fix.mp4 = the sound of
# c4ZDCAD2vPM / oVgwxdDzXqQ: script, voices, music and timing unchanged). Result: /dev/shm/p4ep01v4/p4ep01v4.mp4.
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); export RENDER_OUT=/dev/shm/p4ep01v4/render; mkdir -p $RENDER_OUT
flock /tmp/explained_render.lock bash -c 'for i in 1 2 3 4; do node render.js 1 3 >> /dev/shm/p4ep01v4/render_v4.log 2>&1 && break; echo "retry $i" >> /dev/shm/p4ep01v4/render_v4.log; sleep 5; done
  ffmpeg -y -loglevel error -i $RENDER_OUT/video_p1.mp4 -i p4ep01v2_fix.mp4 -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart /dev/shm/p4ep01v4/p4ep01v4.mp4 && rm -rf $RENDER_OUT/chunks_p1 $RENDER_OUT/video_p1.mp4
  df -BM --output=avail / | tail -1 >> /dev/shm/p4ep01v4/render_v4.log; echo FINISHED >> /dev/shm/p4ep01v4/render_v4.log'
