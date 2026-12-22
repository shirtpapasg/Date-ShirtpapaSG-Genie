#!/bin/bash
# finish.sh (P6 EP5 Explained v2 (the full episode)): $RENDER_OUT/video_p1.mp4 + out/mix_p1.wav -> $FINAL/p6ep05_ex.mp4 (RAM; 1920x1080, 60 fps, about -16 LUFS;
# the 15 kHz low-pass before the AAC encode keeps the true peak under -2 dBTP, as P4 EP3), p6ep05_ex.srt; then the checks: a full
# decode (0 errors), integrated loudness and true peak, the frame count
cd "$(dirname "$0")"; P=${1:-1}; RO=${RENDER_OUT:-out}; F=${FINAL:-/dev/shm/p6ep05ex_fix}; mkdir -p $F
ffmpeg -y -loglevel error -i $RO/video_p$P.mp4 -i out/mix_p$P.wav -c:v copy -af lowpass=f=15000:p=2,alimiter=limit=0.62:attack=1:release=60:level=disabled -threads 2 -c:a aac -b:a 192k -movflags +faststart -shortest $F/_s.mp4 && mv $F/_s.mp4 $F/p6ep05_ex.mp4
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $F/p6ep05_ex.mp4); echo "p6ep05_ex.mp4 $D s"
python3 make_srt.py && cp out/p6ep05_ex.srt $F/p6ep05_ex.srt   # the captions next to the video (the upload entry's path)
ffmpeg -hide_banner -i $F/p6ep05_ex.mp4 -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
echo "decode check:"; ffmpeg -v error -i $F/p6ep05_ex.mp4 -f null - 2>&1 | head -5 | tee out/decode.log; echo "decode errors: $(wc -l < out/decode.log)"
ffmpeg -hide_banner -i $F/p6ep05_ex.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -A1 -E "True peak:" | tail -1
ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames,width,height,r_frame_rate -of csv=p=0 $F/p6ep05_ex.mp4
