#!/bin/bash
# voice_act.sh <ep_dir> [lines]   two workers, see AUTOPILOT.md: run it in the background
cd "$(dirname "$0")"; EP=$1; python3 voice_refs.py
/opt/cb/bin/python voice_act.py $EP 0 2 "$2" 2>&1 | grep --line-buffered -E "words|Error|error|Traceback" & /opt/cb/bin/python voice_act.py $EP 1 2 "$2" 2>&1 | grep --line-buffered -E "words|Error|error|Traceback" & wait
python3 - "$EP" <<'P'
import json,sys,numpy as np,soundfile as sf,subprocess,os
E=sys.argv[1];L=json.load(open(E+'/episode.json'))['lines'];o=[];T=[];n=0;os.makedirs(E+'/voice',exist_ok=True)
for i in range(len(L)):
    x,_=sf.read(f'{E}/build/act/{i:02d}.wav');y=np.concatenate([np.zeros(2400),x,np.zeros(3600)]);T.append({'startSeconds':n/24000,'durationSeconds':len(y)/24000});o.append(y);n+=len(y)
sf.write(E+'/voice/_r.wav',np.concatenate(o),24000);subprocess.run(['ffmpeg','-v','error','-y','-i',E+'/voice/_r.wav','-af','highpass=f=60,equalizer=f=140:t=q:w=1:g=2,acompressor=threshold=0.15:ratio=2:attack=8:release=120','-b:a','192k',E+'/voice/v.mp3'],check=True);os.remove(E+'/voice/_r.wav');json.dump(T,open(E+'/voice/turns.json','w'));print('voice total',round(n/24000,1))
P
