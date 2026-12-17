#!/bin/bash
# swap_intro.sh <TheOneApp_Adventure_intro_v5.mp4> <adv_s1ep05_body.mp4> <out.mp4>: put the real series intro in front of the episode body
# (the placeholder slate goes). The intro is re-encoded once to the body's own settings (1920x1080, 60 fps, yuv420p, AAC 48 kHz stereo,
# the same video time base), then the two files are joined by ffmpeg's concat demuxer WITHOUT re-encoding the body.
#   ./swap_intro.sh /path/TheOneApp_Adventure_intro_v5.mp4 /path/adv_s1ep05_body.mp4 /path/adventure_s1ep05_with_intro.mp4
# After it: add the intro's length to every time in the srt and the chapters (the body's own times are in STATE.md), and check loudness.
set -e; I="$1"; B="$2"; O="$3"; T=$(mktemp -d)
ffmpeg -y -loglevel error -i "$I" -vf "scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=60,format=yuv420p" -c:v libx264 -preset medium -crf 18 -r 60 -video_track_timescale 15360 -c:a aac -aac_pns 0 -ar 48000 -ac 2 -b:a 192k "$T/intro60.mp4"
printf "file '%s'\nfile '%s'\n" "$T/intro60.mp4" "$(readlink -f "$B")" > "$T/c.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$T/c.txt" -c copy -movflags +faststart "$O"; rm -rf "$T"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$O"; ffmpeg -hide_banner -i "$O" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|^\s+Peak:" | tail -2
