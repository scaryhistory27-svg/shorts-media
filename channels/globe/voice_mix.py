"""/opt/cb/bin/python voice_mix.py <ep_dir>   build/act/NN.wav -> voice/v.mp3 + turns.json, brought to the delivery of videos 1-4:
each line is slowed to about RATE words per second of speech, its intonation widened (voice_shape.py), and the sound made clear (highs)."""
import json,sys,os,subprocess,numpy as np,soundfile as sf
from voice_shape import shape,rough
E=sys.argv[1];EP=json.load(open(E+'/episode.json'));L=EP['lines'];MY=bool(EP.get('mystic'));V=EP.get('voice_rough',{});RATE=3.4;o=[];T=[];n=0;os.makedirs(E+'/voice',exist_ok=True)
def speech(x,w=480):
    r=np.array([np.sqrt((x[i:i+w]**2).mean()) for i in range(0,len(x)-w,w)]);return float((r>.06*r.max()).sum()*w/24000) if len(r) else 0
for i,l in enumerate(L):
    x,_=sf.read(f'{E}/build/act/{i:02d}.wav');who=l.get('who','narrator');sp=speech(x);k=len((l.get('say') or l['text']).split())/max(.2,sp);slow=float(np.clip(k/RATE,1,1.32 if who=='narrator' else 1.15)) if len(l['text'].split())>1 else 1.1
    st=MY and who=='narrator' and l['scene'] not in('globe','city','land','again','sub')   # story lines: low, rough, firm; no echo
    y=np.asarray(shape(x,24000,(1.25 if st else 1.45) if who=='narrator' else 1.25,slow,V.get('semi',-3) if st else 0))
    if st:y=rough(y,24000,V.get('grit',.4),V.get('body',.9),V.get('drive',.75));y=y/max(1e-6,np.sqrt((y**2).mean()))*np.sqrt((x**2).mean());print(f'{i:2d} {who:9s} {k:.1f} w/s slow {slow:.2f} {l["text"][:50]}')
    y=np.concatenate([np.zeros(2400),y,np.zeros(3600)]);T.append({'startSeconds':n/24000,'durationSeconds':len(y)/24000});o.append(y);n+=len(y)
z=np.concatenate(o);z=z/max(1,np.abs(z).max()/.9);R=E+'/voice/_r.wav';sf.write(R,z,24000)
subprocess.run(['ffmpeg','-v','error','-y','-i',R,'-af','highpass=f=60,treble=g=14:f=2600:w=0.7,deesser=i=0.25,acompressor=threshold=0.15:ratio=2:attack=8:release=120,alimiter=limit=0.9','-b:a','192k',E+'/voice/v.mp3'],check=True);os.remove(R);json.dump(T,open(E+'/voice/turns.json','w'));print('voice total',round(n/24000,1))
