#!/bin/bash
# make_test_clip.sh <out.mp4>: the pronunciation test clip for the teacher (QA round 1, item 3): the episode's own voice takes, one after
# another, each under a card that says who speaks and what to listen for. Pulau Ubin (Heart), Ah Ma, Adi, the three guest voices, "fungi".
cd "$(dirname "$0")"; O=${1:-/dev/shm/adv_s1ep05/test_clip_names.mp4}; W=$(mktemp -d); FONT=$(fc-match -f '%{file}' 'Inter:bold'); n=0
seg() { n=$((n+1)); local id=$1 head=$2 line=$3; local d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 voice/$id.wav); d=$(python3 -c "print(round($d+0.9,2))")
  printf '%s' "$head" > $W/h.txt; printf '%s' "$line" > $W/l.txt
  ffmpeg -y -loglevel error -f lavfi -i "color=c=0x1B2A5C:s=1280x720:r=30:d=$d" -i voice/$id.wav -filter_complex "[0:v]drawtext=fontfile=$FONT:textfile=$W/h.txt:fontcolor=0xFFC83A:fontsize=44:x=(w-text_w)/2:y=200,drawtext=fontfile=$FONT:textfile=$W/l.txt:fontcolor=white:fontsize=34:x=(w-text_w)/2:y=340:line_spacing=14,drawtext=fontfile=$FONT:text='TheOneApp Adventure S1 EP5 · name and voice test $n of 8':fontcolor=0xB9C6E8:fontsize=24:x=(w-text_w)/2:y=620,format=yuv420p[v];[1:a]adelay=400:all=1,apad=whole_dur=$d,aresample=48000,pan=stereo|c0=c0|c1=c0[a]" -map "[v]" -map "[a]" -t $d -c:v libx264 -preset medium -crf 20 -r 30 -c:a aac -aac_pns 0 -b:a 160k $W/s$n.mp4; echo "file '$W/s$n.mp4'" >> $W/c.txt; }
seg c01 'Heart (narrator) says "Pulau Ubin"' 'Three days after the storm, no boats can reach Pulau Ubin.'
seg c04 'Adi (boy stand-in voice) says "Ah Ma"' "Ah Ma... my leg hurts. It's hot."
seg d07 'Momo says "Ah Ma"' "GLITCH, wait! Ah Ma's yoghurt is made by bacteria. Good ones!"
seg c07 'Pip says "Adi"' 'We save the food, we get Adi to a nurse. Before seven.'
seg b01 'Ah Ma (stand-in voice) says "Adi"' $'Adi is hot all over now.\nAnd three more children have tummy aches.'
seg x09 'Adi (stand-in voice)' 'Thank you, Pip. Thank you, Momo. Thank you, Basil.'
seg b19 'The nurse (stand-in voice)' $'This medicine stops harmful bacteria from growing.\nIt\'s called penicillin.'
seg x07 'Heart says "fungi"' $'Fungi and bacteria are also living things.\nSome harm us. Some help us.'
ffmpeg -y -loglevel error -f concat -safe 0 -i $W/c.txt -c:v copy -af loudnorm=I=-16:TP=-3:LRA=11 -c:a aac -aac_pns 0 -ar 48000 -b:a 160k -movflags +faststart "$O"; rm -rf $W
echo "$O: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$O") s"; ffmpeg -hide_banner -i "$O" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+I:|^\s+Peak:" | tail -2; echo "decode errors: $(ffmpeg -v error -i "$O" -f null - 2>&1 | wc -l)"
