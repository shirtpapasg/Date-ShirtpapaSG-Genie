#!/bin/bash
# finish.sh (Adventure S1 EP7, the story body): $RENDER_OUT/video_p1.mp4 + out/mix_p1.wav -> $FINAL/adv_s1ep07.mp4 (RAM; 1920x1080, 60 fps, about -16 LUFS;
# the 15 kHz low-pass before the AAC encode keeps the true peak under -2 dBTP, as P4 EP3), adv_s1ep07.srt; then the checks: a full
# decode (0 errors), integrated loudness and true peak, the frame count
cd "$(dirname "$0")"; P=${1:-1}; RO=${RENDER_OUT:-out}; F=${FINAL:-/dev/shm/adv_s1ep07}; mkdir -p $F
# AUDIO_FROM=<an earlier body mp4>: when only the PICTURE changed (QA round 2: the timeline and every cue are the same), its sound track
# is copied as it is (no new mix, no new encode); otherwise the mix is encoded as before
if [ -n "$AUDIO_FROM" ]; then ffmpeg -y -loglevel error -i $RO/video_p$P.mp4 -i "$AUDIO_FROM" -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart $F/_s.mp4 && mv $F/_s.mp4 $F/adv_s1ep07.mp4
else ffmpeg -y -loglevel error -i $RO/video_p$P.mp4 -i out/mix_p$P.wav -c:v copy -af lowpass=f=15000:p=2,alimiter=limit=0.62:attack=0.1:release=60:level=disabled -c:a aac -b:a 192k -movflags +faststart -shortest $F/_s.mp4 && mv $F/_s.mp4 $F/adv_s1ep07.mp4; fi
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $F/adv_s1ep07.mp4); echo "adv_s1ep07.mp4 $D s"
python3 - <<'P'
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
open('out/adv_s1ep07.srt', 'w').write('\n'.join(f"{i + 1}\n{ft(a)} --> {ft(b)}\n{txt}\n" for i, (a, b, txt) in enumerate(out)))
P
ffmpeg -hide_banner -i $F/adv_s1ep07.mp4 -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
echo "decode check:"; ffmpeg -v error -i $F/adv_s1ep07.mp4 -f null - 2>&1 | head -5 | tee out/decode.log; echo "decode errors: $(wc -l < out/decode.log)"
ffmpeg -hide_banner -i $F/adv_s1ep07.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A1 -E "True peak:" | tail -1
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames,width,height,r_frame_rate -of csv=p=0 $F/adv_s1ep07.mp4
