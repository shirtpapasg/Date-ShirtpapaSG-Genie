#!/bin/bash
# redo.sh <frame0> [frame0 ...]: re-render only the named 300-frame chunks (their first frames), then join, mux and check again (finish.sh),
# make the slate if missing, and the full file (make_full.sh). Queues on the shared render lock.
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g) RENDER_OUT=/dev/shm/adv_s1ep06/render FINAL=/dev/shm/adv_s1ep06
for f in "$@"; do rm -f $RENDER_OUT/chunks_p1/c_$(printf %06d $f).mp4; done
flock /tmp/explained_render.lock bash -c 'node render.js 1 3 >> out/render.log 2>&1; ./finish.sh 1 > out/finish.log 2>&1; [ -f $FINAL/slate.mp4 ] || node make_slate.js 18 >> out/finish.log 2>&1; ./make_full.sh >> out/finish.log 2>&1; echo FINISHED >> out/finish.log'
