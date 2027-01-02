#!/bin/bash
# mk_v2.sh [outdir]: the v2 model sheets and the four test stagings, then the scans on them
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); O=${1:-/dev/shm/adv_s1ep07/v2}; mkdir -p $O
node figtest.js $O/model_sheet_v2.png @msheet2.txt
node figtest.js $O/model_sheet_v2_front.png @msheet2f.txt
for k in rope staylow seller climbers; do node figtest.js $O/v2_$k.png @v2tests/$k.txt; done
node b2scan.js exprs msheet2.txt msheet2f.txt v2tests/rope.txt v2tests/staylow.txt v2tests/seller.txt v2tests/climbers.txt
node b2scan.js selftest
