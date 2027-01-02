#!/bin/bash
# run_preview.sh [set]: the transition kit's preview (1920x1080, 30 fps, with sound). set 1 (default): Styles A / B / C ->
# /dev/shm/trx_preview/transitions_preview.mp4; set 2: the theme styles Heat / Zap / Flow -> /dev/shm/trx_preview/transitions_preview2.mp4.
# One render at a time (the shared lock; another helper may be rendering); chunks in RAM; the disk is tight (keep >= 3 GB free on /).
cd "$(dirname "$0")"; export PVSET=${1:-1} NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/trx_preview/render; F=/dev/shm/trx_preview; mkdir -p $RENDER_OUT /dev/shm/trx_preview/out
PRE=pv; NAME=transitions_preview; [ "$PVSET" != 1 ] && PRE=pv$PVSET && NAME=transitions_preview$PVSET; export PRE
flock /tmp/explained_render.lock bash -c 'rm -rf $RENDER_OUT/${PRE}_chunks; node render_preview.js 3 > out/render$PVSET.log 2>&1'
node preview_song.js > out/song$PVSET.log 2>&1 || { cat out/song$PVSET.log; exit 1; }
ffmpeg -y -loglevel error -i $RENDER_OUT/${PRE}_video.mp4 -i out/${PRE}_mix.wav -c:v copy -af lowpass=f=15000:p=2,alimiter=limit=0.62:attack=1:release=60:level=disabled -c:a aac -b:a 192k -movflags +faststart -shortest $F/$NAME.mp4
rm -rf $RENDER_OUT/${PRE}_chunks $RENDER_OUT/${PRE}_video.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 $F/$NAME.mp4
ffmpeg -hide_banner -i $F/$NAME.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
