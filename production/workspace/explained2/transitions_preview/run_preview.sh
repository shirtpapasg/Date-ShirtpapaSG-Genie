#!/bin/bash
# run_preview.sh: the transition kit's preview (about 35 s, 1920x1080, 30 fps, with sound) -> /dev/shm/trx_preview/transitions_preview.mp4.
# One render at a time (the shared lock; another helper may be rendering); chunks in RAM; the disk is tight (keep >= 3 GB free on /).
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/trx_preview/render; F=/dev/shm/trx_preview; mkdir -p $RENDER_OUT /dev/shm/trx_preview/out
flock /tmp/explained_render.lock bash -c 'rm -rf $RENDER_OUT/pv_chunks; node render_preview.js 3 > out/render.log 2>&1'
node preview_song.js > out/song.log 2>&1 || { cat out/song.log; exit 1; }
ffmpeg -y -loglevel error -i $RENDER_OUT/pv_video.mp4 -i out/pv_mix.wav -c:v copy -af lowpass=f=15000:p=2,alimiter=limit=0.62:attack=1:release=60:level=disabled -c:a aac -b:a 192k -movflags +faststart -shortest $F/transitions_preview.mp4
rm -rf $RENDER_OUT/pv_chunks $RENDER_OUT/pv_video.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 $F/transitions_preview.mp4
ffmpeg -hide_banner -i $F/transitions_preview.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
