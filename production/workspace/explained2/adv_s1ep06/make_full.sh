#!/bin/bash
# make_full.sh [intro.mp4]: the FULL episode = the series intro + the story body, joined with ffmpeg's concat (stream copy; the body is
# never re-encoded). Without an argument the 18 s placeholder slate (make_slate.js: "INTRO v5 GOES HERE") stands in for the intro.
# With the real TheOneApp_Adventure_intro_v5.mp4 as the argument, the intro is first conformed to the body's format (1920x1080, 60 fps,
# H.264 yuv420p, AAC stereo 48 kHz; its own picture and loudness are kept) and then joined in front of the body.
#   ./make_full.sh                       -> $FINAL/adv_s1ep06_full.mp4 (slate + body)
#   ./make_full.sh /path/intro_v5.mp4    -> $FINAL/adv_s1ep06_full.mp4 (real intro + body)
# The body is $FINAL/adv_s1ep06.mp4 (run_render.sh + finish.sh). Every time in STATE.md's shot table is a BODY time: add the intro's length.
cd "$(dirname "$0")"; F=${FINAL:-/dev/shm/adv_s1ep06}; BODY=${BODY:-$F/adv_s1ep06.mp4}; OUT=${OUT:-$F/adv_s1ep06_full.mp4}
if [ -n "$1" ]; then
  ffmpeg -y -loglevel error -i "$1" -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=60,format=yuv420p" -c:v libx264 -preset medium -crf 18 -c:a aac -b:a 192k -ar 48000 -ac 2 $F/_intro.mp4 || exit 1; INTRO=$F/_intro.mp4
else
  [ -f $F/slate.mp4 ] || NODE_PATH=$(npm root -g) node make_slate.js 18 || exit 1; INTRO=$F/slate.mp4
fi
printf "file '%s'\nfile '%s'\n" "$INTRO" "$BODY" > $F/_full.txt
ffmpeg -y -loglevel error -f concat -safe 0 -i $F/_full.txt -c copy -movflags +faststart "$OUT" && echo "wrote $OUT ($(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT") s; the intro is $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$INTRO") s)"
