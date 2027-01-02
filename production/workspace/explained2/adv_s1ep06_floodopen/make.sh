#!/bin/bash
# make.sh: /dev/shm/fo_frames (420 jpg) + /dev/shm/fo_raw.wav (sound.py) -> ep06_flood_open_v1.mp4 (1920x1080 60fps H.264 yuv420p crf16, AAC 48k stereo, -16 LUFS, TP<=-1) + preview720
OUT=${OUT:-/tmp/claude-0/-home-user/f3e26637-45e3-500b-b0ae-6ea6bcb4a7b0/scratchpad/adv_ep06}; mkdir -p $OUT; G=${GAIN:--2.6}
ffmpeg -y -loglevel error -i /dev/shm/fo_raw.wav -af "volume=${G}dB,alimiter=limit=0.89:attack=1:release=30:level=disabled,apad=whole_dur=7.0,atrim=0:7.0" -ar 48000 -ac 2 /dev/shm/fo_mix.wav
ffmpeg -y -loglevel error -framerate 60 -i /dev/shm/fo_frames/f_%04d.jpg -i /dev/shm/fo_mix.wav -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 60 -c:a aac -b:a 192k -ar 48000 -ac 2 -t 7.0 -movflags +faststart $OUT/ep06_flood_open_v1.mp4
ffmpeg -y -loglevel error -i $OUT/ep06_flood_open_v1.mp4 -vf scale=1280:720 -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k $OUT/ep06_flood_open_v1_preview720.mp4
F=$OUT/ep06_flood_open_v1.mp4
ffmpeg -hide_banner -i $F -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I:|Peak:)"
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels,duration,nb_frames -show_entries format=duration -of default=nw=1 $F
