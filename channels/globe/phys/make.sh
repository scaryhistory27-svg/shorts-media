#!/bin/bash
# build fluid sims for ep001 -> ep001/build/phys.js   (run from channels/globe)
set -e; B=$(mktemp -d); mkdir -p ep001/build/phys; g++ -O3 -march=native -ffast-math -std=c++17 phys/fluid.cpp -o $B/fluid
for m in "wave 200" "burst 60" "house 100" "street 110"; do set -- $m; $B/fluid $1 $2 ep001/build/phys/$1.bin & done; wait
python3 -c "
import base64;print('window.PHYS={'+','.join(f'{m}:\"'+base64.b64encode(open(f'ep001/build/phys/{m}.bin','rb').read()).decode()+'\"' for m in('wave','burst','house','street'))+'}')" > ep001/build/phys.js
