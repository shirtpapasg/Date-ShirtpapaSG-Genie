#!/bin/bash
# finish.sh (Adventure S1 EP5, the 2D build): $RENDER_OUT/video_p1.mp4 + out/mix_p1.wav -> $FINAL/adv_s1ep05_body.mp4 (the episode body
# on its own: 1920x1080, 60 fps, about -16 LUFS; the 15 kHz low-pass before the AAC encode keeps the true peak under -1 dBTP), then the
# 18 s INTRO PLACEHOLDER (make_slate.js: "INTRO v5 GOES HERE", a soft tick each second) -> slate.mp4 with the body's own codec settings,
# and the two joined by the concat demuxer without re-encoding -> adv_s1ep05_full.mp4. out/adv_s1ep05_body.srt and _full.srt (+18 s).
# The AAC encode runs WITHOUT perceptual noise substitution (-aac_pns 0): with it, the decoder fills the noisy clicks of some sound effects
# (snip, rim) with random noise, and a few samples spiked to 0 dBFS and over (true peak +1.8 dBTP, different on every decode).
# Then the checks on both files: a full decode (0 errors), integrated loudness and true peak, the frame count.
cd "$(dirname "$0")"; P=${1:-1}; RO=${RENDER_OUT:-/dev/shm/adv_s1ep05/render}; F=${FINAL:-/dev/shm/adv_s1ep05}; mkdir -p $F; export NODE_PATH=$(npm root -g)
ffmpeg -y -loglevel error -i $RO/video_p$P.mp4 -i out/mix_p$P.wav -c:v copy -af lowpass=f=15000:p=2,alimiter=limit=0.62:attack=0.1:release=60:level=disabled -c:a aac -aac_pns 0 -ar 48000 -ac 2 -b:a 192k -movflags +faststart -shortest $F/_s.mp4 && mv $F/_s.mp4 $F/adv_s1ep05_body.mp4
node make_slate.js $F/slate
ffmpeg -y -loglevel error -framerate 1 -i $F/slate/slate_%02d.png -f lavfi -i "aevalsrc='0.03*sin(2*PI*880*t)*exp(-30*mod(t,1))':s=48000:d=18" -filter_complex "[0:v]fps=60,format=yuv420p[v];[1:a]pan=stereo|c0=c0|c1=c0[a]" -map "[v]" -map "[a]" -t 18 -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -r 60 -video_track_timescale 15360 -c:a aac -aac_pns 0 -ar 48000 -ac 2 -b:a 192k $F/slate.mp4
TS=$(ffprobe -v error -select_streams v:0 -show_entries stream=time_base -of csv=p=0 $F/adv_s1ep05_body.mp4); echo "body video time base $TS"
printf "file '%s'\nfile '%s'\n" $F/slate.mp4 $F/adv_s1ep05_body.mp4 > $F/concat.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $F/concat.txt -c copy -movflags +faststart $F/adv_s1ep05_full.mp4
python3 - <<'PY'
import json; tl = json.load(open('tl_p1.json'))
def ft(t): h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60; return f"{h:02d}:{m:02d}:{s:06.3f}".replace('.', ',')
out = []
for id in tl['order']:
    L = tl['lines'][id]; ws = L['words']; cur = []
    for i, w in enumerate(ws):
        cur.append(w)
        if w['w'][-1] in '.!?' or i == len(ws) - 1 or len(cur) >= 12: out.append([cur[0]['a'], cur[-1]['b'] + .25, ' '.join(x['w'] for x in cur)]); cur = []
out.sort(key=lambda c: c[0])
for i in range(len(out) - 1): out[i][1] = max(out[i][0] + .3, min(out[i][1], out[i + 1][0] - .02))
for name, off in (('body', 0), ('full', 18)):
    open(f'out/adv_s1ep05_{name}.srt', 'w').write('\n'.join(f"{i + 1}\n{ft(a + off)} --> {ft(b + off)}\n{txt}\n" for i, (a, b, txt) in enumerate(out)))
PY
for N in body full; do V=$F/adv_s1ep05_$N.mp4; echo "== $N: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $V) s"
  ffmpeg -hide_banner -i $V -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|^\s+Peak:" | tail -2
  ffmpeg -v error -i $V -f null - 2>&1 | head -5 | tee out/decode_$N.log; echo "decode errors: $(wc -l < out/decode_$N.log)"
  ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=codec_name,nb_read_frames,width,height,r_frame_rate -of csv=p=0 $V; ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of csv=p=0 $V; done
