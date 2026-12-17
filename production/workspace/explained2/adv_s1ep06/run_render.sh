#!/bin/bash
# Adventure S1 EP6 "Seven Days to the Swarm" (the 2D build; the story body, without the series intro), the full episode render (1 Dec 2026; CRF 19, about 14 MB a minute). Queue on the shared lock (another helper renders too);
# chunks and the joined video in RAM (RENDER_OUT=/dev/shm/adv_s1ep06/render: the disk is tight, keep >= 3 GB free); then finish.sh
# (mux with out/mix_p1.wav, srt, decode / loudness / true-peak checks) -> /dev/shm/adv_s1ep06/adv_s1ep06.mp4; the chunks deleted at once
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/adv_s1ep06/render FINAL=/dev/shm/adv_s1ep06; mkdir -p $RENDER_OUT
flock /tmp/explained_render.lock bash -c 'for i in 1 2 3; do node render.js 1 3 >> out/render.log 2>&1 && break; echo "retry $i" >> out/render.log; sleep 5; done; ./finish.sh 1 > out/finish.log 2>&1; echo FINISHED >> out/finish.log'
