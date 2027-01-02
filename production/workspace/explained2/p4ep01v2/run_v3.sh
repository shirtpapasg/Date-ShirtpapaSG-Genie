#!/bin/bash
# P4 EP1 v3 (the teacher's 28 Nov rules; the director pass, out/prep_v3.sh first): full picture render on the shared lock with the chunks and
# the joined picture in RAM (/dev/shm/p4ep01v3/render), then the picture muxed with the LIVE file's audio stream copied bit for bit
# (p4ep01v2_fix.mp4 = c4ZDCAD2vPM: script, voices, music and timing unchanged). Result: /dev/shm/p4ep01v3/p4ep01v3.mp4.
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); export RENDER_OUT=/dev/shm/p4ep01v3/render; mkdir -p $RENDER_OUT
flock /tmp/explained_render.lock bash -c 'for i in 1 2 3 4; do node render.js 1 3 >> out/render_v3.log 2>&1 && break; echo "retry $i" >> out/render_v3.log; sleep 5; done
  ffmpeg -y -loglevel error -i $RENDER_OUT/video_p1.mp4 -i p4ep01v2_fix.mp4 -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart /dev/shm/p4ep01v3/p4ep01v3.mp4 && rm -rf $RENDER_OUT/chunks_p1 $RENDER_OUT/video_p1.mp4
  df -BM --output=avail / | tail -1 >> out/render_v3.log; echo FINISHED >> out/render_v3.log'
