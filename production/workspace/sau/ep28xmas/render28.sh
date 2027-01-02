#!/bin/bash
# ep28xmas/render28.sh [list]: render EP28 and its Shorts (or the list, e.g. "ep28x") with render_all.sh at 60 fps.
# The root disk is small: every big output (parts, the silent video, the final mp4) is a link into /dev/shm/ep28xmas, made again before
# each render (render_all.sh deletes the part links when it is done). One render at a time: the shared lock /tmp/explained_render.lock.
set -e; cd "$(dirname "$0")"; D=/dev/shm/ep28xmas; mkdir -p $D
# Chromium keeps its shared-memory files and profiles in TMPDIR (about 300 MB while 4 workers run): keep them off the small root disk.
export TMPDIR=$D/tmp; mkdir -p $TMPDIR
for V in ep28x short1 short2; do for f in $V.mp4 ${V}_noaudio.mp4 ${V}_part0.mp4 ${V}_part1.mp4 ${V}_part2.mp4 ${V}_part3.mp4; do
  if [ -L $f ] || [ ! -e $f ]; then ln -sfn $D/$f $f; else echo "$f is a real file on the root disk: move it to $D first"; exit 1; fi; done; done
flock /tmp/explained_render.lock ../render_all.sh ep28xmas "${1:-ep28x short1 short2}"
rm -f $D/*_part*.mp4 $D/*_noaudio.mp4; rm -rf $TMPDIR
