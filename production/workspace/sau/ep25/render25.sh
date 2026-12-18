#!/bin/bash
# ep25/render25.sh [list]: render EP26 (the Sun; folder ep25) v2 (the Socratic rewrite, 17 Dec 2026) and its Shorts (or the list, e.g. "ep25") at 60 fps, then a
# two-pass loudness pass into /dev/shm/ep25_fix. Another render may run at the same time: this one uses 2 workers (half the 4 cores) and no
# shared lock. Every big output lives in /dev/shm/ep25 (-> /home/user/render_store/ep25).
# 18 Dec 2026 (checker fixes), as ep24/render24.sh v4: everything at nice 19, and every ffmpeg here and the encoders render.js starts (through
# $D/bin/ffmpeg) with -threads 2 (the machine is shared); a part whose browser is killed resumes from the first missing frame in a new chunk
# (up to 5 tries), and a video is only mixed when it has every frame; the sound is mixed once as a float WAV, then -16 LUFS and a
# 4x-oversampled limiter, and the final AAC file is measured: the limiter is lowered until its true peak is -1.6 dBTP or lower.
set -e; cd "$(dirname "${BASH_SOURCE[0]}")"; D=/dev/shm/ep25; F=${RENDER25_OUT:-/dev/shm/ep25_fix}; mkdir -p $D $F; FPS=60; export NODE_PATH=$(npm root -g)
mkdir -p $D/bin; printf '#!/bin/bash\n# -threads 2 just before the output file (the last argument)\nn=$#; exec /usr/bin/ffmpeg "${@:1:n-1}" -threads 2 "${!n}"\n' > $D/bin/ffmpeg
chmod +x $D/bin/ffmpeg; export PATH=$D/bin:$PATH
export TMPDIR=$D/tmp; mkdir -p $TMPDIR   # Chromium's shared-memory files and profiles, off the small root disk
frames() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" 2>/dev/null | head -1; }
part() {   # V i a b W H: frames [a, b) of V into chunks $D/V_part<i>_<k>.mp4, listed in $D/V_chunks<i>.txt
  local V=$1 i=$2 a=$3 b=$4 W=$5 H=$6 k=0 n out; : > $D/${V}_chunks$i.txt; : > $D/${V}_log$i.txt
  while [ $a -lt $b ] && [ $k -lt 5 ]; do out=$D/${V}_part${i}_$k.mp4
    nice -n 19 node ../render.js ${V}_page.html $out $a $b $FPS $W $H >> $D/${V}_log$i.txt 2>&1 || echo "chunk $k stopped early" >> $D/${V}_log$i.txt
    while pgrep -f -- "$out" > /dev/null; do sleep 2; done   # its encoder may still be closing the file
    n=$(frames $out); n=${n:-0}; if [ "$n" -gt 0 ] 2>/dev/null; then echo "file '$out'" >> $D/${V}_chunks$i.txt; a=$((a + n)); fi; k=$((k + 1)); done
  if [ $a -ge $b ]; then echo "part $i done" >> $D/${V}_log$i.txt; else echo "part $i FAILED at frame $a" | tee -a $D/${V}_log$i.txt; return 1; fi; }
finish() {   # V NF list...: join the chunk lists, check every frame is there, add the voice and the sound, then the loudness pass into $F
  local V=$1 NF=$2 n; shift 2; cat "$@" > $D/${V}_parts.txt
  nice -n 19 ffmpeg -loglevel error -y -f concat -safe 0 -i $D/${V}_parts.txt -c copy $D/${V}_noaudio.mp4
  n=$(frames $D/${V}_noaudio.mp4); [ "$n" = "$NF" ] || { echo "$V has $n frames, expected $NF: not mixed"; return 1; }
  master $V $D/${V}_noaudio.mp4
  rm -f $(sed "s/^file '\(.*\)'$/\1/" $D/${V}_parts.txt) $D/${V}_noaudio.mp4; }
master() {   # V VIDEO: the voice and the sound mixed (float WAV), then -16 LUFS and a true-peak limiter, with VIDEO's picture, into $F/V.mp4
  # 18 Dec 2026 (round 2): -shortest (ffmpeg 6.1) sometimes cut the last 1-2 frames (round 1: ep25 25604 of 25605, short2 3042 of 3044;
  # round 2: short1 3076 of 3077). Now the sound is padded (apad) and the file is cut at the picture's own length (-t), so every frame stays.
  local V=$1 VID=$2 J P L=0.75 k I TP VD; VD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $VID)
  nice -n 19 ffmpeg -loglevel error -y -i ${V}_voice.wav -i ${V}_sfx.wav -filter_complex "[0:a]aresample=48000,loudnorm=I=-16:TP=-1.5,aresample=48000[v];[1:a]aresample=48000,volume=0.5[s];[v][s]amix=inputs=2:duration=first:normalize=0,aformat=sample_fmts=flt:sample_rates=48000:channel_layouts=stereo[a]" -map "[a]" -c:a pcm_f32le $D/${V}_mix.wav
  J=$(nice -n 19 ffmpeg -hide_banner -i $D/${V}_mix.wav -af loudnorm=I=-16:TP=-2:LRA=11:print_format=json -f null - 2>&1 | python3 -c "import sys,json;t=sys.stdin.read();print(json.dumps(json.loads(t[t.rindex('{'):])))")
  P=$(python3 -c "import json,sys;j=json.loads(sys.argv[1]);print('measured_I=%s:measured_TP=%s:measured_LRA=%s:measured_thresh=%s:offset=%s'%(j['input_i'],j['input_tp'],j['input_lra'],j['input_thresh'],j['target_offset']))" "$J")
  for k in 1 2 3 4; do
    nice -n 19 ffmpeg -loglevel error -y -i $VID -i $D/${V}_mix.wav -map 0:v -map 1:a -af "loudnorm=I=-16:TP=-2:LRA=11:$P:linear=true,aresample=192000,alimiter=limit=$L:level=false:attack=2:release=60,aresample=48000,apad" -c:v copy -c:a aac -b:a 192k -t $VD -movflags +faststart $F/$V.mp4
    read I TP < <(nice -n 19 ffmpeg -hide_banner -nostats -i $F/$V.mp4 -map 0:a -af ebur128=peak=true -f null - 2>&1 | python3 -c "import sys,re;t=sys.stdin.read();t=t[t.rindex('Summary'):];print(re.search(r'I:\s+(-?[0-9.]+)',t).group(1),re.search(r'Peak:\s+(-?[0-9.]+)',t).group(1))")
    echo "$V -> $F/$V.mp4: $I LUFS, true peak $TP dBTP (limiter $L)"
    python3 -c "import sys;sys.exit(0 if $TP <= -1.6 else 1)" && break
    L=$(python3 -c "print(round($L * 10 ** ((-1.8 - $TP) / 20), 4))"); done
  rm -f $D/${V}_mix.wav; }
one() {   # V W H: two parts side by side, then finish
  local V=$1 W=$2 H=$3 N=2 END NF CH i a b pids=() p
  END=$(python3 -c "import json;print(json.load(open('${V}_tl.json'))['END'])"); NF=$(python3 -c "import math;print(math.ceil($END*$FPS))"); CH=$(( (NF + N - 1) / N ))
  for i in $(seq 0 $((N-1))); do a=$((i*CH)); b=$(( (i+1)*CH < NF ? (i+1)*CH : NF )); part $V $i $a $b $W $H & pids+=($!); done
  for p in "${pids[@]}"; do wait $p; done
  finish $V $NF $(for i in $(seq 0 $((N-1))); do echo $D/${V}_chunks$i.txt; done); }
[ "${RENDER25_LIB:-}" = 1 ] && return 0
for V in ${1:-ep25 short1 short2}; do case $V in short*) one $V 1080 1920;; *) one $V 1920 1080;; esac; done; rm -rf $TMPDIR; echo RENDER_DONE
