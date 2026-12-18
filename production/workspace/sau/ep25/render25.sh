#!/bin/bash
# ep25/render25.sh [list]: render EP26 (the Sun; folder ep25) v2 (the Socratic rewrite, 17 Dec 2026) and its Shorts (or the list, e.g. "ep25") at 60 fps, then a
# two-pass loudness pass (as ep23/render23.sh) into /dev/shm/ep25_fix. Another render may run at the same time: this one uses 2 workers
# (half the 4 cores) at nice 10 and no shared lock. Every big output is a link into /dev/shm/ep25 (-> /home/user/render_store/ep25).
set -e; cd "$(dirname "$0")"; D=/dev/shm/ep25; F=/dev/shm/ep25_fix; mkdir -p $D $F; FPS=60; export NODE_PATH=$(npm root -g)
export TMPDIR=$D/tmp; mkdir -p $TMPDIR   # Chromium's shared-memory files and profiles, off the small root disk
one() { V=$1; W=$2; H=$3; N=2
  for f in $V.mp4 ${V}_noaudio.mp4 ${V}_part0.mp4 ${V}_part1.mp4; do if [ -L $f ] || [ ! -e $f ]; then ln -sfn $D/$f $f; else echo "$f is a real file: move it to $D first"; exit 1; fi; done
  END=$(python3 -c "import json;print(json.load(open('${V}_tl.json'))['END'])"); NF=$(python3 -c "import math;print(math.ceil($END*$FPS))"); CH=$(( (NF + N - 1) / N ))
  for i in $(seq 0 $((N-1))); do a=$((i*CH)); b=$(( (i+1)*CH < NF ? (i+1)*CH : NF )); nice -n 10 node ../render.js ${V}_page.html ${V}_part$i.mp4 $a $b $FPS $W $H > $D/${V}_log$i.txt 2>&1 & done; wait
  for i in $(seq 0 $((N-1))); do echo "file '${V}_part$i.mp4'"; done > $D/${V}_parts.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $D/${V}_parts.txt -c copy ${V}_noaudio.mp4
  nice -n 10 ffmpeg -loglevel error -y -i ${V}_noaudio.mp4 -i ${V}_voice.wav -i ${V}_sfx.wav -filter_complex "[1:a]aresample=48000,loudnorm=I=-16:TP=-1.5,aresample=48000[v];[2:a]aresample=48000,volume=0.5[s];[v][s]amix=inputs=2:duration=first:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest ${V}.mp4
  rm -f $D/${V}_part*.mp4 $D/${V}_noaudio.mp4
  # the last two-pass loudness pass (whole mix to -16 LUFS integrated, -1.5 dBTP; picture copied)
  J=$(ffmpeg -hide_banner -i $D/$V.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.dumps(json.loads(t[t.rindex('{'):])))")
  P=$(python3 -c "import json,sys;j=json.loads(sys.argv[1]);print('measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'%(j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset']))" "$J")
  ffmpeg -loglevel error -y -i $D/$V.mp4 -af "loudnorm=I=-16:TP=-1.5:LRA=11:$P:linear=true,aresample=48000" -c:v copy -c:a aac -b:a 192k -movflags +faststart $F/$V.mp4 && echo "$V -> $F/$V.mp4"; }
for V in ${1:-ep25 short1 short2}; do case $V in short*) one $V 1080 1920;; *) one $V 1920 1080;; esac; done; rm -rf $TMPDIR; echo RENDER_DONE
