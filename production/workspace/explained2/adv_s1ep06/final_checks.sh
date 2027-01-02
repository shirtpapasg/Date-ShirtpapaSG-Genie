#!/bin/bash
# final_checks.sh: every check on the final files (the body and the full file), into qa/ (STATE.md quotes them)
cd "$(dirname "$0")"; F=${FINAL:-/dev/shm/adv_s1ep06}; B=$F/adv_s1ep06.mp4; U=$F/adv_s1ep06_full.mp4; Q=qa; mkdir -p $Q
{ for f in $B $U; do echo "== $f"; ffprobe -v error -show_entries stream=codec_name,profile,width,height,pix_fmt,r_frame_rate,sample_rate,channels -of csv=p=0 $f; ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 $f; ffprobe -v error -show_entries format=duration,size -of csv=p=0 $f; done; } > $Q/ffprobe.txt 2>&1
{ for f in $B $U; do echo "== $f"; ffmpeg -hide_banner -nostats -i $f -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | tail -3; echo "decode errors: $(ffmpeg -v error -i $f -f null - 2>&1 | wc -l)"; done; } > $Q/loudness_decode.txt 2>&1
{ echo "== silence (below -50 dB for 2 s or more) and black (2 s or more) in $U"; ffmpeg -hide_banner -nostats -i $U -af silencedetect=noise=-50dB:d=2 -vf blackdetect=d=2:pix_th=0.10 -f null - 2>&1 | grep -E "silence_(start|end)|black_start"; echo "(end of list)"; } > $Q/silence_black.txt 2>&1
python3 ../qa/shot_rules.py . out/shot_census.json --video $B --basil-set basil_ > $Q/shot_rules_video.txt 2>&1
python3 ../qa/hold_check.py $U > $Q/hold_check.txt 2>&1
python3 ../qa/camera_motion_check.py $U > $Q/camera_motion_check.txt 2>&1
echo CHECKSDONE > $Q/_done
