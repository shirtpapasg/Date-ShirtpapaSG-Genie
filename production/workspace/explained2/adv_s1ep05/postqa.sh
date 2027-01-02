#!/bin/bash
# postqa.sh (Adventure S1 EP5): the checks on the RENDERED video, written to qa/. The picture checks run on the episode BODY (its times are
# the timeline's); the file checks (ffprobe, loudness, true peak, decode, silence, black) on the body and on the full file with the
# 18 s intro placeholder.   ./postqa.sh
cd "$(dirname "$0")"; F=${FINAL:-/dev/shm/adv_s1ep05}; B=$F/adv_s1ep05_body.mp4; U=$F/adv_s1ep05_full.mp4
python3 ../qa/shot_rules.py . out/shot_census.json --video $B --basil-set basil_ --out qa/shot_rules_video.txt > /dev/null; grep -E "SUMMARY|FAIL" -A1 qa/shot_rules_video.txt | head -20
python3 ../qa/hold_check.py $B > qa/hold_check.txt 2>&1; tail -3 qa/hold_check.txt
python3 ../qa/camera_motion_check.py $B > qa/camera_motion_check.txt 2>&1; tail -5 qa/camera_motion_check.txt
{ for V in $B $U; do echo "== $(basename $V)"; ffprobe -v error -show_entries format=duration,size -of csv=p=0 $V
  ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=codec_name,nb_read_frames,width,height,r_frame_rate,pix_fmt -of csv=p=0 $V; ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels -of csv=p=0 $V
  ffmpeg -hide_banner -i $V -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|^\s+Peak:" | tail -2
  echo "decode errors: $(ffmpeg -v error -i $V -f null - 2>&1 | wc -l)"
  echo "silence over 2 s (below -50 dB):"; ffmpeg -hide_banner -i $V -af silencedetect=noise=-50dB:d=2 -f null - 2>&1 | grep -E "silence_(start|end)" | sed 's/^.*silence_/  silence_/'
  echo "black over 2 s:"; ffmpeg -hide_banner -i $V -vf blackdetect=d=2:pix_th=0.10 -an -f null - 2>&1 | grep blackdetect | sed 's/^.*black_start/  black_start/'; done; } > qa/file_checks.txt 2>&1; cat qa/file_checks.txt
