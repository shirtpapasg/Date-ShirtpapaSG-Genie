#!/bin/bash
# P5 EP19 Explained (the full episode) render (3 Dec 2026): the whole episode. Queue on the shared lock (another helper renders too);
# chunks and the joined video under RENDER_OUT=/dev/shm/p5ep19ex_fix/render (18 Dec: /dev/shm/p5ep19ex_fix is a link to /home/user/render_store/
# p5ep19ex_fix on disk, made again here after a container restart wipes /dev/shm; two workers, WORKERS=n to change, as two other renders
# share the machine). Old chunks are deleted first:
# render.js reuses any chunk file it finds, so a left-over chunks_p1 would put old frames in the video (retries in one run still resume); then finish.sh
# (mux with out/mix_p1.wav, srt, decode / loudness / true-peak checks) -> /dev/shm/p5ep19ex_fix/p5ep19_ex.mp4; the chunks deleted at once
[ -e /dev/shm/p5ep19ex_fix ] || ln -s /home/user/render_store/p5ep19ex_fix /dev/shm/p5ep19ex_fix   # out/ and voice/ here link into it
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/p5ep19ex_fix/render FINAL=/dev/shm/p5ep19ex_fix; mkdir -p $RENDER_OUT
flock /tmp/explained_render.lock bash -c 'rm -rf $RENDER_OUT/chunks_p1; for i in 1 2 3; do nice -n 19 node render.js 1 ${WORKERS:-2} >> out/render.log 2>&1 && break; echo "retry $i" >> out/render.log; sleep 5; done; rm -rf $RENDER_OUT/chunks_p1; ./finish.sh 1 > out/finish.log 2>&1; rm -f $RENDER_OUT/video_p1.mp4; echo FINISHED >> out/finish.log'
