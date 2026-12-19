#!/bin/bash
# ep21m/render21m.sh [list]: render EP21 (Monsoon Surge) and its Shorts (or the list, e.g. "ep21m") with render_all.sh at 60 fps.
# The root disk is small: every big output (parts, the silent video, the final mp4) is a link into /dev/shm/ep21m, made again before
# each render (render_all.sh deletes the part links when it is done). One render at a time: the shared lock /tmp/explained_render.lock.
set -e; cd "$(dirname "$0")"; D=/dev/shm/ep21m; mkdir -p $D
# Chromium keeps its shared-memory files and profiles in TMPDIR (about 300 MB while 4 workers run): keep them off the small root disk.
export TMPDIR=$D/tmp; mkdir -p $TMPDIR
for V in ep21m short1 short2; do for f in $V.mp4 ${V}_noaudio.mp4 ${V}_part0.mp4 ${V}_part1.mp4 ${V}_part2.mp4 ${V}_part3.mp4; do
  if [ -L $f ] || [ ! -e $f ]; then ln -sfn $D/$f $f; else echo "$f is a real file on the root disk: move it to $D first"; exit 1; fi; done; done
flock /tmp/explained_render.lock ../render_all.sh ep21m "$1"
rm -f $D/*_part*.mp4 $D/*_noaudio.mp4; rm -rf $TMPDIR
# 17 Dec: a last two-pass loudness pass (whole mix to -16 LUFS integrated, -1.5 dBTP; picture copied), into /dev/shm/ep21m_fix.
F=/dev/shm/ep21m_fix; mkdir -p $F
for V in ${1:-ep21m short1 short2}; do [ -f $D/$V.mp4 ] || continue
  J=$(ffmpeg -hide_banner -i $D/$V.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.dumps(json.loads(t[t.rindex('{'):])))")
  P=$(python3 -c "import json,sys;j=json.loads(sys.argv[1]);print('measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'%(j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset']))" "$J")
  ffmpeg -loglevel error -y -i $D/$V.mp4 -af "loudnorm=I=-16:TP=-1.5:LRA=11:$P:linear=true,aresample=48000" -c:v copy -c:a aac -b:a 192k -movflags +faststart $F/$V.mp4 && echo "$V -> $F/$V.mp4"; done
