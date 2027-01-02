#!/bin/bash
# voice_act.sh <ep_dir> [lines]   two workers, about 8-12 minutes per video: run it in the background
cd "$(dirname "$0")"; EP=$1; python3 voice_refs.py
/opt/cb/bin/python voice_act.py $EP 0 2 "$2" 2>&1 | grep --line-buffered -E "words|Error|error" & /opt/cb/bin/python voice_act.py $EP 1 2 "$2" 2>&1 | grep --line-buffered -E "words|Error|error" & wait
python3 - "$EP" <<'P'
import json,sys,numpy as np,soundfile as sf,subprocess,os
E=sys.argv[1];L=json.load(open(E+'/episode.json'))['lines'];o=[];T=[];n=0;os.makedirs(E+'/voice',exist_ok=True)
for i in range(len(L)):
    p=f'{E}/build/act/{i:02d}.wav';x,_=sf.read(p);want=dict(sad=.40,dread=.44,hush=.40,whisper=.42,cry=.36,tense=.36).get(L[i].get('emo'),.30);k=max(.78,min(1,len(x)/24000/max(1,len(L[i]['text'].split()))/want))   # slow feelings are spoken slowly
    if k<.97:subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-af',f'rubberband=tempo={k:.3f}:formant=preserved','-ar','24000',p+'.t.wav'],check=True);x,_=sf.read(p+'.t.wav')
    y=np.concatenate([np.zeros(2400),x,np.zeros(3600)]);T.append({'startSeconds':n/24000,'durationSeconds':len(y)/24000});o.append(y);n+=len(y)
sf.write(E+'/voice/_r.wav',np.concatenate(o),24000);subprocess.run(['ffmpeg','-v','error','-y','-i',E+'/voice/_r.wav','-af','highpass=f=60,equalizer=f=140:t=q:w=1:g=1.5','-b:a','192k',E+'/voice/v.mp3'],check=True);os.remove(E+'/voice/_r.wav');json.dump(T,open(E+'/voice/turns.json','w'));print('voice total',round(n/24000,1))
P
