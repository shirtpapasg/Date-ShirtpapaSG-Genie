#!/bin/bash
# P4 EP3 v3 (the cut-based director; prep_v3.sh first): full picture render on the shared lock, chunks and the joined picture in RAM
# (/dev/shm/p4ep03v3/render). The SOUND: the live v2 file (8mQZiunF-W8, /dev/shm/p4ep03/p4ep03_v2.mp4) and its voice WAVs were in RAM and
# were wiped by the 28 Nov 13:12 UTC container restart, so its audio cannot be copied bit for bit. The soundtrack is rebuilt instead:
# make_voice.py re-recorded the 99 lines into /dev/shm/p4ep03/voice (same text and recipes; Kokoro is not bit-exact: line lengths within
# 16 ms, median 0), song.js mixed them at the COMMITTED timeline's times (tl_p1.json, cues_p1.json unchanged) -> out/mix_p1.wav, and it is
# encoded exactly as finish.sh does (15 kHz low-pass, AAC 192k). Result: /dev/shm/p4ep03v3/p4ep03_v3.mp4.
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); export RENDER_OUT=/dev/shm/p4ep03v3/render; mkdir -p $RENDER_OUT
flock /tmp/explained_render.lock bash -c 'for i in 1 2 3 4; do node render.js 1 3 >> /dev/shm/p4ep03v3/render_v3.log 2>&1 && break; echo "retry $i" >> /dev/shm/p4ep03v3/render_v3.log; sleep 5; done
  ffmpeg -y -loglevel error -i $RENDER_OUT/video_p1.mp4 -i out/mix_p1.wav -c:v copy -af lowpass=f=15000:p=2 -c:a aac -b:a 192k -movflags +faststart -shortest /dev/shm/p4ep03v3/p4ep03_v3.mp4 && rm -rf $RENDER_OUT/chunks_p1 $RENDER_OUT/video_p1.mp4
  df -BM --output=avail / | tail -1 >> /dev/shm/p4ep03v3/render_v3.log; echo FINISHED >> /dev/shm/p4ep03v3/render_v3.log'
