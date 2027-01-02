#!/bin/bash
# Adventure S1 EP5 "The Fuzz That Ate the Island", the full 2D episode render (17 Dec 2026; CRF 19, 60 fps). Queue on the shared lock
# (the EP6 builder renders too: one render at a time); chunks and the joined video in RAM (RENDER_OUT=/dev/shm/adv_s1ep05/render; keep
# >= 3 GB free on /); then finish.sh (the body: mux with out/mix_p1.wav; the 18 s intro placeholder; the joined full file; srt; decode /
# loudness / true-peak checks) -> /dev/shm/adv_s1ep05/adv_s1ep05_body.mp4 and adv_s1ep05_full.mp4; the chunks deleted at once
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/adv_s1ep05/render FINAL=/dev/shm/adv_s1ep05; mkdir -p $RENDER_OUT
flock /tmp/explained_render.lock bash -c 'for i in 1 2 3; do node render.js 1 ${WORKERS:-3} >> out/render.log 2>&1 && break; echo "retry $i" >> out/render.log; sleep 5; done; rm -rf $RENDER_OUT/chunks_p1; ./finish.sh 1 > out/finish.log 2>&1; echo FINISHED >> out/finish.log'
