#!/bin/bash
# ep26/render26.sh [list]: render EP27 "Dengue" (folder ep26, the v2 Socratic rebuild) and its two Shorts (or the list, e.g. "short1")
# at 60 fps, then a two-pass loudness pass into /dev/shm/ep26_fix (-> /home/user/render_store/ep26_fix): about -16 LUFS, peaks
# at most -1.5 dBTP. From ep24/render24.sh (94caf63e). The machine is shared: two workers at nice 19, every ffmpeg on 2 threads.
# /dev/shm/ep26 and /dev/shm/ep26_fix are links to /home/user/render_store (on disk), so /dev/shm itself stays empty; Chromium's
# temporary files go to $D/tmp. A part whose browser is killed resumes from the first missing frame in a new chunk (up to 5 tries),
# and a video is only mixed when it has every frame. RENDER26_LIB=1 loads the functions only.
set -e; cd "$(dirname "${BASH_SOURCE[0]}")"; D=/dev/shm/ep26; F=/dev/shm/ep26_fix; mkdir -p $D $F; FPS=60; export NODE_PATH=$(npm root -g)
export TMPDIR=$D/tmp; mkdir -p $TMPDIR
FF="nice -n 19 ffmpeg -threads 2"
frames() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" 2>/dev/null | head -1; }
part() {   # V i a b W H: frames [a, b) of V into chunks $D/V_part<i>_<k>.mp4, listed in $D/V_chunks<i>.txt
  local V=$1 i=$2 a=$3 b=$4 W=$5 H=$6 k=0 n out; : > $D/${V}_chunks$i.txt; : > $D/${V}_log$i.txt
  while [ $a -lt $b ] && [ $k -lt 5 ]; do out=$D/${V}_part${i}_$k.mp4
    nice -n 19 node render26.js ${V}_page.html $out $a $b $FPS $W $H >> $D/${V}_log$i.txt 2>&1 || echo "chunk $k stopped early" >> $D/${V}_log$i.txt
    while pgrep -f -- "$out" > /dev/null; do sleep 2; done   # its encoder may still be closing the file
    n=$(frames $out); n=${n:-0}; if [ "$n" -gt 0 ] 2>/dev/null; then echo "file '$out'" >> $D/${V}_chunks$i.txt; a=$((a + n)); fi; k=$((k + 1)); done
  if [ $a -ge $b ]; then echo "part $i done" >> $D/${V}_log$i.txt; else echo "part $i FAILED at frame $a" | tee -a $D/${V}_log$i.txt; return 1; fi; }
finish() {   # V NF list...: join the chunk lists, check every frame is there, add the voice and the sound, then the loudness pass into $F
  local V=$1 NF=$2 n J P; shift 2; cat "$@" > $D/${V}_parts.txt
  $FF -loglevel error -y -f concat -safe 0 -i $D/${V}_parts.txt -c copy $D/${V}_noaudio.mp4
  n=$(frames $D/${V}_noaudio.mp4); [ "$n" = "$NF" ] || { echo "$V has $n frames, expected $NF: not mixed"; return 1; }
  $FF -loglevel error -y -i $D/${V}_noaudio.mp4 -i ${V}_voice.wav -i ${V}_sfx.wav -filter_complex "[1:a]aresample=48000,loudnorm=I=-16:TP=-1.5,aresample=48000[v];[2:a]aresample=48000,volume=0.5[s];[v][s]amix=inputs=2:duration=first:normalize=0,aformat=sample_rates=48000:channel_layouts=stereo[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest $D/$V.mp4
  # the last two-pass loudness pass (whole mix to -16 LUFS integrated, -1.5 dBTP; picture copied)
  J=$($FF -hide_banner -i $D/$V.mp4 -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.dumps(json.loads(t[t.rindex('{'):])))")
  P=$(python3 -c "import json,sys;j=json.loads(sys.argv[1]);print('measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'%(j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset']))" "$J")
  $FF -loglevel error -y -i $D/$V.mp4 -af "loudnorm=I=-16:TP=-1.5:LRA=11:$P:linear=true,aresample=48000" -c:v copy -c:a aac -b:a 192k -movflags +faststart $F/$V.mp4 && echo "$V -> $F/$V.mp4"
  rm -f $(sed "s/^file '\(.*\)'$/\1/" $D/${V}_parts.txt) $D/${V}_noaudio.mp4; }
one() {   # V W H: two parts side by side, then finish
  local V=$1 W=$2 H=$3 N=2 END NF CH i a b pids=() p
  END=$(python3 -c "import json;print(json.load(open('${V}_tl.json'))['END'])"); NF=$(python3 -c "import math;print(math.ceil($END*$FPS))"); CH=$(( (NF + N - 1) / N ))
  for i in $(seq 0 $((N-1))); do a=$((i*CH)); b=$(( (i+1)*CH < NF ? (i+1)*CH : NF )); part $V $i $a $b $W $H & pids+=($!); done
  for p in "${pids[@]}"; do wait $p; done
  finish $V $NF $(for i in $(seq 0 $((N-1))); do echo $D/${V}_chunks$i.txt; done); }
[ "${RENDER26_LIB:-}" = 1 ] && return 0
for V in ${1:-ep26 short1 short2}; do case $V in short*) one $V 1080 1920;; *) one $V 1920 1080;; esac; done; rm -rf $TMPDIR; echo RENDER_DONE
