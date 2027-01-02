#!/bin/bash
# 60 fps versions of the Kling clips (24 fps sources) by motion interpolation; K1_hi = the part of K1 the film uses, at 240 fps for its slow motion
cd /home/user/ep8work/clips
MI="minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1"
one() { [ -f out60/$1.mp4 ] || { ffmpeg -v error -y -i out/$1.mp4 -vf "scale=1920:1080,$MI" -an -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p out60/_$1.mp4 && mv out60/_$1.mp4 out60/$1.mp4; }; }
[ -f out60/K1_hi.mp4 ] || { ffmpeg -v error -y -ss 0.5 -t 1.3 -i out/K1.mp4 -vf "scale=1920:1080,minterpolate=fps=240:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1" -an -c:v libx264 -preset fast -crf 14 -pix_fmt yuv420p out60/_K1_hi.mp4 && mv out60/_K1_hi.mp4 out60/K1_hi.mp4; }
(one K0; one K8) & (one K9; one K14; one K1) & wait; echo DONE
