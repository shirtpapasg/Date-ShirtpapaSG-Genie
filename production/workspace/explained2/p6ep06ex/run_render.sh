#!/bin/bash
# P6 EP6 Explained (the full episode; built on P6 EP3 Explained's, itself on P5 EP21's) render (10 Dec 2026): the whole episode. Queue on the shared lock (another helper renders too);
# chunks and the joined video in RAM (RENDER_OUT=/dev/shm/p6ep06ex/render: the disk is tight, keep >= 3 GB free); then finish.sh
# (mux with out/mix_p1.wav, srt, decode / loudness / true-peak checks) -> /dev/shm/p6ep06ex/p6ep06_ex.mp4; the chunks deleted at once
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/p6ep06ex/render FINAL=/dev/shm/p6ep06ex; mkdir -p $RENDER_OUT
flock /tmp/explained_render.lock bash -c 'for i in 1 2 3; do node render.js 1 3 >> out/render.log 2>&1 && break; echo "retry $i" >> out/render.log; sleep 5; done; rm -rf $RENDER_OUT/chunks_p1; ./finish.sh 1 > out/finish.log 2>&1; rm -f $RENDER_OUT/video_p1.mp4; echo FINISHED >> out/finish.log'
