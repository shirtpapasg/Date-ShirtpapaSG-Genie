#!/bin/bash
# ep28xmas/render25.sh [list]: render EP25 (Christmas, folder ep28xmas) and its Shorts at 60 fps (or the list, e.g. "ep28x").
# Another render may run at the same time, so this uses at most half the cores: 2 workers, nice 10. The frames go out in chunks of about
# 3000 (50 s); a chunk already rendered in full is kept, so after a restart the same command carries on where it stopped.
# Big files live on disk in /home/user/render_store/ep28xmas (linked from /dev/shm/ep28xmas); the finished videos (voice loudness-matched,
# word sounds and the sound layer at half level, then a two-pass loudness pass to -16 LUFS / -1.5 dBTP, picture copied) go to
# /home/user/render_store/ep28xmas_fix (linked from /dev/shm/ep28xmas_fix). Parts are deleted as soon as each video is joined.
set -e; cd "$(dirname "$0")"; S=$(cd .. && pwd); FPS=60; CH=3000
R=/home/user/render_store/ep28xmas; F=/home/user/render_store/ep28xmas_fix; mkdir -p $R $F; ln -sfn $R /dev/shm/ep28xmas; ln -sfn $F /dev/shm/ep28xmas_fix
export TMPDIR=$R/tmp; mkdir -p $TMPDIR; export NODE_PATH=$(npm root -g)
frames() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" 2>/dev/null || echo 0; }
one() { V=$1; W=$2; H=$3
  END=$(python3 -c "import json;print(json.load(open('${V}_tl.json'))['END'])"); NF=$(python3 -c "import math;print(math.ceil($END*$FPS))"); NC=$(( (NF + CH - 1) / CH ))
  for i in $(seq 0 $((NC-1))); do a=$((i*CH)); b=$(( (i+1)*CH < NF ? (i+1)*CH : NF )); P=$R/${V}_part$(printf %02d $i).mp4
    [ -f $P ] && [ "$(frames $P)" = "$((b-a))" ] && continue; echo "$a $b $P"; done > $R/${V}_todo.txt
  echo "$V: $NF frames, $(wc -l < $R/${V}_todo.txt) of $NC chunks to render"
  xargs -P 2 -L 1 sh -c 'nice -n 10 node '"$S"'/render.js '"$V"'_page.html "$2" $0 $1 '"$FPS $W $H"' > "$2.log" 2>&1' < $R/${V}_todo.txt
  for i in $(seq 0 $((NC-1))); do a=$((i*CH)); b=$(( (i+1)*CH < NF ? (i+1)*CH : NF )); P=$R/${V}_part$(printf %02d $i).mp4
    [ "$(frames $P)" = "$((b-a))" ] || { echo "$V: chunk $i has $(frames $P) of $((b-a)) frames: run again"; exit 1; }; echo "file '$P'"; done > $R/${V}_parts.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $R/${V}_parts.txt -c copy $R/${V}_noaudio.mp4
  ffmpeg -loglevel error -y -i $R/${V}_noaudio.mp4 -i ${V}_voice.wav -i ${V}_sfx.wav -filter_complex "[1:a]aresample=48000,loudnorm=I=-16:TP=-1.5,aresample=48000[v];[2:a]aresample=48000,volume=0.5[s];[v][s]amix=inputs=2:duration=first:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $R/$V.mp4
  rm -f $R/${V}_part*.mp4 $R/${V}_part*.mp4.log $R/${V}_noaudio.mp4
  J=$(ffmpeg -hide_banner -i $R/$V.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.dumps(json.loads(t[t.rindex('{'):])))")
  P=$(python3 -c "import json,sys;j=json.loads(sys.argv[1]);print('measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'%(j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset']))" "$J")
  ffmpeg -loglevel error -y -i $R/$V.mp4 -af "loudnorm=I=-16:TP=-1.5:LRA=11:$P:linear=true,aresample=48000" -c:v copy -c:a aac -b:a 192k -movflags +faststart $F/$V.mp4 && rm -f $R/$V.mp4
  echo "$V -> $F/$V.mp4"; ffprobe -hide_banner $F/$V.mp4 2>&1 | grep -E "Duration|Stream"; }
for V in ${1:-ep28x short1 short2}; do case $V in short*) one $V 1080 1920;; *) one $V 1920 1080;; esac; done; rm -rf $TMPDIR; echo RENDER_DONE
