#!/bin/bash
# swap_intro.sh <TheOneApp_Adventure_intro_v5.mp4> <adv_s1ep05_body.mp4> <out.mp4> [body.srt]: put the real series intro in front of the
# episode body (the placeholder slate goes). The intro is re-encoded once to the body's own settings (1920x1080, 60 fps, yuv420p, the body's
# colour tags: tv range and the bt470bg matrix, so the join has one colour description; AAC 48 kHz stereo, the same video time base), then
# the two files are joined by ffmpeg's concat demuxer WITHOUT re-encoding the body.
#   ./swap_intro.sh /path/TheOneApp_Adventure_intro_v5.mp4 /path/adventure_s1ep05_2d_body.mp4 /path/adventure_s1ep05_with_intro.mp4 /path/adventure_s1ep05_2d_body.srt
# With the body's .srt as the 4th argument it writes <out>.srt with every time moved by the MEASURED start of the body in the joined file
# (joined length - body length: the body starts where the intro's longer stream ends; with the 18 s slate that is 18.021 s, not 18.000).
# Then it checks the result: length, where the body starts, a full decode (0 errors expected), loudness and true peak.
set -e; I="$1"; B="$2"; O="$3"; SRT="$4"; T=$(mktemp -d)
ffmpeg -y -loglevel error -i "$I" -vf "scale=1920:1080:force_original_aspect_ratio=decrease:out_color_matrix=bt601:out_range=tv,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=60,format=yuv420p" -c:v libx264 -preset medium -crf 18 -color_range tv -colorspace bt470bg -r 60 -video_track_timescale 15360 -c:a aac -aac_pns 0 -ar 48000 -ac 2 -b:a 192k "$T/intro60.mp4"
printf "file '%s'\nfile '%s'\n" "$T/intro60.mp4" "$(readlink -f "$B")" > "$T/c.txt"
ffmpeg -y -loglevel error -f concat -safe 0 -i "$T/c.txt" -c copy -movflags +faststart "$O"
dur() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
D=$(python3 -c "print(round($(dur "$O") - $(dur "$B"), 3))"); echo "the body starts at $D s (joined length - body length: the intro's longer stream, video or audio, sets it)"
if [ -n "$SRT" ]; then python3 - "$SRT" "${O%.*}.srt" "$D" <<'PY'
import re, sys
src, dst, off = sys.argv[1], sys.argv[2], float(sys.argv[3])
def sh(m):
    t = int(m[1]) * 3600 + int(m[2]) * 60 + int(m[3]) + int(m[4]) / 1000 + off; h = int(t // 3600); mi = int(t % 3600 // 60); s = t % 60
    return f"{h:02d}:{mi:02d}:{s:06.3f}".replace('.', ',')
open(dst, 'w').write(re.sub(r'(\d\d):(\d\d):(\d\d),(\d\d\d)', sh, open(src).read())); print('captions shifted by', off, 's ->', dst)
PY
fi
rm -rf "$T"
echo "length: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$O") s"
echo "colour: $(ffprobe -v error -select_streams v:0 -show_entries stream=color_range,color_space -of csv=p=0 "$O")"
echo "decode errors: $(ffmpeg -v error -i "$O" -f null - 2>&1 | wc -l)"
ffmpeg -hide_banner -i "$O" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|^\s+Peak:" | tail -2
